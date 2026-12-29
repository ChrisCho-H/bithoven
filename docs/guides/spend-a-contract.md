# Spend a Bitcoin contract with Node.js

This program compiles an HTLC, sends coins to it and spends them both ways, on a private test network on your own computer. The coins are worthless, so you can break things.

## Run it

You need Node.js 20 or later and [Bitcoin Core](https://bitcoincore.org/en/download/).

```bash
git clone https://github.com/ChrisCho-H/bithoven
cd bithoven/example/nodejs
npm install
bitcoind -regtest -daemonwait -fallbackfee=0.0001 -rpcuser=demo -rpcpassword=demo
npm run htlc
```

You should see something like this:

```text
contract address   bcrt1qfdz678hk2es97p8mlekpvq4eqvcwnv98wn2w553ygdh6qwrqs9wsnx62z4
Bob claims         ec9fa8adda3a2201292198340c6960f92ce9958071556719a2f3755d6267d7bf
Alice, too early   non-BIP68-final
Alice, 10 blocks   807199db5357f1415794d688f98c3849138efdb942eb75b951660960e42c685f
```

Bob claimed one deposit with the secret. Alice's refund of the other was refused while the deposit was too young, and accepted after 10 blocks.

## The program

```js
// Compile, fund and spend an HTLC on a local Bitcoin Core node.
//
//   bitcoind -regtest -daemonwait -fallbackfee=0.0001 -rpcuser=demo -rpcpassword=demo
//   npm install
//   npm run htlc
//
// The contract gets two deposits. Bob claims the first one with the secret.
// Alice takes the second one back after the timeout, but not before it.

import { createHash, randomBytes } from "node:crypto";
import * as ecc from "@bitcoinerlab/secp256k1";
import * as bitcoin from "bitcoinjs-lib";
import { compile_program } from "bithoven";
import { ECPairFactory } from "ecpair";
import { check, deposit, mine, prepareWallet, rpc } from "./regtest.mjs";

const network = bitcoin.networks.regtest;
const { SIGHASH_ALL } = bitcoin.Transaction;
const ECPair = ECPairFactory(ecc);
const sha256 = (data) => createHash("sha256").update(data).digest();
const hex = (bytes) => Buffer.from(bytes).toString("hex");

// 1. Two keys and a random 32-byte secret.
const alice = ECPair.makeRandom({ network });
const bob = ECPair.makeRandom({ network });
const secret = randomBytes(32);

// 2. The contract. Bithoven has no parameters, so put the values in as text.
const source = `
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

(refund: bool, sig_alice: signature)
(refund: bool, preimage: string, sig_bob: signature)
{
    if refund {
        older 10;
        return checksig(sig_alice, "${hex(alice.publicKey)}");
    } else {
        verify sha256(sha256(preimage)) == "${hex(sha256(sha256(secret)))}";
        return checksig(sig_bob, "${hex(bob.publicKey)}");
    }
}`;

// 3. Compile it and get the address. Keep the script: the address is only its
//    hash, and nobody can spend the coins without the script itself.
const script = Buffer.from(compile_program(source).bytes);
const { address } = bitcoin.payments.p2wsh({ redeem: { output: script }, network });
console.log("contract address  ", address);

// 4. Build a transaction that spends one deposit. `items` lists the witness items
//    in the order the contract declares them.
function spend(coin, { to, sequence, items }) {
  const tx = new bitcoin.Transaction();
  tx.version = 2; // `older` needs version 2
  tx.addInput(Buffer.from(coin.txid, "hex").reverse(), coin.vout, sequence);
  tx.addOutput(bitcoin.address.toOutputScript(to, network), coin.value - 500n);

  const sign = (key) => {
    const digest = tx.hashForWitnessV0(0, script, coin.value, SIGHASH_ALL);
    return bitcoin.script.signature.encode(key.sign(digest), SIGHASH_ALL);
  };

  // The first declared item is the top of the stack, so it goes last, right
  // before the script.
  tx.setWitness(0, [...items(sign).reverse(), script]);
  return tx.toHex();
}

const TRUE = Buffer.from([1]);
const FALSE = Buffer.alloc(0);

await prepareWallet();
const to = await rpc("getnewaddress");

// 5. Bob claims the first deposit with the secret.
const claim = spend(await deposit(address, 100_000), {
  to,
  sequence: 0xfffffffd,
  items: (sign) => [FALSE, secret, sign(bob)],
});
console.log("Bob claims        ", await rpc("sendrawtransaction", claim));

// 6. Alice takes the second deposit back. Her transaction is the same before and
//    after the timeout: nSequence says how many blocks the deposit must have.
const refund = spend(await deposit(address, 100_000), {
  to,
  sequence: 10,
  items: (sign) => [TRUE, sign(alice)],
});
console.log("Alice, too early  ", await check(refund));
await mine(9);
console.log("Alice, 10 blocks  ", await rpc("sendrawtransaction", refund));
await mine(1);
```

It uses a few small functions to talk to the node:

```js
// Small helpers for a local Bitcoin Core node in regtest mode, where you mine
// your own blocks and the coins are worthless. Start one with:
//
//   bitcoind -regtest -daemonwait -fallbackfee=0.0001 -rpcuser=demo -rpcpassword=demo

const NODE = process.env.BITCOIN_RPC ?? "http://127.0.0.1:18443";
const LOGIN = process.env.BITCOIN_RPC_LOGIN ?? "demo:demo";
const WALLET = "bithoven-demo";

export async function rpc(method, ...params) {
  const response = await fetch(`${NODE}/wallet/${WALLET}`, {
    method: "POST",
    headers: { authorization: "Basic " + Buffer.from(LOGIN).toString("base64") },
    body: JSON.stringify({ method, params }),
  });
  if (response.status === 401) throw new Error("wrong user or password for the node");
  const { result, error } = await response.json();
  if (error) throw new Error(`${method}: ${error.message}`);
  return result;
}

/** Makes sure the node has a wallet with coins to spend. */
export async function prepareWallet() {
  if (!(await rpc("listwallets")).includes(WALLET)) {
    const { wallets } = await rpc("listwalletdir");
    const exists = wallets.some(({ name }) => name === WALLET);
    await rpc(exists ? "loadwallet" : "createwallet", WALLET);
  }
  if ((await rpc("getbalance")) < 1) await mine(101);
}

export async function mine(blocks) {
  await rpc("generatetoaddress", blocks, await rpc("getnewaddress"));
}

/** Sends coins to `address`, confirms them, and returns the new output. */
export async function deposit(address, sats) {
  const txid = await rpc("sendtoaddress", address, sats / 1e8);
  await mine(1);
  const { decoded } = await rpc("gettransaction", txid, true, true);
  const vout = decoded.vout.findIndex((o) => o.scriptPubKey.address === address);
  return { txid, vout, value: BigInt(sats) };
}

/** Asks the node whether it would relay a transaction. Returns "ok" or the reason. */
export async function check(hex) {
  const [answer] = await rpc("testmempoolaccept", [hex]);
  return answer.allowed ? "ok" : answer["reject-reason"];
}
```

## The rules that matter

1. **The witness is the declaration upside down.** The first declared item is the top of the stack, so it goes last, just before the script.
2. **Booleans:** `true` is the byte `01`, `false` is an empty item.
3. **`older n`** needs transaction version 2 and the input's `nSequence` set to `n`.
4. **`after n`** needs `nLockTime` of at least `n` and `nSequence` below `0xffffffff`.
5. **Keep the script.** The address holds only its hash. For taproot, keep the internal public key too.

If the node refuses your transaction, look up its answer in [broadcast errors](https://bithoven-lang.github.io/bithoven/docs/guides/broadcast-errors.md).

## Use your own keys

The keys and secrets in the example contracts are public. Anyone could take coins that you send to them.

Bithoven has no parameters: a contract is text, and your values go into the text. That is what the template string in the program does. To do the same with one of the example files:

```js
import fs from "node:fs";
import { randomBytes } from "node:crypto";
import { compile_program } from "bithoven";

const source = fs
  .readFileSync("htlc.bithoven", "utf8")
  .replaceAll("03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84", alicePublicKey)
  .replaceAll("02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933", bobPublicKey)
  .replaceAll("c8d0543b82e2e9abab47e07687f5f74bb2e989081c113bc3739c63742a98e666", hashOfYourSecret);

const { hex } = compile_program(source).to_object();
```

- **Public keys:** 33 bytes in hex, starting with `02` or `03`, for `segwit` and `legacy`. For `taproot`, leave out the first byte.
- **Secrets:** 32 random bytes. Hash the bytes, not their hex text, in the same way as the contract: `htlc.bithoven` uses SHA-256 twice.
- **Private keys** never go into a contract.

## Taproot

A taproot spend has one more item, the control block, and one witness item for every key of a multisig, empty for whoever does not sign. The output also has an internal key, and whoever holds its private key can spend without the script. If only the script should be able to spend, use the key without a known private key from [BIP-341](https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki), as this program does:

```js
// Compile, fund and spend a 2-of-3 taproot multisig on a local Bitcoin Core node.
//
//   bitcoind -regtest -daemonwait -fallbackfee=0.0001 -rpcuser=demo -rpcpassword=demo
//   npm install
//   npm run taproot

import * as ecc from "@bitcoinerlab/secp256k1";
import * as bitcoin from "bitcoinjs-lib";
import { compile_program } from "bithoven";
import { ECPairFactory } from "ecpair";
import { deposit, mine, prepareWallet, rpc } from "./regtest.mjs";

bitcoin.initEccLib(ecc);
const network = bitcoin.networks.regtest;
const ECPair = ECPairFactory(ecc);
const hex = (bytes) => Buffer.from(bytes).toString("hex");

// 1. Three keys. Taproot keys are 32 bytes: the public key without its first byte.
const [alice, bob, carol] = [1, 2, 3].map(() => ECPair.makeRandom({ network }));
const xonly = (key) => hex(key.publicKey.subarray(1));

// 2. The contract.
const source = `
pragma bithoven version 0.1.0;
pragma bithoven target taproot;

(sig_alice: signature, sig_bob: signature, sig_carol: signature)
{
    return checksig[2,
        (sig_alice, "${xonly(alice)}"),
        (sig_bob, "${xonly(bob)}"),
        (sig_carol, "${xonly(carol)}")
    ];
}`;
const script = Buffer.from(compile_program(source).bytes);

// 3. Put the script in a taproot output. A taproot output can also be spent with
//    its internal key. This one has no known private key (it comes from BIP-341),
//    so the script is the only way to spend.
const NO_KEY = "50929b74c1a04954b78b4b6035e97a5e078a5a0f28ec96d547bfee9ace803ac0";
const leaf = { output: script, version: 0xc0 };
const payment = bitcoin.payments.p2tr({
  internalPubkey: Buffer.from(NO_KEY, "hex"),
  scriptTree: leaf,
  redeem: { output: script, redeemVersion: leaf.version },
  network,
});
const controlBlock = payment.witness.at(-1);
console.log("contract address  ", payment.address);

await prepareWallet();
const coin = await deposit(payment.address, 100_000);

// 4. Alice and Carol sign.
const tx = new bitcoin.Transaction();
tx.version = 2;
tx.addInput(Buffer.from(coin.txid, "hex").reverse(), coin.vout, 0xfffffffd);
const to = bitcoin.address.toOutputScript(await rpc("getnewaddress"), network);
tx.addOutput(to, coin.value - 500n);

const sign = (key) => {
  const digest = tx.hashForWitnessV1(
    0,
    [payment.output],
    [coin.value],
    bitcoin.Transaction.SIGHASH_DEFAULT,
    bitcoin.crypto.taggedHash("TapLeaf", serializeLeaf(leaf)),
  );
  return Buffer.from(ecc.signSchnorr(digest, key.privateKey));
};

// 5. One witness item per key: a signature, or an empty item for whoever does not
//    sign. The first declared item goes last, then the script and control block.
const items = [sign(alice), Buffer.alloc(0), sign(carol)];
tx.setWitness(0, [...items.reverse(), script, controlBlock]);
console.log("Alice and Carol   ", await rpc("sendrawtransaction", tx.toHex()));
await mine(1);

function serializeLeaf({ output, version }) {
  if (output.length > 252) throw new Error("use a varint length for long scripts");
  return Buffer.concat([Buffer.from([version, output.length]), output]);
}
```

Run it with `npm run taproot`.

## Other languages

Any Bitcoin library can spend a compiled contract. Give it the `hex` output as the witness script. For Rust, [the project's own tests](https://github.com/ChrisCho-H/bithoven/blob/main/tests/example_spends.rs) build and sign every example with the `bitcoin` crate, for legacy, SegWit and taproot.

Before you use real money, read [limits and checklist](https://bithoven-lang.github.io/bithoven/docs/guides/safety-checklist.md).
