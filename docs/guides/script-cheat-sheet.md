# Bitcoin Script cheat sheet: from code to opcodes

The left column is Bithoven. The right column is the Bitcoin Script it compiles to, produced by the compiler when this page was built.

| You write | It compiles to |
|---|---|
| `older 144;` | `<144> OP_CHECKSEQUENCEVERIFY OP_DROP` |
| `after 1050000;` | `<1050000> OP_CHECKLOCKTIMEVERIFY OP_DROP` |
| `checksig(sig, "<key>")` | `<key> OP_CHECKSIG` |
| `verify checksig(sig_a, "<key>");` | `<key> OP_CHECKSIGVERIFY` |
| `checksig[2, (sig_a, "<A>"), (sig_b, "<B>")]` (segwit, legacy) | `OP_2 <B> <A> OP_2 OP_CHECKMULTISIGVERIFY` |
| `checksig[2, (sig_a, "<A>"), (sig_b, "<B>")]` (taproot) | `<A> OP_CHECKSIG <B> OP_CHECKSIGADD OP_2 OP_NUMEQUALVERIFY` |
| `verify sha256(s) == "<hash>";` | `OP_SHA256 OP_TOALTSTACK <hash> OP_FROMALTSTACK OP_SWAP OP_EQUALVERIFY` |
| `verify sha256(sha256(s)) == "<hash>";` | `OP_HASH256 OP_TOALTSTACK <hash> OP_FROMALTSTACK OP_SWAP OP_EQUALVERIFY` |
| `verify ripemd160(sha256(s)) == "<hash>";` | `OP_HASH160 OP_TOALTSTACK <hash> OP_FROMALTSTACK OP_SWAP OP_EQUALVERIFY` |
| `verify len(s) == 32;` | `OP_SIZE OP_SWAP OP_DROP OP_TOALTSTACK <32> OP_FROMALTSTACK OP_SWAP OP_EQUALVERIFY` |
| `verify a + b == 7;` | `OP_TOALTSTACK OP_FROMALTSTACK OP_SWAP OP_ADD OP_TOALTSTACK OP_7 OP_FROMALTSTACK OP_SWAP OP_NUMEQUALVERIFY` |
| `verify a > 3;` | `OP_TOALTSTACK OP_3 OP_FROMALTSTACK OP_SWAP OP_GREATERTHAN OP_VERIFY` |
| `verify max(a, b) <= 9;` | `OP_TOALTSTACK OP_FROMALTSTACK OP_SWAP OP_MAX OP_TOALTSTACK OP_9 OP_FROMALTSTACK OP_SWAP OP_LESSTHANOREQUAL OP_VERIFY` |
| `verify a && b;` | `OP_TOALTSTACK OP_FROMALTSTACK OP_SWAP OP_BOOLAND OP_VERIFY` |
| `verify !a;` | `OP_NOT OP_VERIFY` |

`return` leaves the result on the stack, so a path usually ends with `OP_CHECKSIG`, `OP_CHECKMULTISIG` or, for a taproot multisig, `OP_NUMEQUAL`. `verify` adds the `VERIFY` form, which stops the script if the check fails.

## How to read a compiled script

Bitcoin Script has no variables. Everything happens on a stack: data is pushed on top, and each opcode takes its inputs from the top.

| You see | It means |
|---|---|
| `OP_PUSHBYTES_33 03be2e...` | Push the next 33 bytes, here a public key |
| `OP_PUSHNUM_2` | Push the number 2. Also written `OP_2` |
| `OP_0` | Push an empty item. It counts as zero and as false |
| `OP_CSV`, `OP_CLTV` | Short for `OP_CHECKSEQUENCEVERIFY` and `OP_CHECKLOCKTIMEVERIFY` |
| `OP_PUSHBYTES_2 e803` | The number 1000. Numbers are stored with the lowest byte first: `e8 03` is `0x03e8` |
| `OP_DROP` | Remove the top item. The two timelock opcodes leave their number behind |
| `OP_TOALTSTACK ... OP_FROMALTSTACK OP_SWAP` | How Bithoven puts the two sides of an operator in the right order |

## Limits

| | Legacy (P2SH) | SegWit (P2WSH) | Taproot |
|---|---|---|---|
| Script size | 520 bytes | 10,000 bytes, 3,600 for nodes to relay it | No fixed limit |
| Opcodes per script | 201 | 201 | No fixed limit |
| Keys in one multisig | 15 | 20 | 999 |
| Public key | 33 bytes | 33 bytes | 32 bytes |
| Multisig opcode | `OP_CHECKMULTISIG` | `OP_CHECKMULTISIG` | `OP_CHECKSIGADD` |
| Item in the witness | 520 bytes | 520 bytes, 80 for nodes to relay it | 520 bytes, 80 for nodes to relay it |

Bithoven 0.1.0 checks the keys and the strings in your source, but not the size of the script, the number of opcodes or the number of keys. A script above those limits compiles but can never be spent. One above a relay limit needs a miner who includes it. Every contract on this site is within them.

## What Bitcoin Script cannot do

- Loops, multiplication, division, or numbers above 2,147,483,647 as inputs.
- See where the coins go, how many there are, or anything outside the transaction being signed.
- Remember something from one transaction to the next.
