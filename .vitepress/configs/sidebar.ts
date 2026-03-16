import type { DefaultTheme } from 'vitepress'

const code = '<span class="VPBadge tip small" aria-hidden="true">附折扣码</span>'
const cq = '<span class="VPBadge tip small" aria-hidden="true">附长期折扣码</span>'
const zc = '<span class="VPBadge tip small" aria-hidden="true">注册试用</span>'

type SidebarItem = DefaultTheme.SidebarItem

// 侧边栏配置
export const sidebar: DefaultTheme.SidebarMulti = {
  '/vps/': Sidebar_vps(),
  '/asus/': Sidebar_Asus(),
  '/esxi/': Sidebar_ESXi(),
  '/fe/': Sidebar_FE(),
  '/notes/': Sidebar_notes(),
  '/serve/': Sidebar_serve(),
  '/streaming/': Sidebar_streaming(),
  '/ai/': Sidebar_ai(),
  '/openclaw/': Sidebar_openclaw()
}

export function Sidebar_notes(): SidebarItem[] {
  return [
    {
      text: '文档记录',
      items: [
        { text: 'PicGo/PicList + Github搭建图床', link: '/notes/build-picture-bed' },
        { text: 'GitHub Actions 工作流程', link: '/notes/github-actions' },
        { text: 'VS Code 使用技巧', link: '/notes/vscode' },
        { text: '为项目添加 Prettier 及规范提交信息工具', link: '/notes/prettier' },
        { text: '使用 GPG 签名 Git Commit', link: '/notes/gpg' },
        { text: '使用 nvm 管理不同版本的 node', link: '/notes/nvm' },
        { text: '优化 iOS/Android 来电信息界面', link: '/notes/vcards' },
        { text: '添加 1Panel 第三方应用商店', link: '/notes/1panel-third-party-app-store' },
        { text: 'Tabby 配置同步', link: '/notes/tabby-sync' },
        { text: '添加 群晖DSM7.X 第三方套件源', link: '/notes/synology-third-party-suite' },
        { text: '在线机场订阅节点测速平台', link: '/notes/airportest' }
      ]
    },
    {
      text: 'VitePress 搭建记录',
      items: [
        { text: '添加 Giscu评论', link: '/notes/vitepress/giscu' },
        { text: '实现单击图片放大', link: '/notes/vitepress/picture-enlargement' },
        { text: '宝塔面板部署', link: '/notes/vitepress/aapanel-deployment' }
      ]
    }
  ]
}

export function Sidebar_Asus(): SidebarItem[] {
  return [
    {
      items: [
        { text: '刷机需知', link: '/asus/flashing-prerequisites' },
        { text: '固件平台介绍', link: '/asus/firmware-platform-introduction' },
        { text: 'fancyss', link: '/asus/fancyss' },
        { text: 'Merlin Clash', link: '/asus/merlin-clash' },
        { text: '官改/梅林固件 常用命令集合', link: '/asus/common-commands' },
        { text: '提示检测非法关键词', link: '/asus/illegal-keywords' },
        { text: '关闭降级检查', link: '/asus/disable-downgrade-check' }
      ]
    }
  ]
}

