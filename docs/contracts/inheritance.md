# Bitcoin inheritance script (dead man's switch)

You keep full control of your coins. If you stop moving them for a year, a second key can spend them. No third party holds your money or has to be told that you are gone.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Wallet with a recovery key (dead man's switch)
 *
 * The owner can spend at any time. If the coins sit still for about a year
 * (52,560 blocks), the recovery key can spend them too. Every time the owner
 * moves the coins to a new copy of this contract, the clock starts again.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: the owner, at any time.
(sig_owner: signature)
// Path 2: the recovery key, after a year. sig_owner is empty here.
(sig_owner: signature, sig_recovery: signature)
{
    if checksig(sig_owner, "03538cab7c27fec3a07bd18603a632bc3829c8266c5e2c1baf45d4947412e56982") {
        return true;
    } else {
        older 52560;
        return checksig(sig_recovery, "025bea44e107492a096522beb5345c30d3c77d0d31b773280b67ebb0a75d91407f");
    }
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=recovery_wallet) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/recovery_wallet.bithoven)

## How it works

- You spend with your own key at any time, as with a normal wallet.
- `older 52560` counts blocks since the coins last moved: about a year.
- **To check in, send the coins to the same contract again.** That starts the clock again. Do it every six months or so. When you pay someone, send the change to the same contract too.
- Your heir, or your own backup, holds the recovery key. It is useless until the year is over.

## How to spend it

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Owner | The owner, at any time | nothing special | `sig_owner`, script | 122 vB |
| Recovery | The recovery key, 52,560 blocks after the last move | version 2, `nSequence` = 52560 | `sig_recovery`, empty (no sig_owner), script | 122 vB |

This contract branches on your signature instead of a flag. To take the recovery path, give an empty item in place of `sig_owner`.

## Compiled script

Bithoven compiles it to this script (P2WSH, 80 bytes):

```script
<owner's key> OP_CHECKSIG
OP_IF
    OP_1
OP_ELSE
    <52560> OP_CHECKSEQUENCEVERIFY OP_DROP
    <recovery's key> OP_CHECKSIG
OP_ENDIF
```

Hex:

```text
2103538cab7c27fec3a07bd18603a632bc3829c8266c5e2c1baf45d4947412e56982ac6351670350cd00b27521025bea44e107492a096522beb5345c30d3c77d0d31b773280b67ebb0a75d91407fac68
```

## Three stages: heir, then lawyer

Here the heir can act after about six months, with a key and a secret, for example one left in a will. After a year a lawyer and an auditor can also spend together, in case the heir cannot.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Inheritance in three stages
 *
 *   - The owner can spend at any time.
 *   - After about 6 months without a move, the heir can spend with a secret
 *     that the owner left them, for example in a will.
 *   - After about a year, a lawyer and an auditor can spend together, in case
 *     the heir cannot.
 *
 * Both delays count from the owner's last move. An `older` delay cannot exceed
 * 65,535 blocks, about 15 months.
 *
 * Demo keys and hash: the private keys and the secret are public, so anyone
 * could take coins sent here. Replace them all (see example/README.md).
 */

// Path 1: the owner.
(sig_owner: signature)
// Path 2: the heir. sig_owner is empty here.
(sig_owner: signature, secret: string, sig_heir: signature)
// Path 3: lawyer and auditor. sig_owner, secret and sig_heir are empty here.
(sig_owner: signature, secret: string, sig_heir: signature, sig_lawyer: signature, sig_auditor: signature)
{
    if checksig(sig_owner, "03538cab7c27fec3a07bd18603a632bc3829c8266c5e2c1baf45d4947412e56982") {
        return true;
    } else {
        older 26280;
        if sha256(secret) == "1306053c4c4e10385f487cbb39698626475b949640eea239c8b332748e5f65c2"
            && checksig(sig_heir, "027bcab206f04628d3afe398262b39dc6d4b3fbca32f87aa72eb74cb74f658e518") {
            return true;
        } else {
            older 52560;
            return checksig[2,
                (sig_lawyer, "025a3dc8f8534694ca65a65d4612678eff30ed60e154da9a41b27fd0518b25c4cf"),
                (sig_auditor, "03aaebee4e750ad0fa04738bb1ce214d5ad737aefc731c19c70bc8b12214ae58f5")
            ];
        }
    }
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=inheritance) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/inheritance.bithoven)

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Owner | The owner, at any time | nothing special | `sig_owner`, script | 152 vB |
| Heir | The heir with the secret, 26,280 blocks after the last move | version 2, `nSequence` = 26280 | `sig_heir`, `secret` (the secret), empty (no sig_owner), script | 161 vB |
| Lawyer and auditor | Both together, 52,560 blocks after the last move | version 2, `nSequence` = 52560 | empty (extra item for `OP_CHECKMULTISIG`), `sig_auditor`, `sig_lawyer`, empty (no sig_heir), empty (no secret), empty (no sig_owner), script | 171 vB |

