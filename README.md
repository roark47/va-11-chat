# VA-11 Chat

**A self-hosted cyberpunk chat bar for friends.** Open a room after a movie, save a few seats for the people who stayed through the credits, and send them one link. They pick a nickname and a pixel face. No guest accounts or database required.

**[Try the browser demo](https://roark47.github.io/va-11-chat/#demo)** · [Run with Docker](#docker-compose) · [Use Node.js](#local-development) · [中文文档](./README.zh-CN.md)

[![A host opens Midnight Soda, June picks a pixel face and three friends discuss a movie in the chat room](./docs/assets/walkthrough.gif)](https://roark47.github.io/va-11-chat/#demo)

The demo uses scripted replies and keeps your messages in the current tab. The GIF shows the real app.

[![CI and Pages](https://github.com/roark47/va-11-chat/actions/workflows/pages.yml/badge.svg)](https://github.com/roark47/va-11-chat/actions/workflows/pages.yml)
[![GitHub Pages](https://img.shields.io/badge/Pages-try_the_demo-16736c)](https://roark47.github.io/va-11-chat/#demo)
[![License](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)

## At the counter

- **Host a small group.** Give each room a name and a note. Set a limit of 2–50 simultaneous guests, with 8 seats by default. Share the room link only with people you trust.
- **Join from a browser.** Choose from eight original pixel faces. Each message keeps the face you used when you sent it. Switch between the neon and minimal themes at any time.
- **Come back later.** The app reconnects after network interruptions and reloads recent messages. You can remember a seat on one device for 30 days.

**Who can read the conversation?** Anyone with the link can join when a seat is free and read up to 100 recent messages, even after everyone leaves. The host can read them too. [Storage and privacy](#storage-and-privacy)

> [!IMPORTANT]
> **Upgrading from v1.1.0 or earlier?** Room links replace per-guest passwords. Back up your data and secrets first. Review old room URLs before upgrading. If previous link holders should no longer have access, start with fresh rooms on a separate data volume. Keep the original backup offline.

## Docker Compose

For a fresh install, run these commands in a terminal with Git and Docker Compose.

```sh
git clone https://github.com/roark47/va-11-chat.git
cd va-11-chat
cp -n .env.production.example .env.production
```

Edit `.env.production`. Replace the placeholders for `ADMIN_PASSWORD`, `COOKIE_SECRET` and `MESSAGE_SECRET` with three different random values. Keep a secure backup of the message secret.

```sh
docker compose up --build -d
```

### Open your first room

1. Go to [localhost:3000/admin](http://localhost:3000/admin) and sign in with `ADMIN_PASSWORD`. The [front door](http://localhost:3000/) is for returning guests.
2. Choose a room name and a seat limit, then click **Open the room** → **Copy room link**.
3. Paste the link into a private window, enter a nickname, choose a face and click **Take a seat**. To test a second guest on the same machine, use a separate browser profile. Admin and guest sessions share a cookie within each profile.

**Inviting friends on other devices?** A `localhost` link only works on your machine. Run one long-lived instance behind an HTTPS reverse proxy with WebSocket upgrades enabled for `/ws`. Open `/admin` on that HTTPS address and copy the link there. Keep the data disk attached. GitHub Pages serves only the project site and demo.

## Local development

Use Node.js 22 or later and npm in the cloned repository. Set the three secrets in the shell or copy `.env.example` to `.env`, replace the placeholders and load it explicitly.

```sh
npm ci
cp -n .env.example .env
# Edit .env before starting the server.
node --env-file=.env --import tsx src/server.ts
```

If the variables are already exported, use `npm run dev`. Follow [Open your first room](#open-your-first-room). For a production build, run `npm run build` and then `NODE_ENV=production npm start` with the production variables exported.

## Storage and privacy

| What                                                       | Where it lives                                             |
| ---------------------------------------------------------- | ---------------------------------------------------------- |
| Room names, notes, seat limits, nicknames and face choices | Plain JSON in `DATA_DIR/channels.json`                     |
| Up to 100 recent messages per room                         | Encrypted records in `DATA_DIR/messages/{channelId}.jsonl` |
| Current seat                                               | A signed `HttpOnly` cookie in your browser                 |

Messages use AES-256-GCM at rest. The server decrypts them to deliver history. There is **no end-to-end encryption**. A nickname is a display name and can be reused when its owner is offline. Anyone who obtains the link can pass it on.

**Leave the seat** clears the browser session. It leaves the room history and saved nickname in place. **Delete room** removes the room and its history from the running server and retires the link. Backups remain separate.

## Configuration

| Variable                | Purpose                                                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------------------------------- |
| `ADMIN_PASSWORD`        | Password for the host at `/admin`                                                                             |
| `COOKIE_SECRET`         | Signs session cookies. Required in production                                                                 |
| `MESSAGE_SECRET`        | Encrypts history. Required in production and must differ from `COOKIE_SECRET`. Keep it stable across restarts |
| `PORT`                  | HTTP and WebSocket port, default `3000`                                                                       |
| `DATA_DIR`              | Defaults to `data/`. Compose mounts the `va-11-data` volume at `/app/data`                                    |
| `INITIAL_CHANNELS_PATH` | Optional seed file used only when `channels.json` is missing                                                  |
| `NODE_ENV`              | Set to `production` for secret checks and secure cookies                                                      |

Admin login and join attempts share a limit of 10 per IP per 10 minutes. Chat allows 8 messages per user per 10 seconds. Limits are in memory and reset on restart. Keep the deployment to one instance.

## On your phone

Select **Keep this seat on this device for 30 days** when joining. In the room, choose **More → Install app** or use **Share → Add to Home Screen** on iPhone. Launching from the home screen resumes the last valid seat. Browser notifications require an active connection. A fully suspended app cannot receive Web Push.

## Development and contributions

The [Node.js server](./src/server.ts) runs Express and `ws`. The [React client](./src/client/src/) uses Vite and the browser WebSocket API. [Storage](./src/storage.ts) uses local files. The [project site](./docs/) is static HTML, CSS and JavaScript.

```sh
npm run format:check
npm run lint
npm test
```

Tests build the project before running Vitest. See [Contributing](./CONTRIBUTING.md), [release notes](./CHANGELOG.md) and the [MIT license](./LICENSE).
