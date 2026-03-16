---
title: OpenClaw 安装与配置指南
head:
  - - meta
    - name: description
      content: 怎样安装和配置 OpenClaw？本篇教程将手把手带您完成环境的搭建与设置。
  - - meta
    - name: keywords
      content: OpenClaw, 安装, 配置, 教程, 部署, Docker
---

# OpenClaw 安装与配置指南

在准备好您的服务器（VPS）之后，现在我们将进入的核心环境——安装与配置 OpenClaw。
当前最主流、最不易踩坑的安装方式是使用 **Docker** 进行容器化部署。

> 如果您还未配置好服务器，请先查阅：[VPS 环境搭建与准备](./vps-setup.md)。

## 1. 安装前的确认

请登录您的 VPS，并确保 Docker 和 Docker Compose 已就绪。执行以下命令确认：

```bash
docker --version
docker compose version
```

如果未安装，请执行 `curl -fsSL https://get.docker.com | bash -s docker`。

## 2. 使用 Docker Compose 部署 OpenClaw

### 2.1 创建项目目录

我们需要为 OpenClaw 创建一个专有的工作目录，以便于数据持久化和后期配置管理。

```bash
# 创建并进入目录
mkdir -p /opt/openclaw
cd /opt/openclaw
```

### 2.2 编写 docker-compose.yml

使用 `nano` 或者 `vim` 编辑器，创建一个 `docker-compose.yml` 文件：

```bash
nano docker-compose.yml
```

将以下内容粘贴进去（注意：以下为通用模板格式，请根据官方最新文档确认镜像 tag）：

```yaml
version: '3.8'

services:
  openclaw:
    image: openclaw/core:latest
    container_name: openclaw
    restart: always
    ports:
      - '8080:8080'
    environment:
      - TZ=Asia/Shanghai
      - CLAW_ENV=production
      # 如果有 API 密钥要求，可以在这里配置
      # - OPENAI_API_KEY=sk-xxxxxx
    volumes:
      - ./data:/app/data
      - ./config:/app/config
```

粘贴完成后，按下 `Ctrl + O` 保存，回车确认，然后按下 `Ctrl + X` 退出编辑器。

### 2.3 启动服务

在上一步创建的 `/opt/openclaw` 目录下，运行以下命令启动服务：

```bash
docker compose up -d
```

等待镜像拉取并启动完毕，您可以运行 `docker ps` 查看容器是否正常运行（由于我们配置了重启策略，如果发现总是重启，可以通过 `docker logs openclaw` 查看错误信息）。

## 3. 基础后台初配置

如果一切正常运行，OpenClaw 默认会在本机的 `8080` 端口开放其 Web 面板。

打开您的浏览器，访问 `http://您的VPS_IP:8080`。

根据向导，您可能需要：

1. **设置初始管理员账号密码**：请一定要牢记。
2. **连接所需的数据源或 API 端点**：进入设置中心，填写您必要的 Keys。

## 4. 防火墙端口设置提醒

如果您无法访问网页配置界面，请检查您的服务器防火墙。
以 Ubuntu UFW 为例：

```bash
ufw allow 8080/tcp
```

如果使用的是阿里云/腾讯云等大厂云服务器，**请务必前往网页端控制台的「安全组」设置中，入方向放行 8080 端口**。

> 下一步：当 OpenClaw 在您的服务器上稳定运行后，为了更好的性能与拓展，您可以阅读[「OpenClaw 进阶使用技巧」](./advanced.md)。