Bithoven compiles it to this script (P2WSH, 202 bytes):

```script
<owner's key> OP_CHECKSIG
OP_IF
    OP_1
OP_ELSE
    <26280> OP_CHECKSEQUENCEVERIFY OP_DROP
    OP_SHA256 OP_TOALTSTACK <hash of secret> OP_FROMALTSTACK OP_SWAP OP_EQUAL OP_TOALTSTACK <heir's key> OP_CHECKSIG
    OP_FROMALTSTACK OP_SWAP OP_BOOLAND OP_IF
        OP_1
    OP_ELSE
        <52560> OP_CHECKSEQUENCEVERIFY OP_DROP
        OP_2 <auditor's key> <lawyer's key> OP_2 OP_CHECKMULTISIG
    OP_ENDIF
OP_ENDIF
```

Hex:

```text
2103538cab7c27fec3a07bd18603a632bc3829c8266c5e2c1baf45d4947412e56982ac63516702a866b275a86b201306053c4c4e10385f487cbb39698626475b949640eea239c8b332748e5f65c26c7c876b21027bcab206f04628d3afe398262b39dc6d4b3fbca32f87aa72eb74cb74f658e518ac6c7c9a6351670350cd00b275522103aaebee4e750ad0fa04738bb1ce214d5ad737aefc731c19c70bc8b12214ae58f521025a3dc8f8534694ca65a65d4612678eff30ed60e154da9a41b27fd0518b25c4cf52ae6868
```

## Private and cheaper: taproot

With taproot the recovery rule stays hidden until someone uses it. Your everyday payments look like any other and cost about as little as a transaction can.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target taproot;

/*
 * Taproot wallet with a recovery path
 *
 * The everyday key is not written here. It is the internal key of the taproot
 * output, so normal spends need no script and look like any other
 * single-signature payment. This contract is the one script in the tree: it
 * lets a recovery key spend once the coins have sat still for about a year
 * (52,560 blocks). Whoever holds the recovery key also needs this script and
 * the everyday public key, or they cannot spend.
 *
 * Demo key: its private key is public, so anyone could take coins sent here.
 * Replace it (see example/README.md).
 */

(sig_recovery: signature)
{
    older 52560;
    return checksig(sig_recovery, "5bea44e107492a096522beb5345c30d3c77d0d31b773280b67ebb0a75d91407f");
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=taproot_recovery) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/taproot_recovery.bithoven)

Your everyday key goes into the address, not into the contract:

```js
const payment = bitcoin.payments.p2tr({
  internalPubkey: owner.publicKey.subarray(1), // the everyday key
  scriptTree: { output: script }, // the recovery contract
});
```

To spend with the everyday key, tweak it with the script's hash and sign. The witness is that one signature:

```js
const tweak = bitcoin.crypto.taggedHash("TapTweak", Buffer.concat([payment.internalPubkey, payment.hash]));
const digest = tx.hashForWitnessV1(0, [payment.output], [value], bitcoin.Transaction.SIGHASH_DEFAULT);
tx.setWitness(0, [owner.tweak(tweak).signSchnorr(digest)]);
```

To spend with the recovery key:

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Recovery | The recovery key, 52,560 blocks after the last move | version 2, `nSequence` = 52560 | `sig_recovery`, script, control block | 118 vB |

Bithoven compiles it to this script (P2TR script path, 40 bytes):

```script
<52560> OP_CHECKSEQUENCEVERIFY OP_DROP
<recovery's key> OP_CHECKSIG
```

Hex:

```text
0350cd00b275205bea44e107492a096522beb5345c30d3c77d0d31b773280b67ebb0a75d91407fac
```

## What your heirs need

Write this down for them, and test it with a small amount first:

1. The recovery key.
2. The script, or the `.bithoven` file. The key alone is not enough.
3. For the taproot version, also the **public** half of your everyday key. The script does not contain it, and nobody can spend with the script without it.
4. The secret, if the contract uses one.
5. The date from which the key works, and a short explanation or a person to ask.

## Common mistakes

- **Forgetting to check in.** After the delay, both keys work. If the recovery key is in the wrong hands by then, the coins are at risk.
- **A delay above 65,535 blocks.** That is the limit of `older`, about 15 months. For longer, use `after` with a fixed date and move the coins to a new contract before it comes.
- **Giving the heir the script but not the key, or the key but not the script.** They need both, and for taproot the everyday public key too.
- **One clock for all coins.** Every deposit has its own. When you check in, move all of them.
