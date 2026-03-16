---
title: OpenClaw 基础：VPS 环境挑选与搭建
head:
  - - meta
    - name: description
      content: 为了流畅运行 OpenClaw，稳定且性能充足的 VPS 环境必不可少。本文介绍如何选择 VPS 以及完成基础搭建。
  - - meta
    - name: keywords
      content: OpenClaw, VPS, 环境搭建, 服务器, 教程
---

# OpenClaw 基础：VPS 环境搭建与准备

作为一款性能表现优异的辅助工具，OpenClaw 在拥有独立公网 IP 和稳定网络环境的云服务器（VPS）上运行能够发挥出最佳效果。本文章主要带您了解如何为 OpenClaw 选择合适的 VPS，并完成系统环境的基础装配。

## 1. 为什么需要 VPS？

- **全天候运行**：不需要本地电脑一直开机，省电且更加稳定。
- **高速网络环境**：VPS 通常拥有高速国际网络通道，避免 OpenClaw 在调用某些 API 时产生的高延迟和断连情况。
- **配置隔离**：将 OpenClaw 单独部署在云端服务器中，避免占用本地系统资源，更适合高并发和多任务操作。

## 2. 挑选合适的 VPS

对于新手来说，不建议一上来购买价格过于高昂的机器。
建议配置为：**至少 1核CPU + 1GB内存**（内存如果是 2GB 则由于一些数据处理模块会运行得更加顺畅）。

### 推荐的 VPS 厂商

- **RackNerd / CloudCone**：以极高的性价比著称，通常年付在 10~20 美元左右，适合作为入门练手机器。
- **Linode / DigitalOcean / Vultr**：老牌海外云服务商，按小时计费，稳定性极佳。
- **阿里云 / 腾讯云 (海外节点)**：轻量应用服务器的香港或新加坡节点，延迟低，网络优秀。

在系统镜像上，我们极度推荐选用 **Ubuntu 22.04 LTS** 或是 **Debian 12**，兼容性最好。

> 提示：如果您是首次购买 VPS 的用户，可以参考我们全站的[「VPS 基础与运维折腾」](/vps/settings/ubuntu)相关文章。

## 3. 登录与基础初始化操作

购买好服务器后，请获取您的 VPS IP 地址及 Root 密码。使用 SSH 客户端（如 Windows 上的 Termius / Xshell，或 Mac 自带的终端）进行连接：

```bash
ssh root@your_vps_ip
```

### 3.1 基础系统更新

登录成功后，首先执行系统软件包库的更新，以确保获得最新的安全补丁。

```bash
apt update -y && apt upgrade -y
```

### 3.2 配置基础防火墙（UFW）

为了后续安全，我们建议配置 UFW 防火墙。
**请务必先放行 SSH（通常为 22 端口），否则您将无法再次连入服务器！**

```bash
# 安装 UFW
apt install ufw -y

# 放行 SSH 端口
ufw allow 22/tcp

# 开启防火墙
ufw enable

# 后续如果您需要放行 OpenClaw 的特定端口（如 8080），可以执行：
# ufw allow 8080/tcp
```

### 3.3 安装 Docker（强烈推荐）

绝大部分 OpenClaw 的现代部署都依赖于 Docker，在这里我们一键安装好：

```bash
curl -fsSL https://get.docker.com | bash -s docker
```

检查 Docker 是否安装成功：

```bash
docker --version
```

至此，您的云端服务器已经准备就绪！

> 下一步：完成了 VPS 主机准备后，请继续参考[「OpenClaw 安装与配置指南」](./installation.md)来进行主程序的安装。
