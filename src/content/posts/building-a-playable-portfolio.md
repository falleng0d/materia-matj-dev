---
title: A playable menu for the web
description: How an Astro homepage runs a terminal, a synthesizer, and a pixel editor inside a Materia UI menu.
category: Interface notes
published: 2026-12-07T12:00:00Z
featured: true
---

Select Synth on the homepage and press A. The panel plays a C and displays its pitch. Switch to Pixel and the same space becomes a grid you can draw in. The program list stays in place, so moving between experiments takes one selection.

## Start with a static page

Astro writes the navigation, project descriptions, and posts into HTML during the build. It also renders the React command menu on the server. Once the page loads, a small browser script connects each menu button to its program.

The terminal accepts a few local commands. Type `whoami` to see the author, `projects` to open the project archive, or `help` to list the available commands.

## Keep the program in its window

Each program occupies its own section of the same Materia UI window. Selecting a command changes the window title and reveals the corresponding section. The other sections stay mounted, which keeps the terminal history and pixel drawing available when you return.

The Code tab shows the source file for the command menu. Astro reads and highlights that file at build time, so editing the menu also updates the example.

## Make the keys predictable

The synth listens for note keys inside the playground and starts its audio context on the first note. In the pixel grid, arrow keys move focus and Space flips the current cell. The grid contributes one stop to the tab order, so a keyboard user can leave the editor without traversing every pixel.
