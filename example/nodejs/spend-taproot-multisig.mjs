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
