# Bitcoin HTLC script example

An HTLC pays one person if they reveal a secret, and refunds the other if they do not do so in time. It is the building block of atomic swaps and Lightning payments.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * HTLC (hash time-locked contract)
 *
 * Bob can take the coins by revealing a secret. If he does not, Alice can take
 * them back 1,000 blocks (about a week) after the deposit confirms.
 *
 * Demo keys and hash: the private keys and the secret are public, so anyone
 * could take coins sent here. Replace them all (see example/README.md).
 */

// Path 1: refund to Alice.
(condition: bool, sig_alice: signature)
// Path 2: Bob claims with the secret.
(condition: bool, preimage: string, sig_bob: signature)
{
    if condition {
        older 1000;
        return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
    } else {
        verify sha256(sha256(preimage)) == "c8d0543b82e2e9abab47e07687f5f74bb2e989081c113bc3739c63742a98e666";
        return checksig(sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933");
    }
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=htlc) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/htlc.bithoven)

## How it works

1. Bob gives Alice the hash of a secret, or Alice learns it from someone else. Alice sends coins to the contract.
2. Bob claims by revealing the secret and signing. The secret is now on the blockchain, where Alice can read it.
3. If Bob does nothing, Alice can take the coins back once the deposit is 1,000 blocks old.

`condition` picks the path: `true` for the refund, `false` for the claim.

## How to spend it

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Refund | Alice, 1,000 blocks after the deposit | version 2, `nSequence` = 1000 | `sig_alice`, `01` (condition is true), script | 131 vB |
| Claim | Bob, with the secret | nothing special | `sig_bob`, `preimage` (the secret), empty (condition is false), script | 139 vB |

[Spend a contract with Node.js](https://bithoven-lang.github.io/bithoven/docs/guides/spend-a-contract.md) has a complete program that funds an HTLC on a local node, claims it and refunds it.

## Compiled script

Bithoven compiles it to this script (P2WSH, 116 bytes):

```script
OP_IF
    <1000> OP_CHECKSEQUENCEVERIFY OP_DROP
    <alice's key> OP_CHECKSIG
OP_ELSE
    OP_HASH256 OP_TOALTSTACK <hash of preimage> OP_FROMALTSTACK OP_SWAP OP_EQUALVERIFY
    <bob's key> OP_CHECKSIG
OP_ENDIF
```

Hex:

```text
6302e803b2752103be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84ac67aa6b20c8d0543b82e2e9abab47e07687f5f74bb2e989081c113bc3739c63742a98e6666c7c882102bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933ac68
```

`OP_TOALTSTACK`, `OP_FROMALTSTACK` and `OP_SWAP` are how Bithoven compiles every comparison. Here they add three bytes and change nothing.

## Choosing the timeout

The refund time must be longer than Bob needs to notice the deposit, wait for confirmations and get a transaction confirmed when fees are high. A day (144 blocks) is a practical minimum for people. In a swap the two timeouts depend on each other: see [atomic swap](https://bithoven-lang.github.io/bithoven/docs/contracts/atomic-swap.md).

`older` counts from the block that confirmed the deposit. To refund at a fixed height or date instead, use `after`:

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

(refund: bool, sig_alice: signature)
(refund: bool, preimage: string, sig_bob: signature)
{
    if refund {
        after 1893456000; // 2030-01-01 00:00 UTC
        return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
    } else {
        verify sha256(preimage) == "43e9cf915db5d700031cc8f72bd3ac7fb981ed0f955e4a4613f0c087d8557f7f";
        return checksig(sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933");
    }
}
```

## Common mistakes

- **Waiting too long to claim.** The timeout does not close Bob's path. It opens Alice's. After it, both can spend and the first confirmed transaction wins.
- **Not setting `nSequence` on the refund.** The refund needs transaction version 2 and `nSequence` = 1000. Otherwise Bitcoin Core answers `Locktime requirement not satisfied`.
- **Refunding one block early.** The answer is `non-BIP68-final`. Wait for the next block and send it again.
- **Different hashes on the two sides.** This contract hashes twice. Lightning hashes once.
- **Reusing a secret.** Once it is public, every other contract with the same hash can be claimed by its receiver.

## Questions

### Is this the script Lightning uses?

The idea is the same. Lightning's HTLC outputs have a third path, which punishes a node that publishes an old channel state. See [the Lightning to_local output](https://bithoven-lang.github.io/bithoven/docs/contracts/lightning-to-local.md) for how that works.

### Is there a standard form?

[BIP-199](https://github.com/bitcoin/bips/blob/master/bip-0199.mediawiki) describes a common one. It stores hashes of the keys instead of the keys, so the script is shorter and the witness is longer. Any form works if both sides agree on the script.

### Can I use it with taproot?

Yes. Change the target to `taproot` and drop the first byte of each key, which leaves 32 bytes. The spend then needs a control block after the script. As the internal key, use [the one that has no known private key](https://bithoven-lang.github.io/bithoven/docs/guides/spend-a-contract.md#taproot). Otherwise, whoever holds its private key can spend without the contract.
