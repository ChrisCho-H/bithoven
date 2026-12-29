# "Hello world" in Bitcoin Script: one signature

One key controls the coins. This is the smallest contract that compiles, and a good first one to try.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Single signature
 *
 * One key controls the coins. This is the smallest complete contract. For a
 * plain single-key wallet, use an ordinary address instead: any wallet can
 * spend from it, and the key is all you need to back up.
 *
 * Demo key: its private key is public, so anyone could take coins sent here.
 * Replace it (see example/README.md).
 */

(sig_alice: signature)
{
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=singlesig) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/singlesig.bithoven)

## Line by line

- `pragma bithoven version` and `pragma bithoven target` say which language version you use and which kind of address you want. `segwit` gives a P2WSH address.
- `(sig_alice: signature)` declares what the spender must provide: one signature.
- `return checksig(...)` decides the result. The spend is valid if the signature matches the key.

The public key is part of the contract. The signature is not: whoever spends the coins supplies it.

## How to spend it

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Spend | Alice, at any time | nothing special | `sig_alice`, script | 110 vB |

## Compiled script

Bithoven compiles it to this script (P2WSH, 35 bytes):

```script
<alice's key> OP_CHECKSIG
```

Hex:

```text
2103be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84ac
```

## When to use it

Use it to learn, not as a wallet. A normal address does the same job, any wallet can spend it, and the key is all you need to back up. With a contract you must also keep the script, because the address is only its hash.

Next, add a condition: a [secret](https://bithoven-lang.github.io/bithoven/docs/contracts/hash-lock.md), a [date](https://bithoven-lang.github.io/bithoven/docs/contracts/timelock.md) or a [second key](https://bithoven-lang.github.io/bithoven/docs/contracts/2-of-3-multisig.md).
