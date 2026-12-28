---
title: 2-of-3 bitcoin escrow script with a timeout
nav: Escrow
description: Escrow bitcoin between buyer and seller with an arbiter who can never take the money alone. Complete 2-of-3 script with a timeout, and every way to spend it.
order: 30
---
A buyer pays into the contract. Buyer and seller release the money together. If they disagree, an arbiter sides with one of them. The arbiter alone can never take the money.

{{contract escrow_timeout}}

## How it works

| Situation | Who signs |
|---|---|
| The goods arrive | Buyer and seller |
| The buyer is right in a dispute | Buyer and arbiter |
| The seller is right in a dispute | Seller and arbiter |
| 90 days have passed, whatever happened | The buyer alone |

The last row is there in case the arbiter disappears, but the script cannot tell why the time has passed. The seller must be paid before the 90 days are over, because after that the buyer can take the money without anyone's agreement. The delay counts from the deposit, so choose it with the delivery time in mind.

## How to spend it

{{spends escrow_timeout}}

## Compiled script

{{script escrow_timeout}}

## Variation: a refund that has to wait

In this version the seller and the arbiter can release the money at any time, but a refund through the arbiter is possible only after 30 days. It branches on the signatures instead of a flag.

{{contract escrow}}

{{spends escrow}}

{{script escrow}}

There is no path for one person alone, so if the arbiter disappears during a dispute, the money is stuck. The first contract avoids that.

## Common mistakes

- **Trusting the arbiter with too much.** The arbiter cannot steal alone, but can work with one side against the other. Choose someone both sides accept.
- **An arbiter who does not know.** The arbiter needs the script to sign. Give it to them when the deal starts, not when the dispute does.
- **No agreement on the fee.** Both signers must sign the same transaction, including its fee and the arbiter's share. Agree on that in advance.