export function Sidebar_FE(): SidebarItem[] {
  return [
    {
      text: 'Linux 文档',
      collapsed: false,
      items: [
        { text: 'Linux 目录结构', link: '/fe/linux/directory' },
        { text: 'Linux 文件操作', link: '/fe/linux/file' },
        { text: 'Linux 文件权限', link: '/fe/linux/file-permission' },
        { text: 'Linux 常用网络操作', link: '/fe/linux/network' },
        { text: 'Linux 进程管理', link: '/fe/linux/process' },
        { text: 'Linux 管道命令', link: '/fe/linux/pipe' },
        { text: 'Linux 打包与拆包', link: '/fe/linux/tar' },
        { text: 'Linux VIM 编辑器', link: '/fe/linux/vim' },
        { text: 'Linux nano 编辑器', link: '/fe/linux/nano' }
      ]
    },
    {
      text: 'Docker 文档',
      collapsed: false,
      items: [
        { text: 'Docker 简介与安装', link: '/fe/docker/install' },
        { text: 'Docker 进程相关操作', link: '/fe/docker/process' },
        { text: 'Docker 国内镜像加速', link: '/fe/docker/mirror-source' },
        { text: 'Docker 镜像相关操作', link: '/fe/docker/mirror' },
        { text: 'Docker 容器相关操作', link: '/fe/docker/container' }
      ]
    },
    {
      text: 'Git 文档',
      collapsed: false,
      items: [
        { text: 'Git 简介与安装', link: '/fe/git/install' },
        { text: 'Git 设置用户信息', link: '/fe/git/user' },
        { text: 'Git 常用命令', link: '/fe/git/command' },
        { text: 'Git 版本回退', link: '/fe/git/reset' },
        { text: 'Git 合并commit', link: '/fe/git/commit' },
        { text: 'Git 缩减仓库', link: '/fe/git/clean-up' },
        { text: 'Git 重置提交记录', link: '/fe/git/reset-commit' }
      ]
    },
    {
      text: 'HomeBrew 文档',
      collapsed: false,
      items: [
        { text: 'HomeBrew 简介与安装', link: '/fe/homebrew/install' },
        { text: 'HomeBrew 安装软件', link: '/fe/homebrew/software' },
        { text: 'HomeBrew tap使用', link: '/fe/homebrew/tap' },
        { text: 'HomeBrew 切换镜像源', link: '/fe/homebrew/mirror-source' }
      ]
    },
    {
      text: 'pnpm 文档',
      collapsed: false,
      items: [
        { text: 'pnpm 安装', link: '/fe/pnpm/install' },
        { text: 'pnpm 切换镜像及恢复默认源', link: '/fe/pnpm/mirror' },
        { text: 'pnpm 管理依赖项', link: '/fe/pnpm/package' }
      ]
    }
  ]
}

export function Sidebar_vps(): SidebarItem[] {
  return [
    {
      text: 'Debian/Ubuntu',
      collapsed: false,
      items: [
        { text: '系统优化设置', link: '/vps/settings/ubuntu' },
        { text: '更改中文语言', link: '/vps/settings/chinese' },
        { text: '开启防火墙端口', link: '/vps/settings/firewall-port' },
        { text: 'SSH 密钥登录配置', link: '/vps/settings/ssh-keys' },
        { text: '一键开启 BBR 加速', link: '/vps/settings/bbr' },
        { text: '添加与修改 Swap', link: '/vps/settings/swap' },
        { text: 'Fail2ban 防爆破配置', link: '/vps/settings/fail2ban' },
        { text: 'Debian12 安装使用 Cloud 内核', link: '/vps/settings/debian12-cloud' },
        { text: 'oh-my-zsh 安装 & 配置', link: '/vps/settings/oh-my-zsh' },
        { text: '开机自动挂载 NAS磁盘', link: '/vps/settings/ubuntu-mount-nas' }
      ]
    },
    {
      text: '系统工具',
      collapsed: false,
      items: [
        { text: '全能工具箱', link: '/vps/tools/all-purpose-toolbox' },
        { text: 'Cloudflare WARP 一键脚本', link: '/vps/tools/warp' },
        { text: 'dd.sh 重装系统', link: '/vps/tools/dd.sh' },
        { text: 'R 探长开机脚本', link: '/vps/tools/r-bot' },
        { text: 'IP 质量体检脚本', link: '/vps/tools/ipquality' },
        { text: '一键检测流媒体解锁', link: '/vps/tools/streaming-unlocked' },
        { text: '一键检测机场奈飞解锁', link: '/vps/tools/netflix-unlocked' }
      ]
    },
    {
      text: '搭建服务',
      collapsed: false,
      items: [
        { text: '哪吒面板', link: '/vps/serve/install-nezha-panel' },
        { text: '1Panel 面板', link: '/vps/serve/install-1panel' },
        { text: 'Docker 搭建 aria2+AriaNg', link: '/vps/serve/aria2+ariang' },
        { text: '一键安装 小雅Xiaoya全家桶', link: '/vps/serve/xiaoya-alist' }
      ]
    },
    {
      text: 'Oracle Cloud 甲骨文云',
      collapsed: false,
      items: [
        { text: '甲骨文云服务器 开启IPv6', link: '/vps/oracle-cloud/ipv6' },
        { text: 'Debian系统自动获取IPv6', link: '/vps/oracle-cloud/debian-ipv6' }
      ]
    }
  ]
}

