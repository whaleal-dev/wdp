# WDP（Whaleal Data Platform）文档站

本仓库维护 `https://docs.whaleal.com/wdp/` 文档子站点，由 Docusaurus 构建并自动发布，以中文技术文档为主。

## 站点入口

- 文档中心：https://docs.whaleal.com
- 中文手册：https://docs.whaleal.com/wdp/docs/zh/
- English Docs：https://docs.whaleal.com/wdp/docs/en/
- Whaleal 主站：https://www.whaleal.com
- 控制台：https://console.whaleal.com

## 目录结构

| 路径 | 说明 |
| --- | --- |
| `docs-site/docs/zh/` | 中文文档源码 |
| `docs-site/docs/en/` | 英文文档源码 |
| `docs-site/docusaurus.config.ts` | Docusaurus 站点配置 |
| `docs-site/sidebars.ts` | 中英文侧边栏 |
| `docs-site/src/` `docs-site/static/` | 页面、样式与静态资源 |
| `.github/workflows/docs-pages.yml` | 构建并发布到 GitHub Pages |
| `LICENSE` | Apache License 2.0 |

## 本地构建

```bash
cd docs-site
npm ci
npm run typecheck
npm run build
```

构建输出写入 `docs-site/build/`（已在 `.gitignore` 中忽略）。推送 `main` 后由 `docs-pages.yml` 自动构建并发布到 `https://docs.whaleal.com/wdp/`。

## 许可

本项目依据 Apache License 2.0 发布，详见 [LICENSE](./LICENSE)。
