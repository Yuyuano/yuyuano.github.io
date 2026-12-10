# 迁移改动与还原指南

本文件记录从 **Mizuki → Shirone** 迁移时对 Shirone 主题做的所有改动，
以及**每一项的还原方式**。遵循"不删除、只注释"的原则，凡是能在代码里注释
保留的都已就地注释；只有**文件级别**的删除无法注释，集中记录在这里。

> 上游原始文件完整保留在 **`D:\blog\Shirone`**（未做任何修改，`git status` 干净，
> HEAD = `b7560d7`）。任何被替换/删除的内容都可以从那里取回。

---

## 1. 已在代码里注释保留的改动（就地还原）

| 文件 | 改动 | 还原方式 |
|---|---|---|
| `src/config/projectsConfig.ts` | `enable: true` → `enable: false` | 改回 `enable: true` |
| `src/config/skillsConfig.ts` | 同上 | 同上 |
| `src/config/timelineConfig.ts` | 同上 | 同上 |
| `src/config/momentsConfig.ts` | 同上 | 同上 |
| `src/config/albumsConfig.ts` | 同上 | 同上 |
| `src/config/gamesConfig.ts` | 同上 | 同上 |
| `src/config/compassConfig.ts` | 同上 | 同上 |
| `src/config/seriesConfig.ts` | 同上 | 同上 |
| `src/config/navBarConfig.ts` | 导航结构按博主原样重写；**上游原始导航整段注释在文件末尾** | 复制注释块覆盖 `defaultNavBarConfig.links` |
| `src/config/profileConfig.ts` | 社交链接换成 B站/GitHub；**上游 X / Steam / GitHub 三条注释保留在 links 内** | 取消注释 |
| `src/config/devicesConfig.ts` | 分类换成 手机/路由器/电脑；**上游 desk/mobile/audio/peripheral 四个分类注释保留** | 取消注释（并同步改 `src/data/devices.ts` 的 `category`） |
| `src/types/seriesConfig.ts` | `enable` 由必填改为可选 | 改回 `enable: boolean;` |

> **为什么停用页面用的是 `enable: false` 而不是把整行注释掉？**
> `src/config/sitemapFilter.ts` 用的是严格判断 `enable === false`，而页面自身用 `!enable`。
> 如果把 `enable` 整行注释掉，页面会正确跳 404，但 **sitemap 仍会收录这些死链**。
> 所以这里用显式 `false`，并在行尾用 `// 原值 enable: true` 保留原状态。

---

## 2. 文件级删除（无法注释，记录于此）

### 2.1 Shirone 示例文章 —— 已从 `src/content/posts/` 删除

迁移时清空了 Shirone 的示例文章目录，再放入博主的 44 篇文章。
**原文件全部仍在上游**，需要哪一篇直接拷回即可：

```
源：D:\blog\Shirone\src\content\posts\<文件名>
目标：D:\blog\Shirone-Blog\src\content\posts\<文件名>
```

被删除的示例文章清单：

```
admonitions.md            audio-reader.md          collapse-panels.md
content-annotations.md    draft.md                 encrypted-demo.md
expressive-code.md        markdown-abbreviations.md markdown-enhancements.md
markdown-extended.md      markdown-fields.md       markdown-includes.md
markdown-mermaid.md       markdown.md              marker-highlights.md
mdx-showcase.mdx          option-groups.md         spoilers.md
steps.md                  video.md
目录：image-grid-demo/    guide/index.md
```

> ⚠️ 注意：博主自己也有同名的 `markdown-extended.md`、`markdown-mermaid.md`、
> `markdown-tutorial.md`、`video.md`、`draft.md`、`encrypted-post.md` —— 那是博主
> 从 Mizuki 带过来的，**不是** Shirone 示例，不要用上游文件覆盖它们。

### 2.2 Shirone 示例瞬间 —— 未迁入

`src/content/moments/` 已随 `momentsConfig.enable: false` 停用：

```
2026-07-27-reading.md          2026-07-30-desk-setup.md
2026-08-03-film-roll.md        2026-08-08-late-night-coding.md
2026-08-12-riverside.md        2026-08-15-welcome.md
```

