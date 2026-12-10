# Grapes

Grapes is a desktop blogging and social reading app for macOS, Windows and Linux. It's built with [Tauri 2](https://v2.tauri.app/) and Rust, with a React + TypeScript frontend styled with Tailwind CSS and [shadcn/ui](https://ui.shadcn.com/).

> **Status:** early prototype. The interface is complete enough to click through, but it runs on built-in sample data. Nothing is saved yet, and the app doesn't connect to a backend or network.

## Features

- **Home feed**: a list of posts with authors, images, tags and engagement counts, plus a "Trending" side panel on wide windows.
- **Thread view**: open a post to read it in full, like or repost it, copy its text to the clipboard, report it, and add comments.
- **Reads**: a reading list of long-form articles.
- **Explore**: trending topics and suggested content.
- **Bookmarks, Notifications, Messages and Downloads** pages.
- **User profiles** with posts, replies, media and likes tabs.
- **Premium** and **Settings** pages.

## Tech stack

| Layer         | Technology                                                        |
| ------------- | ----------------------------------------------------------------- |
| Desktop shell | Tauri 2 (Rust)                                                    |
| UI            | React 18, TypeScript, React Router                                |
| Styling       | Tailwind CSS v4, shadcn/ui (Radix primitives), lucide-react icons |
| Tooling       | Vite 6, ESLint 9 (typescript-eslint, eslint-plugin-react), pnpm   |
| CI / releases | GitHub Actions + `tauri-apps/tauri-action`                        |

## Project structure

```
.
├── src/                 # React frontend
│   ├── App.tsx          # Layout, routing and section switching
│   ├── components/      # Pages (feed, thread, reads, profile, ...) and UI pieces
│   │   └── ui/          # shadcn/ui components
│   └── lib/utils.ts     # `cn()` class-name helper
├── src-tauri/           # Tauri / Rust application
│   ├── src/             # Rust entry points
│   ├── capabilities/    # Tauri permission capabilities
│   └── tauri.conf.json  # App name, identifier, window and bundle config
└── .github/workflows/   # Release pipeline
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or newer, and [pnpm](https://pnpm.io/) 10
- [Rust](https://www.rust-lang.org/tools/install) (stable), installed with `rustup`
- The Tauri system dependencies for your OS (see [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/)):
  - **macOS**: Xcode Command Line Tools (`xcode-select --install`)
  - **Windows**: Microsoft C++ Build Tools and WebView2
  - **Linux**: `libwebkit2gtk-4.1-dev`, `librsvg2-dev`, `libappindicator3-dev` and the other packages listed in the Tauri docs

### Development

```bash
pnpm install
pnpm tauri dev
```

`pnpm tauri dev` starts the Vite dev server on `http://localhost:1420` and opens the app in a native window with hot reload.

To work on only the UI, you can run `pnpm dev` and open `http://localhost:1420` in a browser. The frontend doesn't call any Tauri APIs, so it works fully there.

### Useful scripts

| Command            | What it does                                            |
| ------------------ | ------------------------------------------------------- |
| `pnpm dev`         | Start the Vite dev server (frontend only)               |
| `pnpm build`       | Type-check with `tsc` and build the frontend to `dist/` |
| `pnpm lint`        | Run ESLint                                              |
| `pnpm tauri dev`   | Run the desktop app in development mode                 |
| `pnpm tauri build` | Build native installers for your current OS             |

## Building

```bash
pnpm tauri build
```

This builds the frontend and then compiles the Rust app in release mode. Installers go in `src-tauri/target/release/bundle/`: `.dmg`/`.app` on macOS, `.msi`/`.exe` (NSIS) on Windows, and `.deb`/`.rpm`/`.AppImage` on Linux. Each OS can only build its own installers. Use the release workflow below to build all three.

## Releases

`.github/workflows/release.yml` uses the official [`tauri-apps/tauri-action`](https://github.com/tauri-apps/tauri-action). Pushing a tag that starts with `v` starts a build on four runners:

- macOS (Apple Silicon, `aarch64-apple-darwin`)
- macOS (Intel, `x86_64-apple-darwin`)
- Ubuntu 22.04
- Windows

The installers are attached to a **draft** GitHub Release named after the tag. You can review the draft and then publish it.

To cut a release:

1. Bump the version in `package.json`, `src-tauri/Cargo.toml` and `src-tauri/tauri.conf.json`.
2. Commit the change, then tag and push it:

   ```bash
   git tag v0.1.0
   git push origin v0.1.0
   ```

3. When the workflow finishes, open **Releases** on GitHub, check the draft and publish it.

The builds aren't code-signed. macOS Gatekeeper and Windows SmartScreen will warn users when they first open the app.

## Recommended IDE setup

[VS Code](https://code.visualstudio.com/) with the [Tauri](https://marketplace.visualstudio.com/items?itemName=tauri-apps.tauri-vscode) and [rust-analyzer](https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer) extensions.
