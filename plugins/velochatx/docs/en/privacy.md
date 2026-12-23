# Privacy Policy <Badge type="warning" text="Experimental" />

> Applies to: the experimental NitroWater remote platform connection of VeloChatX (the `remote` section in `config.yml`).
> Last updated: 2026-12-23.

This policy explains what information the **experimental** NitroWater remote platform connection processes, what it does not process, and how you can control it.

## Scope and how it is enabled

- The feature is disabled by default (`remote.enable: false`). **When disabled or without an API key, the plugin makes no outbound requests.**
- The plugin connects to the remote platform only after you set `remote.enable` to `true` and configure an API key issued by NitroWater via `/velochatx remote set <key>` or the `VCX_REMOTE_API_KEY` environment variable.
- **By enabling this feature you confirm that you have read and agree to this policy.** If you do not agree, keep `remote.enable: false` and do not configure an API key.

## Purpose

The feature connects a VeloChatX instance to the NitroWater platform to:

- register the instance and send heartbeats;
- keep a command channel open for allow-listed requests from the platform;
- return a minimal read-only status snapshot (online player count and versions) when requested.

The current version does **not** provide a statistics dashboard, chat history viewing or AI configuration generation. AI configuration generation and other future work are plans only; see [Roadmap](/en/roadmap).

## Information sent to the remote platform

The following information is sent to the configured `remote.endpoint` (or the built-in default `https://nitrowater.site` when blank):

| Scenario | Information |
|---|---|
| Heartbeat (about every 30 seconds) | Protocol version, locally generated instance UUID (`instanceId`), random `bootId` per startup, monotonic `seq`, start timestamp `startTime`, `pluginVersion` and `proxyVersion` |
| Command stream (SSE) | `instanceId` query parameter; `Last-Event-ID` on reconnect; the connection carries the `Authorization` header |
| Status request (only when a `status` command is received) | Command result: `state` (currently always `RUNNING`), online player count `onlinePlayers`, `pluginVersion` and `proxyVersion` |
| Authentication header on every request | `Authorization: Bearer <API key>` |

As with any HTTPS request, the NitroWater server may also record standard access logs such as IP address, request time and request path for security, abuse prevention and troubleshooting.

## Information not uploaded

The current version does **not** upload:

- chat content (public chat, private messages, mentions);
- player names or player UUIDs;
- chat history;
- channel, broadcast or server-binding configuration;
- the full `config.yml`;
- the local `data.db` database;
- server logs;
- server addresses, ports or server lists.

## Information stored locally

The remote feature stores a small amount of local data in the plugin data folder:

- `remote_credential` table in `data.db`: key id, last 4 characters, key hash, AES-GCM encrypted API key, instance UUID (rotated by the plugin if the platform reports an instance conflict), platform-assigned display name, scopes, connection status and timestamps.
- `remote_event_queue` table in `data.db`: command results not yet uploaded successfully (for example `status` results), limited to 200 rows.
- In-memory runtime state: last received event ID, heartbeat sequence, halt reason and connection status, used for diagnostics and stream resume; a new boot id is generated after restart and resynchronised with the platform.
- `remote.key`: a locally generated key file used to encrypt/decrypt the API key. Do not share it or the whole plugin data folder.
- If the API key comes from `VCX_REMOTE_API_KEY`, it exists only in the process environment and is never written to disk.
- Logs and `/velochatx remote status` only show a masked key (for example `nw_****<last4>`) and never echo the full key.

## Sharing and third parties

- The data above is sent only to the configured `remote.endpoint`; the default is the official NitroWater platform at `https://nitrowater.site`.
- We do not sell or share this data with other third parties.
- If an administrator points `remote.endpoint` to a self-hosted or third-party service, that endpoint's operator handles the data under its own policy.

## Your choices and control

- **Stop uploading**: set `remote.enable` to `false` and run `/velochatx config reload config` (or `/velochatx reload`) to stop outbound traffic immediately; `/velochatx remote disconnect` also pauses the current connection, or restart the proxy.
- **Remove platform credentials**: revoke the API key or remove the registered instance on the NitroWater platform.
- **Remove local data**: stop the proxy first. The current version has no dedicated command for clearing the remote key; delete the `remote_*` rows/tables in `data.db`, or delete `data.db` and `remote.key`. Deleting the whole `data.db` also deletes all local player data (block lists, chat toggles, bans, etc.), so back it up first.
- **Deletion assistance**: to remove registered instance information on the NitroWater platform, remove the instance / revoke the credential there, or contact the author via the [GitHub repository](https://github.com/Danburen/VeloChatX).

## Policy changes and future plans

This feature is experimental; its endpoints, transport and fields may change between releases. If future work adds new data collection or upload (for example AI configuration generation or chat history viewing), this policy and the config template comments will be updated before that feature ships. Continuing to enable the feature means you accept the updated policy.

See [Roadmap](/en/roadmap) for planned work that is not implemented yet. The source code is open at [GitHub](https://github.com/Danburen/VeloChatX) so you can audit the behaviour described above.
