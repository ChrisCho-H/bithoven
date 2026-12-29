# Bitcoin timelocks: CLTV, CSV, nLockTime and nSequence

Bitcoin has two kinds of timelock in scripts. One waits for a fixed date or block height. The other waits until the coins have reached a certain age.

| | `after` | `older` |
|---|---|---|
| Opens | At a fixed block height or time | A number of blocks after the deposit confirms |
| Opcode | `OP_CHECKLOCKTIMEVERIFY` (CLTV, [BIP-65](https://github.com/bitcoin/bips/blob/master/bip-0065.mediawiki)) | `OP_CHECKSEQUENCEVERIFY` (CSV, [BIP-112](https://github.com/bitcoin/bips/blob/master/bip-0112.mediawiki)) |
| Range | Height below 500,000,000, or Unix time up to 4,294,967,295 (year 2106) | 0 to 65,535 blocks, about 15 months |
| Several deposits | All open together | Each has its own clock |
| The spender sets | `nLockTime` to at least the number, and `nSequence` below `0xffffffff` | `nSequence` to the number, and version 2 |
| Too early | `non-final` | `non-BIP68-final` |
| Good for | [Dates](https://bithoven-lang.github.io/bithoven/docs/contracts/timelock.md), [vesting](https://bithoven-lang.github.io/bithoven/docs/contracts/vesting.md), swap deadlines | [Inheritance](https://bithoven-lang.github.io/bithoven/docs/contracts/inheritance.md), [vaults](https://bithoven-lang.github.io/bithoven/docs/contracts/vault.md), refund windows |

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

// Alice can spend from 2030-01-01, but only coins that are at least a day old.
(sig_alice: signature)
{
    after 1893456000;
    older 144;
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

## A timelock never closes a path

This surprises most people. `after` and `older` say when a path **opens**. Nothing in Bitcoin Script says when one ends. So this is impossible:

> Bob can claim the coins until 1 January.

This is what you can write:

> Bob can claim the coins at any time. From 1 January, Alice can take them too.

After the date both can spend, and the first confirmed transaction wins. Bob should claim well before it. See [HTLC](https://bithoven-lang.github.io/bithoven/docs/contracts/htlc.md) for the full contract.

## How many blocks to wait

A block comes every ten minutes on average.

| `older` | About |
|---|---|
| 6 | 1 hour |
| 144 | 1 day |
| 1008 | 1 week |
| 4320 | 30 days |
| 12960 | 90 days |
| 26280 | 6 months |
| 52560 | 1 year |
| 65535 | 15 months, the maximum |

## Dates as Unix time

| 1 January, 00:00 UTC | `after` |
|---|---|
| 2027 | 1798761600 |
| 2028 | 1830297600 |
| 2029 | 1861920000 |
| 2030 | 1893456000 |
| 2031 | 1924992000 |
| 2035 | 2051222400 |
| 2040 | 2208988800 |

For any other date, in JavaScript: `Date.UTC(2030, 5, 15) / 1000` is 15 June 2030. Months count from 0.

## Exactly when it opens

| Contract | First block that can include the spend |
|---|---|
| `older N`, coins confirmed in block `H` | `H + N` |
| `after N` with a height | `N + 1` |
| `after N` with a time | The first block after the median time of the last 11 blocks passes `N`, about an hour later than the clock ([BIP-113](https://github.com/bitcoin/bips/blob/master/bip-0113.mediawiki)) |

## Common mistakes

- **A height and a time in the same path.** `nLockTime` is either one or the other, so a path with both can never be spent. Bithoven 0.1.0 does not warn you:

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

// Do not use this: nobody can ever spend these coins.
(sig_alice: signature)
{
    after 900000;
    after 1893456000;
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
}
```

- **Setting `nLockTime` but leaving `nSequence` at `0xffffffff`.** That value turns `nLockTime` off. Use `0xfffffffd`, which also allows you to raise the fee.
- **Transaction version 1 with `older`.** Relative timelocks work only from version 2 ([BIP-68](https://github.com/bitcoin/bips/blob/master/bip-0068.mediawiki)).
- **Counting `older` from the wrong event.** It counts from the block that confirmed the deposit, not from when you created the contract, and not from when somebody asked for a withdrawal.
- **Two `older` in one path.** They do not add up. The larger one decides.

## Questions

### Can I remove a timelock later?

No. Only a path without one can spend earlier. If you may need an exit, write that path into the contract, for example [two keys at any time or one key later](https://bithoven-lang.github.io/bithoven/docs/contracts/two-factor-wallet.md).

### Can `older` count time instead of blocks?

Bitcoin allows relative locks in units of 512 seconds. Bithoven 0.1.0 supports only blocks.
