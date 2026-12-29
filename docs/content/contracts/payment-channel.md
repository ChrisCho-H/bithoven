---
title: One-way bitcoin payment channel script
nav: Payment channel
description: A simple bitcoin payment channel in the style of BIP-65. Pay many times off-chain, settle once, with a refund after a deadline. Full script and witness.
order: 7
---
A payment channel lets one person pay another many times with only two transactions on the blockchain: one to open it and one to close it. [BIP-65](https://github.com/bitcoin/bips/blob/master/bip-0065.mediawiki) describes this kind.

{{contract payment_channel}}

## How it works

1. **Open.** The payer sends coins to the contract.
2. **Pay.** For each payment the payer signs a transaction that splits the coins: a little more for the payee, the rest back to the payer. They send it to the payee privately. Nothing is broadcast.
3. **Close.** The payee adds their signature to the best version and broadcasts it before the deadline.
4. **Refund.** If the payee disappears, the payer takes everything back after the deadline.

The payer cannot cheat by broadcasting an older version, because only the payee can complete one. The payee cannot take more than the last version gives, because the payer signs every amount.

`sig_payer` is checked before the `if` because both paths need it. That is why it comes first in both declarations.

## How to spend it

{{spends payment_channel}}

## Compiled script

{{script payment_channel}}

## Common mistakes

- **Closing after the deadline.** From then on the payer can take everything. The payee should close days earlier.
- **Paying in both directions.** This channel is only safe when payments grow in one direction. If the payee pays something back, they still hold the older version that gives them more. Lightning solves this by letting a node punish the other for publishing an old version: see [the to_local output](page:contracts/lightning-to-local).
- **Accepting a payment without checking it.** The payee must verify the payer's signature and the amounts of every version they receive.
