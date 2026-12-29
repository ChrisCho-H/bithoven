---
title: Bitcoin vault script: what works without covenants
nav: Vault
description: A bitcoin vault with a one-day delay and a cold key that can take the coins back. What the script protects, what it cannot do, and how to set it up.
order: 22
---
A vault makes theft slow. Withdrawals wait a day, and during that day a key kept offline can cancel them. Bitcoin Script can do part of this. The rest needs a transaction signed in advance.

{{contract vault}}

## What this contract does and does not do

The clock starts when coins **arrive**. It does not start when someone tries to withdraw. So if you store coins directly in this contract, the hot key alone can take them after the first day, and nothing warns you.

Bitcoin Script cannot see where coins are going or notice that a withdrawal has started. Opcodes that could, such as OP_CHECKTEMPLATEVERIFY ([BIP-119](https://github.com/bitcoin/bips/blob/master/bip-0119.mediawiki)) and OP_CAT ([BIP-347](https://github.com/bitcoin/bips/blob/master/bip-0347.mediawiki)), are proposals and not active on Bitcoin (December 2026).

## How to build a working vault

Use this contract as a waiting room, not as storage:

1. Keep the coins at an address that only the **cold key** controls.
2. With the cold key, sign a transaction in advance that sends a fixed amount from storage to this contract. Give the signed transaction to the hot device, and put the cold key away.
3. To withdraw, the hot device broadcasts it. The coins arrive here and the one-day clock starts.
4. After a day, the hot key can send them on.
5. If you did not start that withdrawal, use the cold key to take the coins back within the day.

A thief with the hot key can start a withdrawal, but cannot finish one before you can react.

This needs three things from you: someone or something must watch the chain every day, the cold key must be reachable within a day, and the prepared transaction needs a way to raise its fee later, for example a small extra output for child-pays-for-parent.

## How to spend it

{{spends vault}}

## Compiled script

{{script vault}}

## Common mistakes

- **Using the contract as a savings address.** See above: after one day it is an ordinary hot wallet.
- **Keeping the two keys together.** The cold key must be somewhere the thief of the hot key cannot reach.
- **A delay shorter than your weekend.** Choose the longest time you could be away from your alarms.

## A simpler choice

If you want two people or two devices to approve every payment, a [2-of-3 multisig](page:contracts/2-of-3-multisig) or a [two-factor wallet](page:contracts/two-factor-wallet) is easier to run than a vault.
