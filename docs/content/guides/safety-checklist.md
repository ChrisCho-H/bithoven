---
title: Before you use real bitcoin: limits and checklist
nav: Limits and checklist
description: What the Bithoven compiler checks, what it does not, and a checklist to go through before a contract holds real bitcoin.
order: 8
---
A mistake in a Bitcoin contract cannot be fixed after the coins arrive. Bithoven is in beta and has not been independently audited. Go through this list before you send money.

## Checklist

1. **Replace every key and hash.** The ones in the examples are public.
2. **Check the hashes.** 64 hex digits for SHA-256, 40 for HASH160, no `0x`.
3. **Check the timelocks.** `older` counts blocks since the deposit. `after` is a height below 500,000,000 or a time in seconds. Never put a height and a time in the same path.
4. **Ask who can spend after each timelock.** Every earlier path is still open then.
5. **Read the compiled script.** The [cheat sheet](page:guides/script-cheat-sheet) explains each part.
6. **Spend every path on regtest.** [This program](page:guides/spend-a-contract) is a start. Then try what must fail: one block early, the wrong key, no secret.
7. **Save the script** and the source with the address, in more than one place. Without the script nobody can spend, not even with all keys.
8. **Send a small amount first,** and spend it.
9. **Let someone else read the contract.** The source is short on purpose.
10. **Plan the fees.** Spending a contract costs more than a normal payment, and a path with a deadline may need a higher fee on a busy day.

## What the compiler checks

- Every path that can succeed needs at least one valid signature.
- Every declared item is used once, in the right order for the stack.
- Every path ends with a result, and there is no code that can never run.
- Types match, and keys are valid for the target.
- Numbers, strings and timelocks are in range.
- At least one path can succeed.

## What it does not check

- **A height and a time in one path.** `after 900000; after 1893456000;` compiles and can never be spent.
- **The value of a hash.** `"0x..."`, a missing digit or the hash of the wrong thing compiles, and the coins are stuck.
- **The length of a secret.** Any matching secret up to 520 bytes is accepted. Bithoven 0.1.0 cannot require 32 bytes. See [atomic swap](page:contracts/atomic-swap#what-can-go-wrong).
- **Size limits.** Keep a SegWit script below 3,600 bytes and 201 opcodes, and a legacy one below 520 bytes.
- **The version in `pragma bithoven version`.** It is a note for readers and is not enforced.
- **Whether the rules are what you meant.** A contract can be valid and still pay the wrong person.

## What is missing in 0.1.0

- Relative timelocks in units of time. `older` counts only blocks.
- More than one taproot script at a time. Compile each one and build the tree with your library.
- Help with signing. The compiler gives you the script, and your code builds the transaction.
- Conditions on amounts or destinations. Bitcoin Script itself cannot check them.

## Report a problem

Open an issue at [github.com/ChrisCho-H/bithoven](https://github.com/ChrisCho-H/bithoven/issues) with the source and the compiler version. If it could put coins at risk, do not include keys that hold money.
