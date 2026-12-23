# NitroWater Remote Platform <Badge type="warning" text="Experimental" />

The NitroWater remote platform connection is an **experimental** opt-in feature of VeloChatX, disabled by default. It connects the plugin instance to the NitroWater platform and currently provides an instance entry, heartbeat registration, an SSE command channel and a minimal read-only `status` query. Future work such as AI configuration generation is planned on top of it (not implemented yet).

Enabling this feature means you agree to the [Privacy Policy](/en/privacy).

## Current capabilities

- Heartbeat registration: reports instance identity, sequence and version fields to NitroWater about every 30 seconds;
- Long-lived SSE command stream: receives explicit capability requests from the platform, with backoff reconnects and `Last-Event-ID` resume;
- Read-only `status` query: returns `state` (`RUNNING`), online player count, plugin version and proxy version;
- Local result outbox: command results that fail to upload are kept locally and retried, up to 200 rows;
- Connection diagnostics: connection state, last event ID and halt reason are visible through `/velochatx remote status`.

Only the read-only `status` capability is exposed today; arbitrary commands are never executed. Not included: a statistics dashboard, chat history viewing or AI configuration generation (see [Roadmap](/en/roadmap) and the [Privacy Policy](/en/privacy)).

## Configuration

In `config.yml`:

```yaml
remote:
  # Enable the NitroWater remote platform connection; disabled by default
  enable: false
  # Site root; blank uses the built-in default https://nitrowater.site
  # The plugin appends /api/public/instance automatically
  endpoint: ""
```

- `remote.enable`: default `false`; when disabled or without an API key, no outbound requests are made.
- `remote.endpoint`: enter the site root (for example `https://nitrowater.site` or a self-hosted address); blank uses the built-in default. The plugin appends `/api/public/instance` automatically, and legacy values that already contain the full API path are still accepted.
- After changing `remote.enable` or `remote.endpoint`, `/velochatx config reload config` is enough: disabling `remote.enable` immediately stops outbound traffic and changing `remote.endpoint` reconnects while the client is running; `/velochatx reload` works too.
- Never put the API key in `config.yml`; use the command below or the environment variable.
- TLS certificate verification is enabled by default; only while troubleshooting with `debug: true`, it can be temporarily disabled via the system property `velochatx.remote.tls.verify=false` or environment variable `VCX_REMOTE_TLS_VERIFY=false`. Do not use this in production.

## Setting the API key

Run in game or from the console (requires `velochatx.admin.remote`):

```text
/velochatx remote set <key>
```

- The key format is `nw_` followed by 43 base64url characters; it is stored encrypted locally, and setting a key itself preserves the instance UUID;
- Commands and logs never echo the full key, only a masked form;
- You can also set the `VCX_REMOTE_API_KEY` environment variable. It takes precedence over the stored key and is never written to disk.

Other remote commands:

```text
/velochatx remote status       # enabled, connection state, masked key, instance UUID, display name, queued results, last event and halt reason
/velochatx remote connect      # connect manually or retry (requires enabled + configured key)
/velochatx remote disconnect   # disconnect and stop all outbound requests
```

See [Permissions and Commands](/en/reference/cmdsAndPerms) for the full command and permission list.

## Connection States and Failure Handling

The connection state shown by `/velochatx remote status` comes from the local credential record:

| State | Meaning |
|---|---|
| `IDLE` | No connection established yet or no recorded state |
| `CONNECTED` | Heartbeat succeeded and the platform confirmed the instance |
| `RECONNECTING` | Network error or service temporarily unavailable; retried in the background |
| `DISCONNECTED` | Manually disconnected, config disabled or platform integration disabled |
| `REVOKED` | Platform rejected the API key (401); a new key is required |

Recovery behaviour:

- Network errors, 5xx and 429 are retried with backoff automatically; run `/vcx remote connect` to retry immediately after recovery;
- A rejected API key (401), missing scope (403), instance limit for the key or the platform disabling integration (503) halts the connection and records a `halt` reason; fix the platform side and reconnect manually;
- If the platform detects a cloned instance (409 conflict), the plugin retries briefly, then rotates the instance UUID and registers again; repeated conflicts halt the client and keep the current UUID;
- An unknown `not_found` response schedules the next heartbeat immediately instead of waiting the full interval.

## Data and privacy

- **Sent**: heartbeat fields (protocol version, instance UUID, boot id, sequence, start time, plugin version, proxy version); instance id and event id on the SSE connection; online count and versions when a `status` request is received; the `Authorization` header on every request.
- **Not uploaded**: chat content, player names or UUIDs, chat history, channel/broadcast/server-binding configuration, the full `config.yml`, the local database or server logs.
- **Stored locally**: the API key is encrypted in the `remote_credential` table of `data.db`; pending results are stored in `remote_event_queue`; the encryption key is `remote.key` in the plugin folder.

Read the full [Privacy Policy](/en/privacy).

## Open source

The source is available at [GitHub](https://github.com/Danburen/VeloChatX) for auditing the behaviour above.