还原：从 `D:\blog\Shirone\src\content\moments\` 拷回，并把
`momentsConfig.ts` 的 `enable` 改回 `true`。

### 2.3 Shirone 示例相册 —— 未迁入

`public/images/albums/` 下的 `AcgExample`、`EncryptedExample`、
`ExternalExample`、`HiddenExample` 未复制。还原：从
`D:\blog\Shirone\public\images\albums\` 拷回，并把 `albumsConfig.enable` 改回 `true`。

### 2.4 关于页 —— 内容被重写

`src/content/spec/about.md` 原本是 Shirone 的英文主题介绍，已重写为博主的个人介绍。
上游原文在 `D:\blog\Shirone\src\content\spec\about.md`。

### 2.5 数据文件 —— 就地替换（未注释）

| 文件 | 状态 | 说明 |
|---|---|---|
| `src/data/friends.ts` | 替换为博主 4 条友链 | 上游原文在上游同路径 |
| `src/data/devices.ts` | 替换为博主 3 台设备 | 上游是 MacBook/iPhone/Sony/键盘/iPad |
| `src/data/projects.ts` | **未改**（保留上游示例） | 页面已停用，数据未动 |
| `src/data/skills.ts` | **未改** | 同上 |
| `src/data/timeline.ts` | **未改** | 同上 |
| `src/data/anime.ts` | **未改** | 页面仍启用，当前显示上游示例数据 |
| `src/data/music.ts` | **未改** | 音乐走 Meting 远程歌单，未用本地曲目 |
| `src/data/games.ts` / `compass.ts` | **未改** | 页面已停用 |

> 这些是**对象数组**，把整个数组注释掉会让文件很难读，所以采用就地替换。
> 需要找回上游版本时，直接与 `D:\blog\Shirone\src\data\<同名文件>` 对比即可。

---

## 3. 博主内容（从 Mizuki 迁移，非 Shirone 原生）

| 内容 | 位置 |
|---|---|
| 44 篇文章 | `src/content/posts/`（含 `guide/` 11 张图片） |
| 头像 / 横幅（3+3 张） | `src/assets/images/`、`src/assets/images/banner/` |
| 设备图 3 张 | `public/images/device/` |
| favicon | `public/logo/icon.webp` |
| 旧链接跳转页 21 个 | `public/posts/<旧文件名>/index.html`，由 `D:\blog\Make-Redirects.ps1` 生成 |
| `CNAME` / `.nojekyll` | `public/` |

### 迁移脚本（在 `D:\blog\` 下，不在本站仓库内）

| 脚本 | 作用 |
|---|---|
| `Migrate-Posts.ps1` | 文章 frontmatter 清理；`author`/`licenseName`/`sourceLink` 转成正文引用块 |
| `Make-Redirects.ps1` | 生成旧 URL 跳转页 |
| `Map-Slugs.ps1` | 新旧 slug 对照诊断 |
| `Disable-Unused-Pages.ps1` | 批量停用无内容页面 |

### 文章 frontmatter 的处理规则

```
删除（两版 schema 都没有的死字段）：date, pubDate
删除（Shirone schema 无对应字段）：  author, licenseName
保留在正文（避免丢数据）：          原文链接 -> "> 原文链接：..." 引用块
                                  非默认许可 -> "> 本文许可：..." 引用块
其余字段：                          title/published/description/tags/category/
                                   draft/pinned/image/alias/updated/
                                   encrypted/password/passwordHint 全部保留
