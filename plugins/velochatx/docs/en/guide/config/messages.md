# Messages and Localization

This page explains the structure of the player-facing `message.yml` file, what can be customised, and what to watch out for.

## File and Version

- On first start the plugin generates `message.yml` from the bundled template matching `locale` (`zh` / `en`) in `config.yml`;
- `message.yml` currently carries `config-version: 2.1.0`, which is used by the config maintenance commands; normally leave it alone;
- **Never remove or rename keys** — doing so makes the corresponding message or command feedback disappear; values are free to edit;
- Admin/console texts (command help, `/vcx status`, binding diagnostics, ban management responses, remote platform status, etc.) live in bundled `system-message/*.yml` inside the jar and are not generated on disk.

> [!NOTE]
> `locale` selects the template language used for the initial message file and the bundled system messages; it is a startup setting, so a proxy restart is recommended after changing it. `player-locale` is reserved for now; keep it at `global`.

## Text Format

Values in `message.yml` support:

- **Colour codes**: `§` (for example `§6`, `§c`, `§r`) and the usual legacy formatting codes; keep YAML quotes intact;
- **Placeholders**: `{Player}`, `{Prefix}`, `{Suffix}`, `{Group}`, `{Server}`, `{Message}`, `{proxy}` and more, case-insensitive and also accepting `%player%` syntax. See [Placeholder Reference](/en/reference/placeholder) for the full list;
- **Java format arguments**: some messages contain `%s` (for example `fail-find-player-message` and `banned-message`) filled by the plugin with a player name or remaining duration. Removing or rewording `%s` drops that dynamic value, but does not crash the plugin.

> [!TIP]
> Only placeholders that the current player/command context can resolve are replaced; unknown ones stay literal or resolve to empty. Use `/vcx placeholder <text>` in game to preview resolution of a whole line.

## Message Key Groups

| Group | Main keys | Purpose |
|---|---|---|
| Mention | `mention-to-message`, `mention-receive-message`, `mention-title-show-main`, `mention-title-show-sub` | Sender/receiver feedback and title texts |
| Private message | `msg-to-message`, `msg-receive-message` | Shown to the sender and receiver respectively; `{Message}` is the private message |
| Blocking | `has-block-message`, `has-unblock-message`, `reject-list-show-message`, `empty-list-show-message` | Feedback for `/vcx block`, `/vcx unblock` and `/vcx list` |
| Chat toggle | `enable-vc-chat-message`, `disable-vc-chat-message` | Feedback for `/vcx on` / `/vcx off` |
| Banned words and bans | `ban-words-message`, `banned-message`, `banned-permanent-message`, `unbanned-message` | Filter interception and ban/unban notices; `banned-message` contains the remaining time via `%s` |
| General and errors | `no-self-action-message`, `fail-find-player-message`, `unknown-command-message`, `only-in-game-message`, `no-permission-message`, `incorrect-command-arguments-message`, `cant-load-message` | Common command feedback; `%s` in `fail-find-player-message` is the target player name |

> [!WARNING]
> Server-side ban/unban/word-filter notices, command help and detailed errors live in `system-message/*.yml`, not in `message.yml`; check which file owns a key before customising.

## Editing and Applying

1. Edit `plugins/VeloChatX/message.yml`;
2. Run `/vcx config reload message` to reload only the message file (and refresh bundled system messages), or `/vcx reload` for a full reload;
3. To inspect differences from the template, run `/vcx config diff message`;
4. After upgrading the plugin, run `/vcx config update message` to add missing keys and comments while preserving your values and comments.

Example: make the mention notice shorter:

```yaml
mention-receive-message: "§e{Player} §7mentioned you"
```

Example: customise the ban notice (keep `%s` for the remaining time):

```yaml
banned-message: "§cYou are banned from cross-server chat. Remaining time: %s"
```

See [Config Maintenance and Upgrades](/en/guide/config/maintenance) for more config commands.
