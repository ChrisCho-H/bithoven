# Decaying multisig: 3-of-3 that becomes 2-of-3

All three keys are needed at first. If the coins do not move for 90 days, any two are enough. You get the safety of 3-of-3 without the risk that one lost key locks the money forever.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Multisig that relaxes over time
 *
 * All three keys are needed at first. Once the coins have sat still for 90
 * days (12,960 blocks), any two are enough, so one lost key does not freeze
 * the money.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: all three keys, at any time.
(all_sign: bool, sig_alice: signature, sig_bob: signature, sig_carol: signature)
// Path 2: any two keys, after 90 days.
(all_sign: bool, sig_alice: signature, sig_bob: signature, sig_carol: signature)
{
    if all_sign {
        return checksig[3,
            (sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
            (sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933"),
            (sig_carol, "03a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d")
        ];
    } else {
        older 12960;
        return checksig[2,
            (sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
            (sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933"),
            (sig_carol, "03a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d")
        ];
    }
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=decaying_multisig) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/decaying_multisig.bithoven)

## How it works

`older 12960` counts blocks since the deposit confirmed: about 90 days. Until then only the first path is open.

Each deposit has its own clock. To restart it, all three sign a transaction that sends the coins to the same contract again. Do this well before the 90 days are over if you want to keep the 3-of-3 rule.

## How to spend it

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| All three | Alice, Bob and Carol, at any time | nothing special | empty (extra item for `OP_CHECKMULTISIG`), `sig_carol`, `sig_bob`, `sig_alice`, `01` (all_sign is true), script | 193 vB |
| Two of three | Any two (here Alice and Carol), 12,960 blocks after the deposit | version 2, `nSequence` = 12960 | empty (extra item for `OP_CHECKMULTISIG`), `sig_carol`, `sig_alice`, empty (all_sign is false), script | 175 vB |

Both paths have the same items, so the flag `all_sign` tells the script which rule you are using.

## Compiled script

Bithoven compiles it to this script (P2WSH, 218 bytes):

```script
OP_IF
    OP_3 <carol's key> <bob's key> <alice's key> OP_3 OP_CHECKMULTISIG
OP_ELSE
    <12960> OP_CHECKSEQUENCEVERIFY OP_DROP
    OP_2 <carol's key> <bob's key> <alice's key> OP_3 OP_CHECKMULTISIG
OP_ENDIF
```

Hex:

```text
63532103a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d2102bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d4839332103be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a8453ae6702a032b275522103a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d2102bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d4839332103be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a8453ae68
```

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
