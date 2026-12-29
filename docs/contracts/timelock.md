# Lock bitcoin until a date or block height

Coins sent to this contract cannot move before a date that you choose, not even with the right key.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Lock coins until a date
 *
 * `after` reads a number of 500,000,000 or more as a Unix timestamp in
 * seconds. 1893456000 is 2030-01-01 00:00:00 UTC. The network compares it with
 * the median time of the last 11 blocks, which runs about an hour behind the
 * clock.
 *
 * Demo key: its private key is public, so anyone could take coins sent here.
 * Replace it (see example/README.md).
 */

(sig_alice: signature)
{
    after 1893456000;
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=timelock_date) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/timelock_date.bithoven)

To lock until a block height instead, use a smaller number:

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Lock coins until a block height
 *
 * Nobody, Alice included, can spend before block 1,050,000: the fifth halving,
 * expected in 2028. `after` compiles to OP_CHECKLOCKTIMEVERIFY.
 *
 * Demo key: its private key is public, so anyone could take coins sent here.
 * Replace it (see example/README.md).
 */

(sig_alice: signature)
{
    after 1050000;
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=timelock) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/timelock.bithoven)

`after` reads any number of 500,000,000 or more as a time in seconds, and anything smaller as a block height.

## How to get the number for a date

```js
Date.UTC(2030, 0, 1) / 1000 // 1893456000 (months count from 0)
```

```bash
date -u -d "2030-01-01" +%s                                             # Linux
date -u -j -f "%Y-%m-%d %H:%M:%S" "2030-01-01 00:00:00" +%s              # macOS
```

[The timelock guide](https://bithoven-lang.github.io/bithoven/docs/guides/timelocks.md) has a table of dates and block counts.

## How to spend it

Until a date:

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Spend | Alice, from 1 January 2030 | `nLockTime` ≥ 1893456000, `nSequence` below `0xffffffff` | `sig_alice`, script | 112 vB |

Until a block height:

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Spend | Alice, from block 1,050,000 | `nLockTime` ≥ 1050000, `nSequence` below `0xffffffff` | `sig_alice`, script | 112 vB |

Two details decide when the network accepts the transaction:

- With a height `N`, the first block that can include it is `N + 1`.
- With a time, the network compares it with the median time of the last 11 blocks, which runs about an hour behind the clock.

If you send it earlier, Bitcoin Core answers `non-final`. If `nLockTime` or `nSequence` is not set, it answers `Locktime requirement not satisfied`.

## Compiled script

Until a date:

Bithoven compiles it to this script (P2WSH, 42 bytes):

```script
<1893456000> OP_CHECKLOCKTIMEVERIFY OP_DROP
<alice's key> OP_CHECKSIG
```

Hex:

```text
0480d8db70b1752103be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84ac
```

Until a block height:

Bithoven compiles it to this script (P2WSH, 41 bytes):

```script
<1050000> OP_CHECKLOCKTIMEVERIFY OP_DROP
<alice's key> OP_CHECKSIG
```

Hex:

```text
03900510b1752103be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84ac
```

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

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

(sig_alice: signature)
{
    after 1893456000000;
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

```text
Error at line 6:5: IntegerOverflow("Locktime must be a 32-bit unsigned integer (0-4294967295), but got: 1893456000000.")
```

- **A lock you cannot undo.** There is no early exit. If you may need one, add a second path, for example [two keys at any time or one key after a date](https://bithoven-lang.github.io/bithoven/docs/contracts/two-factor-wallet.md).
- **Expecting the coins to move by themselves.** The date makes a spend possible. Someone still has to make it.
- **Losing the script.** You need it to spend, years later. Keep it next to the key.
