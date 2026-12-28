---
title: Bithoven compiler errors and how to fix them
nav: Compiler errors
description: Every error the Bithoven compiler reports, with a contract that causes it, the exact message and the fix.
order: 5
---
The compiler names the line, the column and the kind of error. This page has a small contract for each kind, the message it gives and what to do.

## NoSigRequired

Some path can be spent without a signature, so other people could take the coins.

```bithoven error=NoSigRequired
pragma bithoven version 0.1.0;
pragma bithoven target segwit;
(early: bool, sig_alice: signature)
(early: bool)
{
    if early {
        return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
    } else {
        older 1000;
        return true;
    }
}
```

**Fix:** add a `checksig` to the path that the message names. Here, `[if@line6=false]` is the `else` branch.

If the message says `too complex to verify`, the cause is different: the path has more than 20 checks besides its signatures. Use fewer.

## UselessSig

A signature is checked, but the spend can succeed without a valid one.

```bithoven error=UselessSig
pragma bithoven version 0.1.0;
pragma bithoven target segwit;
(sig_alice: signature)
{
    return !checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

**Fix:** use `verify checksig(...)` or `return checksig(...)`. Do not negate it with `!`, and use `||` only between two signature checks.

## DeclarationPathMismatch

The number of declarations is not the number of paths, or the declarations disagree about the items before a branch.

```bithoven error=DeclarationPathMismatch
pragma bithoven version 0.1.0;
pragma bithoven target segwit;
(refund: bool, sig: signature)
{
    if refund {
        older 144;
        return checksig(sig, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
    } else {
        return checksig(sig, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933");
    }
}
```

**Fix:** write one declaration per `return`, in the same order, even if two are identical.

## InvalidConsumptionOrder

An item is used before one that is declared earlier. The script takes items from the top of the stack, so the declaration must follow the code.

```bithoven error=InvalidConsumptionOrder
pragma bithoven version 0.1.0;
pragma bithoven target segwit;
(sig_alice: signature, preimage: string)
{
    verify sha256(preimage) == "b17c6a50cd9058afec0fa7b70ca70f205e6f9fe8526cf6846c4f691e9956c09b";
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

**Fix:** declare `(preimage: string, sig_alice: signature)`.

## UnusedVariable

A declared item is never used on its path. It would stay on the stack and make the spend invalid.

```bithoven error=UnusedVariable
pragma bithoven version 0.1.0;
pragma bithoven target segwit;
(sig_alice: signature, amount: number)
{
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

**Fix:** remove it from this declaration. Each path lists only what it uses.

## VariableConsumed

An item is used twice. Using an item removes it from the stack.

```bithoven error=VariableConsumed
pragma bithoven version 0.1.0;
pragma bithoven target segwit;
(preimage: string, sig_alice: signature)
{
    verify len(preimage) == 32;
    verify sha256(preimage) == "b17c6a50cd9058afec0fa7b70ca70f205e6f9fe8526cf6846c4f691e9956c09b";
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

**Fix:** use each item once. Checking the length and the hash of the same secret is not possible in version 0.1.0. See [atomic swap](page:contracts/atomic-swap#what-can-go-wrong) for how to stay safe without it.

## NoReturn

A path ends without a `return`. Often an `if` has no `else`.

```bithoven error=NoReturn
pragma bithoven version 0.1.0;
pragma bithoven target segwit;
(refund: bool, sig: signature)
{
    if refund {
        older 144;
        return checksig(sig, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
    }
}
```

**Fix:** give every `if` an `else`, and end every path with `return`.

## UnreachableCode

There is a statement after an `if`/`else` or after a `return`.

```bithoven error=UnreachableCode
pragma bithoven version 0.1.0;
pragma bithoven target segwit;
(fast: bool, sig: signature)
(fast: bool, sig: signature)
{
    if fast {
        older 144;
    } else {
        older 1008;
    }
    return checksig(sig, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

**Fix:** move what both paths need before the `if`, or repeat it inside both branches.

## DeadPath

No path can succeed. Coins sent to this contract would be lost.

```bithoven error=DeadPath
pragma bithoven version 0.1.0;
pragma bithoven target segwit;
(sig_alice: signature)
{
    verify 1 == 2;
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

**Fix:** remove the contradiction. The compiler does not find every one: a [height and a time in the same path](page:guides/timelocks#common-mistakes) also makes coins unspendable, without this error.

## MalformedPubkey

A key has the wrong format for the target.

```bithoven error=MalformedPubkey
pragma bithoven version 0.1.0;
pragma bithoven target taproot;
(sig_alice: signature)
{
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

**Fix:** use 33 bytes starting with `02` or `03` for `segwit` and `legacy`, and 32 bytes for `taproot`. To turn the first into the second, remove the first two hex digits. Do not write `0x`.

## TypeMismatch

A value has the wrong type, for example a key that comes from the witness. The key must be fixed in the contract, or the spender could choose their own.

```bithoven error=TypeMismatch
pragma bithoven version 0.1.0;
pragma bithoven target segwit;
(sig: signature, key: string)
{
    return checksig(sig, key);
}
```

**Fix:** write the key as a literal.

## InvalidOperation

An operator does not fit its values, or a multisig asks for more signatures than it has keys.

```bithoven error=InvalidOperation
pragma bithoven version 0.1.0;
pragma bithoven target segwit;
(fast: bool, sig_alice: signature)
{
    verify fast == 1;
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

**Fix:** compare values of the same type. A `bool` needs no comparison: write `verify fast;`.

## IntegerOverflow

A number or a timelock is out of range, or a string in the source is longer than 520 bytes.

```bithoven error=IntegerOverflow
pragma bithoven version 0.1.0;
pragma bithoven target segwit;
(sig_alice: signature)
{
    older 100000;
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

**Fix:** `older` goes up to 65,535 blocks. For longer waits use `after` with a height or a date.

## UndefinedVariable

A name is not in this path's declaration.

```bithoven error=UndefinedVariable
pragma bithoven version 0.1.0;
pragma bithoven target segwit;
(sig_alice: signature)
{
    return checksig(sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933");
}
```

**Fix:** correct the spelling or add the item. If a contract has several paths, check that the declarations are in the order of the `return`s.

## DuplicateVariable

The same name appears twice in one declaration.

```bithoven error=DuplicateVariable
pragma bithoven version 0.1.0;
pragma bithoven target segwit;
(sig: signature, sig: signature)
{
    return checksig(sig, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

**Fix:** give each item its own name. The same name may appear in different declarations.

## ParseError

The text is not valid Bithoven. The message points to where reading stopped, and often quotes the whole statement.

```bithoven error=ParseError
pragma bithoven version 0.1.0;
pragma bithoven target segwit;
(sig_alice: signature)
{
    older(144);
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

**Fix:** write `older 144;`. Other common causes:

- `else if`. Put the second `if` inside the `else` block.
- A missing semicolon, a trailing comma, or single quotes around text.
- The two `pragma` lines missing or in the wrong order. The version comes first.
- `*` or `/`. Bitcoin Script has no multiplication or division.
