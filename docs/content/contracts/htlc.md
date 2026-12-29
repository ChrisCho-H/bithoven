---
title: Bitcoin HTLC script example
nav: HTLC
description: A complete hash time-locked contract (HTLC) for Bitcoin with claim and refund paths. Readable source, compiled Bitcoin Script and exact witness.
order: 4
---
An HTLC pays one person if they reveal a secret, and refunds the other if they do not do so in time. It is the building block of atomic swaps and Lightning payments.

{{contract htlc}}

## How it works

1. Bob gives Alice the hash of a secret, or Alice learns it from someone else. Alice sends coins to the contract.
2. Bob claims by revealing the secret and signing. The secret is now on the blockchain, where Alice can read it.
3. If Bob does nothing, Alice can take the coins back once the deposit is 1,000 blocks old.

`condition` picks the path: `true` for the refund, `false` for the claim.

## How to spend it

{{spends htlc}}

[Spend a contract with Node.js](page:guides/spend-a-contract) has a complete program that funds an HTLC on a local node, claims it and refunds it.

## Compiled script

{{script htlc}}

`OP_TOALTSTACK`, `OP_FROMALTSTACK` and `OP_SWAP` are how Bithoven compiles every comparison. Here they add three bytes and change nothing.

## Choosing the timeout

The refund time must be longer than Bob needs to notice the deposit, wait for confirmations and get a transaction confirmed when fees are high. A day (144 blocks) is a practical minimum for people. In a swap the two timeouts depend on each other: see [atomic swap](page:contracts/atomic-swap).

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

The idea is the same. Lightning's HTLC outputs have a third path, which punishes a node that publishes an old channel state. See [the Lightning to_local output](page:contracts/lightning-to-local) for how that works.

### Is there a standard form?

[BIP-199](https://github.com/bitcoin/bips/blob/master/bip-0199.mediawiki) describes a common one. It stores hashes of the keys instead of the keys, so the script is shorter and the witness is longer. Any form works if both sides agree on the script.

### Can I use it with taproot?

Yes. Change the target to `taproot` and drop the first byte of each key, which leaves 32 bytes. The spend then needs a control block after the script. As the internal key, use [the one that has no known private key](page:guides/spend-a-contract#taproot). Otherwise, whoever holds its private key can spend without the contract.
