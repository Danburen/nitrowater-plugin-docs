# Roadmap

This page lists planned directions for VeloChatX. Plans may change with releases and feedback and are not commitments; see the release notes for what actually shipped.

| Direction | Status | Notes |
|---|---|---|
| NitroWater remote platform (experimental) | Base available | Instance entry, heartbeat, SSE command channel and read-only `status` query are available; disabled by default. See [Remote Platform](/en/guide/remote) and [Privacy Policy](/en/privacy) |
| AI configuration generation | Planned | Planned to build on the remote platform's command channel; **not implemented yet**. The privacy policy will be reviewed and updated before it ships |
| Chat history viewing | To be evaluated | To be designed later; **not implemented and chat history is never uploaded today** |
| Statistics dashboard | Not planned for now | The current remote feature does not provide a statistics dashboard |

## Notes

- The current remote feature sends only instance heartbeats, maintains the command channel and returns a minimal read-only status on request. It does not collect chat content, player identities, configuration or logs.
- If future work adds any data collection or upload, the [Privacy Policy](/en/privacy) and config template comments will be updated before release.
- Feature requests are welcome via the [GitHub repository](https://github.com/Danburen/VeloChatX).
