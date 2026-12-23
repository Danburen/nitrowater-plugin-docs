# What is VeloChatX

VeloChatX is a feature-rich cross-server chat plugin for the Minecraft **Velocity / BungeeCord** proxy. It connects chat, mentions, private messages and broadcasts across backend servers.

> Want to get started? See [Quick Start](/en/guide/intro/get-start).

## Design

- **Stable**: missing config keys fall back to defaults instead of preventing startup;
- **Lightweight**: built on a small in-house WaterAPI plus the Velocity / BungeeCord APIs, LuckPerms API and H2;
- **Diagnosable**: startup self-checks for server bindings, channel membership and config versions, with `/vcx status` for details;
- **Maintainable**: built-in config diff, missing-key and comment supplementation, and structural migrations, so upgrades do not require manual template comparison.

## Feature Overview

| Feature | Main entry points | Description |
|---|---|---|
| Cross-server chat and channels | `server` / `channels` in `config.yml` | Server bindings, channel isolation, chat format and text conversion |
| Private messages, mentions, blocking, chat toggle | `/vcmsg`, `/mention`, `/vcx block`, `/vcx on\|off`, `/vcx me` | One-to-one messaging, notifications and personal status |
| Banned words and cross-server chat bans | `ban-words`, `/vcx ban`, `/vcx unban` | Filtering before forwarding, plus admin ban/unban |
| Broadcasts | `broadcast.yml` | Scheduled announcements, entry/exit and first-join messages |
| Tab list | `tab-list` | Per-entry server prefix and unified header/footer |
| Placeholders and diagnostics | `/vcx placeholder`, `/vcx status`, `/vcx show-channel-info` | Preview placeholders and inspect bindings/statistics |
| Config maintenance | `/vcx config diff\|update\|migration`, `/vcx reload` | Diff, supplement keys/comments, migrate legacy layouts, reload |
| NitroWater remote platform (experimental) | `remote`, `/vcx remote` | Optional instance heartbeat, command channel and read-only status |

See [Platform Support](/en/guide/intro/platforms) for supported proxies and platform differences.

## Features

### Cross-server chat

Messages sent on a Velocity / BungeeCord backend are forwarded to players on **other** servers using the configured format, with placeholder, colour and conversion-model support.

::: warning
VeloChatX only forwards messages across servers. Chat within a single backend, and backend-side chat moderation, are not handled by this plugin.
:::

### Channels (partitioned chat)

Assign servers to channels:

- servers in the same channel can talk to each other;
- servers outside the channel are isolated;
- `channels.global` decides whether the whole proxy is one big channel.

A server may belong to several channels. See [Cross-Server Chat and Channels](/en/guide/config/cross-server-chat).

### Private messages and mentions

- `/vcmsg`: one-to-one cross-server private messages (console can send too);
- `/mention`: notify a player, with an optional on-screen title and sound (no sound is played on BungeeCord).

### Player blocking and chat toggle

`/vcx block` hides another player's chat, mentions and private messages. The list is stored in the database and survives restarts.

Players can also toggle their own cross-server chat send/receive with `/vcx on` / `/vcx off`; the state is stored in the database. `/vcx me` shows their own chat toggle, ban and block status.

### Banned word filtering

Messages are checked before forwarding; matches are not forwarded and can be logged to the console.

### Cross-server chat bans

Administrators can use `/vcx ban <player> [duration]` to prevent a player from speaking in cross-server chat (omitted duration means permanent; repeated bans stack remaining time) and `/vcx unban <player>` to remove the ban; `/vcx ban list` lists active bans. Banned players can still receive cross-server chat and use private messages and mentions; bans are stored in the database.

### Scheduled broadcasts

Periodic announcements with:

- merged global and per-channel message pools;
- per-channel/server messages and prefixes;
- random selection so the same line does not repeat forever.

### Player entry/exit broadcasts

Messages when players join/leave the proxy, enter/leave a backend, or switch channels, with:

- hierarchical control (channel switch takes priority over backend join/leave);
- configurable delivery scope (server / channel / proxy);
- an optional first-join welcome message.

### Tab list

Takes over the player list, prefixes each name with its server, and unifies header/footer:

- dynamic refresh frequency (slower as the online count grows);
- entries and counts refresh immediately on join/leave;
- on BungeeCord only the header/footer are supported; entry add/remove/rename are no-ops because of platform API limits.

### Placeholders and diagnostics

Placeholders for servers, channels, online counts and player ping, previewable in game with `/vcx placeholder <text>`. See [Placeholder Reference](/en/reference/placeholder). `/vcx status` and startup self-checks report server binding, channel membership and config-version issues.

### NitroWater remote platform (experimental)

Optional connection to the NitroWater platform, disabled by default. It currently provides instance heartbeats, a command channel and a minimal read-only `status` query; enabling it means you agree to the [Privacy Policy](/en/privacy). Chat history viewing and AI configuration generation are not implemented yet; see [Roadmap](/en/roadmap).

### Config maintenance

- `/vcx config diff`: read-only key/value diff against the bundled template;
- `/vcx config update`: add missing keys and comments (keeps custom values/comments; runs pending migrations first);
- `/vcx config migration`: migrate legacy structures, with `--dry-run` preview;
- `/vcx reload`: reload, reschedule tasks and re-run binding checks.

See [Config Maintenance and Upgrades](/en/guide/config/maintenance) and [Messages and Localization](/en/guide/config/messages).
