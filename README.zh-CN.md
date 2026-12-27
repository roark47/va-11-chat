# VA-11 Chat

**一个可以自己部署的赛博朋克风格聊天室。** 电影散场，想和几个朋友多聊一会儿？开个房间，留几把高脚凳，把链接发给他们。朋友取个昵称、挑一张像素头像就能入座，无需注册。服务端不需要数据库。

**[在浏览器里试用](https://roark47.github.io/va-11-chat/#demo)** · [Docker 部署](#docker-compose) · [本地开发](#本地开发) · [English](./README.md)

[![房主开设 Midnight Soda 房间，June 选好像素头像，三位朋友聊起电影彩蛋](./docs/assets/walkthrough.gif)](https://roark47.github.io/va-11-chat/#demo)

动图录自实际应用。网页演示使用预设回复，输入的消息只留在当前标签页。

[![CI 和 Pages](https://github.com/roark47/va-11-chat/actions/workflows/pages.yml/badge.svg)](https://github.com/roark47/va-11-chat/actions/workflows/pages.yml)
[![GitHub Pages](https://img.shields.io/badge/Pages-try_the_demo-16736c)](https://roark47.github.io/va-11-chat/#demo)
[![许可证](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)

## 在吧台边

- **房主开房。** 设置房间名、公告和同时在线人数上限。默认 8 席，可选 2 到 50 席。只把房间链接发给信任的人。
- **朋友入座。** 用浏览器打开链接，从八张原创像素头像里挑一张。每条消息会保留发送时的头像。界面可以在霓虹和极简两种主题间切换。
- **下次回来。** 网络恢复后自动重连并补齐近期消息。可选择在当前设备上保留席位 30 天。

**谁能看见聊天记录？** 只要有空位，拿到链接的人就能加入，看到最近最多 100 条消息。所有人都离开后，记录依然保留。服务器管理者也能读取这些内容。[查看存储和隐私说明](#存储和隐私)

> [!IMPORTANT]
> **从 v1.1.0 或更早版本升级前，请先备份数据和密钥。** 新版凭房间链接加入，原来的访客密码不再生效。请先核对旧链接发给过谁。如果旧链接持有者不应再访问房间，建议使用独立的新数据卷重新开房，并离线保留原备份。

## Docker Compose

首次部署需要 Git 和 Docker Compose。在终端运行以下命令。

```sh
git clone https://github.com/roark47/va-11-chat.git
cd va-11-chat
cp -n .env.production.example .env.production
```

编辑 `.env.production`，将 `ADMIN_PASSWORD`、`COOKIE_SECRET`、`MESSAGE_SECRET` 分别改成三个不同的随机值。请妥善备份消息密钥。

```sh
docker compose up --build -d
```

### 开第一个房间

1. 打开 [localhost:3000/admin](http://localhost:3000/admin)，用 `ADMIN_PASSWORD` 登录。[应用首页](http://localhost:3000/) 供访客返回房间。
2. 填好房间名和席位上限，依次点击 **Open the room** 和 **Copy room link**。
3. 在浏览器隐私窗口粘贴链接，输入昵称、选择头像，点击 **Take a seat**。想在同一台电脑上扮演第二位访客，可以用另一个浏览器或独立的用户配置。管理员和访客在同一浏览器配置下共用会话 Cookie。

**朋友用其他设备访问时**，请使用他们能访问的 HTTPS 地址。`localhost` 链接只在本机有效。用反向代理转发请求，允许 `/ws` 的 WebSocket 升级。在对应 HTTPS 域名下打开 `/admin` 再复制链接。服务端需要单实例长驻运行并挂载持久化磁盘。GitHub Pages 只托管项目介绍和本地演示。

## 本地开发

在克隆后的项目目录下使用 Node.js 22 或更高版本和 npm。可以在终端设置环境变量，也可以复制 `.env.example`，改好占位值后显式加载文件。

```sh
npm ci
cp -n .env.example .env
# 启动前编辑 .env
node --env-file=.env --import tsx src/server.ts
```

如果环境变量已导出，直接运行 `npm run dev`。启动后按[开第一个房间](#开第一个房间)操作。生产构建使用 `npm run build`，导出生产环境变量后运行 `NODE_ENV=production npm start`。

## 存储和隐私

| 内容                                   | 保存位置                                        |
| -------------------------------------- | ----------------------------------------------- |
| 房间名、公告、人数上限、昵称和头像选择 | `DATA_DIR/channels.json`，明文 JSON             |
| 每个房间最近最多 100 条消息            | `DATA_DIR/messages/{channelId}.jsonl`，加密保存 |
| 当前席位                               | 浏览器中的签名 `HttpOnly` Cookie                |

消息落盘前使用 AES-256-GCM 加密。服务器会解密历史记录供访客阅读，**不提供端到端加密**。昵称只用于显示，原访客离线后其他人可以使用同一个昵称。链接可以转发。

**Leave the seat** 清除当前浏览器会话，房间记录和已保存的昵称仍会保留。管理员确认 **Delete room** 后，运行中的服务器会删除房间及其历史记录，旧链接随即失效。备份需要单独管理。

## 配置

| 环境变量                | 用途                                                                    |
| ----------------------- | ----------------------------------------------------------------------- |
| `ADMIN_PASSWORD`        | 房主登录 `/admin` 的密码                                                |
| `COOKIE_SECRET`         | 会话 Cookie 签名密钥，生产环境必填                                      |
| `MESSAGE_SECRET`        | 消息加密密钥，生产环境必填，必须与 `COOKIE_SECRET` 不同。重启时保持一致 |
| `PORT`                  | HTTP 和 WebSocket 端口，默认 `3000`                                     |
| `DATA_DIR`              | 默认 `data/`。Compose 将 `va-11-data` 数据卷挂载到 `/app/data`          |
| `INITIAL_CHANNELS_PATH` | 可选，仅在 `channels.json` 不存在时读取初始文件                         |
| `NODE_ENV`              | 设为 `production` 启用密钥检查和安全 Cookie                             |

管理员登录和访客加入房间共享限额，同一 IP 每 10 分钟最多尝试 10 次。每个用户每 10 秒最多发送 8 条消息。限流状态保存在内存中，重启后清零。请保持单实例运行。

## 手机使用

加入时勾选 **Keep this seat on this device for 30 days**。入座后选择 **More → Install app**，iPhone 可通过系统分享菜单选择“添加到主屏幕”。从桌面启动会恢复上次有效的席位。浏览器通知依赖活跃连接，网页完全挂起后无法接收 Web Push。

## 开发与贡献

[Node.js 服务端](./src/server.ts) 使用 Express 和 `ws`，[React 客户端](./src/client/src/) 使用 Vite 和浏览器 WebSocket API。[存储模块](./src/storage.ts) 使用本地文件。[项目官网](./docs/) 采用静态 HTML、CSS 和 JavaScript。

```sh
npm run format:check
npm run lint
npm test
```

测试会先构建项目，再运行 Vitest。另见[贡献指南](./CONTRIBUTING.md)、[更新记录](./CHANGELOG.md)和 [MIT 许可证](./LICENSE)。
