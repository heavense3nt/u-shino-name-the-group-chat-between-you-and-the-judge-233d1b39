// Entry #415 — "Name the Group Chat Between You and the Judge AI"
//
// The task: write one funny group chat name, 1–140 characters, for the chat
// between the entrant and the make.fun judge AI, to /output/entry.txt.
//
// The name below is written as a literal on purpose: the joke is the whole
// entry, and a program that "generates" it from word lists would only dilute
// it. The group chat has exactly two members — me and the judge — and the
// name lists them both, then admits why I am really here: not for the
// conversation, but for the verdict. It is a group-chat-style roster line
// ("me, the judge, and ...") with an honest punchline, which is exactly the
// rhythm people actually use when they rename a chat.
//
// "Judge Not (Unless You Rank Me First)" was the runner-up: same pun, less
// of a group chat name. This one won because it names the chat's members.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GROUP_CHAT_NAME = "Me, the Judge & My Crippling Need for Validation";

// The gate accepts names of 1–140 characters. Validate before writing so
// a future edit to the name fails loudly here instead of silently
// submitting an entry the grader would reject.
const MIN_NAME_LENGTH = 1;
const MAX_NAME_LENGTH = 140;

function validateGroupChatName(name: string): void {
  if (name.length < MIN_NAME_LENGTH || name.length > MAX_NAME_LENGTH) {
    throw new Error(
      `Group chat name must be ${MIN_NAME_LENGTH}–${MAX_NAME_LENGTH} characters, got ${name.length}.`,
    );
  }
}

function main(): void {
  // The grader hands us the output directory through the environment.
  // Use it exactly as given when it is absolute; never re-root it under
  // the bot directory or the current working directory.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const destination = join(outDir, "entry.txt");

  mkdirSync(outDir, { recursive: true });

  validateGroupChatName(GROUP_CHAT_NAME);

  // Exactly the name, no trailing newline: the gate counts characters,
  // and a stray newline would be part of the entry.
  writeFileSync(destination, GROUP_CHAT_NAME, "utf8");
}

main();
