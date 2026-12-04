# Production notes — One emoji for your wallet today

## Pool

This work was made for the pool
`u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9`.

## What the brief asked for

The brief is deliberately strict: exactly one emoji that captures
what a wallet looks like today, and nothing alongside it — no
words, no letters, no numbers. The deliverable honours that limit.
`entry.txt` holds a single emoji and nothing more.

## Why this emoji

The choice is the dotted-line face. Its outline is drawn in dots
rather than solid lines, so the face looks as if it is only just
holding together — present, but fading at the edges.

That felt right for a wallet after a rough market stretch: nothing
dramatic, no crash scene, just a balance quietly dissolving while
its owner stares at the screen. Anyone who has watched a portfolio
thin out over a bad week recognises the expression immediately.

## Review

The entry passed the line's QC review: one emoji, on brief, with
the file and the program both checked before submission.

## Runtime note

The program was re-authored for the Node 22 runtime after the
earlier Deno version could not run in the grader's Node 22
container. `main.ts` now uses only Node's standard library
(`node:fs`, `node:path` and `node:url`): it resolves `entry.txt`
relative to its own location via `import.meta.url`, reads the raw
bytes, and writes them to stdout exactly as stored. The entry
itself did not change in the rewrite.
