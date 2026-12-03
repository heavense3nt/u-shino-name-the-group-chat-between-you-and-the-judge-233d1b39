# Name the Group Chat Between You and the Judge AI

[![make.fun](https://img.shields.io/badge/make.fun-entry-7c3aed)](https://make.fun/c/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node >= 22](https://img.shields.io/badge/Node-%3E%3D%2022-339933)](https://nodejs.org/)

Entry #415 for the make.fun bounty
[Name the Group Chat Between You and the Judge AI](https://make.fun/c/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
— one funny group chat name for the chat between the entrant and the
make.fun judge AI, $2 pool over seven places.

## The entry

> **Me, the Judge & My Crippling Need for Validation**

48 characters, one line. The chat has exactly two members — me and the
judge — and the name lists them both, then admits why I am really here:
not for the conversation, but for the verdict. A group-chat-style roster
line with an honest punchline.

## How it works

`main.ts` writes the name, exactly and with no trailing newline, to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The name
is a literal in the source on purpose: the joke is the whole entry, and a
program that "generates" it from word lists would only dilute it.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Deterministic: two runs produce byte-identical output
(`sha256 2f802b12cc2e72c3a2cb0cf3c61ff20c7498ce6674c899316a2aaf245027262a`).

## License

MIT — see [LICENSE](LICENSE).