```

---

## 4. 版本与构建

| 项 | 值 |
|---|---|
| 站点目录 | `D:\blog\Shirone-Blog` |
| 上游对照（只读） | `D:\blog\Shirone`（HEAD `b7560d7`） |
| 旧站点（未改动） | `D:\blog\Mizuki`（HEAD `92b1db6`） |
| git 基线 | `b6aab4f` 迁移基线 / `ab4a696` 停用页面 |
| Shirone 锁定 pnpm | `9.14.4`（本机全局为 12.6.0，且无 corepack） |
| 本机 Node | `v26.7.0`（Shirone 要求 ≥ 22.12） |

正常环境构建：

```powershell
cd D:\blog\Shirone-Blog
pnpm install
pnpm build
```

本次迁移在受限沙箱内验证时使用的等效命令（含绕过参数，**普通环境不需要**）：

```powershell
npx pnpm@10.22.0 install --node-linker=hoisted --ignore-scripts
node scripts/icons/generate-local-icons.mjs
npx astro build
```

---

## 5. 推送到 GitHub（覆盖 yuyuano.github.io）

本地已备好：`master` 分支、3 个提交、工作区干净、`public/CNAME` 与 `public/.nojekyll` 就位。
**远端尚未配置**（迁移时故意不配，避免误推）。

### 5.1 备份旧线上仓库（务必先做）

```bash
cd D:\blog\Mizuki
git push origin master:backup-mizuki-v9   # 把当前线上状态存成备份分支
```

`D:\blog\Mizuki` 本身也是完整历史，等于第二份备份。

### 5.2 推送覆盖

```bash
cd D:\blog\Shirone-Blog
git remote add origin git@github.com:Yuyuano/yuyuano.github.io.git
git push --force origin master
```

> 新仓库历史与旧仓库**完全无关**（重写过），所以必须 `--force`。
> 旧历史已由 5.1 的备份分支与 `D:\blog\Mizuki` 保住。

### 5.3 ⚠️ 必须改 GitHub Pages 设置，否则站点不会更新

这是**最容易漏掉的一步**，会导致推上去之后线上还是旧版或直接 404：

| | 现在（Mizuki） | 迁移后（Shirone） |
|---|---|---|
| 部署分支 | push `main` → 构建 → 推 `pages` 分支 | push `main` → Actions → artifacts |
| Pages Source | **`pages` 分支 / root** | 必须改成 **GitHub Actions** |
| 工作流文件 | `.github/workflows/deploy.yml`（JamesIves 推 `pages`） | **仍然是 `.example`，没启用** |
| 权限 | `contents: write` | `contents: read` + `pages: write` + `id-token: write` |

**具体操作：**

1. 仓库 Settings → Pages → Source 改成 **GitHub Actions**（不再是分支）。
2. 把部署工作流启用起来，并替换其中那个故意 `exit 1` 的占位步骤：

   ```bash
   cd D:\blog\Shirone-Blog
   cp .github/workflows/deploy.yml.example .github/workflows/deploy.yml
   ```

   然后把文件里的 `Deploy` 步骤（会打印 "replace this step" 并 `exit 1`）换成
   GitHub Pages 变体：`actions/upload-pages-artifact`（`path: dist`）
   + `actions/deploy-pages`；`permissions` 改为
   `contents: read` / `pages: write` / `id-token: write`；并把
   `CONTENT_REPOSITORY` / `CONTENT_DIR` 相关的单仓依赖去掉（本博客用本地内容，
   `content:sync` 在 local 模式下是空操作）。
3. 另外上游 `ci.yml` 与 `content-validate.yml` 是按双仓内容分离设计的，
   单仓博客可以保留不管（`ci.yml` 有 `continue-on-error`），也可以删掉。

> 分支名：本地是 `master`。若你希望线上用 `main`，先
> `git branch -M master main` 再推，并同步改工作流里的触发分支。


---

## 6. 升级到 Shirone 2.0.5（2026-12-09）

本次把博客主题从 **Shirone 1.0.3（上游 `b7560d7`）** 升级到
**Shirone 2.0.5（上游 `97d6280`）**，共 157 个上游提交、466 个文件变更。

### 6.1 升级方式（可复现）

```bash
cd D:\blog
git remote add upstream https://github.com/LyraVoid/Shirone.git   # 已添加
git fetch upstream main

# 迁移基线提交 b6aab4f 是「1.0.3 快照 + 博主内容」的独立根提交，
# 为了让 3-way merge 有正确 base，用 graft 把它的父提交指到上游 1.0.3：
git replace --graft b6aab4f b7560d7

git switch -c update/shirone-2.0.5
git merge upstream/main          # 仅 7 个冲突
```

冲突处理：

| 文件 | 处理 |
|---|---|
| `src/layouts/Layout.astro` | 取上游 2.0.5（新版 masonry/字体就绪逻辑更完整） |
| `src/plugins/markdown/manifest.json` | 取上游（博主旧版只是 prettier 重排，无语义改动） |
| `src/content/posts/markdown-mermaid.md` | 保留博主自己的文章（`--ours`） |
| `src/content/posts/collapse-panels.md` | 保持删除（上游示例文章，博主已删除） |
| `src/config/profileConfig.ts` | 合并：保留博主的 B 站 / GitHub 链接，图标改用 `fa7-brands` |
| `src/config/navBarConfig.ts` | 合并：保留博主导航，GitHub/Bilibili 图标改用 `fa7-brands` |
| `src/config/commentConfig.ts` | 保留博主的 `provider: "twikoo"`（`enable: false` 不变） |

> 注意：上游 2.0.5 已从 `fa6-brands` 换成 `fa7-brands`，所有自定义图标都要用
> `fa7-brands:*`，否则构建期找不到图标。

### 6.2 本次功能性修复

1. **番剧页改为 Bangumi 源**（`src/config/animeConfig.ts`）
   - `source` 从 `local` 改为 `{ kind: "snapshot", provider: "bangumi", file: "bangumi.json", fetchOnDev: false }`
   - `providers.bangumi: { enable: true, userId: "1176208", cover: { mode: "local" } }`
   - 快照缺失时按 `fallback: local` 自动回退 `src/data/anime.ts`，页面不会白屏
     （构建日志会有一行 `[anime] ⚠ Snapshot file not found ... Falling back to "local"`）
   - **数据抓取放在 GitHub Actions 部署时做**（见 §7），本机不用也不能直连 api.bgm.tv
   - B 站 provider 改为 `enable: false`（保留 vmid 备查，想切回把 source 改成 bilibili 即可）
2. **音乐修复**（`src/config/musicConfig.ts`）
   - 根因：原 Meting API `meting.mysqil.com` 已失效（DNS 解析失败），播放器拿不到歌单
   - 改为可用公共实例 `https://api.i-meto.com/meting/api?server=:server&type=:type&id=:id&auth=:auth&r=:r`
   - 歌单仍是网易云 `7031893623`；实测个别曲目（VIP/版权）会 404，属正常现象
