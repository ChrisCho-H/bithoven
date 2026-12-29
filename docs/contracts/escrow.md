# 2-of-3 bitcoin escrow script with a timeout

A buyer pays into the contract. Buyer and seller release the money together. If they disagree, an arbiter sides with one of them. The arbiter alone can never take the money.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * 2-of-3 escrow with a timeout
 *
 * Any two of buyer, seller and arbiter can move the coins at any time. From 90
 * days (12,960 blocks) after the deposit confirms, the buyer can also take them
 * back alone. That covers an arbiter who disappears, but it does not depend on
 * a dispute: the seller must be paid before then.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: any two of the three.
(two_agree: bool, sig_buyer: signature, sig_seller: signature, sig_arbiter: signature)
// Path 2: the buyer alone, after 90 days.
(two_agree: bool, sig_buyer: signature)
{
    if two_agree {
        return checksig[2,
            (sig_buyer, "038639c7141c3c511b5d99bd0d099980e5a2d7f913feb4e62a725ccf0090b6591a"),
            (sig_seller, "02e229713dc0df521056b53ccebb2a530a6df37cb2937363f9569bd60f1db33053"),
            (sig_arbiter, "02899adace76f64c1468d63c0d16be6c8d84f425b70e3ba6bad08ec441175924c4")
        ];
    } else {
        older 12960;
        return checksig(sig_buyer, "038639c7141c3c511b5d99bd0d099980e5a2d7f913feb4e62a725ccf0090b6591a");
    }
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=escrow_timeout) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/escrow_timeout.bithoven)

## How it works

| Situation | Who signs |
|---|---|
| The goods arrive | Buyer and seller |
| The buyer is right in a dispute | Buyer and arbiter |
| The seller is right in a dispute | Seller and arbiter |
| 90 days have passed, whatever happened | The buyer alone |

The last row is there in case the arbiter disappears, but the script cannot tell why the time has passed. The seller must be paid before the 90 days are over, because after that the buyer can take the money without anyone's agreement. The delay counts from the deposit, so choose it with the delivery time in mind.

## How to spend it

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Buyer and seller | Buyer and seller agree, at any time | nothing special | empty (extra item for `OP_CHECKMULTISIG`), `sig_seller`, `sig_buyer`, `01` (two_agree is true), script | 158 vB |
| Buyer and arbiter | The arbiter sides with the buyer, at any time | nothing special | empty (extra item for `OP_CHECKMULTISIG`), `sig_arbiter`, `sig_buyer`, `01` (two_agree is true), script | 158 vB |
| Seller and arbiter | The arbiter sides with the seller, at any time | nothing special | empty (extra item for `OP_CHECKMULTISIG`), `sig_arbiter`, `sig_seller`, `01` (two_agree is true), script | 158 vB |
| Buyer alone | The buyer, 12,960 blocks after the deposit | version 2, `nSequence` = 12960 | `sig_buyer`, empty (two_agree is false), script | 139 vB |

## Compiled script

Bithoven compiles it to this script (P2WSH, 148 bytes):

```script
OP_IF
    OP_2 <arbiter's key> <seller's key> <buyer's key> OP_3 OP_CHECKMULTISIG
OP_ELSE
    <12960> OP_CHECKSEQUENCEVERIFY OP_DROP
    <buyer's key> OP_CHECKSIG
OP_ENDIF
```

Hex:

```text
63522102899adace76f64c1468d63c0d16be6c8d84f425b70e3ba6bad08ec441175924c42102e229713dc0df521056b53ccebb2a530a6df37cb2937363f9569bd60f1db3305321038639c7141c3c511b5d99bd0d099980e5a2d7f913feb4e62a725ccf0090b6591a53ae6702a032b27521038639c7141c3c511b5d99bd0d099980e5a2d7f913feb4e62a725ccf0090b6591aac68
```

## Variation: a refund that has to wait

