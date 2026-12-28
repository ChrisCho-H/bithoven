---
title: Lock bitcoin until a date or block height
nav: Lock until a date
description: Bitcoin timelock contract with OP_CHECKLOCKTIMEVERIFY. Lock coins until a date or a block height, with the exact nLockTime and nSequence to spend.
order: 3
---
Coins sent to this contract cannot move before a date that you choose, not even with the right key.

{{contract timelock_date}}

To lock until a block height instead, use a smaller number:

{{contract timelock}}

`after` reads any number of 500,000,000 or more as a time in seconds, and anything smaller as a block height.

## How to get the number for a date

```js
Date.UTC(2030, 0, 1) / 1000 // 1893456000 (months count from 0)
```

```bash
date -u -d "2030-01-01" +%s                                             # Linux
date -u -j -f "%Y-%m-%d %H:%M:%S" "2030-01-01 00:00:00" +%s              # macOS
```

[The timelock guide](page:guides/timelocks) has a table of dates and block counts.

## How to spend it

Until a date:

{{spends timelock_date}}

Until a block height:

{{spends timelock}}

Two details decide when the network accepts the transaction:

- With a height `N`, the first block that can include it is `N + 1`.
- With a time, the network compares it with the median time of the last 11 blocks, which runs about an hour behind the clock.

If you send it earlier, Bitcoin Core answers `non-final`. If `nLockTime` or `nSequence` is not set, it answers `Locktime requirement not satisfied`.

## Compiled script

Until a date:

{{script timelock_date}}

Until a block height:

{{script timelock}}

## Variation: a waiting period instead of a date

`older` counts blocks from the one that confirmed the deposit, so every deposit has its own clock. This one waits about 30 days:

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

(sig_alice: signature)
{
    older 4320;
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

## Common mistakes

- **Milliseconds.** `Date.now()` in JavaScript gives milliseconds. Bitcoin uses seconds. The compiler stops you:

```bithoven error=IntegerOverflow
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

(sig_alice: signature)
{
    after 1893456000000;
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

- **A lock you cannot undo.** There is no early exit. If you may need one, add a second path, for example [two keys at any time or one key after a date](page:contracts/two-factor-wallet).
- **Expecting the coins to move by themselves.** The date makes a spend possible. Someone still has to make it.
- **Losing the script.** You need it to spend, years later. Keep it next to the key.
