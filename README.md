# prototype-canvas

A reusable page for prototyping an app before it is built: every screen is real HTML inside a
frame on a pan-and-zoom canvas, the arrows between frames are drawn from the buttons themselves,
and a play mode walks one role's path screen by screen.

Plain HTML, CSS and JavaScript. No framework, no build step, no dependency.

## Status

| Part | State |
|---|---|
| Repository | Created 2026-12-09, private |
| The canvas kit (`canvas.css`, `canvas.js`) | Being extracted from its first project; not here yet |
| Starter board, usage guide | Not written yet |

## How it is meant to be used

A project keeps its own boards in its own repository and takes the kit from here. This repository
holds the tool only, never a project's screens.

## What a board does

- **Canvas**: pan, zoom, frames grouped in sections, a layers panel.
- **Arrows**: a button carries `data-ke="<frame id>"`; the arrow is drawn from that attribute, so
  the drawing cannot drift from the behaviour.
- **Notes**: selecting a frame lists its numbered buttons, where each leads and when it is disabled.
- **States**: a frame can carry named states (filled, empty, blocked).
- **Play**: one path per role, one screen at a time, inside a device body.
