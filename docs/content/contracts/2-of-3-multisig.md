---
title: 2-of-3 multisig script: SegWit, taproot and legacy
nav: 2-of-3 multisig
description: Bitcoin 2-of-3 multisig in P2WSH, taproot (OP_CHECKSIGADD) and P2SH, with the exact witness for each and how to import it into a wallet.
order: 10
---
Any two of three keys can spend. One lost key does not lose the coins, and one stolen key does not steal them.

## SegWit

{{contract multisig_2of3}}

{{spends multisig_2of3}}

{{script multisig_2of3}}

## Taproot

Taproot has no `OP_CHECKMULTISIG`. Bithoven uses `OP_CHECKSIGADD`, which counts valid signatures ([BIP-342](https://github.com/bitcoin/bips/blob/master/bip-0342.mediawiki)). Taproot keys are 32 bytes: the SegWit key without its first byte.

{{contract multisig_2of3_taproot}}

{{spends multisig_2of3_taproot}}

{{script multisig_2of3_taproot}}

## Legacy P2SH

For systems that only accept addresses starting with `3`. It costs more than twice as much to spend.

{{contract multisig_2of3_legacy}}

{{spends multisig_2of3_legacy}}

{{script multisig_2of3_legacy}}

## The witness is different in each version

| | SegWit and legacy | Taproot |
|---|---|---|
| Signatures to give | Exactly two | Exactly two |
| For the key that does not sign | Nothing | An empty item |
| Extra item | One empty item, directly before the signatures | None |
| Alice and Carol sign | `[empty, sig_carol, sig_alice, script]` | `[sig_carol, empty, sig_alice, script, control block]` |

The extra item exists because `OP_CHECKMULTISIG` has always removed one item too many from the stack. It must be empty.

The last declared signer comes first, because [the witness is the declaration upside down](page:guides/if-else-and-witness#which-item-goes-where).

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

{{contract multisig}}

{{spends multisig}}

{{script multisig}}

A 2-of-2 has no backup. If either key is lost, so are the coins. [A timeout](page:contracts/two-factor-wallet) fixes that.

## Common mistakes

- **Three signatures.** Give exactly two. With three, Bitcoin Core rejects the taproot version with `finished with a false/empty top stack element` and the SegWit version with `Dummy CHECKMULTISIG argument must be zero`.
- **Signatures in the wrong order.** In the SegWit version you get `Signature must be zero for failed CHECK(MULTI)SIG operation`, in the taproot version `Invalid Schnorr signature`.
- **An empty item for the missing signer in SegWit.** That is only right for taproot.
- **A member's key as the taproot internal key.** That member could spend alone. Use the key above that nobody can sign with.
- **Backing up only the keys.** You also need all three public keys, or the script, to spend. Two private keys alone are not enough. For taproot, keep the internal public key as well.
