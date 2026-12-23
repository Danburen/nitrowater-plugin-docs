# 配置维护与升级

本页介绍 `config.yml` / `broadcast.yml` / `message.yml` 的版本、备份、差异查看、自动补键、注释补全与结构迁移。
这些能力用于让旧服务器的配置在升级插件后继续可用，不需要每次手工对照模板。

> [!NOTE]
> 本文档对应当前 VeloChatX 3.0.0。配置文件的结构版本独立于插件版本：当前 `config.yml` / `broadcast.yml` / `message.yml` 均为 `2.1.1`。

## 配置文件与版本

插件首次启动会在 `plugins/VeloChatX/` 下生成：

```text
.
├─ config.yml            # 主配置（当前 config-version: 2.1.1，含实验性 remote 段）
├─ broadcast.yml         # 定时广播、玩家进出广播（config-version: 2.1.1）
├─ message.yml           # 玩家可见消息（config-version: 2.1.1）
├─ data.db.mv.db         # H2 数据库（屏蔽、聊天开关、封禁、远程凭据等）
├─ remote.key            # 远程凭据本地加密密钥（自动生成，请勿公开）
└─ bak/                  # 执行 update / migration 时的备份目录
```

每个可维护的配置文件都带有 `config-version`，例如：

```yaml
config-version: 2.1.1
```

- `config-version` 表示该文件的结构版本，由插件用于判断是否需要补齐键或迁移结构；
- 各配置文件的版本号独立维护（当前 `config.yml` / `broadcast.yml` / `message.yml` 均为 `2.1.1`）；
- 通常**不需要手动修改**；
- 插件内置消息文件（`system-message/*.yml`）打包在 jar 内，不会生成到插件目录；
- 开发时若修改了配置模板的语义内容（键、结构、类型或默认值），必须递增对应的 `config-version`；仅注释或格式变化无需递增。CI 与本地 `./gradlew verifyConfigVersions` 会和上一个发布 tag 对比并拦截遗漏版本号的改动。

> [!WARNING]
> 在手动大改配置或升级前，建议先完整备份整个 `plugins/VeloChatX/` 目录。

## 查看差异 `config diff`

只读命令，不会修改任何文件：

```text
/velochatx config diff [config|message|broadcast|all]
```

输出会按文件列出与插件内置模板的差异：

| 标记 | 含义 |
|---|---|
| 新增（ADDED） | 你文件里有、模板里没有的键（通常是自定义内容） |
| 缺失（REMOVED） | 模板里有、你文件里没有的键（`config update` 会补上） |
| 变更（CHANGED） | 两边都有但值不同（通常是你的自定义值；`update` 不会覆盖，但 `config-version` 会同步为模板版本） |

> [!TIP]
> `diff` 与 `update` 使用同一份磁盘文件作为依据，所以“diff 里看到的缺失键”就是 update 会补的键。
>
> `diff` 只比较键与值，不比较注释；缺失的注释由 `config update` 补全。

## 补齐缺失键 `config update`

```text
/velochatx config update [config|message|broadcast|all]
```

行为：

1. 先执行该文件**待应用的结构迁移**（如果有）；
2. 再补齐模板中存在、而你文件中缺失的键；
3. 保留你已有的值、注释与键顺序；
4. 补全缺失的模板注释（上方注释与行尾注释）；已存在的注释不会被替换或删除；
5. 写入前把原文件备份到 `bak/<文件名>.bak`（覆盖上一次备份）；
6. 成功后自动重载该文件。

> [!IMPORTANT]
> `config update` 会**先执行该文件待应用的结构迁移**，再补齐缺失键，因此也能完成旧结构迁移。
> 如果只想预览或单独执行结构迁移，再使用 `config migration`。

没有任何可补的键或注释时，会直接提示无需更新（若同时执行了待应用迁移或仅补全了注释，文件仍会被更新、备份并重载）。

## 迁移旧结构 `config migration`

```text
/velochatx config migration [config|message|broadcast|all] [--dry-run]
```

当前内置的迁移：

| 文件 | 迁移内容 |
|---|---|
| `config.yml` | `server-display.*` → `server.*`；`channels.channel-list.*.servers` → `server.list.*.channels`；清理已废弃键 |
| `broadcast.yml` | `join-leave-broadcast` / `join-leave-proxy-broadcast` → `entry-broadcast` |

参数：

- `--dry-run`：只预览会迁移哪些文件、从哪个版本到哪个版本，**不写盘**；
- 不写文件时不产生备份；正式迁移会先备份到 `bak/`；
- 迁移只写入尚不存在的目标键并移除已转换的旧键，已经是新结构的文件不会被重复改写。

