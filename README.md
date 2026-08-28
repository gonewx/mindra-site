# Mindra Site

Mindra 官网与发布要求页面（营销/支持/隐私政策/服务条款）。

- 技术栈：VitePress（中英双语，英文在 en/ 镜像）
- 部署：Cloudflare Pages，域名 mindra.gonewx.com
- App 内拉取的 markdown 副本在 public/policy/（由 scripts/sync-policy-md.sh 从 about/ 同步，构建时自动执行）

## 常用命令

    pnpm install     # 安装依赖
    pnpm dev         # 本地开发
    pnpm build       # 同步 policy md + 构建
    pnpm deploy      # 构建 + 部署到 Cloudflare Pages

## 修改法律文案

编辑 about/privacy-policy.md（或 en/about/privacy-policy.md 等英文版），
public/policy/ 下的副本由构建脚本自动同步，**不要手改 public/policy/ 里的文件**。
