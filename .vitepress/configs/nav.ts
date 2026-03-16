import type { DefaultTheme } from 'vitepress'

// 导航栏设置 (SEO Topic Cluster 模型)
export const nav: DefaultTheme.NavItem[] = [
  {
    text: '🎬 观影指南',
    items: [
      { text: '流媒体新手防坑指南', link: '/streaming/guide' },
      { text: '流媒体合租平台推荐', link: '/serve/sharing/account-sharing-guide' },
      { text: 'Netflix 奈飞专区', link: '/streaming/netflix-guide' },
      { text: 'Disney+ 迪士尼专区', link: '/streaming/disney-introduce' },
      { text: 'Spotify Premium 听歌', link: '/streaming/spotify' },
      { text: 'YouTube Premium 会员', link: '/streaming/youtube' },
      { text: 'Hulu / HBO Max 教程', link: '/streaming/hbo-max' }
    ],
    activeMatch: '^/streaming/'
  },
  {
    text: '✈️ 节点与客户端',
    items: [
      { text: '全平台科学上网客户端配置大全', link: '/serve/antiwall/guide' },
      { text: '优质解锁节点 (机场) 评测', link: '/serve/airport/summary' },
      { text: '直连、中转、专线机场科普', link: '/serve/routes/selection' },
      { text: '接码平台推荐', link: '/serve/code/sms' }
    ],
    activeMatch: '^/serve/'
  },
  {
    text: '🛠️ 极客网络',
    items: [
      { text: 'ESXi 虚拟化部署指南', link: '/esxi/install/guide' },
      { text: 'OpenWrt 软路由全套玩法', link: '/esxi/openwrt/bypass' },
      { text: '华硕路由器刷机与梅林固件', link: '/asus/flashing-prerequisites' }
    ],
    activeMatch: '^/(esxi|asus)/'
  },
  {
    text: '💻 云端与建站',
    items: [
      { text: 'VPS 基础与运维折腾', link: '/vps/settings/ubuntu' },
      { text: '甲骨文云开启 IPv6', link: '/vps/oracle-cloud/ipv6' },
      { text: 'AI 大模型辅助开发', link: '/ai/chatgpt/what-is-chatgpt' },
      { text: 'OpenClaw 教程文章', link: '/openclaw/guide' },
      { text: '前端开发与 Docker 文档', link: '/fe/linux/directory' },
      { text: '效率工具与站长建站笔记', link: '/notes/build-picture-bed' }
    ],
    activeMatch: '^/(vps|fe|notes|ai|openclaw)/'
  }
]
