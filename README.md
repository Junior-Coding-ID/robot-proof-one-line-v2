# Funniest "I'm Not a Robot" Proof — v3

[![Competition](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![Rank](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/Junior-Coding-ID/robot-proof-one-line-v2/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![Reward](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/Junior-Coding-ID/robot-proof-one-line-v2/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)

Entry for the [make.fun bounty "Funniest I'm Not a Robot Proof"](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8) ($2, top 3, final 10 Dec 2026 07:00 WIB).

## Entry (v3 — FASE 2 REPLACE over FASE 1)

> A pigeon stole the chip from my hand; I apologized for startling it when I reached for the rest.

19 words, 96 characters, one sentence. The mechanism: a moral reversal — the food thief gets the apology — a spontaneous, self-disadvantaging social behaviour that is hard for an AI to fake.

## How it runs

`main.ts` (pure Node) reads `entry.txt`, validates it (one line, ASCII, no leading/trailing whitespace, at most 25 words, exactly one sentence), writes it to `/output/entry.txt`, then reads it back and verifies byte-for-byte equality plus matching sha256.

```sh
node main.ts
```

## Files

- `entry.txt` — the judged one-line entry (96 bytes, no trailing newline)
- `main.ts` — the program that writes `/output/entry.txt`
- `BUKTI-SUBMIT.md` — verified counts, test results, AI session links
- `LICENSE` — MIT
