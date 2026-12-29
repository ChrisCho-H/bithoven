---
name: bithoven
description: Write, compile and spend Bitcoin smart contracts in Bithoven, an imperative language that compiles to Bitcoin Script (P2SH, P2WSH, taproot). Use for Bitcoin contracts such as multisig, timelocks, HTLCs, atomic swaps, escrow, vaults or inheritance, and for any .bithoven file.
---

Bithoven is an imperative language for Bitcoin contracts. A contract says who can spend a coin and when. The compiler turns it into Bitcoin Script and refuses any contract that could be spent without a valid signature. This page covers all of version 0.1.0.

## A complete contract

Bob can take the coins with a secret. After 144 blocks Alice can take them back.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

// Path 1: Alice's refund.
(refund: bool, sig_alice: signature)
// Path 2: Bob's claim.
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

## Structure

1. Two pragmas, version first. The target is `legacy` (P2SH), `segwit` (P2WSH) or `taproot` (one tapscript leaf).
2. One declaration `(name: type, ...)` per spending path, in the order the paths' `return`s appear. A contract with two `if`s has three paths and three declarations.
3. A declaration lists its items in the order that path uses them. Items used before a branch, such as the condition, come first and are the same in every path below it.
4. Every declared item is used exactly once on its path.
5. Every `if` has an `else`. There is no `else if`: put the second `if` inside the `else` block. An `if`/`else` is the last statement of its block.
6. Every path ends with `return <bool>;` and must need a valid signature.

There are no parameters, constants, assignments, loops or functions. Keys and hashes are literals. To reuse a contract, build the source text with the values filled in.

## Statements

| Statement | Meaning |
|---|---|
| `verify <bool>;` | The spend fails unless this is true. |
| `return <bool>;` | Ends the path. The spend is valid if this is true. |
| `if <bool> { ... } else { ... }` | Picks a path. |
| `older <n>;` | At least `n` blocks since the deposit confirmed. 0 to 65535, about 15 months. |
| `after <n>;` | Below 500000000, block height `n`. From 500000000 up, Unix time in seconds. |

`older` and `after` take a number, never a variable or parentheses.

## Types and expressions

Types are `bool`, `number` (±2147483647), `string` (up to 520 bytes) and `signature` (ECDSA in `segwit` and `legacy`, Schnorr in `taproot`). A `signature` can only go into `checksig`: it cannot be hashed, measured or compared. A string literal in double quotes is read as hex if it is valid hex, otherwise as text.

| Expression | Notes |
|---|---|
| `checksig(sig, "<key>")` | One signature. |
| `checksig[2, (sig_a, "<A>"), (sig_b, "<B>"), (sig_c, "<C>")]` | Any 2 of these 3. At most 20 keys in `segwit` and 15 in `legacy`. |
| `sha256(x)`, `ripemd160(x)` | Hash a `string`, `number` or `bool`. `sha256(sha256(x))` becomes `OP_HASH256` and `ripemd160(sha256(x))` becomes `OP_HASH160`. |
| `len(x)` | Length in bytes. Uses up `x`, so you cannot also hash it. |
| `==` `!=` | Two values of the same type, except signatures. |
| `<` `<=` `>` `>=` | Numbers. |
| `+` `-` `max(a, b)` `min(a, b)` `++a` `--a` `abs(a)` `negate(a)` | Numbers. No multiplication or division. |
| `&&` `\|\|` `!` | Booleans. `&&` and `\|\|` have the same precedence, so use parentheses when you mix them. |

Keys are hex without a prefix: 33 bytes starting with `02` or `03` for `segwit` and `legacy`, 32 bytes (x-only) for `taproot`.

## Spending a contract

- The first declared item is the top of the stack, so it goes last in the witness, right before the script. Taproot adds the control block after the script. `legacy` has the same items in the same order, as pushes in the `scriptSig`.
- `true` is the byte `01`. `false` and a missing signature are empty items.
- Multisig: give exactly as many signatures as needed. One too many fails.
  - `segwit` and `legacy`: nothing for a key that does not sign, and one extra empty item directly before the signatures of each multisig. The 2-of-3 above, signed by A and C: `[empty, sig_c, sig_a, script]`.
  - `taproot`: an empty item for each key that does not sign, and no extra item. The same spend: `[sig_c, empty, sig_a, script, control block]`.