// ESXi安装指南
export function Sidebar_ESXi(): SidebarItem[] {
  return [
    {
      text: 'ESXi 8.0 部署指南',
      items: [
        { text: 'ESXi 安装指南', link: '/esxi/install/guide' },
        { text: '安装 Openwrt', link: '/esxi/install/openwrt' },
        { text: '安装 AdGuardHome', link: '/esxi/install/adguardhome' },
        { text: '安装 Windows 11', link: '/esxi/install/windows11' }
      ]
    },
    {
      text: 'OpenWrt/iStoreOS',
      items: [
        { text: 'iStore 插件包', link: '/esxi/openwrt/istore-plugin-package' },
        { text: 'PPPOE拨号', link: '/esxi/openwrt/pppoe-dial-up' },
        { text: '关闭IPV6', link: '/esxi/openwrt/turn-off-ipv6' },
        { text: '实时抓包', link: '/esxi/openwrt/openwrt-real-time-packet-capture' },
        { text: '动态DNS设置', link: '/esxi/openwrt/ddns-settings' },
        { text: '刷新 DNS 缓存', link: '/esxi/openwrt/clear-dns-cache' },
        { text: 'iStoreOS 文件共享步骤', link: '/esxi/openwrt/istoreos-file-sharing-steps' },
        { text: 'H3C NX30Pro 刷 openwrt', link: '/esxi/openwrt/h3c-nx30pro' },
        { text: 'openwrt 安装 clouddrive2', link: '/esxi/openwrt/openwrt-install-clouddrive2' },
        { text: '旁路由设置', link: '/esxi/openwrt/bypass' }
      ]
    }
  ]
}

// 流媒体观影指南
export function Sidebar_streaming(): SidebarItem[] {
  return [
    {
      items: [
        { text: 'Netflix / Disney+ 新手指北', link: '/streaming/guide' },
        {
          text: 'Netflix 观看指南',
          link: '/streaming/netflix-guide',
          items: [
            { text: '秘密分类的技巧', link: '/streaming/netflix-secret-classification' },
            { text: '全球各国影视剧数量', link: '/streaming/netflix-number-of-movies-and-tv-series' },
            { text: '常用浏览器插件汇总', link: '/streaming/netflix-browser-plug-in-summary' },
            { text: '注册与订阅教程', link: '/streaming/netflix-subscription' },
            { text: '常见错误代码合集与解决方法', link: '/streaming/netflix-error-codes' },
            { text: '家庭群组与同户限制解决方案', link: '/streaming/netflix-family-plan' },
            { text: '新手排雷与防坑指南', link: '/streaming/netflix-pitfalls' },
            { text: '快捷键与播放技巧', link: '/streaming/netflix-shortcuts' },
            { text: '第三方外挂字幕与双语指南', link: '/streaming/netflix-subtitles' },
            { text: '各区价格与内容库全景对比', link: '/streaming/netflix-price-comparison' },
            { text: '解锁 4K HDR 观影硬件指南', link: '/streaming/netflix-4k-hardware' },
            { text: '儿童专区与家长控制设置', link: '/streaming/netflix-parental-controls' },
            { text: '必看！高分神剧影视推荐单', link: '/streaming/netflix-recommendations' }
          ]
        },
        {
          text: 'Disney+ 观看指南',
          link: '/streaming/disney-introduce',
          items: [
            { text: '常见错误代码合集与解决方法', link: '/streaming/disney-error-codes' },
            { text: '注册与订阅教程', link: '/streaming/disney-subscription' },
            { text: '各区内容与价格全景对比', link: '/streaming/disney-price-comparison' },
            { text: '中文字幕与双语指南', link: '/streaming/disney-subtitles' },
            { text: '家庭频道与家长控制体验', link: '/streaming/disney-parental-controls' }
          ]
        },
        { text: 'Spotify Premium 指南', link: '/streaming/spotify' },
        { text: 'YouTube Premium 会员权益及订阅指南', link: '/streaming/youtube' },
        { text: 'Hulu 国内观看指南', link: '/streaming/hulu' },
        { text: 'HBO Max 国内观看指南', link: '/streaming/hbo-max' }
      ]
    }
  ]
}

// AI
export function Sidebar_ai(): SidebarItem[] {
  return [
    {
      text: 'ChatGPT',
      items: [
        { text: 'ChatGPT 是什么？新手入门指南', link: '/ai/chatgpt/what-is-chatgpt' },
        { text: 'ChatGPT 国内怎么用？(官网+镜像)', link: '/ai/chatgpt/china-access' },
        { text: 'ChatGPT 常见问题与使用技巧', link: '/ai/chatgpt/faq' }
      ]
    },
    {
      text: 'Gemini',
      items: [
        { text: 'Gemini 是什么？新手入门指南', link: '/ai/gemini/what-is-gemini' },
        { text: 'Gemini 国内怎么用？(官网+镜像)', link: '/ai/gemini/china-access' },
        { text: 'Gemini 常见问题与使用技巧', link: '/ai/gemini/faq' }
      ]
    }
  ]
}

