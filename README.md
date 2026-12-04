# One emoji for your wallet today

Some days a portfolio needs a whole report. Other days one emoji
says everything. This entry is built around that second idea: a
single-emoji fortune for a crypto wallet, chosen to sum up how the
wallet feels right now, at a glance, with no explanation attached.

[![make.fun entry](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/Houyuang/one-emoji-for-your-wallet-today/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/Houyuang/one-emoji-for-your-wallet-today/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)

## Running it

You will need Node 22 (or a newer Node release that can run
TypeScript files directly). From this directory, run:

```sh
node main.ts
```

The program finds `entry.txt` next to itself, reads it, and writes
those exact bytes to stdout — the emoji, and nothing else. It works
from any working directory, and if the entry file cannot be read it
reports the problem on stderr and exits with code 1.

## Files

- `entry.txt` — the entry itself: one emoji, stored on its own.
- `main.ts` — the small Node program that prints the entry verbatim.
