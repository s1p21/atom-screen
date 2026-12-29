# 阿里云服务器部署指南

push 到 `main` 时，[deploy.yml](../.github/workflows/deploy.yml) 会自动构建两个静态站点并 rsync 到服务器：

| 站点 | 内容 | 服务器目录（默认） | 访问路径 |
| --- | --- | --- | --- |
| 文档站 | `storybook-static/`（Storybook 构建，相对路径，子路径免配置） | `$DEPLOY_PATH/docs/` | `http://<host>/docs/` |
| 演示站 | `apps/playground/dist/`（Vite 构建，`VITE_BASE=/demo/`） | `$DEPLOY_PATH/demo/` | `http://<host>/demo/` |

未配置 Secrets 时部署自动跳过，不影响 CI。

## 一、服务器准备（Ubuntu/Debian 为例）

```bash
# 1. 安装 nginx
sudo apt update && sudo apt install -y nginx rsync

# 2. 创建部署目录并授权给部署用户（推荐专用用户，如 deploy；用 root 则跳过授权）
sudo mkdir -p /var/www/atom-screen
sudo chown -R $USER:$USER /var/www/atom-screen

# 3. 允许部署用户通过密钥登录
sudo mkdir -p /home/deploy/.ssh && sudo chmod 700 /home/deploy/.ssh
echo '<deploy/deploy_key.pub 的内容>' | sudo tee -a /home/deploy/.ssh/authorized_keys
sudo chmod 600 /home/deploy/.ssh/authorized_keys
sudo chown -R deploy:deploy /home/deploy/.ssh

# 4. 应用 nginx 配置
sudo cp nginx.atom-screen.conf.example /etc/nginx/conf.d/atom-screen.conf
sudo nginx -t && sudo systemctl reload nginx
```

> 公钥内容见仓库 `deploy/deploy_key.pub`（本地生成，不入库）；
> 若安全组/防火墙未放行，需开放 80（nginx）端口。

## 二、配置 GitHub Secrets

仓库 → Settings → Secrets and variables → Actions → New repository secret：

| Secret | 说明 | 示例 |
| --- | --- | --- |
| `SSH_HOST` | 服务器公网 IP 或域名 | `47.100.x.x` |
| `SSH_USER` | SSH 登录用户 | `deploy`（或 `root`） |
| `SSH_PORT` | SSH 端口（可选，默认 22） | `22` |
| `SSH_PRIVATE_KEY` | **私钥全文**（本地 `deploy/deploy_key` 文件内容，含首尾行） | `-----BEGIN OPENSSH PRIVATE KEY-----…` |
| `DEPLOY_PATH` | 部署根目录（可选，默认 `/var/www/atom-screen`） | `/var/www/atom-screen` |

## 三、触发

- push 到 `main` 自动部署；或 Actions 页面手动运行 **Deploy** 工作流。
- 验证：浏览器访问 `http://<host>/docs/` 与 `http://<host>/demo/`。

## 四、常见问题

- **rsync 权限不足**：目标目录属主需与 `SSH_USER` 一致（见步骤一第 2 条）。
- **首次连接失败**：确认服务器 `sshd` 开启公钥登录（`PubkeyAuthentication yes`）。
- **演示站白屏**：确认 nginx 配置中 `/demo/` 的 `try_files` 回退存在（SPA 资源为子路径绝对引用 `/demo/assets/...`）。
- **密钥轮换**：本地重新生成 `ssh-keygen -t ed25519 -f deploy/deploy_key -N ''`，更新服务器 `authorized_keys` 与 `SSH_PRIVATE_KEY` secret。