推荐流程：

```text
/velochatx config migration all --dry-run
/velochatx config migration all
/velochatx config update all
/velochatx reload
```

> [!TIP]
> 迁移后如果提示仍有缺失键，再执行一次 `config update` 即可。

## 热重载

| 命令 | 作用 |
|---|---|
| `/velochatx reload` | 重载**全部**配置，并重排定时广播 / Tab 列表任务，同时重新执行服务器绑定检查 |
| `/velochatx config reload config` | 只重载主配置 |
| `/velochatx config reload message` | 只重载 `message.yml`（同时刷新内置系统消息） |
| `/velochatx config reload broadcast` | 只重载 `broadcast.yml` |
| `/velochatx config reload all` | 重载全部配置文件（各文件按自身逻辑应用动态配置），不执行完整重载的绑定检查等 hook |

> [!NOTE]
> `config reload` 会应用对应文件内的动态配置：`config reload config` 会刷新服务器/频道/聊天/Tab 列表/远程平台等并启停远程连接；`config reload broadcast` 会重新加载广播并按新的 `interval` / `enable` 重排定时任务；`config reload message` 会重新加载消息文件。
> 仍需要重启才能生效的主要是启动期配置，例如 `enable`（插件总开关）与 `locale` / `player-locale`（语言资源）。

## 启动时的自动提示

插件启动时会自检配置文件，并在控制台汇总提示：

- **缺失键**：模板中存在但文件中没有（始终检查）；
- **待迁移**：检测到旧结构，且存在可执行的迁移（始终检查）；
- **版本落后**：磁盘上的 `config-version` 低于插件内置版本（需要 `check-update.enable: true` 才会对比并提示）；
- **配置版本高于插件**：说明配置文件来自更新的插件版本，此时不建议降级使用（同样需要 `check-update.enable: true`）。

提示会直接给出建议命令（`config update` 或 `config migration <文件>`）。
其中缺失键与待迁移检查与 `check-update.enable` 无关；版本对比提示受该开关控制。

## 从 2.0 升级到 2.1

建议按以下顺序操作：

1. **停止代理服**，备份整个 `plugins/VeloChatX/`；
2. 替换为 2.1.x 的 jar 并启动一次，让插件读取旧配置；
3. 执行 `/velochatx config migration all`（可先加 `--dry-run` 预览）；
4. 执行 `/velochatx config update all` 补齐新增键；
5. 执行 `/velochatx reload` 或重启；
6. 用 `/velochatx status` 检查服务器绑定与频道是否正常。

升级时需要特别注意：

- 玩家进出广播已从旧键迁移到 `broadcast.yml` 的 `entry-broadcast`；
- 服务器显示名与频道成员关系统一到 `server.list.<id>.{display,channels}`；
- 自定义消息仍然写在 `message.yml`；`system-message/*.yml` 为插件内置，通常不需要改动；
- 旧的分散语言文件不再使用，若你曾自定义过，请把内容合并到 `message.yml`（玩家消息）中。

> [!TIP]
> 迁移/补键后如果某个自定义消息没有生效，先用 `/velochatx config diff message` 确认该键是否仍然存在于模板中。

## 从 2.1.x 升级到 3.0.0

3.0.0 支持 Velocity 与 BungeeCord 双代理端，新增跨服聊天封禁、`/vcx me`、配置注释补全等功能；数据库迁移 `V003` 会在启动时自动创建远程平台与封禁相关表，无需手动操作数据库。原有 2.1.x 配置可以直接沿用，不需要结构迁移。

如果从 2.1.0 升级，`config.yml` 还会补上实验性 `remote` 段（默认关闭）并同步到结构版本 `2.1.1`，这是纯新增默认配置，**不需要额外 migration**，执行：

```text
/velochatx config update config
```

即可补上 `remote` 段、缺失注释并同步 `config-version`。启用远程平台前请阅读[隐私协议](/privacy)，配置说明见[主配置](/guide/config/main#remote-config)与[远程平台](/guide/remote)。

升级后建议：

1. 启用 BungeeCord 时确认同一个 jar 已放入 BungeeCord 的 `plugins/`，并按[平台支持与适配说明](/guide/intro/platforms)检查已知差异；
2. 执行 `/velochatx config diff all` 查看配置差异，需要时执行 `/velochatx config update all`；
3. 执行 `/velochatx status` 检查服务器绑定与频道成员；
4. 使用 `/vcx me`、`/vcx ban list` 验证新增指令可用。
