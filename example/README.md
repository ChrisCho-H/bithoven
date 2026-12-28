# Bithoven Examples

Complete contracts, with programs that fund and spend them. The [contract library](https://bithoven-lang.github.io/bithoven/docs/contracts/) explains each one: the compiled script, who can spend, and what goes in the witness.

`cargo test --test example_spends` spends every path of every contract with Bitcoin Core's consensus code. It also checks that attempts that are early, unsigned or have the wrong secret fail.

## ⚠️ The keys and secrets are public

They are here so that anyone can repeat the spends. Each private key is the SHA-256 of `bithoven demo key: <name>` and each secret is the SHA-256 of `bithoven demo secret: <name>`. **Anyone can take coins that you send to these contracts.** Before you use one:

- Replace every public key. `segwit` and `legacy` take 33 bytes in hex, starting with `02` or `03`. `taproot` takes the same key without its first byte.
- Replace every hash. Make a secret of 32 random bytes and hash those bytes in the same way as the contract does. Write the hash in hex without `0x`.

[Fill in your own values from code](https://bithoven-lang.github.io/bithoven/docs/guides/spend-a-contract/#use-your-own-keys), then go through [limits and checklist](https://bithoven-lang.github.io/bithoven/docs/guides/safety-checklist/).

## 🎓 Learning path

1. **One rule:** `singlesig` → `hashlock` → `timelock`
2. **Two paths:** `htlc`, a secret or a refund. `recovery_wallet`, one key now or another key in a year.
3. **Several people:** `multisig_2of3` → `escrow_timeout` → `two_factor_wallet`
4. **Three paths or more:** `inheritance` → `nestedif` → `prediction_market`
5. **Protocols:** `atomic_swap` → `submarine_swap` → `payment_channel` → `lightning_to_local`

## ▶️ Spend one yourself

[`nodejs/`](./nodejs) has two programs that compile a contract, fund it and spend it on a local Bitcoin Core node. [The guide](https://bithoven-lang.github.io/bithoven/docs/guides/spend-a-contract/) explains them.

## What a contract cannot do

These are limits of Bitcoin Script, not of Bithoven:

- **See amounts or destinations.** A contract decides who can spend and when. Whoever can spend chooses where the coins go.
- **Close a path at a date.** Timelocks only open paths. After a refund opens, the other path still works.
- **Remember.** A delay counts from the moment the coins arrive, not from a request to withdraw.

Splits, limits and fixed destinations need transactions that everyone signs in advance.

## Adding an example

1. Write `<id>.bithoven`. Start with a comment that says who can spend and when.
2. Describe it in [`examples.json`](./examples.json): title, summary, category, and one entry per spending path with its witness.
3. Run `cargo test --test example_spends`. It fails if a path has no entry, or if Bitcoin Core refuses a spend.
4. Show it on a page in [`docs/content/contracts/`](../docs/content/contracts) and run `npm run build` in `docs/`.

The web IDE and the docs read the same files, so there is nothing to copy.
