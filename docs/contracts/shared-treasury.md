# Shared bitcoin treasury: thresholds, backups and tiers

A plain multisig has one rule. These three contracts have several: different people, or fewer people, can act as time passes.

## Two thresholds

Any two of three can spend coins that are at least a day old. All three together can spend right away.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Shared fund: two of three after a day, or all three at once
 *
 * Any two of the three parties can spend coins that have been here for at
 * least a day (144 blocks). All three together can spend at any time.
 *
 * The day counts from the deposit, not from the vote. It gives the third party
 * time to notice new coins, not time to object to a payment.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: any two, once the coins are a day old.
(two_approve: bool, sig_a: signature, sig_b: signature, sig_c: signature)
// Path 2: all three, at any time.
(two_approve: bool, sig_a: signature, sig_b: signature, sig_c: signature)
{
    if two_approve {
        older 144;
        return checksig[2,
            (sig_a, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
            (sig_b, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933"),
            (sig_c, "03a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d")
        ];
    } else {
        return checksig[3,
            (sig_a, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
            (sig_b, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933"),
            (sig_c, "03a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d")
        ];
    }
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=multisig_voting) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/multisig_voting.bithoven)

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Two of three | Any two (here Alice and Bob), 144 blocks after the deposit | version 2, `nSequence` = 144 | empty (extra item for `OP_CHECKMULTISIG`), `sig_b`, `sig_a`, `01` (two_approve is true), script | 175 vB |
| All three | All three, at any time | nothing special | empty (extra item for `OP_CHECKMULTISIG`), `sig_c`, `sig_b`, `sig_a`, empty (two_approve is false), script | 193 vB |

The delay counts from the deposit. It does not start when someone proposes a payment, so it gives nobody time to object to one. For that, see [vault](https://bithoven-lang.github.io/bithoven/docs/contracts/vault.md).

Bithoven compiles it to this script (P2WSH, 218 bytes):

```script
OP_IF
    <144> OP_CHECKSEQUENCEVERIFY OP_DROP
    OP_2 <c's key> <b's key> <a's key> OP_3 OP_CHECKMULTISIG
OP_ELSE
    OP_3 <c's key> <b's key> <a's key> OP_3 OP_CHECKMULTISIG
OP_ENDIF
```

Hex:

```text
63029000b275522103a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d2102bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d4839332103be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a8453ae67532103a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d2102bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d4839332103be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a8453ae68
```

## Partners with a backup

Two partners must both sign. From a fixed date, either of them can also act together with a lawyer, in case the other one is gone. [BIP-65](https://github.com/bitcoin/bips/blob/master/bip-0065.mediawiki) describes this case.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Business partners with a lawyer as backup (the escrow example from BIP-65)
 *
 * Alice and Bob run a business and must both sign. From 2030-01-01 either of
 * them can also spend together with their lawyer, Lenny, in case the other one
 * is gone. The script cannot check that. Lenny can never spend alone.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: Alice and Bob, at any time.
(both_partners: bool, sig_alice: signature, sig_bob: signature)
// Path 2: Lenny and one partner, from 2030-01-01.
(both_partners: bool, sig_lenny: signature, sig_alice: signature, sig_bob: signature)
{
    if both_partners {
        return checksig[2,
            (sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
            (sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933")
        ];
    } else {
        after 1893456000;
        verify checksig(sig_lenny, "020c429e6f7617c46adddd05ab2191e183f64e8d5ed471cb9f539f30b4ced45170");
        return checksig[1,
            (sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
            (sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933")
        ];
    }
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=partnership) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/partnership.bithoven)

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Both partners | Alice and Bob, at any time | nothing special | empty (extra item for `OP_CHECKMULTISIG`), `sig_bob`, `sig_alice`, `01` (both_partners is true), script | 167 vB |
| Lenny and Alice | Lenny and either partner (here Alice), from 1 January 2030 | `nLockTime` ≥ 1893456000, `nSequence` below `0xffffffff` | empty (extra item for `OP_CHECKMULTISIG`), `sig_alice`, `sig_lenny`, empty (both_partners is false), script | 167 vB |

`verify checksig(sig_lenny, ...)` makes the lawyer's signature necessary, and the 1-of-2 after it accepts either partner. The lawyer can never act alone.

The script cannot tell whether a partner is really gone. From that date, the lawyer and one partner can move the money even if the other partner objects, so choose the lawyer and the date with care.

Bithoven compiles it to this script (P2WSH, 187 bytes):

```script
OP_IF
    OP_2 <bob's key> <alice's key> OP_2 OP_CHECKMULTISIG
OP_ELSE
    <1893456000> OP_CHECKLOCKTIMEVERIFY OP_DROP
    <lenny's key> OP_CHECKSIGVERIFY
    OP_1 <bob's key> <alice's key> OP_2 OP_CHECKMULTISIG
OP_ENDIF
```

Hex:

```text
63522102bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d4839332103be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a8452ae670480d8db70b17521020c429e6f7617c46adddd05ab2191e183f64e8d5ed471cb9f539f30b4ced45170ad512102bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d4839332103be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a8452ae68
```

## Three tiers with nested if

Two officers can always spend. After 90 days one officer and the recovery key are enough. After a year the recovery key alone is enough.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Nested if/else: a company treasury in three tiers
 *
 *   - Two officers together: any time.
 *   - One officer with the recovery key: after 90 days without a move.
 *   - The recovery key alone: after about a year without a move.
 *
 * Two conditionals give three paths, so there are three declarations, in the
 * order the returns appear below. Each path lists only the flags it reads.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: both officers.
(officers: bool, sig_ceo: signature, sig_cfo: signature)
// Path 2: one officer and the recovery key, after 90 days.
(officers: bool, assisted: bool, sig_recovery: signature, sig_ceo: signature, sig_cfo: signature)
// Path 3: the recovery key alone, after a year.
(officers: bool, assisted: bool, sig_recovery: signature)
{
    if officers {
        return checksig[2,
            (sig_ceo, "02da3810f4ff48f42f4ae17c66c486958a769a7c9ce3b15416d6b5ebd4d0c61f5d"),
            (sig_cfo, "037313415fda585570023bdff3ccc1466f420e4c0264c897f8e6791ba6a63c0094")
        ];
    } else {
        if assisted {
            older 12960;
            verify checksig(sig_recovery, "025bea44e107492a096522beb5345c30d3c77d0d31b773280b67ebb0a75d91407f");
            return checksig[1,
                (sig_ceo, "02da3810f4ff48f42f4ae17c66c486958a769a7c9ce3b15416d6b5ebd4d0c61f5d"),
                (sig_cfo, "037313415fda585570023bdff3ccc1466f420e4c0264c897f8e6791ba6a63c0094")
            ];
        } else {
            older 52560;
            return checksig(sig_recovery, "025bea44e107492a096522beb5345c30d3c77d0d31b773280b67ebb0a75d91407f");
        }
    }
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=nestedif) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/nestedif.bithoven)

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Two officers | CEO and CFO, at any time | nothing special | empty (extra item for `OP_CHECKMULTISIG`), `sig_cfo`, `sig_ceo`, `01` (officers is true), script | 178 vB |
| One officer and recovery key | Either officer (here the CFO) with the recovery key, after 12,960 blocks | version 2, `nSequence` = 12960 | empty (extra item for `OP_CHECKMULTISIG`), `sig_cfo`, `sig_recovery`, `01` (assisted is true), empty (officers is false), script | 178 vB |
| Recovery key alone | The recovery key, after 52,560 blocks | version 2, `nSequence` = 52560 | `sig_recovery`, empty (assisted is false), empty (officers is false), script | 159 vB |

Each path declares only the flags it reads. The first path never looks at `assisted`, so its declaration does not have it.

Bithoven compiles it to this script (P2WSH, 229 bytes):

```script
OP_IF
    OP_2 <cfo's key> <ceo's key> OP_2 OP_CHECKMULTISIG
OP_ELSE
    OP_IF
        <12960> OP_CHECKSEQUENCEVERIFY OP_DROP
        <recovery's key> OP_CHECKSIGVERIFY
        OP_1 <cfo's key> <ceo's key> OP_2 OP_CHECKMULTISIG
    OP_ELSE
        <52560> OP_CHECKSEQUENCEVERIFY OP_DROP
        <recovery's key> OP_CHECKSIG
    OP_ENDIF
OP_ENDIF
```

Hex:

```text
635221037313415fda585570023bdff3ccc1466f420e4c0264c897f8e6791ba6a63c00942102da3810f4ff48f42f4ae17c66c486958a769a7c9ce3b15416d6b5ebd4d0c61f5d52ae676302a032b27521025bea44e107492a096522beb5345c30d3c77d0d31b773280b67ebb0a75d91407fad5121037313415fda585570023bdff3ccc1466f420e4c0264c897f8e6791ba6a63c00942102da3810f4ff48f42f4ae17c66c486958a769a7c9ce3b15416d6b5ebd4d0c61f5d52ae670350cd00b27521025bea44e107492a096522beb5345c30d3c77d0d31b773280b67ebb0a75d91407fac6868
```

## Common mistakes

- **Treating the delay as a review period.** `older` measures the age of the coins, not of a decision.
- **Forgetting that every coin has its own clock.** Change from a payment is a new coin with a new clock.
- **One declaration for several paths.** Write one per `return`, in the same order:

```bithoven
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

```text
Error at line 4:18: DeclarationPathMismatch("contract has 2 terminating spending paths but 1 stack declaration(s) were provided; each path needs exactly one declaration.")
```
