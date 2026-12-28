---
title: Write Bitcoin contracts with an AI assistant
nav: Use with AI assistants
description: Teach Claude Code, Cursor, Codex, ChatGPT and others to write Bithoven: a one-command skill, a prompt to paste, and how to check the result.
order: 9
---
General AI models have seen little Bithoven. Give them the language reference and a way to compile, so that they can correct their own mistakes. Then check the result yourself.

## Coding agents: install the skill

For Claude Code, Codex, Cursor, GitHub Copilot and other agents that support skills:

```bash
npx skills add ChrisCho-H/bithoven
```

The skill holds the [language reference](page:guides/language-reference) and a script that compiles a contract and prints the error. The agent loads it when you ask for a Bitcoin contract.

Without the installer, copy the folder [`skills/bithoven`](https://github.com/ChrisCho-H/bithoven/tree/main/skills/bithoven) into your agent's skills folder. For Claude Code that is `.claude/skills/` in your project.

## Chat assistants: paste this

For an assistant that can open links:

```text
Read https://bithoven-lang.github.io/bithoven/docs/guides/language-reference.md first.

Then write a Bithoven contract with these rules:
- <who can spend, and with what>
- <who else can spend, and after how long>

Use target segwit. Give me the contract, the witness for each path in order, and
what nSequence, nLockTime or transaction version each path needs. List anything
that Bitcoin Script cannot enforce. Do not guess syntax that is not in the
reference.
```

If the assistant cannot open links, open [the reference as Markdown](https://bithoven-lang.github.io/bithoven/docs/guides/language-reference.md) and paste its text before the request.

## Check the result

1. **Compile it** in the [web IDE](https://bithoven-lang.github.io/bithoven/ide/) or with `npm install bithoven`. If there is an error, paste the message back. It names the line and the rule.
2. **Compare it with a tested contract.** Changing one from [the library](page:contracts) is safer than starting from nothing.
3. **Look for what the compiler cannot see:**
   - Is any hash written with `0x`, or not exactly 64 hex digits long (40 for `ripemd160`)?
   - Does a path have both a height and a time?
   - Does the text claim that a path "expires"? Bitcoin cannot do that.
   - Does it claim to check amounts or destinations? Bitcoin Script cannot.
   - For taproot, who holds the internal key? They can spend without the contract.
   - Are the keys yours? An assistant may invent keys, and coins sent to an invented key are lost.
4. **Spend every path on regtest** with [this program](page:guides/spend-a-contract) before you use real money.

Never give an assistant a private key that holds money.

## For tools and crawlers

| File | Content |
|---|---|
| [llms.txt](https://bithoven-lang.github.io/bithoven/docs/llms.txt) | An index of all pages with a line about each |
| [llms-full.txt](https://bithoven-lang.github.io/bithoven/docs/llms-full.txt) | All pages in one Markdown file |
| `<page address>.md` | Any page as Markdown, for example [contracts/htlc.md](https://bithoven-lang.github.io/bithoven/docs/contracts/htlc.md) |
| [examples.json](https://github.com/ChrisCho-H/bithoven/blob/main/example/examples.json) | Every example with its spending paths and witness, for programs |

The contracts and this documentation are under the MIT licence.
