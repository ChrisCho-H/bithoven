---
title: Bitcoin bet settled by an oracle
nav: Oracle bet
description: Two people bet bitcoin on an outcome and an oracle settles it by revealing a secret. Taproot script, witness for every outcome, and who must be trusted.
order: 40
---
Bitcoin Script cannot look up a score or a price. An oracle can bring the answer by revealing a secret: one secret for each outcome, with the hashes fixed in advance.

{{contract prediction_market}}

## How it works

1. The oracle makes two random 32-byte secrets, A and B, and publishes their hashes.
2. Alice and Bob build the contract with the hashes and pay into it together, in one transaction.
3. After the event the oracle publishes the secret for the outcome that happened.
4. The winner takes the money with that secret and their own signature.
5. If the oracle stays silent, Alice and Bob can sign together after 30 days and split the money.

## Who has to be trusted

Both people trust the oracle completely:

- It can reveal the wrong secret.
- It can reveal both secrets. Then the first confirmed transaction wins.
- It can stay silent. Then Alice and Bob have to agree on a split.

The oracle cannot take the money, because every path needs Alice's or Bob's signature. To depend less on one oracle, ask for secrets from two, and require both.

## How to spend it

{{spends prediction_market}}

A path that skips a secret still needs an item for it. Give an empty one.

## Compiled script

{{script prediction_market}}

## Common mistakes

- **Paying in one after the other.** The first to pay is at risk if the second never does. Build one transaction with inputs from both and sign it together.
- **An event later than the delays.** Both delays count from the deposit. If the event is in three weeks, 1,008 blocks (a week) is too short to protect against an early reveal, and the 30 days leave little time to settle. Choose them for your event.
- **Alice's or Bob's key as the taproot internal key.** Its owner could take everything at any time, without the oracle. Use [the key that has no known private key](page:guides/spend-a-contract#taproot).
- **Reusing the oracle's hashes.** Once a secret is public it settles every contract that uses it.
