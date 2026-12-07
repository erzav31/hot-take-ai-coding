# Hot Take — AI Coding Agents

[![make.fun — Hot Take](https://img.shields.io/badge/make.fun-Hot%20Take-blue)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/erzav31/hot-take-ai-coding/blob/main/LICENSE)
[![GitHub repo](https://img.shields.io/badge/GitHub-erzav31%2Fhot--take--ai--coding-black)](https://github.com/erzav31/hot-take-ai-coding)

Entry for the [make.fun "Hot Take" bounty](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
(slug `u-pucuys-hot-take-adf310bb`, $2 prize, 2 paid places).

## The entry

> AI coding agents didn't replace junior devs — they replaced the 3 hours I spent reading docs, and now I spend 4 hours reading their diffs instead.

One sentence, 146 characters, no hedging: the agents did not kill the junior
role — they moved my reading time from docs to diffs, and the diff pile grew.

## How it works

`main.ts` (Node 22, no dependencies) writes that single line to
`/output/entry.txt`. It is fully deterministic: same input, same output, every
run — no network, no randomness, no files read.

```sh
node main.ts            # writes /output/entry.txt
OUTPUT_DIR=./out node main.ts   # local test: writes ./out/entry.txt
```

## Files

- `main.ts` — the program (entrypoint)
- `LICENSE` — MIT
- `.makefun/owner.json` — claim file (wallet of @vina-erza)
