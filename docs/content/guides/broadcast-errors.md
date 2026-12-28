---
title: non-BIP68-final, non-final and other Bitcoin script errors
nav: Broadcast errors
description: What Bitcoin Core's rejection messages mean when you spend a script, and how to fix each one. Every message was reproduced on Bitcoin Core 32.1.
order: 4
---
When a node refuses your transaction, the message says which rule failed, but not what to change. This page does. We made each mistake on purpose and copied the answer of Bitcoin Core 32.1.

Test a transaction without sending it:

```bash
bitcoin-cli testmempoolaccept '["<transaction hex>"]'
```

## Quick lookup

| Message | Usual cause | Fix |
|---|---|---|
| `non-BIP68-final` | The coins are too young for a relative timelock | Wait. The transaction is fine |
| `non-final` | `nLockTime` is in the future | Wait. The transaction is fine |
| `Locktime requirement not satisfied` | The transaction does not say it waited | [Set `nSequence`, `nLockTime` and the version](#locktime-requirement-not-satisfied) |
| `OP_IF/NOTIF argument must be minimal` | Witness items in the wrong order, or a flag that is not `01` or empty | [Check the order](#op-if-notif-argument-must-be-minimal) |
| `Script failed an OP_EQUALVERIFY operation` | The secret does not match the hash | [Check how it was hashed](#script-failed-an-op-equalverify-operation) |
| `Signature must be zero for failed CHECK(MULTI)SIG operation` | A signature that does not match its key | [Check what you signed](#signature-must-be-zero-for-failed-check-multi-sig-operation) |
| `Script evaluated without error but finished with a false/empty top stack element` | An empty signature at the end, or a wrong number of signatures in a taproot multisig | Give exactly the signatures the path needs |
| `Operation not valid with the current stack size` | Too few items. In a SegWit multisig, the extra empty item is missing | Add it directly before the signatures of that multisig |
| `Dummy CHECKMULTISIG argument must be zero` | The extra item is not empty or not in its place, or there are too many signatures | One empty item ([BIP-147](https://github.com/bitcoin/bips/blob/master/bip-0147.mediawiki)), then exactly as many signatures as required |
| `Stack size must be exactly one after execution` | Too many items | Remove what this path does not declare |
| `Pubkey count negative or limit exceeded` | More than 20 keys in one SegWit multisig | None. That multisig can never be satisfied |
| `Operation limit exceeded` | More than 201 opcodes in a SegWit or legacy script | None. That script can never be spent |
| `bad-witness-nonstandard` | A witness item above 80 bytes, such as a long secret, or a SegWit script above 3,600 bytes | Use 32-byte secrets and a shorter script. Nodes do not relay such a transaction, but a miner can include it |
| `Witness program hash mismatch` | The script in the witness is not the one behind the address | [Use the exact script you funded](#witness-program-hash-mismatch) |
| `Invalid Schnorr signature` | Taproot: wrong key, wrong message, or a missing empty item | [Check what you signed](#signature-must-be-zero-for-failed-check-multi-sig-operation) |

Before a script error, recent versions of Bitcoin Core write `mempool-script-verify-flag-failed`. Older ones write `mandatory-script-verify-flag-failed` or `non-mandatory-script-verify-flag`. The text in parentheses is the one in the table.

## Locktime requirement not satisfied

The script asks for a timelock and the transaction does not carry it. This is about the transaction's fields, not about waiting.

For `older` (`OP_CHECKSEQUENCEVERIFY`), check that:

- the transaction version is 2,
- the input's `nSequence` is the number in the contract. Many libraries set `0xffffffff` or `0xfffffffd` unless you say otherwise.

For `after` (`OP_CHECKLOCKTIMEVERIFY`), check that:

- `nLockTime` is at least the number in the contract,
- `nLockTime` is the same kind: a block height for a height, a Unix time for a time,
- `nSequence` is below `0xffffffff`.

If the script has a height and a time in the same path, nothing satisfies it. See [timelocks](page:guides/timelocks#common-mistakes).

Once the fields are right and it is still too early, the message changes to `non-BIP68-final` or `non-final`. That is progress.

## OP_IF/NOTIF argument must be minimal

`OP_IF` accepts only an empty item or the byte `01`. The usual reason for this error is that the witness is in declared order instead of reversed, so a signature or a secret sits where the flag should be. [Witness order](page:guides/if-else-and-witness#which-item-goes-where) shows the right one.

If the order is right, look at the flag itself: `00` is not false, and `02` is not true.

## Script failed an OP_EQUALVERIFY operation

In a hash lock, the secret you gave does not hash to the value in the script. Check that:

- you gave the secret itself, not its hash,
- you hashed the 32 bytes and not the 64 characters of their hex text,
- you used the same number of hashes as the contract,
- the hash in the contract has no `0x` in front of it. If it has, no secret can ever match, and this path can never be spent.

## Signature must be zero for failed CHECK(MULTI)SIG operation

A signature was given and is wrong. In taproot the message is `Invalid Schnorr signature`. Check that:

- the private key belongs to the public key in the script,
- you signed the right amount. SegWit and taproot signatures cover the value of the coin,
- you signed with the witness script (SegWit) or the script's leaf hash (taproot),
- you did not change the transaction after signing it,
- the signatures of a multisig are in the right order: in the witness, the last declared signer comes first,
- the key that does not sign gets nothing in SegWit, and an empty item in taproot.

## Witness program hash mismatch

The address is the hash of one exact script. A different key, a different number or another compiler version can change it. Store the compiled hex together with the address when you create a contract.

## Errors that are not about your script

| Message | Meaning |
|---|---|
| `missing-inputs`, `bad-txns-inputs-missingorspent` | The coin is already spent, or the node does not know it |
| `min relay fee not met` | The fee is too low |
| `dust` | An output is too small |
| `bad-txns-in-belowout` | You send more than you have |
