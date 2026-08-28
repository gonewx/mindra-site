#!/usr/bin/env bash
# 同步法律文档 markdown 到 public/policy/，供 Mindra App 内拉取。
# 只在构建时运行；public/policy/ 加入 git 忽略，避免双份漂移。
set -euo pipefail

cd "$(dirname "$0")/.."

rm -rf public/policy
mkdir -p public/policy
cp about/privacy-policy.md public/policy/privacy_policy_zh.md
cp en/about/privacy-policy.md public/policy/privacy_policy_en.md
cp about/terms-of-service.md public/policy/terms_of_service_zh.md
cp en/about/terms-of-service.md public/policy/terms_of_service_en.md

echo "Synced policy markdown files to public/policy/"
