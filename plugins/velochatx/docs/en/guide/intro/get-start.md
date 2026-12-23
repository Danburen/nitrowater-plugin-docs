# Quick Start

## Installation

### Prerequisites

| Requirement | Version |
|---|---|
| [Velocity](https://docs.papermc.io/velocity/) | 3.3.0+ recommended |
| or [BungeeCord](https://www.spigotmc.org/wiki/bungeecord/) | 26.1-R0.1-SNAPSHOT API (SpigotMC snapshot repo; supports MC 26.3) |
| Java | 17+ |
| [LuckPerms](https://luckperms.net/download) | 5.4+ recommended, for prefix/suffix/group and permissions (use the build for your proxy) |
| [VeloChatX](https://github.com/Danburen/VeloChatX/releases) | 3.0.0+ recommended |

> [!NOTE]
> LuckPerms is not required to start the plugin, but without it `{prefix}`, `{suffix}` and `{group}` cannot resolve, and you cannot grant permissions.
>
> The same jar supports both Velocity and BungeeCord. BungeeCord limitations: tab list only supports header/footer (entry add/remove/rename are no-ops), sounds are not played, and `chat-format-model` only supports `none` / `legacy` (MiniMessage is not parsed). See [Platform Support](/en/guide/intro/platforms) for the full comparison.

### Steps

1. Put `VeloChatX-x.x.x.jar` into Velocity's (or BungeeCord's) `plugins/` directory;
2. Start the proxy and wait for the enable message;
3. Stop the server and edit the files under `plugins/VeloChatX/`;
4. Start again and run `/vcx status` to verify server bindings and channels.

## Generated files

After the first 3.0 start (same layout as 2.1+):

```text
plugins/VeloChatX/
├─ config.yml          # Main config (chat, channels, tab list, banned words, update check, remote platform)
├─ broadcast.yml       # Scheduled + entry broadcasts
├─ message.yml         # Player-facing messages (customisable)
├─ data.db.mv.db       # H2 database (block list, chat toggle, bans, remote credentials, ...)
├─ remote.key          # Local encryption key for remote credentials (auto-generated; keep private)
└─ bak/                # Backups from config update / migration
```

- `config.yml`: most features; see [Main Configuration](/en/guide/config/main) and [Cross-Server Chat and Channels](/en/guide/config/cross-server-chat).
- `broadcast.yml`: see [Scheduled Broadcasts](/en/guide/config/active-broadcast) and [Player Entry/Exit Broadcasts](/en/guide/config/passive-broadcast).
- `message.yml`: player-facing texts for mentions, private messages, blocking, banned words and bans. **Never remove or rename keys**; values are editable. See [Messages and Localization](/en/guide/config/messages).
- `data.db.mv.db`: player data, block relationships, chat toggles and bans; when the remote platform is enabled it also stores the encrypted API key and pending results. Deleting it loses all of this data.
- `remote.key`: local key file used to encrypt/decrypt the remote API key. Keep it private and do not share it.
- `bak/`: appears after an update/migration and holds the most recent backup of the replaced file.
- `system-message/*.yml`: admin texts (command help, status, binding diagnostics) bundled inside the jar; not created on disk.

> [!WARNING]
> If the layout differs, you may still be on 2.0 or older; upgrading to 2.1+ is recommended.

## First-time checklist

1. **Align server IDs and channel names**: for Velocity use `[servers]` in `velocity.toml`; for BungeeCord use the `servers` section of the proxy's `config.yml`. Those server IDs must match the `server.list` keys in the plugin's `config.yml`. `server.list.<id>.channels` must reference channels that exist under `channels.channel-list` (all case-sensitive).
2. **Set display names and channels**: see [Cross-Server Chat and Channels](/en/guide/config/cross-server-chat).
3. **Choose global mode**: `channels.global: true` lets every server talk to every server; `false` restricts to shared channels.
4. **Configure broadcasts**: scheduled broadcasts are enabled by default; adjust interval and messages in `broadcast.yml`.
5. **Verify**: run `/vcx status`; there should be no `PHANTOM` servers and channel membership should match expectations.

## Running

Common maintenance commands:

```text
/vcx help                  # Commands you are allowed to use
/vcx status                # Bindings, channels and broadcast statistics
/vcx show-channel-info     # Channels and online counts
/vcx me                    # Your own chat toggle, ban and block status
/vcx reload                # Reload all configs and reschedule tasks
```

See [Permissions and Commands](/en/reference/cmdsAndPerms) for the full list, [Config Maintenance and Upgrades](/en/guide/config/maintenance) for updates and migrations, and [Platform Support](/en/guide/intro/platforms) for platform differences.