In this version the seller and the arbiter can release the money at any time, but a refund through the arbiter is possible only after 30 days. It branches on the signatures instead of a flag.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Escrow with an arbiter
 *
 *   - Buyer and seller together: any time.
 *   - Buyer and arbiter (refund): once the deposit is 30 days old.
 *   - Seller and arbiter (release): any time.
 *
 * The script branches on the signatures themselves instead of a flag. To take
 * the else side of `if checksig(..)`, give an empty item in place of that
 * signature.
 *
 * If the arbiter disappears and the other two disagree, the coins are stuck.
 * escrow_timeout.bithoven avoids that.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: buyer and seller.
(sig_buyer: signature, sig_seller: signature)
// Path 2: buyer and arbiter. sig_seller is empty here.
(sig_buyer: signature, sig_seller: signature, sig_arbiter: signature)
// Path 3: seller and arbiter. sig_buyer is empty here.
(sig_buyer: signature, sig_seller: signature, sig_arbiter: signature)
{
    if checksig(sig_buyer, "038639c7141c3c511b5d99bd0d099980e5a2d7f913feb4e62a725ccf0090b6591a") {
        if checksig(sig_seller, "02e229713dc0df521056b53ccebb2a530a6df37cb2937363f9569bd60f1db33053") {
            return true;
        } else {
            // 4,320 blocks: about 30 days.
            older 4320;
            return checksig(sig_arbiter, "02899adace76f64c1468d63c0d16be6c8d84f425b70e3ba6bad08ec441175924c4");
        }
    } else {
        verify checksig(sig_seller, "02e229713dc0df521056b53ccebb2a530a6df37cb2937363f9569bd60f1db33053");
        return checksig(sig_arbiter, "02899adace76f64c1468d63c0d16be6c8d84f425b70e3ba6bad08ec441175924c4");
    }
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=escrow) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/escrow.bithoven)

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Buyer and seller | Buyer and seller agree, at any time | nothing special | `sig_seller`, `sig_buyer`, script | 167 vB |
| Buyer and arbiter | Refund, 4,320 blocks after the deposit | version 2, `nSequence` = 4320 | `sig_arbiter`, empty (no sig_seller), `sig_buyer`, script | 167 vB |
| Seller and arbiter | Release, at any time | nothing special | `sig_arbiter`, `sig_seller`, empty (no sig_buyer), script | 167 vB |

Bithoven compiles it to this script (P2WSH, 187 bytes):

```script
<buyer's key> OP_CHECKSIG
OP_IF
    <seller's key> OP_CHECKSIG
    OP_IF
        OP_1
    OP_ELSE
        <4320> OP_CHECKSEQUENCEVERIFY OP_DROP
        <arbiter's key> OP_CHECKSIG
    OP_ENDIF
OP_ELSE
    <seller's key> OP_CHECKSIGVERIFY
    <arbiter's key> OP_CHECKSIG
OP_ENDIF
```

Hex:

```text
21038639c7141c3c511b5d99bd0d099980e5a2d7f913feb4e62a725ccf0090b6591aac632102e229713dc0df521056b53ccebb2a530a6df37cb2937363f9569bd60f1db33053ac63516702e010b2752102899adace76f64c1468d63c0d16be6c8d84f425b70e3ba6bad08ec441175924c4ac68672102e229713dc0df521056b53ccebb2a530a6df37cb2937363f9569bd60f1db33053ad2102899adace76f64c1468d63c0d16be6c8d84f425b70e3ba6bad08ec441175924c4ac68
```

There is no path for one person alone, so if the arbiter disappears during a dispute, the money is stuck. The first contract avoids that.

## Common mistakes

- **Trusting the arbiter with too much.** The arbiter cannot steal alone, but can work with one side against the other. Choose someone both sides accept.
- **An arbiter who does not know.** The arbiter needs the script to sign. Give it to them when the deal starts, not when the dispute does.
- **No agreement on the fee.** Both signers must sign the same transaction, including its fee and the arbiter's share. Agree on that in advance.
