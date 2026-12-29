# Two-factor bitcoin wallet with a time-out

Every payment needs your key and a second one, held by a service that checks limits or asks you to confirm. If the service goes away, your key alone works after 90 days.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Two-factor wallet
 *
 * Spending takes the user's key and a co-signing service's key. If the service
 * disappears, the user can spend alone 90 days (12,960 blocks) after the
 * deposit confirms. The service can never spend alone.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: the user and the service, at any time.
(sig_user: signature, with_service: bool, sig_service: signature)
// Path 2: the user alone, after 90 days.
(sig_user: signature, with_service: bool)
{
    // Both paths need the user, so check that once, before the branch.
    verify checksig(sig_user, "03c6d0aec4961262d3281c928da18b932d6ba7454edc6cbd4bcdd4a49e5a36cd32");
    if with_service {
        return checksig(sig_service, "027235af831cb737eb362d4c4195d9fb22a1dff5413ffd8f849c7557d0d29cf56a");
    } else {
        older 12960;
        return true;
    }
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=two_factor_wallet) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/two_factor_wallet.bithoven)

## How it works

Both paths need your signature, so the contract checks it once, before the `if`. That is also why `sig_user` comes first in both declarations: items used before a branch must be the same in every path below it.

The service can block a payment, but it can never spend on its own. After 90 days it cannot even block.

## How to spend it

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| With the service | The user and the service, at any time | nothing special | `sig_service`, `01` (with_service is true), `sig_user`, script | 140 vB |
| Alone | The user, 12,960 blocks after the deposit | version 2, `nSequence` = 12960 | empty (with_service is false), `sig_user`, script | 122 vB |

## Compiled script

Bithoven compiles it to this script (P2WSH, 79 bytes):

```script
<user's key> OP_CHECKSIGVERIFY
OP_IF
    <service's key> OP_CHECKSIG
OP_ELSE
    <12960> OP_CHECKSEQUENCEVERIFY OP_DROP
    OP_1
OP_ENDIF
```

Hex:

```text
2103c6d0aec4961262d3281c928da18b932d6ba7454edc6cbd4bcdd4a49e5a36cd32ad6321027235af831cb737eb362d4c4195d9fb22a1dff5413ffd8f849c7557d0d29cf56aac6702a032b2755168
```

## Keep the service in control

After 90 days the second factor is gone for those coins. To keep it, move the coins to the same contract again, signed by you and the service, before the time is up. Each deposit has its own clock.

## Variations

- **Leave at a fixed date.** Replace `older 12960;` with `after 1893456000;` and all deposits open on the same day.
- **A second key of your own.** If you hold both keys, for example on a hardware wallet and on a phone, this is a 2-of-2 that survives the loss of the second key. The first key works alone after 90 days, so make it the one that is harder to steal, and keep a backup of it: without it the coins are lost.

## Common mistakes

- **Making the delay too short.** A thief who has your key only has to wait. The delay must be longer than you need to notice and move the coins with the service's help.
- **Testing only the happy path.** Try the path without the service on regtest, or with a small amount, before you rely on it.
