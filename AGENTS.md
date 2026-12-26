# Bithoven

A compiler from a small imperative language to Bitcoin Script, written in Rust. It is published as a crate with a command line tool and as an npm package (WebAssembly).

**Before you write, change or review a `.bithoven` contract, read [`skills/bithoven/SKILL.md`](skills/bithoven/SKILL.md).** It is the complete language reference, including what the compiler does not catch.

## Commands

```bash
cargo test                          # all native tests
cargo test --test example_spends    # spends every example with Bitcoin Core's consensus code
cargo fmt -- --check                # CI runs this
wasm-pack test --node               # CI runs this
cd docs && npm ci && npm run build  # docs site in docs/dist, needs Node.js 20 or later
cd ide && npm ci && npm run build   # web IDE
```

## Layout

| Path | Content |
|---|---|
| `src/bithoven.lalrpop` | Grammar |
| `src/analyze.rs`, `src/necessity.rs` | Type, witness and signature checks |
| `src/compile.rs` | Code generation |
| `example/*.bithoven`, `example/examples.json` | The examples and their spends. The tests, the docs and the IDE all read them |
| `docs/content/` | Pages of the docs site, in Markdown. `docs/build.mjs` explains the commands they can use |
| `docs/index.html` | The developer guide |
| `skills/bithoven/` | The language reference. The docs site includes it |
| `tests/README.md` | Which test reproduces which table of the paper |

## Good to know

- To add an example, follow [`example/README.md`](example/README.md#adding-an-example).
- The docs build compiles every ```` ```bithoven ```` sample with the published npm package, not with your local source. A sample marked `error=<Kind>` must fail with that error.
- When the language changes, `skills/bithoven/SKILL.md` and `docs/content/guides/compiler-errors.md` usually need the same change.
