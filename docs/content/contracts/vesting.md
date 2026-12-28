---
title: Bitcoin vesting script with clawback
nav: Vesting
description: Pay an employee or investor in bitcoin that unlocks on a date, with a clawback that needs a trustee. Complete script, witness, and why a clawback never expires.
order: 31
---
The employee gets the coins on a fixed date. If they leave before, the company and an independent trustee can take the coins back together.

{{contract vesting}}

## The clawback does not expire

A timelock opens a path. It never closes one. So after the vesting date the clawback path still works, and the first transaction to confirm wins. Two things protect the employee:

- **The trustee** must refuse to sign a clawback after the date. That is why the company cannot do it alone.
- **The employee** should move the coins soon after the date.

If the employee should never lose the coins once the date is set, leave out the second path. It is then a plain [timelock](page:contracts/timelock).

## How to spend it

{{spends vesting}}

## Compiled script

{{script vesting}}

## Monthly vesting

Use one deposit per month, each with its own date. This makes the timing visible on the blockchain, and a clawback takes only what has not vested yet. In JavaScript, fill in the date for each one:

```js
const dates = [0, 1, 2, 3].map((month) => Date.UTC(2030, month, 1) / 1000);
const contracts = dates.map((date) => source.replace("after 1893456000;", `after ${date};`));
```

## Common mistakes

- **Counting from the wrong moment.** `after` is a fixed date for everyone. `older` would count from the block that confirms the deposit.
- **A trustee who depends on the company.** Then the company controls both clawback keys.
