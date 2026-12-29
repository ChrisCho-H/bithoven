# Bitcoin atomic swap script example

In an atomic swap, two people trade coins on two chains with the same secret. Either both trades happen or both people get their own coins back.

This is the contract on the Bitcoin side. Alice has BTC and wants Bob's coins.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Atomic swap: the Bitcoin side
 *
 * Alice swaps her BTC for Bob's coins on another chain.
 *   1. Alice picks a random 32-byte secret and locks her BTC here for 48 hours.
 *   2. Bob locks his coins on the other chain with the same hash, for 24 hours.
 *   3. Alice takes Bob's coins there, which publishes the secret.
 *   4. Bob uses the secret to take the BTC here.
 * If either side stops early, both get their own coins back.
 *
 * Three things keep this safe. Alice, who locks the BTC, picks the secret. The
 * contract on the other chain accepts only 32-byte secrets. The timeout here
 * is the longer one, so Bob has time to use the secret after Alice reveals it.
 *
 * Demo keys and hash: the private keys and the secret are public, so anyone
 * could take coins sent here. Replace them all (see example/README.md).
 */

// Path 1: Bob redeems with the secret.
(is_redeem: bool, preimage: string, sig_bob: signature)
// Path 2: Alice is refunded after the timeout.
(is_redeem: bool, sig_alice: signature)
{
    if is_redeem {
        verify sha256(sha256(preimage)) == "1a45977ed54d31fbb55dc40e67c2dda94de5e3e5143f300f28adaa21744fda31";
        return checksig(sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933");
    } else {
        // 288 blocks: about 48 hours.
        older 288;
        return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
    }
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=atomic_swap) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/atomic_swap.bithoven)

## The steps, in order

| Step | Who | What | Refund possible after |
|---|---|---|---|
| 1 | Alice | Picks a random 32-byte secret and locks her BTC here | 48 hours |
| 2 | Bob | Checks Alice's deposit, then locks his coins on the other chain with the same hash | 24 hours |
| 3 | Alice | Takes Bob's coins there. This publishes the secret | |
| 4 | Bob | Reads the secret and takes the BTC here | |

If Bob never does step 2, Alice waits 48 hours and takes her BTC back. If Alice never does step 3, Bob gets his coins back after 24 hours and Alice gets hers after 48.

## How to spend it

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Redeem | Bob, with the secret | nothing special | `sig_bob`, `preimage` (the secret), `01` (is_redeem is true), script | 139 vB |
| Refund | Alice, 288 blocks after the deposit | version 2, `nSequence` = 288 | `sig_alice`, empty (is_redeem is false), script | 131 vB |

## Compiled script

Bithoven compiles it to this script (P2WSH, 116 bytes):

```script
OP_IF
    OP_HASH256 OP_TOALTSTACK <hash of preimage> OP_FROMALTSTACK OP_SWAP OP_EQUALVERIFY
    <bob's key> OP_CHECKSIG
OP_ELSE
    <288> OP_CHECKSEQUENCEVERIFY OP_DROP
    <alice's key> OP_CHECKSIG
OP_ENDIF
```

Hex:

```text
63aa6b201a45977ed54d31fbb55dc40e67c2dda94de5e3e5143f300f28adaa21744fda316c7c882102bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933ac67022001b2752103be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84ac68
```

## What can go wrong

- **The timeouts are the wrong way round.** The side that is claimed last needs the longer timeout. If the Bitcoin refund opened first, Alice could take Bob's coins and then her own BTC as well.
- **The gap is too short.** Alice can reveal the secret in the last minute of step 3. Bob then needs time to see it and get his claim confirmed. Leave a day between the two timeouts.
- **Bob waits with his own refund.** His refund opens after 24 hours, but Alice can still claim his coins after that. If he waits, she can claim them just before the 48 hours end, and he has no time left to claim here. He should take his coins back as soon as he can.
- **The secret has a length that Bitcoin refuses.** Bitcoin refuses a secret longer than 520 bytes, and nodes do not relay one longer than 80. If the other chain accepts it, Alice can claim there with a long secret that Bob cannot use here. The contract on the other chain must accept only 32-byte secrets.
- **The wrong person picks the secret.** Bithoven 0.1.0 cannot require a secret of exactly 32 bytes. That is safe here because Bob, who uses the secret on Bitcoin, gets it from a chain that checks. If the person who claims the BTC picked the secret, they could use one of 33 bytes that the other chain refuses. So the person who locks the BTC must pick it.
- **Different hash functions.** Both chains must use the same one. This contract uses double SHA-256. Many Ethereum contracts use a single SHA-256 or Keccak-256, and Bitcoin Script has no Keccak-256.

## Variation: single SHA-256

Most chains can check a single SHA-256, so it is the easiest to match:

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

(is_redeem: bool, preimage: string, sig_bob: signature)
(is_redeem: bool, sig_alice: signature)
{
    if is_redeem {
        verify sha256(preimage) == "eeb39bfd101993274adf899bb0268041b004e215f2700549fea421d3106ef47a";
        return checksig(sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933");
    } else {
        older 288;
        return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
    }
}
```

## Questions

### Does the timeout start when I create the contract?

No. `older 288` counts from the block that confirms Alice's deposit. Bob should check that the deposit is confirmed before locking his own coins, and set his own timeout from that moment.

### What if fees rise and Bob's claim is stuck?

Bob can raise the fee of his claim, as long as the replacement confirms before Alice's refund opens. After that, both can spend. This is why the gap matters.
