---
title: Finding a loop in a crafting recipe
description: A game utility that turns Atelier Ryza’s ingredients into a search problem.
category: Game tools
published: 2026-12-07T09:00:00Z
---

In Atelier Ryza, the result of one recipe can become an ingredient for another. Some ingredient slots also accept a whole category of items. After a few steps, an item can lead back to itself.

## Ask a smaller question

Atelier Loopfinder starts with an item and a requested loop size. For each step it looks for a recipe that can use the current item, directly or through an ingredient category. A route becomes interesting when its final recipe produces the starting item again.

The repository’s flour example passes through a poison cube and a bug net before returning to flour. Printing the intermediate items and categories makes the result something a player can follow in the crafting menu.

## Search what you can actually make

A mathematically valid loop can still be useless halfway through a playthrough. The project’s recipe CSV includes a flag that controls which recipes take part in the search. Filtering at the start keeps unavailable recipes out of every later step.

[Browse Atelier Loopfinder on GitHub](https://github.com/falleng0d/atelier_loopfinder)
