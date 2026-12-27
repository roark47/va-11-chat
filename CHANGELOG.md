# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.0] - 2026-12-27

**Before upgrading:** Room links now grant access without a guest password, including access
to the last 100 messages. Back up your data and secrets and review old links. Use a fresh
volume and new rooms if previous link holders should no longer have access.

### Added

- Guests choose one of eight original pixel faces when they take a seat. The face stays on that
  seat and appears beside each chat bubble. Messages from before a face was chosen use the
  default portrait.
- A browser-only demo on the project site and a recorded walkthrough in both READMEs.

### Changed

- Hosts set 2–50 online seats per room and share a link. Guests join with a nickname.
- The front door points hosts to the admin page. The invite and join screens explain who
  can read recent messages and what happens when the room is empty.

### Fixed

- The message list fits above the composer on small screens, including after a resize.
- The Pages badge opens the demo. Project links now point directly to the current repository.

## [1.1.0] - 2026-07-22

### Added

- Installable PWA support with a standalone home-screen experience, application icons, manifest,
  and offline application shell.
- Automatic session recovery that opens the last authenticated chat room from the PWA or site
  root.
- Optional 30-day trusted-device login backed by an `HttpOnly` cookie.
- Live, reconnecting, and offline connection indicators in the chat toolbar.
- Stable message identifiers for reconnect-safe message de-duplication.
- Server-side WebSocket ping/pong heartbeats for detecting stale mobile and proxy connections.

### Changed

- Consolidated notification handling and PWA caching into one service worker.
- Improved the mobile chat toolbar layout to accommodate connection and installation controls.
- Documented home-screen installation, session persistence, and the current Web Push boundary.

### Fixed

- Reconnect automatically after WebSocket disconnects, network changes, and returning from a
  suspended mobile browser.
- Re-sync recent message history after reconnection so messages received during an interruption
  become visible without refreshing the browser.
- Preserve the message composer contents when a send is attempted while disconnected.

## [1.0.0] - 2026-06-15

### Added

- Initial VA-11 Chat release with password-protected channels, native WebSocket chat, encrypted
  local message history, browser notifications, and the administration interface.

[1.2.0]: https://github.com/roark47/va-11-chat/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/roark47/va-11-chat/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/roark47/va-11-chat/releases/tag/v1.0.0
