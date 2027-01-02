# Bithoven 🎼

**Formal Safety for Expressive Bitcoin Smart Contracts**

[Web IDE](https://bithoven-lang.github.io/bithoven/ide/) · [Contract library](https://bithoven-lang.github.io/bithoven/docs/contracts/) · [Developer guide](https://bithoven-lang.github.io/bithoven/docs/) · [Language reference](https://bithoven-lang.github.io/bithoven/docs/guides/language-reference/) · [Use it with AI](https://bithoven-lang.github.io/bithoven/docs/guides/ai-assistants/)

Bithoven is a high-level, imperative language for Bitcoin smart contracts. It compiles to native Bitcoin Script for `legacy` (P2SH), `segwit` (P2WSH) and `taproot` (P2TR) outputs. You write readable contracts with `if`/`else`, named and typed witness inputs, and built-in timelock and signature primitives, instead of juggling a stack by hand.

What sets Bithoven apart is the analysis behind the syntax. Before emitting a single opcode, the compiler rejects any contract that could reach an undefined state, break a consensus encoding rule, consume a witness item other than exactly once and in stack order, leave a path without an explicit `return`, or let a path succeed without a valid signature. It also rejects any contract it can prove no witness could ever redeem.

## ⚡ Key Features

- **Imperative syntax:** `if`/`else`, `verify` and `return` instead of mental stack juggling.
- **Typed witness inputs:** each spending path declares its witness items by name and type (`number`, `bool`, `string`, `signature`).
- **Signature necessity on every path:** a path-sensitive analyzer proves that no spending path can succeed without a valid signature, whatever form the check takes.
- **Strict types and consensus-checked literals:** no arithmetic on strings or on `checksig` results; numbers, byte strings, locktimes and public keys are range- and encoding-checked at compile time.
- **Linear witness consumption:** every declared item is consumed exactly once, in stack order, on every path.
- **Targeted compilation:** one source compiles for `legacy`, `segwit` or `taproot`; multisig becomes `OP_CHECKMULTISIG` or `OP_CHECKSIGADD` as the target requires.
- **Formally specified, tested against Bitcoin Core:** type soundness and a refinement theorem tie the source to the emitted script, and the compiler is differentially tested against `libbitcoinconsensus`.
- **Low overhead:** on standard Miniscript policies, emitted scripts are within a median of one byte of `rust-miniscript`.

## 🆕 What's New in v0.1.0

v0.1.0 is a major revision of the analyzer and back end, accompanying the [paper](https://arxiv.org/abs/2601.01436).

- **Path-sensitive signature necessity.** In 0.0.x, a declaration only had to contain a `signature` item, and only the literal shape `!checksig(..)` was flagged. v0.1.0 decides, for every path, whether it can succeed while every `checksig` fails. Rewrites that 0.0.x compiled into anyone-can-spend scripts, such as `checksig(..) == false`, `checksig(..) || flag` or an inverted `if checksig(..)`, are now rejected. `!!checksig(..)`, which 0.0.x wrongly rejected, now compiles.
- **Dead-contract detection.** A contract whose every path is provably unsatisfiable is rejected with `DeadPath` instead of compiling to an unspendable output.
- **Enforced well-formedness.** Every `if` needs an `else`, there is exactly one stack declaration per spending path, and paths that split at a branch must agree on the witness items consumed before it.
- **Per-path liveness.** Witness consumption is tracked per spending path, so two branches may reuse a name such as `sig`; 0.0.x rejected this with `VariableConsumed`.
- **Stricter types and literals.** `verify`, `return` and `if` operands must be `bool`; byte strings are capped at the 520-byte push limit; key literals must use the target's encoding.
- **Back-end fixes.** Equality over arithmetic compiles to `OP_NUMEQUAL`, so an overflowing sum can no longer compare equal byte-wise, and long byte-string literals that could crash the 0.0.x compiler now compile.
- **Reproducible evaluation.** Differential validation against Bitcoin Core, mutation analysis, the BSHunter taxonomy benchmark and a false-positive corpus ship with the repository (see [`tests/README.md`](./tests/README.md)).

> **Upgrading from 0.0.x?** Contracts that relied on the looser rules may stop compiling. Give every `if` an `else` (`NoReturn`), write exactly one declaration per spending path (`DeclarationPathMismatch`), and use 32-byte x-only keys under `taproot` or 33-byte compressed keys under `legacy`/`segwit` (`MalformedPubkey`).

## 🚀 Quick Start

- **Try it in the browser:** https://bithoven-lang.github.io/bithoven/ide/
- **Copy a tested contract:** https://bithoven-lang.github.io/bithoven/docs/contracts/
- **Fund and spend one on your own computer:** https://bithoven-lang.github.io/bithoven/docs/guides/spend-a-contract/

Bithoven is in beta and has not been independently audited. Read [limits and checklist](https://bithoven-lang.github.io/bithoven/docs/guides/safety-checklist/) before you use real bitcoin.

### Installation

```bash
# For CLI user
cargo install bithoven
# For rust user
cargo add bithoven
# For js user
npm install bithoven
```

### Writing Your First Contract

Bithoven contracts are defined with a `.bithoven` extension. Below is an implementation of a standard **Hashed Time-Locked Contract (HTLC)**, demonstrating how Bithoven simplifies conditional spending paths.

**`htlc.bithoven`**

```solidity
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Stack input declarations: one per spending path, in the order the
 * paths' returns appear below. Each lists its items in the order the path
 * consumes them, so the first item (here the branch condition) is the top
 * of the witness stack.
 */
(condition: bool, sig_alice: signature)
(condition: bool, preimage: string, sig_bob: signature)

{
    // If 'condition' is true, we enter the Refund Path (Alice)
    if condition {
        // Enforce relative timelock of 1000 blocks
        older 1000;

        // If timelock is satisfied, Alice can spend with her signature
        return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");

    } else {
        // Redeem Path (Bob)
        // Bob must reveal the secret preimage that hashes to the expected value
        verify sha256(sha256(preimage)) == "c8d0543b82e2e9abab47e07687f5f74bb2e989081c113bc3739c63742a98e666";

        // If hash matches, Bob can spend with his signature
        return checksig(sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933");
    }
}
```

These are demo values: the private keys and the secret behind them are published, so anyone could take coins sent to this contract. [Use your own](https://bithoven-lang.github.io/bithoven/docs/guides/spend-a-contract/#use-your-own-keys) first. [The HTLC page](https://bithoven-lang.github.io/bithoven/docs/contracts/htlc/) shows the witness for each path.

## 🛠 Compilation

When compiled, Bithoven translates the high-level imperative logic into the equivalent Bitcoin Script opcodes, handling the control flow and stack management automatically.

**Command:**

```bash
bithoven compile htlc.bithoven --format asm
```

Without `--format`, the CLI writes the ASM, hex and bytes to `htlc.bithoven.json`; `--format hex` and `--format json` print to stdout instead.

**Generated Bitcoin Script (ASM, formatted for readability):**

```text
OP_IF
    <1000> OP_CHECKSEQUENCEVERIFY OP_DROP
    <pubkey_alice> OP_CHECKSIG
OP_ELSE
    OP_HASH256 OP_TOALTSTACK <hash_digest> OP_FROMALTSTACK OP_SWAP OP_EQUALVERIFY
    <pubkey_bob> OP_CHECKSIG
OP_ENDIF
```

## 🛡️ What the Compiler Rejects

Every check runs at compile time, and each rejection comes with a diagnostic pointing at the offending line. This contract looks signature-gated, but its only path succeeds exactly when the signature check *fails*:

```solidity
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

(sig_alice: signature)
{
    return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84") == false;
}
```

```text
Error at line 6:5: UselessSig("A checksig is present on the top-level path but it does not gate the spend: the return at line 6:5 can succeed without a valid signature.")
```

The signature-necessity check reasons about what each path computes, not about how it is spelled, so equivalent rewrites get the same verdict:

| Contract body (`..` elides the signature and key) | Verdict |
|---|---|
| `return !checksig(..);` | ❌ `UselessSig` |
| `return checksig(..) == false;` or `!= true;` | ❌ `UselessSig` |
| `return checksig(..) \|\| flag;` | ❌ `UselessSig` |
| `if checksig(..) { return false; } else { return true; }` | ❌ `UselessSig` |
| `if flag { return true; } else { return checksig(..); }` | ❌ `NoSigRequired` |
| `verify false; return checksig(..);` | ❌ `DeadPath` |
| `return checksig(..) == true;` or `return !!checksig(..);` | ✅ compiles |

Beyond signatures, the analyzer covers these defect classes. Raw Bitcoin Script has no types or named variables, so most of them otherwise surface only after funds are locked:

| Class | Rejected at compile time | Diagnostic |
|---|---|---|
| Type safety | Arithmetic on a string or a `checksig` result, comparing a number to a string, a non-`bool` condition | `InvalidOperation` |
| Key safety | A public key supplied by the spender (`uncertain-sig`) | `TypeMismatch` |
| | A key literal off secp256k1 or in the wrong encoding for the target (`impossible-key`) | `MalformedPubkey` |
| Consensus literals | A number outside the 32-bit script range, a byte string over 520 bytes, `older` above 65,535, `after` above 4,294,967,295 | `IntegerOverflow` |
| Liveness & scope | An undeclared, unused or reused witness item, or one consumed out of stack order | `UndefinedVariable`, `UnusedVariable`, `VariableConsumed`, `InvalidConsumptionOrder` |
| Control flow | A path with no `return`, an `if` with no `else`, code after a `return` | `NoReturn`, `UnreachableCode` |
| | Stack declarations that do not match the spending paths | `DeclarationPathMismatch` |
| Semantic security | A path that succeeds without a valid signature (`unbound-txid`, `useless-sig`) | `NoSigRequired`, `UselessSig` |
| | A contract that provably no witness can satisfy (`never-true`) | `DeadPath` |

Names in parentheses are defect classes from BSHunter (Zheng et al., ICSE 2023), a study of defective scripts deployed on Bitcoin.

## 📖 Contract Library

Complete contracts to copy and change. Each page shows the compiled script, who can spend, and the exact witness for every path. [`tests/example_spends.rs`](https://github.com/ChrisCho-H/bithoven/blob/main/tests/example_spends.rs) spends every path with Bitcoin Core's consensus code, and checks that attempts that are early, unsigned or have the wrong secret fail.

| | Contracts |
|---|---|
| **Basics** | [Single signature](https://bithoven-lang.github.io/bithoven/docs/contracts/single-signature/) · [Hash lock](https://bithoven-lang.github.io/bithoven/docs/contracts/hash-lock/) · [Lock until a date](https://bithoven-lang.github.io/bithoven/docs/contracts/timelock/) |
| **Swaps and payment channels** | [HTLC](https://bithoven-lang.github.io/bithoven/docs/contracts/htlc/) · [Atomic swap](https://bithoven-lang.github.io/bithoven/docs/contracts/atomic-swap/) · [Submarine swap](https://bithoven-lang.github.io/bithoven/docs/contracts/submarine-swap/) · [Payment channel](https://bithoven-lang.github.io/bithoven/docs/contracts/payment-channel/) · [Lightning to_local](https://bithoven-lang.github.io/bithoven/docs/contracts/lightning-to-local/) |
| **Multisig** | [2-of-3 multisig](https://bithoven-lang.github.io/bithoven/docs/contracts/2-of-3-multisig/) (SegWit, taproot, legacy) · [Decaying multisig](https://bithoven-lang.github.io/bithoven/docs/contracts/decaying-multisig/) · [Shared treasury](https://bithoven-lang.github.io/bithoven/docs/contracts/shared-treasury/) |
| **Wallets and inheritance** | [Inheritance and recovery](https://bithoven-lang.github.io/bithoven/docs/contracts/inheritance/) · [Two-factor wallet](https://bithoven-lang.github.io/bithoven/docs/contracts/two-factor-wallet/) · [Vault](https://bithoven-lang.github.io/bithoven/docs/contracts/vault/) |
| **Escrow and business** | [Escrow](https://bithoven-lang.github.io/bithoven/docs/contracts/escrow/) · [Vesting](https://bithoven-lang.github.io/bithoven/docs/contracts/vesting/) |
| **Oracles** | [Bet settled by an oracle](https://bithoven-lang.github.io/bithoven/docs/contracts/oracle-bet/) |

The sources are in [`example/`](https://github.com/ChrisCho-H/bithoven/tree/main/example), with [Node.js programs](https://github.com/ChrisCho-H/bithoven/tree/main/example/nodejs) that fund and spend them on a local node.

## 🤖 Use It with AI Assistants

AI models have seen little Bithoven, so give them the language reference first. Claude Code, Codex, Cursor and other agents that support skills can install it, together with a script that compiles what they write:

```bash
npx skills add ChrisCho-H/bithoven
```

For a chat assistant, share or paste the [language reference as Markdown](https://bithoven-lang.github.io/bithoven/docs/guides/language-reference.md). [More about AI assistants](https://bithoven-lang.github.io/bithoven/docs/guides/ai-assistants/), with a prompt to copy and how to check the result. All docs in one file: [llms-full.txt](https://bithoven-lang.github.io/bithoven/docs/llms-full.txt).

## 📚 Documentation

The full guide is at https://bithoven-lang.github.io/bithoven/docs/. Short answers to common questions:

- [Timelocks: CLTV, CSV, nLockTime and nSequence](https://bithoven-lang.github.io/bithoven/docs/guides/timelocks/)
- [If/else and the order of the witness](https://bithoven-lang.github.io/bithoven/docs/guides/if-else-and-witness/)
- [What Bitcoin Core's error messages mean](https://bithoven-lang.github.io/bithoven/docs/guides/broadcast-errors/), such as `non-BIP68-final`
- [Every compiler error with its fix](https://bithoven-lang.github.io/bithoven/docs/guides/compiler-errors/)
- [Bitcoin Script cheat sheet](https://bithoven-lang.github.io/bithoven/docs/guides/script-cheat-sheet/)
- [Bithoven, Miniscript or Script by hand?](https://bithoven-lang.github.io/bithoven/docs/guides/bithoven-vs-miniscript/)

### Program Structure

- Two pragmas: `pragma bithoven version <x.y.z>;` and `pragma bithoven target legacy|segwit|taproot;`.
- One stack declaration per spending path, in the order the paths' `return`s appear in the source (the `if` side before the `else` side).
- Within a declaration, items are listed in the order the path consumes them: the first item is the top of the witness stack, so a branch condition comes first here and last in the witness. Paths that split at a branch declare the items consumed before it identically.
- Every `if` has an `else`, an `if`/`else` is the last statement of its block, and every path ends in `return`.

### Primitives

- `older <n>`: Enforces a relative timelock in blocks (`OP_CHECKSEQUENCEVERIFY`), `0 ≤ n ≤ 65,535`.
- `after <n>`: Enforces an absolute timelock (`OP_CHECKLOCKTIMEVERIFY`), `0 ≤ n ≤ 4,294,967,295`. Below 500,000,000 it is a block height, from there on a Unix time in seconds.
- `checksig(sig, "<pubkey>")`: Validates a signature against a public-key literal.
- `checksig[m, (sig_1, "<pubkey_1>"), ..., (sig_n, "<pubkey_n>")]`: m-of-n multisig.
- `verify <expr>`: Fails the script unless the boolean expression is true.
- `return <expr>`: Ends the path; the spend succeeds when the boolean expression is true.
- `sha256(x)`, `ripemd160(x)`: Hashes; `sha256(sha256(x))` compiles to `OP_HASH256` and `ripemd160(sha256(x))` to `OP_HASH160`.
- `len(s)`: Byte length of a string.

### Types

- `bool`: Boolean values (`true`, `false`).
- `number`: 32-bit signed script integers.
- `string`: Hex or ASCII byte strings, at most 520 bytes.
- `signature`: ECDSA or Schnorr signatures, supplied by the witness.

Public keys are not a declarable type. They must be string literals, and the compiler checks that each one is a point on secp256k1 in the target's encoding: 33-byte compressed under `legacy`/`segwit`, 32-byte x-only under `taproot`.

## 🔬 Formal Guarantees & Evaluation

The [paper](https://arxiv.org/abs/2601.01436) gives Bithoven a formal syntax, big-step operational semantics and type system, and states two guarantees separately:

- **Safety (type soundness):** an accepted program never reaches an undefined state of Bithoven's abstract machine (Progress and Preservation).
- **Security (refinement and signature necessity):** if the emitted script succeeds on chain, the source program succeeds on a well-typed witness that agrees on every `checksig` outcome. Since no accepted path can succeed with every `checksig` false, some `checksig` must have returned true on chain.

The refinement theorem rests on an explicit trusted base, chiefly that Bitcoin Core implements the modeled fragment of Script. That assumption is tested rather than taken on faith:

| Evaluation (paper §VI) | Result |
|---|---|
| Differential validation against Bitcoin Core | 814 accepted programs, 32,560 executions, **0** accepted by consensus but rejected by the semantics |
| Mutation analysis of the harness | 11 of 11 injected compiler faults detected |
| BSHunter defect taxonomy (383,544 defective outputs) | 5 of 6 classes prevented at compile time; the 6th (`simple-key`, a weak private key) is invisible to any analysis of the contract |
| Standard Miniscript policies | 17 of 17 signature-gated contracts accepted, 0 false positives |
| Script size vs. `rust-miniscript` | Median **+1 byte** (range −1 to +8, 2 byte-identical) |
| Compile time | Median 0.147 ms per accepted contract (Apple M3 Pro) |

Each figure can be reproduced with `cargo test` and `cargo bench`; [`tests/README.md`](./tests/README.md) maps every table to its command.

**Scope.** Script-level resource limits (201 opcodes, 10,000-byte scripts, 1,000 stack items, 20 keys per multisig) are not enforced, so a very large contract or multisig can compile to an unspendable script. A path can also never be spent if it has both a block height and a time in `after`, or a hash written with `0x`: see [limits and checklist](https://bithoven-lang.github.io/bithoven/docs/guides/safety-checklist/). The differential validation covers SegWit; the contract library's tests also run legacy and taproot scripts under Bitcoin Core's consensus code. Keyless spending paths (bare hash locks, bare timelocks, anchor outputs) are rejected by design.

## 🤝 Contributing

Contributions are welcome\! Please check out the [issues](https://github.com/ChrisCho-H/bithoven/issues) page for roadmap items or submit a PR.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](https://github.com/ChrisCho-H/bithoven/blob/main/LICENSE) file for details.

## 📄 Citation

If you use Bithoven in your research, please cite the following paper:

> **Bithoven: Formal Safety for Expressive Bitcoin Smart Contracts.**
> Hyunhum Cho and Ik Rae Jeong.
> IEEE Transactions on Dependable and Secure Computing, 2027. https://doi.org/10.1109/TDSC.2026.3764550
> Preprint: arXiv:2601.01436. https://arxiv.org/abs/2601.01436

**BibTeX:**
```bibtex
@article{bithoven,
      title={Bithoven: Formal Safety for Expressive {Bitcoin} Smart Contracts},
      author={Hyunhum Cho and Ik Rae Jeong},
      journal={IEEE Transactions on Dependable and Secure Computing},
      year={2027},
      doi={10.1109/TDSC.2026.3764550},
      eprint={2601.01436},
      archivePrefix={arXiv},
      primaryClass={cs.CR},
      url={https://doi.org/10.1109/TDSC.2026.3764550},
}
```
