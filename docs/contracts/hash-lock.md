# Bitcoin hash lock script example

A hash lock releases coins to whoever reveals the secret behind a hash. In a safe contract that person must also sign.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Hash lock
 *
 * Alice can spend only by revealing a secret that matches the hash. The
 * signature is needed too: once the secret appears in a transaction, everyone
 * can read it, but only Alice can sign.
 *
 * If the secret is lost, the coins are lost. htlc.bithoven adds a refund.
 *
 * Demo key and hash: the private key and the secret are public, so anyone
 * could take coins sent here. Replace both (see example/README.md).
 */

(preimage: string, sig_alice: signature)
{
    verify sha256(sha256(preimage)) == "cae32b004f79ae832634d117c21271a1561d87fcfb709cafc6ea73f9f86463fb";
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=hashlock) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/hashlock.bithoven)

## Why the signature is needed

The secret becomes public as soon as the spending transaction is broadcast. Without a signature, anyone who sees it could copy the secret into their own transaction and take the coins. Bithoven refuses to compile that:

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

(preimage: string)
{
    return sha256(preimage) == "b17c6a50cd9058afec0fa7b70ca70f205e6f9fe8526cf6846c4f691e9956c09b";
}
```

```text
Error at line 6:5: NoSigRequired("No signature check gates the top-level path: the return at line 6:5 can succeed without any signature.")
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

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Reveal | Alice, with the secret | nothing special | `sig_alice`, `preimage` (the secret), script | 128 vB |

## Compiled script

Bithoven compiles it to this script (P2WSH, 73 bytes):

```script
OP_HASH256 OP_TOALTSTACK <hash of preimage> OP_FROMALTSTACK OP_SWAP OP_EQUALVERIFY
<alice's key> OP_CHECKSIG
```

Hex:

```text
aa6b20cae32b004f79ae832634d117c21271a1561d87fcfb709cafc6ea73f9f86463fb6c7c882103be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84ac
```

## Common mistakes

- **A `0x` prefix on the hash.** `"0x..."` is read as text, so no secret will ever match. Write the hex digits alone: 64 for SHA-256, 40 for HASH160.
- **A secret people can guess.** The hash of a word or a date can be found by trying them all. Use 32 random bytes.
- **No way out.** If the secret is lost, so are the coins. An [HTLC](https://bithoven-lang.github.io/bithoven/docs/contracts/htlc.md) adds a refund after a timeout.
- **Relying on the length.** This contract accepts any matching secret up to 520 bytes, although nodes relay only up to 80. That matters when the same secret must also work on another network: see [atomic swaps](https://bithoven-lang.github.io/bithoven/docs/contracts/atomic-swap.md#what-can-go-wrong).
