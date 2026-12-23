# Config Maintenance and Upgrades

This page covers versions, backups, diffs, key supplementation, comment supplementation and structural migrations for `config.yml`, `broadcast.yml` and `message.yml`.
These features keep an existing server's configuration usable after a plugin upgrade without manual template comparison.

> [!NOTE]
> This documentation corresponds to VeloChatX 3.0.0. Config schema versions are independent of the plugin version: `config.yml`, `broadcast.yml` and `message.yml` are currently all `2.1.1`.

## Files and versions

On first start the plugin creates:

```text
.
├─ config.yml            # Main config (config-version: 2.1.1, includes experimental remote section)
├─ broadcast.yml         # Scheduled and entry broadcasts (config-version: 2.1.1)
├─ message.yml           # Player-facing messages (config-version: 2.1.1)
├─ data.db.mv.db         # H2 database (block list, chat toggle, bans, remote credentials, ...)
├─ remote.key            # Local encryption key for remote credentials (auto-generated; keep private)
└─ bak/                  # Backups created by update / migration
```

Every maintainable config file carries `config-version`, for example:

```yaml
config-version: 2.1.1
```

- It describes the file's schema version and is used to decide whether keys must be added or the structure migrated;
- Each file's version is maintained independently (`config.yml`, `broadcast.yml` and `message.yml` are currently all `2.1.1`);
- You normally do **not** edit it by hand;
- Bundled messages (`system-message/*.yml`) live inside the jar and are not generated on disk;
- When changing the semantic content of a config template (keys, structure, types or defaults), contributors must increment its `config-version`; comment-only or formatting changes do not require a bump. CI and the local `./gradlew verifyConfigVersions` task compare against the previous release tag and reject missing bumps.

> [!WARNING]
> Back up the whole `plugins/VeloChatX/` directory before large manual edits or upgrades.

## Diff `config diff`

Read-only, modifies no files:

```text
/velochatx config diff [config|message|broadcast|all]
```

The report is per file:

| Marker | Meaning |
|---|---|
| ADDED | Present in your file, absent from the template (usually custom content) |
| REMOVED | Present in the template, absent from your file (`config update` adds it) |
| CHANGED | Present in both with different values (usually your custom value; `update` will not overwrite it, except `config-version`, which tracks the template) |

> [!TIP]
> `diff` and `update` read the same on-disk file, so the REMOVED keys you see are exactly what `update` would add.
>
> `diff` only compares keys and values, not comments; missing comments are handled by `config update`.

## Add missing keys `config update`

```text
/velochatx config update [config|message|broadcast|all]
```

Behaviour:

1. run any pending **structural migration** for that file first;
2. add keys that exist in the template but not in your file;
3. keep your values, comments and key order;
4. fill in missing template comments (leading and inline); existing comments are never replaced or removed;
5. back up the original to `bak/<file>.bak` (overwrites the previous backup);
6. reload the file.

> [!IMPORTANT]
> `config update` **runs any pending structural migration for that file first**, then adds missing keys, so it can migrate old layouts too.
> Use `config migration` when you only want to preview or run migrations separately.

If no keys or comments are missing, it reports that no update is needed (if a pending migration ran or only comments were supplemented, the file is still written, backed up and reloaded).

## Migrate old structures `config migration`

```text
/velochatx config migration [config|message|broadcast|all] [--dry-run]
```

Built-in migrations:

| File | Contents |
|---|---|
| `config.yml` | `server-display.*` → `server.*`; `channels.channel-list.*.servers` → `server.list.*.channels`; removes obsolete keys |
| `broadcast.yml` | `join-leave-broadcast` / `join-leave-proxy-broadcast` → `entry-broadcast` |

Options:

- `--dry-run`: preview which files would change and from which version to which; **no writes**;
- A dry run creates no backup; an actual migration backs up to `bak/` first;
- Migrations only write target keys that do not exist yet and remove converted legacy keys, so already-migrated files are left untouched.

