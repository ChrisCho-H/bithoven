---
title: Submarine swap script: pay Lightning with on-chain bitcoin
nav: Submarine swap
description: Pay a Lightning invoice from an on-chain address. Complete submarine swap script with HASH160 and a refund height, and which direction is safe.
order: 6
---
A submarine swap pays a Lightning invoice with coins from an ordinary on-chain wallet. A provider pays the invoice and takes the on-chain coins with the payment's own secret, so neither side has to trust the other.

{{contract submarine_swap}}

## How it works

1. The user has a Lightning invoice to pay. It contains a payment hash.
2. The user sends coins to this contract, built with that hash, the provider's key and a refund height.
3. The provider sees the deposit confirm and pays the invoice. Paying it reveals the preimage.
4. The provider claims the coins with the preimage.
5. If the provider never pays, the user takes the coins back at the refund height.

## From payment hash to contract

The contract stores RIPEMD-160 of the payment hash, which saves 12 bytes. The payment hash is already a SHA-256 hash, so hash it once more:

```js
import { createHash } from "node:crypto";

const paymentHash = "..."; // 64 hex digits, from the invoice
const hash160 = createHash("ripemd160").update(Buffer.from(paymentHash, "hex")).digest("hex");
```

## How to spend it

{{spends submarine_swap}}

## Compiled script

{{script submarine_swap}}

## What can go wrong

- **Using it in the other direction.** Do not use this contract to receive on-chain coins for a Lightning payment (a reverse swap). There the user picks the secret, and could pick one of 33 bytes: valid here, invalid in Lightning. The user would take the on-chain coins and the provider would never be paid. A reverse swap must check that the secret has 32 bytes, which Bithoven 0.1.0 cannot do. [Miniscript's `sha256` fragment](page:guides/bithoven-vs-miniscript) does.
- **Paying before the deposit is confirmed.** The user could replace the deposit transaction. The provider should wait for confirmations.
- **A refund height that comes too early.** A Lightning payment can stay pending until its own timeout. The refund height must be later than that, with room for the provider's claim to confirm.
- **A fixed height in the past.** `after 1000000` is an example. Use the current height plus one or two days.
