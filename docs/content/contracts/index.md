---
title: Bitcoin smart contract examples
nav: Contracts
description: Complete Bitcoin contracts with the compiled script and the exact witness for every spending path, tested with Bitcoin Core's consensus code.
order: 0
---
Complete contracts to copy, change and learn from. Each page shows the source, the script it compiles to, who can spend and exactly what goes in the witness.

The project's [tests](https://github.com/ChrisCho-H/bithoven/blob/main/tests/example_spends.rs) spend every path on these pages with Bitcoin Core's consensus code. They also try spends that must fail: one block too early, a missing signature, the wrong key, the wrong secret.

The keys and secrets in the examples are public, so anyone could take coins sent to them. Replace them first: [how to use your own keys](page:guides/spend-a-contract#use-your-own-keys).

{{library}}