Recommended sequence:

```text
/velochatx config migration all --dry-run
/velochatx config migration all
/velochatx config update all
/velochatx reload
```

> [!TIP]
> If missing keys are still reported after migrating, run `config update` once more.

## Reloading

| Command | Effect |
|---|---|
| `/velochatx reload` | Reload **all** configs, reschedule broadcasts / tab list, and re-run binding checks |
| `/velochatx config reload config` | Reload the main config only |
| `/velochatx config reload message` | Reload `message.yml` (and refresh bundled system messages) |
| `/velochatx config reload broadcast` | Reload `broadcast.yml` only |
| `/velochatx config reload all` | Reload every config file (each file applies its own dynamic settings), without the full-reload hooks such as binding checks |

> [!NOTE]
> `config reload` applies all dynamic settings in the target file: `config reload config` refreshes servers/channels/chat/tab list/remote platform and starts or stops the remote client; `config reload broadcast` reloads broadcasts and reschedules the timer with the new `interval` / `enable`; `config reload message` reloads message files.
> Startup-only settings still need a restart, mainly `enable` (master plugin switch) and `locale` / `player-locale` (language resources).

## Startup notices

At startup the plugin self-checks configuration and prints a summary:

- **missing keys**: present in the template but not in your file (always checked);
- **pending migration**: a legacy structure with an available migration (always checked);
- **outdated version**: `config-version` is lower than the bundled one (only compared and reported when `check-update.enable: true`);
- **config newer than the plugin**: the file comes from a newer version, downgrading is not recommended (also requires `check-update.enable: true`).

Each notice names the recommended command (`config update` or `config migration <file>`).
Missing-key and pending-migration checks are independent of `check-update.enable`; version comparison notices depend on that switch.

## Upgrading from 2.0 to 2.1

1. **Stop the proxy** and back up the whole `plugins/VeloChatX/`;
2. Replace the jar with 2.1.x and start once so the plugin reads the old config;
3. Run `/velochatx config migration all` (preview with `--dry-run` first);
4. Run `/velochatx config update all` to add new keys;
5. Run `/velochatx reload` or restart;
6. Use `/velochatx status` to verify server bindings and channels.

Things to watch during the upgrade:

- player entry/exit broadcasts moved to `entry-broadcast` in `broadcast.yml`;
- display names and channel membership are unified under `server.list.<id>.{display,channels}`;
- custom player texts stay in `message.yml`; `system-message/*.yml` is bundled and normally needs no changes;
- the old split language files are no longer used; merge any customisations into `message.yml` (player texts).

> [!TIP]
> If a custom message stops appearing after migrating, run `/velochatx config diff message` to confirm the key still exists in the template.

## Upgrading from 2.1.x to 3.0.0

3.0.0 supports both Velocity and BungeeCord, and adds cross-server chat bans, `/vcx me`, comment supplementation and related features. Database migration `V003` automatically creates the remote-platform and ban tables on startup; no manual database work is needed. Existing 2.1.x configuration can be kept as-is without a structural migration.

When upgrading from 2.1.0, `config.yml` also gains the experimental `remote` section (disabled by default) and moves to schema version `2.1.1`. This is a pure default-config addition and **needs no migration**; run:

```text
/velochatx config update config
```

to add the `remote` section, missing comments and sync `config-version`. Read the [Privacy Policy](/en/privacy) before enabling; see [Main Configuration](/en/guide/config/main#remote-config) and [Remote Platform](/en/guide/remote).

After upgrading:

1. On BungeeCord, place the same jar in BungeeCord's `plugins/` directory and review [Platform Support](/en/guide/intro/platforms) for known differences;
2. Run `/velochatx config diff all` to inspect config differences, then `/velochatx config update all` if needed;
3. Run `/velochatx status` to verify server bindings and channels;
4. Verify the new commands with `/vcx me` and `/vcx ban list`.
