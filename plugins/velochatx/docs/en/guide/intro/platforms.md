# Platform Support

VeloChatX currently supports **Velocity** and **BungeeCord**. Both proxies share the same domain logic, configuration layout and feature set; the few differences come from platform API limits.

## Support Status

| Platform | Status | Notes |
|---|---|---|
| [Velocity](https://docs.papermc.io/velocity/) | Full support | 3.3.0+ recommended |
| [BungeeCord](https://www.spigotmc.org/wiki/bungeecord/) | Supported | Built against the 26.1-R0.1-SNAPSHOT API (MC 26.3); some effects are limited by platform APIs |
| Bukkit / Spigot / Paper | No entry point yet | WaterAPI includes Bukkit adapters, but VeloChatX does not provide a Bukkit main class yet |

> [!NOTE]
> The release jar contains descriptors for both Velocity and BungeeCord, so the same jar can be placed in either proxy's `plugins/` directory.  
> Both proxies use the same configuration layout (`config.yml`, `broadcast.yml`, `message.yml`), while player data and remote credentials are stored per proxy in `plugins/VeloChatX/data.db.mv.db`.

## Platform Differences

| Feature | Velocity | BungeeCord |
|---|---|---|
| Cross-server chat, channels, private messages, mentions | Supported | Supported |
| Mention title | Supported | Supported |
| Mention sound | Supported | Not supported (BungeeCord has no sound API; ignored silently) |
| Blocking, bans, chat toggle, banned words, `/vcx me` | Supported | Supported |
| Scheduled and entry/exit broadcasts | Supported | Supported |
| Tab list | header/footer and player entry prefixes | header/footer only; entry add/remove/rename are no-ops |
| `chat-format-model` | `none` / `legacy` / `mini-message` | `none` / `legacy` (MiniMessage is not parsed) |
| LuckPerms prefix/suffix/group | Supported (degrades gracefully when absent) | Supported (degrades gracefully when absent) |
| Commands and tab completion | Native Velocity command tree | Flattened command tree with permission-filtered tab completion |
| bStats metrics | Supported | Not supported |
| Config maintenance, placeholders, remote platform | Supported | Supported |

## Server IDs and Configuration

Server IDs under `server.list` must exactly match the names registered by the proxy (case-sensitive):

- Velocity: the `[servers]` section of `velocity.toml`;
- BungeeCord: the `servers` section of the proxy's `config.yml`.

Startup self-checks and `/vcx status` compare the declarations in `server.list` with the servers actually registered by the proxy, using the same rules and diagnostics on both platforms. See [Cross-Server Chat and Channels](/en/guide/config/cross-server-chat).

## How Adaptation Works

- Core plugin logic is platform-neutral; platform capabilities go through WaterAPI SPI adapters:
  - message/broadcast sending, titles, sounds, permissions, scheduler, tab list, command registration, console output and logger backend;
  - each platform entry point only wires its adapters and enables the `Kernel`.
- The Velocity entry point extends `WaterPlugin`; the BungeeCord entry point extends `BungeePlugin`. Both share `VeloChatXBootstrap`.
- Bukkit adapters already exist in WaterAPI, so a future Bukkit entry point can reuse the same Kernel and initialization flow.

## See Also

- [Getting Started](/en/guide/intro/get-start)
- [Cross-Server Chat and Channels](/en/guide/config/cross-server-chat)
- [Permissions and Commands](/en/reference/cmdsAndPerms)
