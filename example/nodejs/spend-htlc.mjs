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