3. **域名统一为 `mikufans.yuzhiyuan.xyz`**
   - `src/config/siteConfig.ts` 的 `site`、`public/CNAME` 均由 `.top` 改为 `.xyz`
   - 原因：`.top` 已无 DNS 解析，GitHub Pages 实际绑定的是 `.xyz`
4. **部署工作流适配新版**（`.github/workflows/deploy.yml`）
   - Node `22` → `26.13.0`，`pnpm/action-setup` v4（写死 9.14.4）→ v6.1.0（读 `packageManager` 字段）
   - 上游 `ci.yml` 保留不动（博主选择与上游一致）

### 6.3 本机构建注意事项（jsdelivr 被墙）

本机无法访问 `cdn.jsdelivr.net`（Astro 字体度量需要它），`pnpm build` 会报
`CannotFetchFontFile`。GitHub Actions 构建不受影响。若要在本机构建，任选其一：

- 开代理后再 `pnpm.cmd build`；或
- 打本地 node_modules 补丁（零提交、重装即还原）：
  - `node_modules/.pnpm/astro@*/node_modules/astro/dist/assets/fonts/infra/cached-font-fetcher.js`
    里把 `cdn.jsdelivr.net` 换成 `fastly.jsdelivr.net`
  - `node_modules/.pnpm/unifont@*/node_modules/unifont/dist/index.mjs` 同理

### 6.4 推送

```bash
cd D:\blog
git push origin update/shirone-2.0.5:main
```

GitHub Pages Source 已是 **GitHub Actions**（`build_type: workflow`），推送后
`Deploy to GitHub Pages` 工作流会自动构建并上线。

### 6.5 为「改装站点」做的 CI 收敛

上游 `ci.yml` 的「评论 fixture / 样式视觉分片 / shirones 发布流水线」断言的是
**上游示例站点**的配置与内容（demo 文章、默认开启的评论/纹理/横幅模式），
改装后的博客必然报红。本次处理：

- 完整保留上游 `ci.yml`（不删任务，`tests/ci-path-filter.test.mjs` 仍通过）；
- 只给 6 个 demo 专属步骤加 `continue-on-error: true`（4 个评论 fixture 的
  Playwright 步骤 + 1 个样式视觉分片 + 1 个 shirones 打包验证），
  它们照常运行、失败只记警告，不阻塞 CI；
- 修复 `Diagnostics and tests` 的真实报错：`src/plugins/markdown/manifest.json`
  里有 19 处 `docs` 指向博主已删除的示例文章，改为指向现有同类文章或
  `docs/markdown-extensions.md`（`pnpm check:markdown-manifest` 已通过）。
- 本地 Windows 上 `tests/registry.test.mjs` 有 3 个用例因路径大小写归一化差异
  失败；同一提交在 GitHub ubuntu runner 上通过（上游 CI 亦如此）。

---

## 7. 项目页启用 + Bangumi 数据链路（2026-12-09 追加）

### 7.1 项目页（Projects）

- `src/config/projectsConfig.ts`：`enable: true`，分类改为「桌面工具 / 实用工具 / 插件扩展 / 网站」
- `src/data/projects.ts`：换成博主 GitHub 公开仓库（共 8 个，数据来自 `gh repo list Yuyuano`）：
  shared-dir-widget、MediaConverter、lan-scanner、English-Dictation、
  sealdice-ext-timer、dsh-auto-review-ask-user-context、awesome-dsh-plugin、yuyuano.github.io
- `src/config/navBarConfig.ts`：导航「My」子菜单加入 `LinkPresets.Projects`
  （导航会自动裁剪未启用页面的入口，以后关掉项目页入口也会消失）
