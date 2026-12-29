---
title: Bitcoin inheritance script (dead man's switch)
nav: Inheritance
description: Leave bitcoin to your heirs with a dead man's switch: a recovery key works only after a year without a move. Three tested scripts and how to use them.
order: 20
---
You keep full control of your coins. If you stop moving them for a year, a second key can spend them. No third party holds your money or has to be told that you are gone.

{{contract recovery_wallet}}

## How it works

- You spend with your own key at any time, as with a normal wallet.
- `older 52560` counts blocks since the coins last moved: about a year.
- **To check in, send the coins to the same contract again.** That starts the clock again. Do it every six months or so. When you pay someone, send the change to the same contract too.
- Your heir, or your own backup, holds the recovery key. It is useless until the year is over.

## How to spend it

{{spends recovery_wallet}}

This contract branches on your signature instead of a flag. To take the recovery path, give an empty item in place of `sig_owner`.

## Compiled script

{{script recovery_wallet}}

## Three stages: heir, then lawyer

Here the heir can act after about six months, with a key and a secret, for example one left in a will. After a year a lawyer and an auditor can also spend together, in case the heir cannot.

{{contract inheritance}}

{{spends inheritance}}

{{script inheritance}}

## Private and cheaper: taproot

With taproot the recovery rule stays hidden until someone uses it. Your everyday payments look like any other and cost about as little as a transaction can.

{{contract taproot_recovery}}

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

{{spends taproot_recovery}}

{{script taproot_recovery}}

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
