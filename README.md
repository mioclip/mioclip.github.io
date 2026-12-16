# MioClip 官网

`mioclip.github.io` 包含官网、扩展市场、下载页和中英文文档的 Next.js 源码。安装 Node.js 24 后，在仓库根目录执行 `npm ci`、`npm run dev` 即可预览。

`npm run build` 将站点导出到 `out/`。构建时从同级目录 `../mioclip-extensions/extensions` 同步市场数据。单独克隆官网时会使用仓库内已有的市场索引。扩展安装包位于 `public/downloads/`，发布后的地址为 `/downloads/`。

## GitHub Pages

将仓库的 Settings → Pages → Build and deployment → Source 设为 **GitHub Actions**。推送到 `main` 或手动运行 **Deploy website** 工作流后，Actions 会检出扩展仓库、构建官网并发布 `out/` 到 https://mioclip.github.io/ 。
