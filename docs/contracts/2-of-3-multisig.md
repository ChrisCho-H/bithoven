# 2-of-3 multisig script: SegWit, taproot and legacy

Any two of three keys can spend. One lost key does not lose the coins, and one stolen key does not steal them.

## SegWit

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * 2-of-3 multisig (SegWit)
 *
 * Any two of Alice, Bob and Carol can spend. Compiles to OP_CHECKMULTISIG.
 *
 * All three signatures are declared, but the witness carries only the two that
 * exist, after one empty item (OP_CHECKMULTISIG removes one item too many). If
 * Alice and Carol sign, it is [empty, sig_carol, sig_alice, script].
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

(sig_alice: signature, sig_bob: signature, sig_carol: signature)
{
    return checksig[2,
        (sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
        (sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933"),
        (sig_carol, "03a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d")
    ];
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=multisig_2of3) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/multisig_2of3.bithoven)

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Alice and Bob | Alice and Bob, at any time | nothing special | empty (extra item for `OP_CHECKMULTISIG`), `sig_bob`, `sig_alice`, script | 146 vB |
| Alice and Carol | Alice and Carol, at any time | nothing special | empty (extra item for `OP_CHECKMULTISIG`), `sig_carol`, `sig_alice`, script | 146 vB |
| Bob and Carol | Bob and Carol, at any time | nothing special | empty (extra item for `OP_CHECKMULTISIG`), `sig_carol`, `sig_bob`, script | 146 vB |

Bithoven compiles it to this script (P2WSH, 105 bytes):

```script
OP_2 <carol's key> <bob's key> <alice's key> OP_3 OP_CHECKMULTISIG
```

Hex:

```text
522103a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d2102bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d4839332103be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a8453ae
```

## Taproot

Taproot has no `OP_CHECKMULTISIG`. Bithoven uses `OP_CHECKSIGADD`, which counts valid signatures ([BIP-342](https://github.com/bitcoin/bips/blob/master/bip-0342.mediawiki)). Taproot keys are 32 bytes: the SegWit key without its first byte.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target taproot;

/*
 * 2-of-3 multisig (taproot)
 *
 * Any two of Alice, Bob and Carol can spend. Compiles to OP_CHECKSIG and
 * OP_CHECKSIGADD, because OP_CHECKMULTISIG is disabled in tapscript.
 *
 * The witness has one item per key: a signature, or an empty item for whoever
 * does not sign. If Alice and Carol sign, it is
 * [sig_carol, empty, sig_alice, script, control block].
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

(sig_alice: signature, sig_bob: signature, sig_carol: signature)
{
    return checksig[2,
        (sig_alice, "be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
        (sig_bob, "bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933"),
        (sig_carol, "a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d")
    ];
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=multisig_2of3_taproot) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/multisig_2of3_taproot.bithoven)

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Alice and Bob | Alice and Bob, at any time | nothing special | empty (no sig_carol), `sig_bob`, `sig_alice`, script, control block | 151 vB |
| Alice and Carol | Alice and Carol, at any time | nothing special | `sig_carol`, empty (no sig_bob), `sig_alice`, script, control block | 151 vB |
| Bob and Carol | Bob and Carol, at any time | nothing special | `sig_carol`, `sig_bob`, empty (no sig_alice), script, control block | 151 vB |

Bithoven compiles it to this script (P2TR script path, 104 bytes):

```script
<alice's key> OP_CHECKSIG
<bob's key> OP_CHECKSIGADD <carol's key> OP_CHECKSIGADD OP_2 OP_NUMEQUAL
```

Hex:

```text
20be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84ac20bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933ba20a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2dba529c
```

## Legacy P2SH

For systems that only accept addresses starting with `3`. It costs more than twice as much to spend.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target legacy;

/*
 * 2-of-3 multisig (legacy P2SH)
 *
 * The same contract as multisig_2of3.bithoven for an old-style address that
 * starts with 3. Use it only where SegWit is not supported: it costs more to
 * spend, and third parties can change the transaction id before it confirms.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

(sig_alice: signature, sig_bob: signature, sig_carol: signature)
{
    return checksig[2,
        (sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
        (sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933"),
        (sig_carol, "03a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d")
    ];
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=multisig_2of3_legacy) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/multisig_2of3_legacy.bithoven)

| Path | Who and when | Transaction needs | `scriptSig` pushes, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Alice and Bob | Alice and Bob, at any time | nothing special | empty (extra item for `OP_CHECKMULTISIG`), `sig_bob`, `sig_alice`, script | 338 vB |
| Alice and Carol | Alice and Carol, at any time | nothing special | empty (extra item for `OP_CHECKMULTISIG`), `sig_carol`, `sig_alice`, script | 338 vB |
| Bob and Carol | Bob and Carol, at any time | nothing special | empty (extra item for `OP_CHECKMULTISIG`), `sig_carol`, `sig_bob`, script | 338 vB |

Bithoven compiles it to this script (P2SH, 105 bytes):

```script
OP_2 <carol's key> <bob's key> <alice's key> OP_3 OP_CHECKMULTISIG
```

Hex:

```text
522103a4ad92ff9a19447db6201480a67e16b312745020b39e3043a242257ae1af4d2d2102bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d4839332103be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a8453ae
```

## The witness is different in each version

| | SegWit and legacy | Taproot |
|---|---|---|
| Signatures to give | Exactly two | Exactly two |
| For the key that does not sign | Nothing | An empty item |
| Extra item | One empty item, directly before the signatures | None |
| Alice and Carol sign | `[empty, sig_carol, sig_alice, script]` | `[sig_carol, empty, sig_alice, script, control block]` |

The extra item exists because `OP_CHECKMULTISIG` has always removed one item too many from the stack. It must be empty.

The last declared signer comes first, because [the witness is the declaration upside down](https://bithoven-lang.github.io/bithoven/docs/guides/if-else-and-witness.md#which-item-goes-where).

## Use it with a wallet

A contract that only checks signatures is also a standard wallet descriptor, so existing wallets can watch it and sign for it. These describe exactly the same addresses as the contracts above:

```text
wsh(multi(2,<Carol's key>,<Bob's key>,<Alice's key>))
tr(50929b74c1a04954b78b4b6035e97a5e078a5a0f28ec96d547bfee9ace803ac0,multi_a(2,<Alice's key>,<Bob's key>,<Carol's key>))
```

In the SegWit version the keys are in reverse order, because that is how Bithoven puts them in the script. In the taproot version the first value is a key that nobody can sign with, which leaves the script as the only way to spend. `multi_a` ([BIP-387](https://github.com/bitcoin/bips/blob/master/bip-0387.mediawiki)) needs Bitcoin Core 24.0 or newer.

We tested both with Bitcoin Core: two wallets, each with one private key, imported the descriptor, saw the coins and signed one after the other with `walletprocesspsbt`.

To watch the address, import the descriptor into a wallet without private keys:

```bash
bitcoin-cli -named createwallet wallet_name=watch disable_private_keys=true
bitcoin-cli getdescriptorinfo "wsh(multi(2,<Carol's key>,<Bob's key>,<Alice's key>))"
bitcoin-cli -rpcwallet=watch importdescriptors '[{"desc": "<your descriptor>#<checksum>", "timestamp": "now"}]'
```

The second command prints the `checksum`. `"now"` is for a new address. To find an earlier deposit, use its time in Unix seconds, without quotes.

To sign, import into a normal wallet and write your own private key (WIF) in the place of your public key. A normal wallet refuses a descriptor that has only public keys.

## 2-of-2

Leave out a key and both people must always agree:

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target taproot;

/*
 * 2-of-2 multisig (taproot)
 *
 * Alice and Bob must both sign. Taproot has no OP_CHECKMULTISIG, so this
 * compiles to OP_CHECKSIG and OP_CHECKSIGADD. Taproot keys are 32 bytes
 * (x-only), one byte shorter than SegWit keys.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

(sig_alice: signature, sig_bob: signature)
{
    return checksig[2,
        (sig_alice, "be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84"),
        (sig_bob, "bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933")
    ];
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=multisig) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/multisig.bithoven)

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Spend | Alice and Bob, at any time | nothing special | `sig_bob`, `sig_alice`, script, control block | 142 vB |

Bithoven compiles it to this script (P2TR script path, 70 bytes):

```script
<alice's key> OP_CHECKSIG
<bob's key> OP_CHECKSIGADD OP_2 OP_NUMEQUAL
```

Hex:

```text
20be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84ac20bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933ba529c
```

A 2-of-2 has no backup. If either key is lost, so are the coins. [A timeout](https://bithoven-lang.github.io/bithoven/docs/contracts/two-factor-wallet.md) fixes that.

## Common mistakes

- **Three signatures.** Give exactly two. With three, Bitcoin Core rejects the taproot version with `finished with a false/empty top stack element` and the SegWit version with `Dummy CHECKMULTISIG argument must be zero`.
- **Signatures in the wrong order.** In the SegWit version you get `Signature must be zero for failed CHECK(MULTI)SIG operation`, in the taproot version `Invalid Schnorr signature`.
- **An empty item for the missing signer in SegWit.** That is only right for taproot.
- **A member's key as the taproot internal key.** That member could spend alone. Use the key above that nobody can sign with.
- **Backing up only the keys.** You also need all three public keys, or the script, to spend. Two private keys alone are not enough. For taproot, keep the internal public key as well.
