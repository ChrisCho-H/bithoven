---
title: Bitcoin hash lock script example
nav: Hash lock
description: Lock bitcoin with a hash so that spending reveals a secret. Full contract, compiled script, witness, and how to create the hash correctly.
order: 2
---
A hash lock releases coins to whoever reveals the secret behind a hash. In a safe contract that person must also sign.

{{contract hashlock}}

## Why the signature is needed

The secret becomes public as soon as the spending transaction is broadcast. Without a signature, anyone who sees it could copy the secret into their own transaction and take the coins. Bithoven refuses to compile that:

```bithoven error=NoSigRequired
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

(preimage: string)
{
    return sha256(preimage) == "cae32b004f79ae832634d117c21271a1561d87fcfb709cafc6ea73f9f86463fb";
}
```

## How to create the hash

Use 32 random bytes, and hash the bytes, not their hex text.

```js
import { createHash, randomBytes } from "node:crypto";

const sha256 = (data) => createHash("sha256").update(data).digest();
const secret = randomBytes(32);
console.log("secret (keep private):", secret.toString("hex"));
console.log("hash for the contract:", sha256(sha256(secret)).toString("hex"));
```

The number of `sha256` calls must match the contract. You have three common choices:

| In the contract | Hash size | Opcode |
|---|---|---|
| `sha256(preimage)` | 32 bytes | `OP_SHA256` |
| `sha256(sha256(preimage))` | 32 bytes | `OP_HASH256` |
| `ripemd160(sha256(preimage))` | 20 bytes | `OP_HASH160` |

Pick the one that the other side of your protocol uses. Lightning payment hashes are a single `sha256`.

## How to spend it

{{spends hashlock}}

## Compiled script

{{script hashlock}}

## Common mistakes

- **A `0x` prefix on the hash.** `"0x..."` is read as text, so no secret will ever match. Write the hex digits alone: 64 for SHA-256, 40 for HASH160.
- **A secret people can guess.** The hash of a word or a date can be found by trying them all. Use 32 random bytes.
- **No way out.** If the secret is lost, so are the coins. An [HTLC](page:contracts/htlc) adds a refund after a timeout.
- **Relying on the length.** This contract accepts any matching secret up to 520 bytes, although nodes relay only up to 80. That matters when the same secret must also work on another network: see [atomic swaps](page:contracts/atomic-swap#what-can-go-wrong).
