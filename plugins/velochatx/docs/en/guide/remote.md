# NitroWater Remote Platform <Badge type="warning" text="Experimental" />

The NitroWater remote platform connection is an **experimental** opt-in feature of VeloChatX, disabled by default. It connects the plugin instance to the NitroWater platform and currently provides only an instance entry, heartbeat registration, a command channel and a minimal read-only status query. Future work such as AI configuration generation is planned on top of it (not implemented yet).

Enabling this feature means you agree to the [Privacy Policy](/en/privacy).

## Current capabilities

- Heartbeat registration: registers the instance identity with NitroWater;
- Long-lived SSE command stream: receives allow-listed commands from the platform;
- Read-only `status` query: returns `state`, online player count, plugin version and proxy version;
- Local result outbox: command results that fail to upload are kept locally and retried.

Not included: a statistics dashboard, chat history viewing or AI configuration generation (see [Roadmap](/en/roadmap)).

## Configuration

In `config.yml`:

```yaml
remote:
  # Enable the NitroWater remote platform connection; disabled by default
  enable: false
  # Site root; blank uses the built-in default https://nitrowater.site
  # The plugin appends /api/public/instance automatically; do not paste the full endpoint path
  endpoint: ""
```

- `remote.enable`: default `false`; when disabled or without an API key, no outbound requests are made.
- `remote.endpoint`: site root only (for example `https://nitrowater.site` or a self-hosted address); blank uses the built-in default.
- After changing `remote.enable` or `remote.endpoint`, `/velochatx config reload config` is enough: disabling `remote.enable` immediately stops outbound traffic and changing `remote.endpoint` reconnects while the client is running; `/velochatx reload` works too.
- Never put the API key in `config.yml`; use the command below or the environment variable.

## Setting the API key

Run in game or from the console (requires `velochatx.admin.remote`):

```text
/velochatx remote set <key>
```

- The key format is `nw_` followed by 43 base64url characters; it is stored encrypted locally and the instance UUID is preserved;
- Commands and logs never echo the full key, only a masked form;
- You can also set the `VCX_REMOTE_API_KEY` environment variable. It takes precedence over the stored key and is never written to disk.

Other remote commands:

```text
/velochatx remote status       # connection state, masked key, instance id and queued results
/velochatx remote connect      # connect manually (requires enabled + configured key)
/velochatx remote disconnect   # disconnect and stop all outbound requests
```

See [Permissions and Commands](/en/reference/cmdsAndPerms) for the full command and permission list.

## Data and privacy

- **Sent**: heartbeat fields (protocol version, instance UUID, boot id, sequence, start time, plugin version, proxy version); instance id and event id on the SSE connection; online count and versions when a `status` request is received; the `Authorization` header on every request.
- **Not uploaded**: chat content, player names or UUIDs, chat history, channel/broadcast/server-binding configuration, the full `config.yml`, the local database or server logs.
- **Stored locally**: the API key is encrypted in the `remote_credential` table of `data.db`; pending results are stored in `remote_event_queue`; the encryption key is `remote.key` in the plugin folder.

Read the full [Privacy Policy](/en/privacy).

## Open source

The source is available at [GitHub](https://github.com/Danburen/VeloChatX) for auditing the behaviour above.
