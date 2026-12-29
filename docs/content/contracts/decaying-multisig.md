---
title: Decaying multisig: 3-of-3 that becomes 2-of-3
nav: Decaying multisig
description: A bitcoin multisig that needs three keys at first and two after 90 days, so a lost key does not freeze the coins. Script, witness and reset.
order: 11
---
All three keys are needed at first. If the coins do not move for 90 days, any two are enough. You get the safety of 3-of-3 without the risk that one lost key locks the money forever.

{{contract decaying_multisig}}

## How it works

`older 12960` counts blocks since the deposit confirmed: about 90 days. Until then only the first path is open.

Each deposit has its own clock. To restart it, all three sign a transaction that sends the coins to the same contract again. Do this well before the 90 days are over if you want to keep the 3-of-3 rule.

## How to spend it

{{spends decaying_multisig}}

Both paths have the same items, so the flag `all_sign` tells the script which rule you are using.

## Compiled script

{{script decaying_multisig}}

## Variation: down to one key

Here two people both sign at first. After 90 days either of them is enough, and after a year so is a backup key that is kept in a safe place. Two `if`s make three paths, so there are three declarations:

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

(all_sign: bool, sig_alice: signature, sig_bob: signature)
(all_sign: bool, one_signs: bool, sig_alice: signature, sig_bob: signature)
(all_sign: bool, one_signs: bool, sig_backup: signature)
{
    if all_sign {
        return checksig[2,
            (sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
            (sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933")
        ];
    } else {
        if one_signs {
            older 12960; // 90 days: either of them alone
            return checksig[1,
                (sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
                (sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933")
            ];
        } else {
            older 52560; // one year: the backup key
            return checksig(sig_backup, "025bea44e107492a096522beb5345c30d3c77d0d31b773280b67ebb0a75d91407f");
        }
    }
}
```

## Common mistakes

- **Forgetting to restart the clock.** After 90 days the coins are protected by two keys, not three. Put the date in a calendar.
- **A delay above 65,535 blocks.** That is the limit for `older`, about 15 months.
- **Expecting one clock for everything.** Ten deposits have ten clocks.
