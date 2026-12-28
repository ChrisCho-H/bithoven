---
title: Bitcoin Script if/else: OP_IF and the witness stack
nav: If/else and witness order
description: How OP_IF, OP_ELSE and the witness stack work together: which item goes where, how to pick a branch, and why the order looks upside down.
order: 3
---
`OP_IF` takes the top item of the stack. If it is true the script runs the first branch, otherwise the `OP_ELSE` branch. The person who spends provides that item, so they choose the path.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

// Path 1
(refund: bool, sig_alice: signature)
// Path 2
(refund: bool, preimage: string, sig_bob: signature)
{
    if refund {
        older 144;
        return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
    } else {
        verify sha256(preimage) == "43e9cf915db5d700031cc8f72bd3ac7fb981ed0f955e4a4613f0c087d8557f7f";
        return checksig(sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933");
    }
}
```

compiles to:

```script
OP_IF
    <144> OP_CHECKSEQUENCEVERIFY OP_DROP
    <alice's key> OP_CHECKSIG
OP_ELSE
    OP_SHA256 OP_TOALTSTACK <hash of preimage> OP_FROMALTSTACK OP_SWAP OP_EQUALVERIFY
    <bob's key> OP_CHECKSIG
OP_ENDIF
```

## Which item goes where

A declaration lists the items in the order the script uses them. The script takes items from the top of the stack, so the first one must be on top. The witness lists the stack from the bottom up, so the first declared item goes **last**, just before the script.

For Bob's path:

```text
declared     (refund, preimage, sig_bob)

stack        refund      <- top, used first
             preimage
             sig_bob     <- bottom, used last

witness      [ sig_bob, preimage, refund, script ]
```

In JavaScript:

```js
const TRUE = Buffer.from([1]);
const FALSE = Buffer.alloc(0);

const bobsItems = [FALSE, secret, bobSignature]; // as declared
tx.setWitness(0, [...bobsItems.reverse(), script]);
```

Each path gives only its own items. Alice's refund has two, Bob's claim has three.

## True and false

`true` must be exactly the byte `01`, and `false` must be an empty item. A byte `00` or a number like `02` is refused with `OP_IF/NOTIF argument must be minimal`. If you see that message, check the order first: another item is probably where the flag should be.

## Two ways to branch

**On a flag.** The spender says which path they want, as above. It costs one item of one byte or none.

**On a signature.** The script tries a signature and takes the other path if there is none:

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

(sig_owner: signature)
(sig_owner: signature, sig_recovery: signature)
{
    if checksig(sig_owner, "03538cab7c27fec3a07bd18603a632bc3829c8266c5e2c1baf45d4947412e56982") {
        return true;
    } else {
        older 52560;
        return checksig(sig_recovery, "025bea44e107492a096522beb5345c30d3c77d0d31b773280b67ebb0a75d91407f");
    }
}
```

The owner's spend needs one signature and no flag. For the recovery path, `sig_owner` must be an **empty item**. A wrong signature does not take you to the `else` branch: nodes refuse the transaction.

## More than two paths

There is no `else if`. Put the second `if` inside the `else` block and write one declaration for each `return`, in the same order:

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

(first: bool, sig_a: signature)
(first: bool, second: bool, sig_b: signature)
(first: bool, second: bool, sig_c: signature)
{
    if first {
        return checksig(sig_a, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
    } else {
        if second {
            older 144;
            return checksig(sig_b, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933");
        } else {
            older 1008;
            return checksig(sig_c, "03a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d");
        }
    }
}
```

## What both paths need

Check it once, before the `if`, and put it first in every declaration. This saves a copy of the key in the script:

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

(sig_user: signature, with_service: bool, sig_service: signature)
(sig_user: signature, with_service: bool)
{
    verify checksig(sig_user, "03c6d0aec4961262d3281c928da18b932d6ba7454edc6cbd4bcdd4a49e5a36cd32");
    if with_service {
        return checksig(sig_service, "027235af831cb737eb362d4c4195d9fb22a1dff5413ffd8f849c7557d0d29cf56a");
    } else {
        older 12960;
        return true;
    }
}
```

## Taproot: a branch can be its own script

With taproot you can also put each path into its own script and build a tree. Only the script that is used appears on the blockchain, which is cheaper and more private. Bithoven compiles one script at a time, so compile each path as its own contract and pass all of them to your library as the script tree.
