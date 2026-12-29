# Bitcoin vesting script with clawback

The employee gets the coins on a fixed date. If they leave before, the company and an independent trustee can take the coins back together.

```bithoven
pragma bithoven version 0.1.0;
pragma bithoven target segwit;

/*
 * Vesting with clawback
 *
 * The employee can take the coins from 2030-01-01. If they leave before that,
 * the company and an independent trustee can take the coins back together.
 *
 * A timelock opens a path; it never closes one. The clawback still works after
 * 2030-01-01, so the trustee must refuse to sign from then on, and the
 * employee should move the coins soon after the date.
 *
 * Demo keys: their private keys are public, so anyone could take coins sent
 * here. Replace them (see example/README.md).
 */

// Path 1: the employee, from 2030-01-01.
(vested: bool, sig_employee: signature)
// Path 2: company and trustee, at any time.
(vested: bool, sig_company: signature, sig_trustee: signature)
{
    if vested {
        after 1893456000;
        return checksig(sig_employee, "028fd013b75e1db04cfe200a29e873bb90e869ab851ee7a783356ab75a3303bf53");
    } else {
        return checksig[2,
            (sig_company, "02a839d8c9f03f666ad0778e829e17e5483d34786807e6a579b591ba2f20a24775"),
            (sig_trustee, "02fbca276963a5971ee0e901ca934da6be4293283c34fbfd8f0cdb28daccbf7e41")
        ];
    }
}
```

[Open in the web IDE](https://bithoven-lang.github.io/bithoven/ide/?example=vesting) · [Source file](https://github.com/ChrisCho-H/bithoven/blob/main/example/vesting.bithoven)

## The clawback does not expire

A timelock opens a path. It never closes one. So after the vesting date the clawback path still works, and the first transaction to confirm wins. Two things protect the employee:

- **The trustee** must refuse to sign a clawback after the date. That is why the company cannot do it alone.
- **The employee** should move the coins soon after the date.

If the employee should never lose the coins once the date is set, leave out the second path. It is then a plain [timelock](https://bithoven-lang.github.io/bithoven/docs/contracts/timelock.md).

## How to spend it

| Path | Who and when | Transaction needs | Witness items, in order | Size, 1 input and 1 output |
|---|---|---|---|---|
| Vested | The employee, from 1 January 2030 | `nLockTime` ≥ 1893456000, `nSequence` below `0xffffffff` | `sig_employee`, `01` (vested is true), script | 131 vB |
| Clawback | The company and the trustee, at any time | nothing special | empty (extra item for `OP_CHECKMULTISIG`), `sig_trustee`, `sig_company`, empty (vested is false), script | 149 vB |

## Compiled script

Bithoven compiles it to this script (P2WSH, 116 bytes):

```script
OP_IF
    <1893456000> OP_CHECKLOCKTIMEVERIFY OP_DROP
    <employee's key> OP_CHECKSIG
OP_ELSE
    OP_2 <trustee's key> <company's key> OP_2 OP_CHECKMULTISIG
OP_ENDIF
```

Hex:

```text
630480d8db70b17521028fd013b75e1db04cfe200a29e873bb90e869ab851ee7a783356ab75a3303bf53ac67522102fbca276963a5971ee0e901ca934da6be4293283c34fbfd8f0cdb28daccbf7e412102a839d8c9f03f666ad0778e829e17e5483d34786807e6a579b591ba2f20a2477552ae68
```

## Monthly vesting

Use one deposit per month, each with its own date. This makes the timing visible on the blockchain, and a clawback takes only what has not vested yet. In JavaScript, fill in the date for each one:

```js
const dates = [0, 1, 2, 3].map((month) => Date.UTC(2030, month, 1) / 1000);
const contracts = dates.map((date) => source.replace("after 1893456000;", `after ${date};`));
```

## Common mistakes

- **Counting from the wrong moment.** `after` is a fixed date for everyone. `older` would count from the block that confirms the deposit.
- **A trustee who depends on the company.** Then the company controls both clawback keys.
