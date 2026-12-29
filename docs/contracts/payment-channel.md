# One-way bitcoin payment channel script

A payment channel lets one person pay another many times with only two transactions on the blockchain: one to open it and one to close it. [BIP-65](https://github.com/bitcoin/bips/blob/master/bip-0065.mediawiki) describes this kind.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * One-way payment channel (BIP-65 style)
 *
 * The payer locks coins here, then pays off-chain: each payment is a new
 * version of one transaction that gives the payee a little more, signed by the
 * payer and handed over without broadcasting it. The payee signs and
 * broadcasts the last version before the deadline. After the deadline
 * (2030-01-01) the payer can take back whatever is still here.
 *
 * Payments go in one direction only. Lightning channels add revocation to pay
 * both ways: see lightning_to_local.bithoven.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: payer and payee close the channel, at any time.
(sig_payer: signature, close: bool, sig_payee: signature)
// Path 2: the payer is refunded after the deadline.
(sig_payer: signature, close: bool)
{
    verify checksig(sig_payer, "02df099e4379e8a151f692b677a98e53b476730f0ecbc14c34463dcf1a30be5c56");
    if close {
        return checksig(sig_payee, "03ccfb7e3786292b584cf85af7337159a7b446bd874c1096e6f1fcfa82925b6604");
    } else {
        after 1893456000;
        return true;
    }
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=payment_channel) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/payment_channel.bithoven)

## How it works

1. **Open.** The payer sends coins to the contract.
2. **Pay.** For each payment the payer signs a transaction that splits the coins: a little more for the payee, the rest back to the payer. They send it to the payee privately. Nothing is broadcast.
3. **Close.** The payee adds their signature to the best version and broadcasts it before the deadline.
4. **Refund.** If the payee disappears, the payer takes everything back after the deadline.

The payer cannot cheat by broadcasting an older version, because only the payee can complete one. The payee cannot take more than the last version gives, because the payer signs every amount.

`sig_payer` is checked before the `if` because both paths need it. That is why it comes first in both declarations.

## How to spend it

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Close | The payer and the payee, at any time | nothing special | `sig_payee`, `01` (close is true), `sig_payer`, script | 141 vB |
| Refund | The payer, from 1 January 2030 | `nLockTime` ≥ 1893456000, `nSequence` below `0xffffffff` | empty (close is false), `sig_payer`, script | 122 vB |

## Compiled script

Bithoven compiles it to this script (P2WSH, 81 bytes):

```script
<payer's key> OP_CHECKSIGVERIFY
OP_IF
    <payee's key> OP_CHECKSIG
OP_ELSE
    <1893456000> OP_CHECKLOCKTIMEVERIFY OP_DROP
    OP_1
OP_ENDIF
```

Hex:

```text
2102df099e4379e8a151f692b677a98e53b476730f0ecbc14c34463dcf1a30be5c56ad632103ccfb7e3786292b584cf85af7337159a7b446bd874c1096e6f1fcfa82925b6604ac670480d8db70b1755168
```

## Common mistakes

- **Closing after the deadline.** From then on the payer can take everything. The payee should close days earlier.
- **Paying in both directions.** This channel is only safe when payments grow in one direction. If the payee pays something back, they still hold the older version that gives them more. Lightning solves this by letting a node punish the other for publishing an old version: see [the to_local output](https://bithoven-lang.github.io/bithoven/docs/contracts/lightning-to-local.md).
- **Accepting a payment without checking it.** The payee must verify the payer's signature and the amounts of every version they receive.
