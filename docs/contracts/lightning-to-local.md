# Lightning to_local output script explained

When a Lightning node closes a channel on its own, its balance goes to an output called `to_local`. The node has to wait before it can use the money. During that wait the other side can take everything if the node published an old state.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Lightning: a node's own balance after it closes a channel alone
 *
 * The node can take its balance after a delay (144 blocks here). If it
 * published an old state of the channel, the other side holds the revocation
 * key for that state and can take everything first.
 *
 * These are the spending rules of BOLT 3's to_local output, not the same
 * bytes. Lightning nodes expect the exact BOLT 3 script, so use this to learn,
 * not to replace it.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: penalty for publishing an old state.
(penalty: bool, sig_revocation: signature)
// Path 2: the node's own balance, after the delay.
(penalty: bool, sig_local_delayed: signature)
{
    if penalty {
        return checksig(sig_revocation, "028c4cf7e5bd4d2559bd3eb74e1f0cd47c84f48f220516df6ad20a9e2dec7706bb");
    } else {
        older 144;
        return checksig(sig_local_delayed, "0389910454151b5b9f68f3ff351fce91c229bb36fdec77cce9a6de94fa48b97366");
    }
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=lightning_to_local) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/lightning_to_local.bithoven)

## Why the delay exists

Both nodes hold a signed closing transaction for every past state of the channel. A dishonest node could publish an old one that gave it more money. So:

- For each old state, the other node holds a **revocation key** for this output.
- The delay gives that node time to notice and use the key. 144 blocks is about a day. Real channels agree on their own number when they open.

If the node published the latest state, nobody holds the revocation key, and the money is free after the delay.

## Compared with BOLT 3

This is the script in the Lightning specification, [BOLT 3](https://github.com/lightning/bolts/blob/master/03-transactions.md#to_local-output):

```script
OP_IF
    <revocationpubkey>
OP_ELSE
    <to_self_delay>
    OP_CHECKSEQUENCEVERIFY OP_DROP
    <local_delayedpubkey>
OP_ENDIF
OP_CHECKSIG
```

The Bithoven version enforces the same rules with one more byte, because each path ends in its own `OP_CHECKSIG`:

Bithoven compiles it to this script (P2WSH, 78 bytes):

```script
OP_IF
    <revocation's key> OP_CHECKSIG
OP_ELSE
    <144> OP_CHECKSEQUENCEVERIFY OP_DROP
    <local_delayed's key> OP_CHECKSIG
OP_ENDIF
```

Hex:

```text
6321028c4cf7e5bd4d2559bd3eb74e1f0cd47c84f48f220516df6ad20a9e2dec7706bbac67029000b275210389910454151b5b9f68f3ff351fce91c229bb36fdec77cce9a6de94fa48b97366ac68
```

A Lightning node expects the BOLT 3 bytes exactly, so use the Bithoven version to learn or to test, not to talk to other nodes.

## How to spend it

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Penalty | The other side, with the revocation key | nothing special | `sig_revocation`, `01` (penalty is true), script | 122 vB |
| Own balance | The node, 144 blocks after the close | version 2, `nSequence` = 144 | `sig_local_delayed`, empty (penalty is false), script | 121 vB |

## Questions

### Who holds the revocation key?

Nobody, until the state is replaced. When both nodes move on to a new state, each gives the other the missing half of the key for the old one.

### What if a node is offline during the delay?

Then nobody punishes an old state. A watchtower is a service that watches the blockchain for a node while it is offline.
