# Bitcoin vault script: what works without covenants

A vault makes theft slow. Withdrawals wait a day, and during that day a key kept offline can cancel them. Bitcoin Script can do part of this. The rest needs a transaction signed in advance.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Vault: the unvaulting step
 *
 * Coins that arrive here wait a day (144 blocks) before the hot key can move
 * them. During that day the cold key can take them back.
 *
 * The clock starts when the coins arrive, not when someone tries to withdraw.
 * If you deposit straight into this contract, the hot key alone can spend
 * after the first day, and nothing warns you. For a delay on every withdrawal,
 * keep the coins elsewhere under the cold key and send them here with a
 * transaction signed in advance: that transaction is the withdrawal request,
 * and this contract is the waiting room.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: the hot key, after a day.
(withdraw: bool, sig_hot: signature)
// Path 2: the cold key, at any time.
(withdraw: bool, sig_cold: signature)
{
    if withdraw {
        older 144;
        return checksig(sig_hot, "03fe72d65cdb3c1ed2e7bec441b734f1e0ec5361aa5c36d4daf8b530905aed58fc");
    } else {
        return checksig(sig_cold, "03c24bcb36771b0684a28f604fe8b7b43586dc46cfa1c3095fc77812256f10ab5d");
    }
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=vault) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/vault.bithoven)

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

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Withdraw | The hot key, 144 blocks after the coins arrive | version 2, `nSequence` = 144 | `sig_hot`, `01` (withdraw is true), script | 122 vB |
| Take back | The cold key, at any time | nothing special | `sig_cold`, empty (withdraw is false), script | 121 vB |

## Compiled script

Bithoven compiles it to this script (P2WSH, 78 bytes):

```script
OP_IF
    <144> OP_CHECKSEQUENCEVERIFY OP_DROP
    <hot's key> OP_CHECKSIG
OP_ELSE
    <cold's key> OP_CHECKSIG
OP_ENDIF
```

Hex:

```text
63029000b2752103fe72d65cdb3c1ed2e7bec441b734f1e0ec5361aa5c36d4daf8b530905aed58fcac672103c24bcb36771b0684a28f604fe8b7b43586dc46cfa1c3095fc77812256f10ab5dac68
```

## Common mistakes

- **Using the contract as a savings address.** See above: after one day it is an ordinary hot wallet.
- **Keeping the two keys together.** The cold key must be somewhere the thief of the hot key cannot reach.
- **A delay shorter than your weekend.** Choose the longest time you could be away from your alarms.

## A simpler choice

If you want two people or two devices to approve every payment, a [2-of-3 multisig](https://bithoven-lang.github.io/bithoven/docs/contracts/2-of-3-multisig.md) or a [two-factor wallet](https://bithoven-lang.github.io/bithoven/docs/contracts/two-factor-wallet.md) is easier to run than a vault.