// 服务推荐
export function Sidebar_serve(): SidebarItem[] {
  return [
    {
      text: '优质机场汇总',
      link: '/serve/airport/summary',
      items: [
        { text: '青云梯' + cq, link: '/serve/airport/qingyunti' },
        { text: '隐云' + zc, link: '/serve/airport/yinyun' },
        { text: '极连云' + code, link: '/serve/airport/hyperlink' },
        { text: '光速云' + cq, link: '/serve/airport/lightspeed' },
        { text: '银河云', link: '/serve/airport/galaxy' },
        { text: '美乐云' + zc, link: '/serve/airport/meile' },
        { text: 'TNT Cloud' + code, link: '/serve/airport/tnt' },
        { text: '龙猫云' + code, link: '/serve/airport/totoro' },
        { text: '小蜜蜂' + code, link: '/serve/airport/bee' },
        { text: 'OKANC' + code + zc, link: '/serve/airport/okanc' },
        { text: '唯兔云' + code, link: '/serve/airport/onlyrabbit' },
        { text: '肥猫云' + code, link: '/serve/airport/fatcat' },
        { text: '奈云' + code + zc, link: '/serve/airport/naiyun' },
        { text: '光年梯' + code, link: '/serve/airport/lightyear' },
        { text: '飞猫云' + code, link: '/serve/airport/flyingcat' },
        { text: '全球云' + code, link: '/serve/airport/globalyun' },
        { text: '飞鸟机场' + cq, link: '/serve/airport/flyingbird' },
        { text: '星岛梦' + code, link: '/serve/airport/xdm' }
      ]
    },
    {
      text: '账号合租平台',
      link: '/serve/sharing/account-sharing-guide',
      items: [
        { text: '账号星球', link: '/serve/sharing/acc' },
        { text: 'NIKE小店', link: '/serve/sharing/nike' },
        { text: '银河录像局', link: '/serve/sharing/nf-video' }
      ]
    },
    {
      text: '科学上网',
      items: [
        { text: '直连、中转、专线机场怎么选？', link: '/serve/routes/selection' },
        { text: '直连、中转、专线机场区别', link: '/serve/routes/difference' },
        { text: '直连线路', link: '/serve/routes/direct-route' },
        { text: '中转线路', link: '/serve/routes/transit-route' },
        { text: 'IEPL/IPLC专线', link: '/serve/routes/dedicated-line' },
        { text: '如何判断机场使用线路类型', link: '/serve/routes/determine-line-type' }
      ]
    },
    {
      text: '科学上网全平台客户端配置',
      link: '/serve/antiwall/guide',
      items: [
        { text: 'Clash Verge Rev', link: '/serve/antiwall/clash-verge-rev' },
        { text: 'v2rayN', link: '/serve/antiwall/v2rayn' },
        { text: 'Clash Party', link: '/serve/antiwall/clash-party' },
        { text: 'FlClash', link: '/serve/antiwall/flclash' },
        { text: 'Surfboard', link: '/serve/antiwall/surfboard' },
        { text: 'Clash meta For Android', link: '/serve/antiwall/clash-meta-for-android' },
        { text: 'NekoBox', link: '/serve/antiwall/nekobox' },
        { text: 'Clash Mi', link: '/serve/antiwall/clash-mi' },
        { text: 'Shadowrocket', link: '/serve/antiwall/shadowrocket' },
        { text: 'Quantumult X', link: '/serve/antiwall/quantumult-x' },
        { text: 'Egern', link: '/serve/antiwall/egern' }
      ]
    },
    {
      text: '接码平台',
      items: [{ text: 'Hero-SMS', link: '/serve/code/sms' }]
    }
  ]
}

// OpenClaw
export function Sidebar_openclaw(): SidebarItem[] {
  return [
    {
      text: 'OpenClaw 教程',
      items: [
        { text: 'OpenClaw 简介与使用指南', link: '/openclaw/guide' },
        { text: 'VPS 环境搭建与准备', link: '/openclaw/vps-setup' },
        { text: 'OpenClaw 安装与配置指南', link: '/openclaw/installation' },
        { text: 'OpenClaw 进阶使用技巧', link: '/openclaw/advanced' }
      ]
    }
  ]
}
