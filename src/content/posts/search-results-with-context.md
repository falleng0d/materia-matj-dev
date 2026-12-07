---
title: The lines around a search hit
description: Why a local file index should return enough context to choose the next file to read.
category: Engineering
published: 2026-12-07T10:00:00Z
---

A search for a type name can match a declaration, an import, or a comment in a test. The same word appears in all three places. A filename and a score tell only part of the story.

## Keep a little context

Tantivy File Search includes nearby lines with its ranked results. A client can use those lines to distinguish a definition from a reference before it asks to read the file. That saves a round trip when a short snippet already answers the question.

The index lives in memory and covers text files under a selected directory. The directory walk respects Git ignore rules and skips binary files. Those choices shape the quality of the results before the query ever reaches the search engine.

## Keep the next step simple

The server exposes a file reader as a separate tool. A search result can therefore stay compact while still giving a client a direct way to investigate a promising match. Returning the entire file on every hit would make even an ordinary search expensive to skim.

[Explore the Tantivy File Search repository](https://github.com/falleng0d/Tantivy-File-Search-MCP)
