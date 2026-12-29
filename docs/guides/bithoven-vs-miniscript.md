# Bithoven vs Miniscript vs writing Bitcoin Script by hand

**Use Miniscript** if ordinary wallets have to hold and sign the contract. Bitcoin Core and several hardware wallets understand it.

**Use Bithoven** if you want to read and review a contract as code, you write your own signing software anyway, or you are learning how Bitcoin contracts work.

**Write Bitcoin Script by hand** if you must match an existing script byte for byte, such as Lightning's.

All three produce ordinary Bitcoin Script. The network cannot tell which one you used.

## The same contract three times

Bob claims with a secret, or Alice gets a refund after 1,000 blocks.

Miniscript policy:

```text
or(
  and(pk(Bob), sha256(H)),
  and(pk(Alice), older(1000))
)
```

Bithoven:

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

(refund: bool, sig_alice: signature)
(refund: bool, preimage: string, sig_bob: signature)
{
    if refund {
        older 1000;
        return checksig(sig_alice, "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84");
    } else {
        verify sha256(preimage) == "43e9cf915db5d700031cc8f72bd3ac7fb981ed0f955e4a4613f0c087d8557f7f";
        return checksig(sig_bob, "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933");
    }
}
```

Bitcoin Script, in the shape of [BIP-199](https://github.com/bitcoin/bips/blob/master/bip-0199.mediawiki) but with plain keys instead of key hashes:

```script
OP_IF
    OP_SHA256 <H> OP_EQUALVERIFY
    <Bob's key>
OP_ELSE
    <1000> OP_CHECKSEQUENCEVERIFY OP_DROP
    <Alice's key>
OP_ENDIF
OP_CHECKSIG
```

## Side by side

| | Miniscript | Bithoven 0.1.0 | Script by hand |
|---|---|---|---|
| Style | A formula of conditions | Statements with `if` and `else` | Stack operations |
| Wallets can sign it | Yes: Bitcoin Core, several hardware wallets | Only contracts that check nothing but signatures | No |
| Finds the witness for you | Yes | No. The declaration tells you what to give | No |
| Every path needs a signature | Checked by its libraries | Checked by the compiler | Not checked |
| Height and time locks in one path | Refused by its libraries | Not checked | Not checked |
| Secrets must have 32 bytes | Always | Cannot be required | If you write the check |
| Arithmetic and comparisons | No | Yes, on numbers the spender gives | Yes |
| You control the exact script | Partly. The policy compiler picks | Yes, it follows your code | Fully |
| Age | In use for years | In beta, no independent audit | |

## Script size

Bytes of the witness script for the same rules, from the policy compiler of `rust-miniscript` 13.1 and from Bithoven 0.1.0:

| Contract | Miniscript | Bithoven |
|---|---|---|
| [2-of-3 multisig](https://bithoven-lang.github.io/bithoven/docs/contracts/2-of-3-multisig.md) | 105 | 105 |
| [HTLC](https://bithoven-lang.github.io/bithoven/docs/contracts/htlc.md), refund after 1,000 blocks | 116 | 116 |
| [Vault step](https://bithoven-lang.github.io/bithoven/docs/contracts/vault.md), 144 blocks | 77 | 78 |
| [Recovery key](https://bithoven-lang.github.io/bithoven/docs/contracts/inheritance.md) after a year | 68 | 80 |
| [3-of-3 that becomes 2-of-3](https://bithoven-lang.github.io/bithoven/docs/contracts/decaying-multisig.md) | 122 | 218 |

They are close for simple contracts. In the last one Miniscript is much smaller, because it can count a timelock as if it were a signature and does not repeat the keys. For the recovery key, Miniscript stores only the hash of the second key and adds the key when it is used.

## Can a wallet import a Bithoven contract?

If it only checks signatures, yes. Among the [example contracts](https://bithoven-lang.github.io/bithoven/docs/contracts.md), the single signature and the plain multisigs are also valid Miniscript. [2-of-3 multisig](https://bithoven-lang.github.io/bithoven/docs/contracts/2-of-3-multisig.md#use-it-with-a-wallet) shows the descriptors.

Contracts with a timelock or a hash lock are not. Bithoven drops the number after a timelock, while Miniscript uses it, so the bytes differ. For those you need your own code to spend, as in [this example](https://bithoven-lang.github.io/bithoven/docs/guides/spend-a-contract.md).

## Which one is safer?

Miniscript has been used and reviewed for years, and wallets do the signing. If your contract fits in it and holds real money, that is a strong reason to use it.

Bithoven has a formal specification, tests against Bitcoin Core's consensus code, and a source that people can review line by line. It is also young. [Its limits](https://bithoven-lang.github.io/bithoven/docs/guides/safety-checklist.md) are listed openly.

You can use both: write the contract in Bithoven to discuss it, and compare its behaviour with the Miniscript version in tests.
