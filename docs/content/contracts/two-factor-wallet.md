---
title: Two-factor bitcoin wallet with a time-out
nav: Two-factor wallet
description: A 2-of-2 bitcoin wallet with a co-signing service that you can leave: if the service disappears, your key alone works after 90 days. Script and witness.
order: 21
---
Every payment needs your key and a second one, held by a service that checks limits or asks you to confirm. If the service goes away, your key alone works after 90 days.

{{contract two_factor_wallet}}

## How it works

Both paths need your signature, so the contract checks it once, before the `if`. That is also why `sig_user` comes first in both declarations: items used before a branch must be the same in every path below it.

The service can block a payment, but it can never spend on its own. After 90 days it cannot even block.

## How to spend it

{{spends two_factor_wallet}}

## Compiled script

{{script two_factor_wallet}}

## Keep the service in control

After 90 days the second factor is gone for those coins. To keep it, move the coins to the same contract again, signed by you and the service, before the time is up. Each deposit has its own clock.

## Variations

- **Leave at a fixed date.** Replace `older 12960;` with `after 1893456000;` and all deposits open on the same day.
- **A second key of your own.** If you hold both keys, for example on a hardware wallet and on a phone, this is a 2-of-2 that survives the loss of the second key. The first key works alone after 90 days, so make it the one that is harder to steal, and keep a backup of it: without it the coins are lost.

## Common mistakes

- **Making the delay too short.** A thief who has your key only has to wait. The delay must be longer than you need to notice and move the coins with the service's help.
- **Testing only the happy path.** Try the path without the service on regtest, or with a small amount, before you rely on it.
