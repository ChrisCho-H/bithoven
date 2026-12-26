---
title: Shared bitcoin treasury: thresholds, backups and tiers
nav: Shared treasury
description: Three bitcoin scripts for money that several people control: two thresholds, partners with a backup lawyer, and a three-tier company treasury.
order: 12
---
A plain multisig has one rule. These three contracts have several: different people, or fewer people, can act as time passes.

## Two thresholds

Any two of three can spend coins that are at least a day old. All three together can spend right away.

{{contract multisig_voting}}

{{spends multisig_voting}}

The delay counts from the deposit. It does not start when someone proposes a payment, so it gives nobody time to object to one. For that, see [vault](page:contracts/vault).

{{script multisig_voting}}

## Partners with a backup

Two partners must both sign. If one is gone, the other can act together with a lawyer from a fixed date. [BIP-65](https://github.com/bitcoin/bips/blob/master/bip-0065.mediawiki) describes this case.

{{contract partnership}}

{{spends partnership}}

`verify checksig(sig_lenny, ...)` makes the lawyer's signature necessary, and the 1-of-2 after it accepts either partner. The lawyer can never act alone.

{{script partnership}}

## Three tiers with nested if

Two officers can always spend. After 90 days one officer needs only the recovery key. After a year the recovery key is enough.

{{contract nestedif}}

{{spends nestedif}}

Each path declares only the flags it reads. The first path never looks at `assisted`, so its declaration does not have it.

{{script nestedif}}

## Common mistakes

- **Treating the delay as a review period.** `older` measures the age of the coins, not of a decision.
- **Forgetting that every coin has its own clock.** Change from a payment is a new coin with a new clock.
- **One declaration for several paths.** Write one per `return`, in the same order:

```bithoven error=DeclarationPathMismatch
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

(officers: bool, sig_ceo: signature)
{
    if officers {
        return checksig(sig_ceo, "02da3810f4ff48f42f4ae17c66c486958a769a7c9ce3b15416d6b5ebd4d0c61f5d");
    } else {
        older 12960;
        return checksig(sig_ceo, "02da3810f4ff48f42f4ae17c66c486958a769a7c9ce3b15416d6b5ebd4d0c61f5d");
    }
}
```
