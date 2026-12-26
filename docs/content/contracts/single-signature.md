---
title: "Hello world" in Bitcoin Script: one signature
nav: Single signature
description: The smallest complete Bitcoin contract. One key controls the coins. Source, compiled script and witness, explained line by line.
order: 1
---
One key controls the coins. This is the smallest contract that compiles, and a good first one to try.

{{contract singlesig}}

## Line by line

- `pragma bithoven version` and `pragma bithoven target` say which language version you use and which kind of address you want. `segwit` gives a P2WSH address.
- `(sig_alice: signature)` declares what the spender must provide: one signature.
- `return checksig(...)` decides the result. The spend is valid if the signature matches the key.

The public key is part of the contract. The signature is not: whoever spends the coins supplies it.

## How to spend it

{{spends singlesig}}

## Compiled script

{{script singlesig}}

## When to use it

Use it to learn, not as a wallet. A normal address does the same job, any wallet can spend it, and the key is all you need to back up. With a contract you must also keep the script, because the address is only its hash.

Next, add a condition: a [secret](page:contracts/hash-lock), a [date](page:contracts/timelock) or a [second key](page:contracts/2-of-3-multisig).
