# Bitcoin bet settled by an oracle

Bitcoin Script cannot look up a score or a price. An oracle can bring the answer by revealing a secret: one secret for each outcome, with the hashes fixed in advance.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target taproot;

/*
 * Bet settled by an oracle
 *
 * Alice bets on outcome A and Bob on outcome B. Before the event, an oracle
 * picks two random secrets, one per outcome, and publishes their hashes. After
 * the event it reveals the secret of the outcome that happened.
 *
 *   - Outcome A: Alice takes the coins with secret A.
 *   - Outcome B: Bob takes the coins with secret B.
 *   - No answer: Alice and Bob together can take the coins back after 30 days.
 *
 * Both of them must trust the oracle: it can reveal the wrong secret, both, or
 * neither. The delays count from the deposit: 1,008 blocks is about 7 days and
 * 4,320 blocks about 30.
 *
 * Demo keys and hashes: the private keys and the secrets are public, so anyone
 * could take coins sent here. Replace them all (see example/README.md).
 */

// Path 1: outcome A, Alice wins.
(secret_a: string, sig_alice: signature)
// Path 2: outcome B, Bob wins. secret_a is empty here.
(secret_a: string, secret_b: string, sig_bob: signature)
// Path 3: no answer. secret_a and secret_b are empty here.
(secret_a: string, secret_b: string, sig_alice: signature, sig_bob: signature)
{
    older 1008;
    if sha256(secret_a) == "60735c5192fbeec7d80220ae1c3663aabd821d5e4e459971edefcc132ed8c44f" {
        return checksig(sig_alice, "be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
    } else {
        if sha256(secret_b) == "0340b49e25c05ebed180621d8d723d8fb8fb5c8ef0e2357337870ae28816167d" {
            return checksig(sig_bob, "bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933");
        } else {
            older 4320;
            verify checksig(sig_alice, "be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
            return checksig(sig_bob, "bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933");
        }
    }
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=prediction_market) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/prediction_market.bithoven)

## How it works

1. The oracle makes two random 32-byte secrets, A and B, and publishes their hashes.
2. Alice and Bob build the contract with the hashes and pay into it together, in one transaction.
3. After the event the oracle publishes the secret for the outcome that happened.
4. The winner takes the money with that secret and their own signature.
5. If the oracle stays silent, Alice and Bob can sign together after 30 days and split the money.

## Who has to be trusted

Both people trust the oracle completely:

- It can reveal the wrong secret.
- It can reveal both secrets. Then the first confirmed transaction wins.
- It can stay silent. Then Alice and Bob have to agree on a split.

The oracle cannot take the money, because every path needs Alice's or Bob's signature. To depend less on one oracle, ask for secrets from two, and require both.

## How to spend it

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Outcome A | Alice with secret A, 1,008 blocks after the deposit | version 2, `nSequence` = 1008 | `sig_alice`, `secret_a` (the secret), script, control block | 173 vB |
| Outcome B | Bob with secret B, 1,008 blocks after the deposit | version 2, `nSequence` = 1008 | `sig_bob`, `secret_b` (the secret), empty (no secret_a), script, control block | 174 vB |
| No answer | Alice and Bob together, 4,320 blocks after the deposit | version 2, `nSequence` = 4320 | `sig_bob`, `sig_alice`, empty (no secret_b), empty (no secret_a), script, control block | 182 vB |

A path that skips a secret still needs an item for it. Give an empty one.

## Compiled script

Bithoven compiles it to this script (P2TR script path, 228 bytes):

```script
<1008> OP_CHECKSEQUENCEVERIFY OP_DROP
OP_SHA256 OP_TOALTSTACK <hash of secret_a> OP_FROMALTSTACK OP_SWAP OP_EQUAL OP_IF
    <alice's key> OP_CHECKSIG
OP_ELSE
    OP_SHA256 OP_TOALTSTACK <hash of secret_b> OP_FROMALTSTACK OP_SWAP OP_EQUAL OP_IF
        <bob's key> OP_CHECKSIG
    OP_ELSE
        <4320> OP_CHECKSEQUENCEVERIFY OP_DROP
        <alice's key> OP_CHECKSIGVERIFY
        <bob's key> OP_CHECKSIG
    OP_ENDIF
OP_ENDIF
```

Hex:

```text
02f003b275a86b2060735c5192fbeec7d80220ae1c3663aabd821d5e4e459971edefcc132ed8c44f6c7c876320be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84ac67a86b200340b49e25c05ebed180621d8d723d8fb8fb5c8ef0e2357337870ae28816167d6c7c876320bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933ac6702e010b27520be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84ad20bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933ac6868
```

## Common mistakes

- **Paying in one after the other.** The first to pay is at risk if the second never does. Build one transaction with inputs from both and sign it together.
- **An event later than the delays.** Both delays count from the deposit. If the event is in three weeks, 1,008 blocks (a week) is too short to protect against an early reveal, and the 30 days leave little time to settle. Choose them for your event.
- **Alice's or Bob's key as the taproot internal key.** Its owner could take everything at any time, without the oracle. Use [the key that has no known private key](https://bithoven-lang.github.io/bithoven/docs/guides/spend-a-contract.md#taproot).
- **Reusing the oracle's hashes.** Once a secret is public it settles every contract that uses it.
