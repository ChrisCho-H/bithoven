# Bitcoin smart contract examples

Complete contracts to copy, change and learn from. Each page shows the source, the script it compiles to, who can spend and exactly what goes in the witness.

The project's [tests](https://github.com/ChrisCho-H/bithoven/blob/main/tests/example_spends.rs) spend every path on these pages with Bitcoin Core's consensus code. They also try spends that must fail: one block too early, a missing signature, the wrong key, the wrong secret.

The keys and secrets in the examples are public, so anyone could take coins sent to them. Replace them first: [how to use your own keys](https://bithoven-lang.github.io/bithoven/docs/guides/spend-a-contract.md#use-your-own-keys).

## Basics

| Contract | What it does | Level | Try it |
|---|---|---|---|
| [Single signature](https://bithoven-lang.github.io/bithoven/docs/contracts/single-signature.md) | One key controls the coins. | beginner | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=singlesig) |
| [Hash lock](https://bithoven-lang.github.io/bithoven/docs/contracts/hash-lock.md) | Alice spends by revealing a secret and signing. | beginner | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=hashlock) |
| [Lock until a block height](https://bithoven-lang.github.io/bithoven/docs/contracts/timelock.md) | Nobody can spend before block 1,050,000. | beginner | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=timelock) |
| [Lock until a date](https://bithoven-lang.github.io/bithoven/docs/contracts/timelock.md) | Nobody can spend before 1 January 2030. | beginner | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=timelock_date) |

## Swaps and payment channels

| Contract | What it does | Level | Try it |
|---|---|---|---|
| [HTLC (hash time-locked contract)](https://bithoven-lang.github.io/bithoven/docs/contracts/htlc.md) | Bob claims with a secret, or Alice is refunded after 1,000 blocks. | intermediate | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=htlc) |
| [Atomic swap](https://bithoven-lang.github.io/bithoven/docs/contracts/atomic-swap.md) | Swap BTC for coins on another chain without trusting the other side. | intermediate | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=atomic_swap) |
| [Submarine swap](https://bithoven-lang.github.io/bithoven/docs/contracts/submarine-swap.md) | Pay a Lightning invoice with on-chain bitcoin. | advanced | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=submarine_swap) |
| [One-way payment channel](https://bithoven-lang.github.io/bithoven/docs/contracts/payment-channel.md) | Pay many times off-chain, settle once, or get a refund after a deadline. | advanced | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=payment_channel) |
| [Lightning delayed output (to_local)](https://bithoven-lang.github.io/bithoven/docs/contracts/lightning-to-local.md) | A node's own balance after it closes a channel alone. | advanced | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=lightning_to_local) |

## Multisig

| Contract | What it does | Level | Try it |
|---|---|---|---|
| [2-of-3 multisig (SegWit)](https://bithoven-lang.github.io/bithoven/docs/contracts/2-of-3-multisig.md) | Any two of three keys can spend. | beginner | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=multisig_2of3) |
| [2-of-3 multisig (taproot)](https://bithoven-lang.github.io/bithoven/docs/contracts/2-of-3-multisig.md) | Any two of three keys can spend, using OP_CHECKSIGADD. | intermediate | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=multisig_2of3_taproot) |
| [2-of-3 multisig (legacy P2SH)](https://bithoven-lang.github.io/bithoven/docs/contracts/2-of-3-multisig.md) | The same 2-of-3 for an old-style address. | beginner | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=multisig_2of3_legacy) |
| [2-of-2 multisig (taproot)](https://bithoven-lang.github.io/bithoven/docs/contracts/2-of-3-multisig.md) | Alice and Bob must both sign. | beginner | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=multisig) |
| [Multisig that relaxes over time](https://bithoven-lang.github.io/bithoven/docs/contracts/decaying-multisig.md) | Three of three keys at first, any two after 90 days. | intermediate | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=decaying_multisig) |
| [Shared fund with two thresholds](https://bithoven-lang.github.io/bithoven/docs/contracts/shared-treasury.md) | Two of three keys after a day, or all three at once. | intermediate | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=multisig_voting) |

## Wallets and inheritance

| Contract | What it does | Level | Try it |
|---|---|---|---|
| [Recovery key (dead man's switch)](https://bithoven-lang.github.io/bithoven/docs/contracts/inheritance.md) | The owner any time, or a recovery key after a year without a move. | intermediate | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=recovery_wallet) |
| [Inheritance in three stages](https://bithoven-lang.github.io/bithoven/docs/contracts/inheritance.md) | Owner, then heir with a secret, then lawyer and auditor. | advanced | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=inheritance) |
| [Taproot wallet with a recovery path](https://bithoven-lang.github.io/bithoven/docs/contracts/inheritance.md) | Everyday spends look like normal payments; recovery waits a year. | advanced | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=taproot_recovery) |
| [Two-factor wallet](https://bithoven-lang.github.io/bithoven/docs/contracts/two-factor-wallet.md) | You and a co-signer, or you alone after 90 days. | intermediate | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=two_factor_wallet) |
| [Vault (unvaulting step)](https://bithoven-lang.github.io/bithoven/docs/contracts/vault.md) | The hot key waits a day; the cold key can step in meanwhile. | advanced | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=vault) |

## Escrow and business

| Contract | What it does | Level | Try it |
|---|---|---|---|
| [2-of-3 escrow with a timeout](https://bithoven-lang.github.io/bithoven/docs/contracts/escrow.md) | Any two of buyer, seller and arbiter, or the buyer alone after 90 days. | intermediate | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=escrow_timeout) |
| [Escrow with an arbiter](https://bithoven-lang.github.io/bithoven/docs/contracts/escrow.md) | Release at any time, arbiter refund after 30 days. | advanced | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=escrow) |
| [Vesting with clawback](https://bithoven-lang.github.io/bithoven/docs/contracts/vesting.md) | The employee from a date, or the company with a trustee at any time. | intermediate | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=vesting) |
| [Business partners with a backup](https://bithoven-lang.github.io/bithoven/docs/contracts/shared-treasury.md) | Both partners, or one partner with their lawyer from a date. | intermediate | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=partnership) |
| [Company treasury in three tiers](https://bithoven-lang.github.io/bithoven/docs/contracts/shared-treasury.md) | Nested if/else: two officers, then one with a recovery key, then the recovery key. | advanced | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=nestedif) |

## Oracles

| Contract | What it does | Level | Try it |
|---|---|---|---|
| [Bet settled by an oracle](https://bithoven-lang.github.io/bithoven/docs/contracts/oracle-bet.md) | The winner claims with a secret the oracle reveals. | advanced | [Open in IDE](https://bithoven-lang.github.io/bithoven/ide/?example=prediction_market) |
