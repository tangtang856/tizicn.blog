# Cloudflare Pages 部署指南（tizicn.blog）

本项目采用纯 HTML、原生 CSS 与零框架轻量脚本，构建输出极其干净。

## 一、Cloudflare Pages 构建设置

1. 登录 Cloudflare Dashboard -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**。
2. 选择 GitHub 仓库 `tangtang856/tizicn.blog`。
3. 填写构建配置：
   - **Production branch**：`main`
   - **Framework preset**：`None`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`

## 二、绑定正式域名 `tizicn.blog`

1. 部署成功后，进入项目 **Custom domains** -> **Set up a custom domain**。
2. 输入 `tizicn.blog`（如需 `www.tizicn.blog`，建议设置 301 重定向统一跳转到 `https://tizicn.blog/`，保持 Canonical 一致）。
3. 确认 SSL/TLS 为 **Full (strict)**，开启 **Always Use HTTPS**。

## 三、缓存与性能建议

- 静态资源 `css/`、`js/`、`images/` 可在 Cloudflare 规则中配置长效边缘缓存；HTML 页面保持较短边缘缓存或即时失效，确保更新后快速生效。
- 本站无任何第三方重型框架与外部字体阻塞，本地与边缘静态分发均具备极低的 TTFB 与 LCP 开销。