- To take the `else` side of `if checksig(...)`, give an empty item in place of the signature. Nodes refuse a wrong signature. For a multisig, `segwit` and `legacy` need one empty item per required signature plus the extra one, and `taproot` needs one per key.
- `older n`: transaction version 2 and the input's `nSequence` set to `n`.
- `after n`: `nLockTime` at least `n` and of the same kind (height or time), and `nSequence` below `0xffffffff`.
- Keep the script. The address is only its hash, and nobody can spend without it. For `taproot` also keep the internal public key and any other scripts of the tree, because the control block is made from them.
- A `taproot` address also has an internal key, and **whoever holds its private key can spend without the contract**. If only the contract may decide, use the BIP-341 key that has no known private key: `50929b74c1a04954b78b4b6035e97a5e078a5a0f28ec96d547bfee9ace803ac0`.

## What the compiler does not catch

- **`"0x..."` is text, not hex.** So is hex with an odd number of digits. A hash written that way never matches, so that path can never be spent. Check that a SHA-256 hash has 64 hex digits and a HASH160 has 40.
- **A height and a time in one path.** `after 900000; after 1800000000;` compiles, but no transaction can satisfy both, so that path can never be spent.
- **The number of keys.** A `segwit` multisig with more than 20 keys, or a `legacy` one with more than 15, compiles and can never be spent.
- **The length of a secret.** A hash lock accepts any preimage up to 520 bytes, and nodes relay only up to 80 in `segwit` and `taproot`. Lightning and most contracts on other chains use exactly 32. So in a swap the side that locks the bitcoin must pick the secret, and the contract on the other chain must accept only 32 bytes.
- **The size of the script.** At most 3,600 bytes for `segwit` and 520 for `legacy`, both with at most 201 opcodes.

## What Bitcoin Script cannot do

- Close a path at a date. A timelock only opens one: "Bob can claim until block N" is not possible, only "Alice can also spend from block N".
- See amounts, destinations, other inputs or outside data.
- Remember anything. `older` counts from the block that confirmed the coins, not from a request to withdraw.

## Compiler errors

| Error | Usual cause | Fix |
|---|---|---|
| `ParseError` | `else if`, a missing `;`, a trailing comma, single quotes | See Structure. |
| `DeclarationPathMismatch` | Fewer or more declarations than paths, or paths that disagree on the items before a branch | Write one declaration per `return`, starting with the same items. |
| `InvalidConsumptionOrder` | An item is used before one declared earlier | Reorder the declaration to match the code. |
| `UnusedVariable`, `VariableConsumed` | An item is never used, or used twice | Declare it only on the paths that use it. |
| `UndefinedVariable`, `DuplicateVariable` | A name is missing from this path's declaration, or in it twice | Fix the declaration. |
| `NoReturn`, `UnreachableCode` | An `if` without `else`, or code after an `if` or `return` | Move shared checks before the `if`. |
| `NoSigRequired`, `UselessSig` | A path that can succeed without a valid signature | Make `checksig` necessary on that path: `verify checksig(...)`, not `!checksig(...)` or `checksig(...) \|\| flag`. |
| `DeadPath` | No path can succeed | Remove the contradiction. |
| `MalformedPubkey` | A key in the wrong format for the target | 33 bytes for `segwit` and `legacy`, 32 for `taproot`. |
| `TypeMismatch`, `InvalidOperation` | A key from the witness, an operator on the wrong type, or a multisig that asks for more signatures than keys | Use a literal key; compare like with like. |
| `IntegerOverflow` | A number, string or locktime out of range | `older` stops at 65535. |

## Check your work

Compile every contract before you show it to anyone:

```bash
npm install bithoven      # or: cargo install bithoven
```

```js
import { compile_program } from "bithoven";
const { asm, hex, bytes } = compile_program(source).to_object(); // throws on error
```

With the Rust command line tool: `bithoven compile contract.bithoven --format asm`. In the browser: https://bithoven-lang.github.io/bithoven/ide/

Then spend each path on regtest or signet, including the attempts that should fail. Never send real money to example keys. Bithoven is in beta and has not been independently audited.

More: [contracts with tested spends](https://bithoven-lang.github.io/bithoven/docs/contracts/), [how to spend from Node.js](https://bithoven-lang.github.io/bithoven/docs/guides/spend-a-contract/), [all docs in one file](https://bithoven-lang.github.io/bithoven/docs/llms-full.txt).
