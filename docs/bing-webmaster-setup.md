# Bing Webmaster Tools 操作与配置指南（fastvpn.world）

> 说明：以下步骤中的登录、站点所有权授权及后台操作需要由站点管理员手动在浏览器完成。

## 1. 登录与站点验证（Site Verification）

1. 使用 Microsoft / Google / GitHub 账号登录 [Bing Webmaster Tools](https://www.bing.com/webmasters)。
2. 点击 **Add a site**，输入正式域名 `https://fastvpn.world/`。
3. **验证方式（二选一，推荐方式 A）：**
   - **方式 A（推荐 - Cloudflare DNS TXT 记录）：** 在 Cloudflare DNS 管理面板添加 Bing 提供的 TXT 验证记录，通常几分钟内生效。
   - **方式 B（XML 文件验证）：** 下载 Bing 提供的 `BingSiteAuth.xml` 放到网站根目录并推送部署。

## 2. 提交 Sitemap

1. 进入左侧菜单 **Sitemaps**。
2. 点击 **Submit sitemap**，填写：
   - `https://fastvpn.world/sitemap-index.xml`
3. 等待状态变为 `Success`，确认抓取到的 URL 数量与 `sitemap.xml`（49 个可索引页面，已排除 `404.html` 与 `noindex` 搜索页）一致。

## 3. IndexNow 验证与增量提交

1. 本项目已在根目录预置密钥文件 `f7c3a91e4b8d2069c5e17a34f82b9d10.txt`（可通过环境变量 `INDEXNOW_KEY` 或修改 `indexnow.config.json` 更换）。
2. 部署上线后，先确认访问 `https://fastvpn.world/f7c3a91e4b8d2069c5e17a34f82b9d10.txt` 能纯文本返回同名密钥字符串。
3. 在本地发布或更新文章后执行增量提交（**严禁每次构建无差别提交全站**）：
   - 校验密钥文件：`npm run indexnow -- --verify-only`
   - 预览变更 URL：`npm run indexnow -- --changed --dry-run`
   - 提交变更 URL：`npm run indexnow -- --changed`
   - 提交单个 URL：`npm run indexnow -- --url https://fastvpn.world/review/just-my-socks/`
4. **重要认知：** IndexNow 返回 HTTP `200` 或 `202` 仅表示通知已被协议网关接收，**不代表 Bing 已经收录该页面**。

## 4. 上线后日常监控模块（人工在后台核查）

- **URL Inspection（网址检查）：** 抽查首页、`recommend/budget/`、`ranking/value/` 与 `review/just-my-socks/`，核对 Canonical 是否识别为 `https://fastvpn.world/...` 且无渲染阻塞。
- **Search Performance（搜索表现）：** 观察核心关键词（`机场推荐`、`性价比机场`、`梯子推荐`、`vpn推荐`）的展示量、点击率与平均排名趋势。
- **Index Coverage（索引覆盖率）：** 确认无异常 `Excluded`、无意外 `4xx/5xx`，且 `/search/` 保持按 `noindex` 排除。
- **Crawl Issues（抓取问题）：** 检查是否有重定向链、robots 误拦截或慢响应告警。
