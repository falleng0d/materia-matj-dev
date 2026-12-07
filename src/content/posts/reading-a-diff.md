---
title: What belongs in a commit prompt?
description: A closer look at the context behind AI-Commit’s one-line output.
category: Developer tools
published: 2026-12-07T11:00:00Z
---

A diff shows what changed. It rarely tells you how a team likes to describe a change. Some projects start commit messages with an imperative verb. Others use a type and scope. Even two repositories using the same convention can differ on how much detail belongs in the subject.

## Read the local conventions

AI-Commit gathers recent commits by the current Git user alongside staged and unstaged tracked changes. The history gives the model examples of phrasing. The changes give it something concrete to summarize.

Repository instructions supply a third piece. The tool looks for `CLAUDE.md` and falls back to `AGENTS.md`. A project can carry its conventions beside its code, where they can be reviewed and updated together.

## Inspect the input

Running `ai-commit --dry-run` shows the assembled prompt and token counts without calling the provider. This makes it possible to spot a long generated diff or a noisy instruction file before spending a request on it.

A useful final check is to read the proposed sentence with the diff still open. Does the subject describe the change a reviewer will actually see? If a change spans two independent ideas, that question can also reveal a natural place to split the commit.

[Read the AI-Commit source on GitHub](https://github.com/falleng0d/AI-Commit)
