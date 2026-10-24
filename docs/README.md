# Demo

[demo.mp4](demo.mp4) — a 48-second animated introduction to this project, rendered with [Remotion](https://www.remotion.dev/) at 1920x1080 / 30fps.

Scenes:

1. Title — what this patch is
2. Pain point — the stock `Fn+F9` opens a Lenovo support page
3. Live demo — pressing `Fn+F9` toggles Steam Big Picture, with the real decision path of `F9Hub.exe`
4. Installer pipeline — backup, stop service, drop launcher, in-place binary patch, restart
5. Engineering highlights — heuristic window scoring, three-level graceful close, four-level Steam discovery, silent single-shot launcher
6. Quick start — install and restore commands

## Rebuilding

The Remotion project source lives in [demo-src/](demo-src/). To re-render the video after editing:

```bash
cd docs/demo-src
npm install
npm run render     # renders out/demo.mp4
npm run studio     # optional: preview and tweak in Remotion Studio
```
