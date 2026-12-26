---
title: Lightning to_local output script explained
nav: Lightning to_local
description: How the delayed output of a Lightning commitment transaction works: the revocation path, the CSV delay, the BOLT 3 script and its witness.
order: 8
---
When a Lightning node closes a channel on its own, its balance goes to an output called `to_local`. The node has to wait before it can use the money. During that wait the other side can take everything if the node published an old state.

{{contract lightning_to_local}}

## Why the delay exists

Both nodes hold a signed closing transaction for every past state of the channel. A dishonest node could publish an old one that gave it more money. So:

- For each old state, the other node holds a **revocation key** for this output.
- The delay gives that node time to notice and use the key. 144 blocks is about a day. Real channels agree on their own number when they open.

If the node published the latest state, nobody holds the revocation key, and the money is free after the delay.

## Compared with BOLT 3

This is the script Lightning nodes really use, from [BOLT 3](https://github.com/lightning/bolts/blob/master/03-transactions.md#to_local-output):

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

{{script lightning_to_local}}

A Lightning node expects the BOLT 3 bytes exactly, so use the Bithoven version to learn or to test, not to talk to other nodes.

## How to spend it

{{spends lightning_to_local}}

## Questions

### Who holds the revocation key?

Nobody, until the state is replaced. When both nodes move on to a new state, each gives the other the missing half of the key for the old one.

### What if a node is offline during the delay?

Then nobody punishes an old state. A watchtower is a service that watches the blockchain for a node while it is offline.
