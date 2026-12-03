# Bing Webmaster Tools 操作与验收指南（tizicn.blog）

本指南对应正式域名 `https://tizicn.blog/`，列出上线后需要人工登录授权与持续跟踪的步骤。

## 一、站点验证（需人工登录）

1. 使用微软账号登录 [Bing Webmaster Tools](https://www.bing.com/webmasters/)。
2. 点击 **Add Site**，输入 `https://tizicn.blog/`。
3. 推荐验证方式：
   - **DNS CNAME / TXT 验证**（在 Cloudflare DNS 面板添加验证记录，最稳定）。
   - 或从 **Google Search Console 导入**（如已在 GSC 完成验证）。

## 二、Sitemap 提交

1. 在左侧菜单打开 **Sitemaps -> Submit sitemap**。
2. 提交索引地址：`https://tizicn.blog/sitemap-index.xml`。
3. 确认状态显示为 **Success**，且发现的 URL 数量与 `sitemap.xml`（48 个正式页面，不含 `404.html`）一致。

## 三、IndexNow 配置与验证

1. 部署后，先在浏览器访问 `https://tizicn.blog/9f4c8a2e7b1d4056a3c9e8d2b6f1047a.txt`，确认返回纯文本 `9f4c8a2e7b1d4056a3c9e8d2b6f1047a`（HTTP 200）。
2. 当有**新增或实质更新**页面时再运行提交命令：
   - 单页提交：`npm run indexnow -- --url https://tizicn.blog/review/flowercloud/`
   - 变更页提交：`npm run indexnow -- --changed`
3. **重要提示**：IndexNow 返回 HTTP 200/202 仅代表服务端已收到通知，**不代表 Bing 已完成抓取或收录**。禁止每次构建无差别推送全站 URL。

## 四、URL Inspection（网址检查）

1. 上线初期对核心落地页手动运行一次 **URL Inspection**：
   - `https://tizicn.blog/`
   - `https://tizicn.blog/ranking/value/`
   - `https://tizicn.blog/compare/`
2. 检查 Canonical 是否识别为对应 `https://tizicn.blog/.../`，无 `noindex` 误标、无阻塞资源。

## 五、Search Performance、Index Coverage 与 Crawl Issues

- **Search Performance**：每周观察目标主关键词（机场推荐、机场节点、性价比机场、梯子推荐、vpn、vpn机场、vpn节点、vpn推荐）的曝光与点击，对照 `docs/keyword-map.csv` 防止页面互抢意图。
- **Index Coverage**：排查是否存在 `Excluded` 或 `Discovered but not indexed` 的详情页，若有则加强内链与正文深度。
- **Crawl Issues**：确认 `robots.txt` 未屏蔽 `css/`、`js/` 或 `images/`，且无 404 死链。