- 项目卡片无封面时用 Iconify 图标瓷砖（已逐个校验图标存在于
  `@iconify-json/material-symbols`），不依赖任何图片资源

### 7.2 Bangumi 番剧数据（UID 1176208）

本机/国内网络**直连不了** `api.bgm.tv`（SNI 层被墙，换 DNS、换公共 CORS 代理都不通），
但站点托管在 GitHub Pages，所以把抓取放到 **GitHub Actions runner** 上做：

`.github/workflows/deploy.yml` 在「安装依赖」之后、「构建」之前新增一步：

```yaml
      - name: Sync Bangumi anime snapshot
        continue-on-error: true
        run: pnpm anime:sync --provider bangumi
```

- runner 在海外，可直连官方 `api.bgm.tv`，**没有替换 API 源**
- `cover.mode: "remote"`（保持上游默认）：封面走远程直链，由访客浏览器自己向图床拉取，
  不同步下载到站内
- **已启用路径式封面镜像** `bangumi.cover.mirror: "https://bgmimg.anibt.net/"`
  （lain.bgm.tv 的同路径反代，国内可直连）。注意主题自带的 `applyMirror()` 路径式语义是
  「前缀 + 完整 URL」，会拼出 `https://bgmimg.anibt.net/https://lain.bgm.tv/...` 这种 404；
  因此 `bangumi.mjs` 新增 `applyRemoteCoverMirror()`：查询式代理（mirror 含 `?`）仍走
  `applyMirror`，路径式镜像只替换 origin、保留 path/query。旧调用以注释保留备查
- `scripts/anime/providers/bangumi.mjs` 增加了 429/5xx 指数退避重试（最多 3 次），
  防止 runner 上偶发限流导致整页回退本地数据
- 同步失败不会中断部署：`/anime/` 按 `fallback: local` 回退 `src/data/anime.ts`

刷新数据：重新 push 一次，或在仓库 Actions 里手动 Run「Deploy to GitHub Pages」。

### 7.3 为什么快照没有提交进 Git

`.gitignore` 本来就忽略了 `src/data/anime-snapshots/*.json` 与
`public/assets/anime/covers/*`——它们被设计成**构建期产物**，由每次部署的同步步骤生成。
所以本地 `pnpm build` 会看到快照缺失、自动回退本地数据的警告，这是预期行为。

---

## 8. 修正记录：「只注释不删除」原则（2026-12-09 追加）

上一轮启用项目页 / 配置 Bangumi 时，有几处把上游或旧实现**直接替换**而没有保留注释，
违反了本文件的「不删除、只注释」原则。已全部补回为注释：

| 文件 | 被覆盖的内容 | 现在的处理 |
|---|---|---|
| `src/config/projectsConfig.ts` | 迁移时的 `enable: false` 停用说明与 `theme` / `android` 分类 | 以注释块保留在原位 |
| `src/data/projects.ts` | 上游示例项目 `shirone` / `folkpatch` / `kernelpatch` | 文件末尾以注释块保留（含恢复说明） |
| `src/config/animeConfig.ts` | 上游默认 `source: { kind: "local" }` 数据源块 | 以注释块保留在现数据源下方 |
| `src/layouts/Layout.astro` | 迁移时的 `setup()`（swup `content:replace` + `applyStoredLayoutMode`）旧实现 | 以注释块保留在 2.0.5 的 masonry 版本上方 |
| `src/config/siteConfig.ts` | 原站点域名 `https://mikufans.yuzhiyuan.top/` | 行尾注释保留原值 |
| `src/config/musicConfig.ts` | 旧 Meting API `meting.mysqil.com` | 行内注释保留（上一轮已做） |

`src/plugins/markdown/manifest.json` 是 JSON、不能写注释，19 处 `docs` 指向被删除的示例文章，
只能改指向现有文件；映射如下（旧 → 新）：

```
markdown-abbreviations.md  ┐
admonitions.md             │
markdown-enhancements.md   │
collapse-panels.md         │
content-annotations.md     │
expressive-code.md         │
markdown-fields.md         │
guide/index.md (github-card)│
image-grid-demo/index.md   ├─→ docs/markdown-extensions.md
spoilers.md                │
markdown-includes.md       │
marker-highlights.md       │
option-groups.md           │
steps.md                   ┘
audio-reader.md            ──→ src/content/posts/video.md
math (guide/index.md, markdown.md) ──→ src/content/posts/markdown-tutorial.md
mermaid (guide/index.md)   ──→ src/content/posts/markdown-mermaid.md
```

以后做任何改动都按此原则：删之前先注释，删不掉的（如 CNAME、JSON、二进制）在本文档登记。
