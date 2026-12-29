---
title: Spend a Bitcoin contract with Node.js
nav: Spend a contract (Node.js)
description: Compile, fund and spend a P2WSH or taproot contract with JavaScript and bitcoinjs-lib. Complete programs that run on a local Bitcoin Core node.
order: 1
---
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

{{file example/nodejs/spend-htlc.mjs}}

It uses a few small functions to talk to the node:

{{file example/nodejs/regtest.mjs}}

## The rules that matter

1. **The witness is the declaration upside down.** The first declared item is the top of the stack, so it goes last, just before the script.
2. **Booleans:** `true` is the byte `01`, `false` is an empty item.
3. **`older n`** needs transaction version 2 and the input's `nSequence` set to `n`.
4. **`after n`** needs `nLockTime` of at least `n` and `nSequence` below `0xffffffff`.
5. **Keep the script.** The address holds only its hash. For taproot, keep the internal public key too.

If the node refuses your transaction, look up its answer in [broadcast errors](page:guides/broadcast-errors).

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

{{file example/nodejs/spend-taproot-multisig.mjs}}

Run it with `npm run taproot`.

## Other languages

Any Bitcoin library can spend a compiled contract. Give it the `hex` output as the witness script. For Rust, [the project's own tests](https://github.com/ChrisCho-H/bithoven/blob/main/tests/example_spends.rs) build and sign every example with the `bitcoin` crate, for legacy, SegWit and taproot.

Before you use real money, read [limits and checklist](page:guides/safety-checklist).
