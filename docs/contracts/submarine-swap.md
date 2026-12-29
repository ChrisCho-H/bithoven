# Submarine swap script: pay Lightning with on-chain bitcoin

A submarine swap pays a Lightning invoice with coins from an ordinary on-chain wallet. A provider pays the invoice and takes the on-chain coins with the payment's own secret, so neither side has to trust the other.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Submarine swap: pay a Lightning invoice with on-chain bitcoin
 *
 * The user locks coins here. The provider pays the user's Lightning invoice,
 * learns the payment preimage, and uses it to take the coins. If the invoice
 * is never paid, the user takes the coins back at the timeout height.
 *
 * The hash is HASH160 of the preimage, which is RIPEMD-160 of the invoice's
 * payment hash. Set the timeout to a height that comes after the Lightning
 * payment's own timeout.
 *
 * Do not use this contract for the opposite direction, Lightning to on-chain.
 * There the user picks the secret, and Bithoven 0.1.0 cannot require it to be
 * 32 bytes, the only length Lightning accepts.
 *
 * Demo keys and hash: the private keys and the secret are public, so anyone
 * could take coins sent here. Replace them all (see example/README.md).
 */

// Path 1: the provider claims with the payment preimage.
(claim: bool, preimage: string, sig_provider: signature)
// Path 2: the user is refunded after the timeout.
(claim: bool, sig_user: signature)
{
    if claim {
        verify ripemd160(sha256(preimage)) == "2c07cb25434c376405007f5e6b1c5b1955e15f76";
        return checksig(sig_provider, "03e52d801d8a244ad50bdc18de85544954c2ed5e5bba0459239da3d98ffca82ff1");
    } else {
        after 1000000;
        return checksig(sig_user, "03c6d0aec4961262d3281c928da18b932d6ba7454edc6cbd4bcdd4a49e5a36cd32");
    }
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=submarine_swap) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/submarine_swap.bithoven)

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

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Claim | The provider, with the payment preimage | nothing special | `sig_provider`, `preimage` (the secret), `01` (claim is true), script | 137 vB |
| Refund | The user, from block 1,000,000 | `nLockTime` ≥ 1000000, `nSequence` below `0xffffffff` | `sig_user`, empty (claim is false), script | 128 vB |

## Compiled script

Bithoven compiles it to this script (P2WSH, 105 bytes):

```script
OP_IF
    OP_HASH160 OP_TOALTSTACK <hash of preimage> OP_FROMALTSTACK OP_SWAP OP_EQUALVERIFY
    <provider's key> OP_CHECKSIG
OP_ELSE
    <1000000> OP_CHECKLOCKTIMEVERIFY OP_DROP
    <user's key> OP_CHECKSIG
OP_ENDIF
```

Hex:

```text
63a96b142c07cb25434c376405007f5e6b1c5b1955e15f766c7c882103e52d801d8a244ad50bdc18de85544954c2ed5e5bba0459239da3d98ffca82ff1ac670340420fb1752103c6d0aec4961262d3281c928da18b932d6ba7454edc6cbd4bcdd4a49e5a36cd32ac68
```

## What can go wrong

- **Using it in the other direction.** Do not use this contract to receive on-chain coins for a Lightning payment (a reverse swap). There the user picks the secret, and could pick one of 33 bytes: valid here, invalid in Lightning. The user would take the on-chain coins and the provider would never be paid. A reverse swap must check that the secret has 32 bytes, which Bithoven 0.1.0 cannot do. [Miniscript's `sha256` fragment](https://bithoven-lang.github.io/bithoven/docs/guides/bithoven-vs-miniscript.md) does.
- **Paying before the deposit is confirmed.** The user could replace the deposit transaction. The provider should wait for confirmations.
- **A refund height that comes too early.** A Lightning payment can stay pending until its own timeout. The refund height must be later than that, with room for the provider's claim to confirm.
- **Copying the example height.** `after 1000000` is only an example. Choose a height for each swap.
