---
title: A tiny workstation for the web
description: How the little computer on this homepage turns a static Astro page into a place to play.
category: Interface notes
published: 2026-12-07T12:00:00Z
featured: true
---

The computer on the homepage has three programs. You can type a command, play a note, or draw a pixel. Each starts with a button and a small state change. Together they give the illustration a reason to exist beyond decoration.

## Start with a static page

Astro writes the navigation, project descriptions, and posts into the HTML during the build. A visitor can follow a project link before the workstation script has started. Astro renders the Materia UI command menu into HTML. The program controls then use native browser APIs for keyboard input, drawing, and sound.

The terminal has a deliberately small vocabulary. Try `whoami` to see who built the site, or `projects` to open the project archive. An allowlist maps each command to a response or a local route. That keeps the prompt predictable and makes it easy to discover with `help`.

## Give the controls a physical home

The original workstation artwork uses a limited palette, an angled keyboard, and a few bright pixels in the glass. Switching modes swaps the image on the monitor. Opening the program brings its controls up to a size that also works on a phone.

The program window, navigation, and project cards share Materia UI’s Classic Blue palette and silver bevels. Switch the playground to Code to read the React component that renders the command menu.

## Make the playful parts optional

The synthesizer starts its audio context on the first note. The pixel editor works with a pointer or a keyboard. Closing either puts focus back on the workstation. These are small implementation details, but they determine whether an experiment feels like part of the site.
