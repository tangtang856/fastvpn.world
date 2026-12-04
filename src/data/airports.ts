export interface Plan {
  id: string;
  name: string;
  billingCycle: "monthly" | "yearly" | "two-year" | "weekly" | "free" | "pay-as-you-go";
  price: number;
  currency: "USD" | "EUR" | "CNY";
  monthlyEquivalent?: number;
  dataLimitGB: number | "unlimited";
  multiplierNote?: string;
  bandwidthLimit?: string;
  deviceLimit: string;
  verified: boolean;
}

export interface Airport {
  id: string;
  name: string;
  slug: string;
  lineType: string;
  tagline: string;
  description: string;

  officialUrl?: string;
  affiliateUrl: string;

  startingPrice: number;
  currency: "CNY";
  baseTrafficGB: number;
  perGbCost: number;
  startingBillingNote: string;

  plans: Plan[];

  protocols: string[];
  regions: string[];

  deviceLimit: string;

  aiSupport: string[];
  streamingSupport: string[];

  advantages: string[];
  disadvantages: string[];

  suitableFor: string[];
  clientsSupported: string[];

  sources: string[];
  lastVerified: string;

  testStatus: "tested" | "official-data" | "unverified";
  verificationNotes: string;
  unverifiedFields: string[];
}

export const AIRPORTS: Airport[] = [
  {
    id: "breezenet",
    name: "微风网络 Breezenet",
    slug: "breezenet",
    lineType: "IEPL/IPLC",
    tagline: "IEPL/IPLC 专线网络 · ¥8/月起 200GB 大流量与 VLESS 协议支持",
    description:
      "微风网络 Breezenet 主打低门槛 IEPL/IPLC 专线接入，入门档仅 ¥8/月起即提供 200GB 月度可用流量（折合约 ¥0.04/GB），支持 VLESS、Shadowsocks 与 Trojan 协议，适合预算有限的新手入门与日常流媒体、AI 工具访问。",
    affiliateUrl: "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    startingPrice: 8,
    currency: "CNY",
    baseTrafficGB: 200,
    perGbCost: 0.04,
    startingBillingNote: "微风入门版 ¥8/月（200GB）",
    plans: [
      {
        id: "breezenet-starter",
        name: "微风入门版",
        billingCycle: "monthly",
        price: 8,
        currency: "CNY",
        monthlyEquivalent: 8,
        dataLimitGB: 200,
        bandwidthLimit: "500 Mbps",
        deviceLimit: "4 台设备",
        verified: true
      },
      {
        id: "breezenet-pro",
        name: "微风进阶版",
        billingCycle: "monthly",
        price: 18,
        currency: "CNY",
        monthlyEquivalent: 18,
        dataLimitGB: 500,
        bandwidthLimit: "1000 Mbps",
        deviceLimit: "6 台设备",
        verified: true
      }
    ],
    protocols: ["VLESS", "Shadowsocks", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT Plus", "Claude 3.5 Sonnet", "Perplexity", "Midjourney（来源标注支持，本地未实测）"],
    streamingSupport: ["Netflix 4K", "Disney+", "YouTube 4K", "TikTok（来源标注支持，本地未实测）"],
    advantages: [
      "¥8/月低起步门槛搭配 200GB 大流量（约 ¥0.04/GB）",
      "IEPL/IPLC 专线架构，减少公网高峰期波动",
      "支持 VLESS、Shadowsocks 与 Trojan 主流协议"
    ],
    disadvantages: [
      "大促高峰时段部分入门节点可能出现并发拥挤",
      "本地多运营商实际晚高峰速率尚未在本站实测"
    ],
    suitableFor: ["新手入门第一站", "高性价比大流量日常用户", "流媒体与 AI 工具日常访问用户"],
    clientsSupported: ["Clash Verge Rev", "Shadowrocket", "Stash", "Clash Meta for Android", "v2rayN"],
    sources: ["https://jiediantuijian.shop/airport/breezenet/"],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "价格、月度流量、带宽上限、协议与地区清单采集自参考站点公开资料；本站尚未对本地三网晚高峰速率与实时解锁率开展实测。",
    unverifiedFields: ["国内三网晚高峰本地实测速度", "实时流媒体与 AI 平台解锁稳定性"]
  },
  {
    id: "muguang",
    name: "暮光网络",
    slug: "muguang",
    lineType: "专线节点",
    tagline: "专线节点架构 · ¥20/月 120GB 配额与 VLESS 协议",
    description:
      "暮光网络采用专线节点架构，支持 VLESS 与 Shadowsocks 协议，基础套餐 ¥20/月起提供 120GB 月度流量（约 ¥0.167/GB），进阶套餐提供 300GB，定位注重连接平稳度的日常办公与影音用户。",
    affiliateUrl: "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    startingPrice: 20,
    currency: "CNY",
    baseTrafficGB: 120,
    perGbCost: 0.167,
    startingBillingNote: "专线基础月付 ¥20/月（120GB）",
    plans: [
      {
        id: "muguang-base",
        name: "专线基础月付",
        billingCycle: "monthly",
        price: 20,
        currency: "CNY",
        monthlyEquivalent: 20,
        dataLimitGB: 120,
        bandwidthLimit: "500 Mbps",
        deviceLimit: "4 台设备",
        verified: true
      },
      {
        id: "muguang-plus",
        name: "海量进阶月付",
        billingCycle: "monthly",
        price: 38,
        currency: "CNY",
        monthlyEquivalent: 38,
        dataLimitGB: 300,
        bandwidthLimit: "800 Mbps",
        deviceLimit: "6 台设备",
        verified: true
      }
    ],
    protocols: ["VLESS", "Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "德国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini（来源标注支持，本地未实测）"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium（来源标注支持，本地未实测）"],
    advantages: [
      "专线节点架构，注重连接平稳度",
      "120GB 起步流量适合日常高频浏览与高清视频",
      "全面支持 VLESS 与 Shadowsocks"
    ],
    disadvantages: [
      "设备并发限制在 4–6 台",
      "无免费试用通道，本地实测速率尚未核实"
    ],
    suitableFor: ["预算 20 元档专线用户", "日常高清视频与办公需求"],
    clientsSupported: ["Clash Verge Rev", "Shadowrocket", "Stash", "Clash Meta for Android", "v2rayN"],
    sources: ["https://jiediantuijian.shop/airport/muguang/"],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "套餐定价、流量、协议与地区资料提取自参考站点公开页面；本地实际测速尚未开展。",
    unverifiedFields: ["国内三网晚高峰本地实测速度", "实时流媒体与 AI 解锁率"]
  },
  {
    id: "feimaoyun",
    name: "飞猫云",
    slug: "feimaoyun",
    lineType: "IEPL/IPLC / 优质中转线路",
    tagline: "IEPL/IPLC 与优质中转混合调度 · 年付折算 ¥7/月起 150GB",
    description:
      "飞猫云结合 IEPL/IPLC 与优质中转线路，特惠年付折算约 ¥7/月起提供 150GB 月度流量（约 ¥0.047/GB），月付畅享版 ¥16/月提供 350GB（约 ¥0.046/GB），支持 Shadowsocks、V2Ray 与 Trojan。",
    affiliateUrl: "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    startingPrice: 7,
    currency: "CNY",
    baseTrafficGB: 150,
    perGbCost: 0.047,
    startingBillingNote: "特惠年付折算约 ¥7/月（150GB）；月付畅享版 ¥16/月（350GB）",
    plans: [
      {
        id: "feimaoyun-yearly-eq",
        name: "特惠年付折算档",
        billingCycle: "yearly",
        price: 84,
        currency: "CNY",
        monthlyEquivalent: 7,
        dataLimitGB: 150,
        bandwidthLimit: "400 Mbps",
        deviceLimit: "4 台设备",
        verified: true
      },
      {
        id: "feimaoyun-monthly",
        name: "畅享月付版",
        billingCycle: "monthly",
        price: 16,
        currency: "CNY",
        monthlyEquivalent: 16,
        dataLimitGB: 350,
        bandwidthLimit: "800 Mbps",
        deviceLimit: "6 台设备",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "V2Ray", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "韩国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude", "Copilot（来源标注支持，本地未实测）"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium（来源标注支持，本地未实测）"],
    advantages: [
      "年付折算 ¥7/月起或月付 ¥16/月 350GB，单位流量成本低",
      "IEPL/IPLC 与双线中转混合调度",
      "覆盖日韩港台新美等常用地区"
    ],
    disadvantages: [
      "¥7/月低价需按年付折算（直接月付为 ¥16 起）",
      "小众冷门国家节点较少"
    ],
    suitableFor: ["看重流量单价的实用主义用户", "预算有限的学生党与新手"],
    clientsSupported: ["Clash Verge Rev", "Shadowrocket", "Stash", "Clash Meta for Android", "v2rayN"],
    sources: ["https://jiediantuijian.shop/airport/feimaoyun/"],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "年付折算与月付价格已明确区分标注；参数提取自参考站点公开页面，本地实测尚未开展。",
    unverifiedFields: ["国内三网晚高峰本地实测速度", "实时流媒体与 AI 解锁率"]
  },
  {
    id: "wuyou",
    name: "无忧",
    slug: "wuyou",
    lineType: "IPLC",
    tagline: "纯正 IPLC 专线 · ¥19/月起 100GB 均衡配额",
    description:
      "无忧（无忧链接）以 IPLC 内网专线为核心传输路径，规避常规公网链路波动，基础版 ¥19/月提供 100GB 流量（¥0.19/GB），进阶版 ¥36/月提供 260GB，支持 Shadowsocks 与 V2Ray。",
    affiliateUrl: "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    startingPrice: 19,
    currency: "CNY",
    baseTrafficGB: 100,
    perGbCost: 0.19,
    startingBillingNote: "无忧基础版 ¥19/月（100GB）",
    plans: [
      {
        id: "wuyou-base",
        name: "无忧基础版",
        billingCycle: "monthly",
        price: 19,
        currency: "CNY",
        monthlyEquivalent: 19,
        dataLimitGB: 100,
        bandwidthLimit: "400 Mbps",
        deviceLimit: "4 台设备",
        verified: true
      },
      {
        id: "wuyou-plus",
        name: "无忧进阶版",
        billingCycle: "monthly",
        price: 36,
        currency: "CNY",
        monthlyEquivalent: 36,
        dataLimitGB: 260,
        bandwidthLimit: "800 Mbps",
        deviceLimit: "6 台设备",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude（来源标注支持，本地未实测）"],
    streamingSupport: ["Netflix", "Disney+", "YouTube HD（来源标注支持，本地未实测）"],
    advantages: [
      "¥19/月即可体验 IPLC 专线月付门槛",
      "100GB 配额适合日常查资料与常规办公",
      "支持 Shadowsocks 与 V2Ray 双协议"
    ],
    disadvantages: [
      "基础档 400 Mbps 端口上限处于中等水平",
      "协议暂未覆盖 VLESS"
    ],
    suitableFor: ["20 元内想尝试 IPLC 专线的月付用户", "日常稳定办公用户"],
    clientsSupported: ["Clash Verge Rev", "Shadowrocket", "Stash", "Clash Meta for Android", "v2rayN"],
    sources: ["https://jiediantuijian.shop/airport/wuyou/"],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "套餐规格与专线属性采集自参考站点公开页面；本地实际测速尚未开展。",
    unverifiedFields: ["国内三网晚高峰本地实测速度", "实时流媒体与 AI 解锁率"]
  },
  {
    id: "lingmao",
    name: "灵猫",
    slug: "lingmao",
    lineType: "IPLC",
    tagline: "IPLC 专线网络 · ¥25/月 150GB 月度流量与原生解锁方向",
    description:
      "灵猫主打稳定 IPLC 物理专线与原生流媒体解锁方向，IPLC 专线版 ¥25/月起提供 150GB 流量（约 ¥0.167/GB），旗舰大流量版 ¥48/月提供 350GB（1000 Mbps 端口），支持 V2Ray 与 Shadowsocks。",
    affiliateUrl: "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    startingPrice: 25,
    currency: "CNY",
    baseTrafficGB: 150,
    perGbCost: 0.167,
    startingBillingNote: "IPLC 专线版 ¥25/月（150GB）",
    plans: [
      {
        id: "lingmao-iplc",
        name: "IPLC 专线版",
        billingCycle: "monthly",
        price: 25,
        currency: "CNY",
        monthlyEquivalent: 25,
        dataLimitGB: 150,
        bandwidthLimit: "500 Mbps",
        deviceLimit: "4 台设备",
        verified: true
      },
      {
        id: "lingmao-flagship",
        name: "旗舰大流量版",
        billingCycle: "monthly",
        price: 48,
        currency: "CNY",
        monthlyEquivalent: 48,
        dataLimitGB: 350,
        bandwidthLimit: "1000 Mbps",
        deviceLimit: "6 台设备",
        verified: true
      }
    ],
    protocols: ["V2Ray", "Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude 3.5 Sonnet", "Gemini（来源标注支持，本地未实测）"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K（来源标注支持，本地未实测）"],
    advantages: [
      "IPLC 专线传输，兼顾低延迟与抗干扰能力",
      "150GB 起步月流量配额较充裕",
      "注重流媒体与 AI 工具原生落地体验"
    ],
    disadvantages: [
      "起步月费 ¥25，高于纯中转低价机场",
      "实际晚高峰速度与解锁率待本地核验"
    ],
    suitableFor: ["看重 IPLC 专线与流媒体解锁的进阶用户", "高频率 AI 办公群体"],
    clientsSupported: ["Clash Verge Rev", "Shadowrocket", "Stash", "Clash Meta for Android", "v2rayN"],
    sources: ["https://jiediantuijian.shop/airport/lingmao/"],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "套餐、协议与地区采集自参考站点公开页面；本地实测尚未开展。",
    unverifiedFields: ["国内三网晚高峰本地实测速度", "实时流媒体与 AI 解锁率"]
  },
  {
    id: "flashleap",
    name: "闪跃 FlashLeap",
    slug: "flashleap",
    lineType: "IPLC纯专线",
    tagline: "IPLC 纯专线骨干 · ¥24/月 150GB 与低延迟联机定位",
    description:
      "闪跃 FlashLeap 定位 IPLC 纯专线骨干机场，入门版 ¥24/月提供 150GB 流量（¥0.16/GB），进阶版 ¥46/月提供 360GB 与 1000 Mbps 端口，支持 Shadowsocks、Trojan 与 V2Ray 三协议。",
    affiliateUrl: "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    startingPrice: 24,
    currency: "CNY",
    baseTrafficGB: 150,
    perGbCost: 0.16,
    startingBillingNote: "纯专线入门版 ¥24/月（150GB）",
    plans: [
      {
        id: "flashleap-starter",
        name: "纯专线入门版",
        billingCycle: "monthly",
        price: 24,
        currency: "CNY",
        monthlyEquivalent: 24,
        dataLimitGB: 150,
        bandwidthLimit: "500 Mbps",
        deviceLimit: "4 台设备",
        verified: true
      },
      {
        id: "flashleap-pro",
        name: "纯专线进阶版",
        billingCycle: "monthly",
        price: 46,
        currency: "CNY",
        monthlyEquivalent: 46,
        dataLimitGB: 360,
        bandwidthLimit: "1000 Mbps",
        deviceLimit: "6 台设备",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude", "Midjourney（来源标注支持，本地未实测）"],
    streamingSupport: ["Netflix 4K", "Disney+", "YouTube 4K（来源标注支持，本地未实测）"],
    advantages: [
      "IPLC 纯专线骨干定位，面向低延迟敏感场景",
      "150GB 起步配额且支持 SS/Trojan/V2Ray 三协议",
      "进阶版支持千兆端口与 6 台设备并发"
    ],
    disadvantages: [
      "热门促销节点偶有售罄排队情况",
      "起步月费 ¥24，不面向超低预算尝鲜党"
    ],
    suitableFor: ["外服联机游戏玩家", "对晚高峰延迟稳定性要求高的人群"],
    clientsSupported: ["Clash Verge Rev", "Shadowrocket", "Stash", "Clash Meta for Android", "v2rayN"],
    sources: ["https://jiediantuijian.shop/airport/flashleap/"],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "套餐定价、协议与设备数采集自参考站点公开页面；本地实测尚未开展。",
    unverifiedFields: ["国内三网晚高峰本地实测延迟与丢包", "实时流媒体与 AI 解锁率"]
  },
  {
    id: "firefly",
    name: "萤火虫（Firefly）",
    slug: "firefly",
    lineType: "优质线路",
    tagline: "轻量化优质线路 · 年付折算约 ¥8/月起 60GB 与 VLESS 协议",
    description:
      "萤火虫（Firefly）定位轻量级低门槛代理服务，特惠年付折算约 ¥8/月提供 60GB/月（约 ¥0.133/GB），标准月付版 ¥16/月提供 160GB（¥0.10/GB），支持 VLESS 与 Trojan 协议。",
    affiliateUrl: "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    startingPrice: 8,
    currency: "CNY",
    baseTrafficGB: 60,
    perGbCost: 0.133,
    startingBillingNote: "特惠年付折算约 ¥8/月（60GB）；标准月付 ¥16/月（160GB）",
    plans: [
      {
        id: "firefly-yearly-eq",
        name: "特惠年付折算档",
        billingCycle: "yearly",
        price: 96,
        currency: "CNY",
        monthlyEquivalent: 8,
        dataLimitGB: 60,
        bandwidthLimit: "300 Mbps",
        deviceLimit: "3 台设备",
        verified: true
      },
      {
        id: "firefly-monthly",
        name: "标准月付版",
        billingCycle: "monthly",
        price: 16,
        currency: "CNY",
        monthlyEquivalent: 16,
        dataLimitGB: 160,
        bandwidthLimit: "600 Mbps",
        deviceLimit: "5 台设备",
        verified: true
      }
    ],
    protocols: ["VLESS", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "3–5 台设备",
    aiSupport: ["ChatGPT", "Claude（来源标注支持，本地未实测）"],
    streamingSupport: ["Netflix", "YouTube Premium（来源标注支持，本地未实测）"],
    advantages: [
      "入门年付折算约 ¥8/月，适合轻度查询资料用户",
      "支持 VLESS 与 Trojan 现代加密协议",
      "标准月付 ¥16 含 160GB（每 GB 仅 ¥0.10）"
    ],
    disadvantages: [
      "基础 60GB 档不适合重度 4K 视频长期观看",
      "非全内网 IPLC 纯专线架构"
    ],
    suitableFor: ["轻中度浏览与学术检索用户", "预算较低的新手群体"],
    clientsSupported: ["Clash Verge Rev", "Shadowrocket", "Stash", "Clash Meta for Android", "v2rayN"],
    sources: ["https://jiediantuijian.shop/airport/firefly/"],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "套餐定价（年付折算与月付区分）、流量与协议采集自参考站点公开页面；本地实测尚未开展。",
    unverifiedFields: ["国内三网晚高峰本地实测速度", "实时流媒体与 AI 解锁率"]
  },
  {
    id: "kuajiecloud",
    name: "跨界",
    slug: "kuajiecloud",
    lineType: "全专线架构",
    tagline: "全专线网络架构 · ¥20/月 120GB 与轻量 Shadowsocks/Trojan 协议",
    description:
      "跨界（跨界云）强调全专线节点架构，全专线基础版 ¥20/月起提供 120GB 月流量（约 ¥0.167/GB），旗舰版 ¥42/月提供 320GB 与千兆端口，采用轻量低功耗 Shadowsocks 与 Trojan 协议。",
    affiliateUrl: "https://vip02.kuajieaff.com/#/?code=gUdHVaoC",
    startingPrice: 20,
    currency: "CNY",
    baseTrafficGB: 120,
    perGbCost: 0.167,
    startingBillingNote: "全专线基础版 ¥20/月（120GB）",
    plans: [
      {
        id: "kuajie-base",
        name: "全专线基础版",
        billingCycle: "monthly",
        price: 20,
        currency: "CNY",
        monthlyEquivalent: 20,
        dataLimitGB: 120,
        bandwidthLimit: "500 Mbps",
        deviceLimit: "4 台设备",
        verified: true
      },
      {
        id: "kuajie-flagship",
        name: "全专线旗舰版",
        billingCycle: "monthly",
        price: 42,
        currency: "CNY",
        monthlyEquivalent: 42,
        dataLimitGB: 320,
        bandwidthLimit: "1000 Mbps",
        deviceLimit: "6 台设备",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude", "Perplexity（来源标注支持，本地未实测）"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K（来源标注支持，本地未实测）"],
    advantages: [
      "全专线架构定位，注重抗阻断连续性",
      "Shadowsocks 协议在移动端电池功耗更友好",
      "120GB 起步配额均衡"
    ],
    disadvantages: [
      "热门月付档偶有售罄需等待补货",
      "尚未提供 VLESS / Hysteria2 协议"
    ],
    suitableFor: ["注重全专线稳定性与移动端省电体验的用户", "日常流媒体与办公用户"],
    clientsSupported: ["Clash Verge Rev", "Shadowrocket", "Stash", "Clash Meta for Android", "v2rayN"],
    sources: ["https://jiediantuijian.shop/airport/kuajiecloud/"],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "套餐规格与协议采集自参考站点公开页面；本地实际测速尚未开展。",
    unverifiedFields: ["国内三网晚高峰本地实测速度", "实时流媒体与 AI 解锁率"]
  },
  {
    id: "yinxingren",
    name: "隐形人",
    slug: "yinxingren",
    lineType: "IEPL纯专线",
    tagline: "IEPL 纯专线架构 · ¥24/月 144GB 大流量与 Hysteria2/SS/Trojan 三协议",
    description:
      "隐形人采用 IEPL 纯专线架构，纯专线入门版 ¥24/月起提供 144GB 流量（约 ¥0.167/GB）并支持 5 台设备，主力版 ¥48/月提供 350GB 与 8 台设备，协议覆盖 Shadowsocks、Trojan 与 Hysteria2。",
    affiliateUrl: "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    startingPrice: 24,
    currency: "CNY",
    baseTrafficGB: 144,
    perGbCost: 0.167,
    startingBillingNote: "纯专线入门版 ¥24/月（144GB）",
    plans: [
      {
        id: "yinxingren-starter",
        name: "纯专线入门版",
        billingCycle: "monthly",
        price: 24,
        currency: "CNY",
        monthlyEquivalent: 24,
        dataLimitGB: 144,
        bandwidthLimit: "500 Mbps",
        deviceLimit: "5 台设备",
        verified: true
      },
      {
        id: "yinxingren-main",
        name: "纯专线主力版",
        billingCycle: "monthly",
        price: 48,
        currency: "CNY",
        monthlyEquivalent: 48,
        dataLimitGB: 350,
        bandwidthLimit: "1000 Mbps",
        deviceLimit: "8 台设备",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "Hysteria2"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "韩国"],
    deviceLimit: "5–8 台设备",
    aiSupport: ["ChatGPT", "Claude 3.5", "Midjourney", "Gemini", "Copilot（来源标注支持，本地未实测）"],
    streamingSupport: ["Netflix 4K", "Disney+", "YouTube Premium", "HBO Max（来源标注支持，本地未实测）"],
    advantages: [
      "IEPL 纯专线架构，且设备上限达 5–8 台较宽裕",
      "支持 Shadowsocks、Trojan 与新一代 Hysteria2 协议",
      "144GB 起步流量与 7 大主流地区节点覆盖"
    ],
    disadvantages: [
      "月付起步价 ¥24 高于纯公网中转机场",
      "无免费试用期"
    ],
    suitableFor: ["跨境电商与涉外办公团队", "ChatGPT/Claude 重度使用者与多设备家庭"],
    clientsSupported: ["Clash Verge Rev", "Shadowrocket", "Stash", "Clash Meta for Android", "v2rayN"],
    sources: ["https://jiediantuijian.shop/airport/yinxingren/"],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "价格、流量、协议与设备数采集自参考站点公开页面；晚高峰速度与原生双 ISP 解锁率尚未在本站本地实测。",
    unverifiedFields: ["国内三网晚高峰本地实测速度", "实时 AI 与流媒体双 ISP 解锁率"]
  },
  {
    id: "feiv",
    name: "飞V",
    slug: "feiv",
    lineType: "优化线路",
    tagline: "¥4.9/月超低起步价 · 轻量月付 100GB 与不限时流量包可选",
    description:
      "飞V 提供极低门槛的轻量入门月付（¥4.9/月起含 100GB，约 ¥0.049/GB），同时提供 ¥29 的 200GB 不限时流量包（流量永久不清零），支持 Trojan 与 V2Ray 协议，非常适合低预算试错与做主力断连时的应急备用。",
    affiliateUrl: "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    startingPrice: 4.9,
    currency: "CNY",
    baseTrafficGB: 100,
    perGbCost: 0.049,
    startingBillingNote: "轻量入门版 ¥4.9/月（100GB）；另有 ¥29 不限时 200GB",
    plans: [
      {
        id: "feiv-lite",
        name: "轻量入门版",
        billingCycle: "monthly",
        price: 4.9,
        currency: "CNY",
        monthlyEquivalent: 4.9,
        dataLimitGB: 100,
        bandwidthLimit: "300 Mbps",
        deviceLimit: "3 台设备",
        verified: true
      },
      {
        id: "feiv-payg",
        name: "不限时海量版（流量永不清零）",
        billingCycle: "pay-as-you-go",
        price: 29,
        currency: "CNY",
        dataLimitGB: 200,
        bandwidthLimit: "500 Mbps",
        deviceLimit: "5 台设备",
        verified: true
      }
    ],
    protocols: ["Trojan", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "3–5 台设备",
    aiSupport: ["ChatGPT", "Claude（来源标注支持，本地未实测）"],
    streamingSupport: ["YouTube HD", "Bilibili 港澳台（来源标注支持，本地未实测）"],
    advantages: [
      "¥4.9/月极低试错门槛，100GB 折合仅约 ¥0.049/GB",
      "提供 ¥29/200GB 不限时套餐，适合长期备用不清零",
      "支持 Trojan 主流协议"
    ],
    disadvantages: [
      "入门档端口上限 300 Mbps 且非 IEPL 纯专线",
      "节点精简度不如高价位专线机场"
    ],
    suitableFor: ["超低预算新手入门", "寻找不限时流量包的备用节点用户"],
    clientsSupported: ["Clash Verge Rev", "Shadowrocket", "Stash", "Clash Meta for Android", "v2rayN"],
    sources: ["https://jiediantuijian.shop/airport/feiv/"],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "已按规范将月付档（¥4.9/100GB）与不限时流量包（¥29/200GB）明确区分；本地实测尚未开展。",
    unverifiedFields: ["国内三网晚高峰本地实测速度", "实时流媒体与 AI 解锁率"]
  },
  {
    id: "laddercloud",
    name: "梯子云 LadderCloud",
    slug: "laddercloud",
    lineType: "优化中转/专线",
    tagline: "优化中转与专线结合 · ¥25/月 125GB 至 500GB 弹性大流量方案",
    description:
      "梯子云 LadderCloud 侧重于弹性大流量吞吐，中转基础版 ¥25/月提供 125GB（¥0.20/GB），海量专线版 ¥48/月提供 350GB（最高可扩展至 500GB 级大流量方案），支持 Shadowsocks、Trojan 与 V2Ray。",
    affiliateUrl: "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    startingPrice: 25,
    currency: "CNY",
    baseTrafficGB: 125,
    perGbCost: 0.2,
    startingBillingNote: "中转基础版 ¥25/月（125GB）",
    plans: [
      {
        id: "ladder-base",
        name: "中转基础版",
        billingCycle: "monthly",
        price: 25,
        currency: "CNY",
        monthlyEquivalent: 25,
        dataLimitGB: 125,
        bandwidthLimit: "500 Mbps",
        deviceLimit: "4 台设备",
        verified: true
      },
      {
        id: "ladder-heavy",
        name: "海量专线版",
        billingCycle: "monthly",
        price: 48,
        currency: "CNY",
        monthlyEquivalent: 48,
        dataLimitGB: 350,
        bandwidthLimit: "1000 Mbps",
        deviceLimit: "6 台设备",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini（来源标注支持，本地未实测）"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium（来源标注支持，本地未实测）"],
    advantages: [
      "中转与专线兼顾，支持更高弹性大流量阶梯（最高可达 500GB 方案）",
      "支持 Shadowsocks、Trojan 与 V2Ray 全三协议",
      "高阶档提供千兆端口上限"
    ],
    disadvantages: [
      "基础月付 ¥25 含 125GB 单价（¥0.20/GB）偏常规",
      "本地实测吞吐尚未验证"
    ],
    suitableFor: ["大文件同步与高流量消耗用户", "多设备日常家庭分享"],
    clientsSupported: ["Clash Verge Rev", "Shadowrocket", "Stash", "Clash Meta for Android", "v2rayN"],
    sources: ["https://jiediantuijian.shop/airport/laddercloud/"],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "套餐定价与协议信息采集自参考站点公开页面；本地实际测速尚未开展。",
    unverifiedFields: ["国内三网晚高峰本地实测速度", "实时流媒体与 AI 解锁率"]
  },
  {
    id: "wavenet",
    name: "浪网 WaveNet",
    slug: "wavenet",
    lineType: "自研客户端优化线路",
    tagline: "自研客户端优化线路 · ¥30/月 150GB 与 VLESS/Trojan 双协议",
    description:
      "浪网 WaveNet 定位中高端自研客户端优化线路，自研优化版 ¥30/月提供 150GB 流量（¥0.20/GB，5 台设备），旗舰版 ¥58/月提供 360GB 与 8 台设备，支持 VLESS 与 Trojan 协议。",
    affiliateUrl: "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    startingPrice: 30,
    currency: "CNY",
    baseTrafficGB: 150,
    perGbCost: 0.2,
    startingBillingNote: "自研优化版 ¥30/月（150GB）",
    plans: [
      {
        id: "wavenet-opt",
        name: "自研优化版",
        billingCycle: "monthly",
        price: 30,
        currency: "CNY",
        monthlyEquivalent: 30,
        dataLimitGB: 150,
        bandwidthLimit: "600 Mbps",
        deviceLimit: "5 台设备",
        verified: true
      },
      {
        id: "wavenet-flagship",
        name: "自研旗舰版",
        billingCycle: "monthly",
        price: 58,
        currency: "CNY",
        monthlyEquivalent: 58,
        dataLimitGB: 360,
        bandwidthLimit: "1000 Mbps",
        deviceLimit: "8 台设备",
        verified: true
      }
    ],
    protocols: ["VLESS", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "德国"],
    deviceLimit: "5–8 台设备",
    aiSupport: ["ChatGPT Plus", "Claude 3.5 Sonnet", "Perplexity（来源标注支持，本地未实测）"],
    streamingSupport: ["Netflix 4K", "Disney+", "YouTube 4K（来源标注支持，本地未实测）"],
    advantages: [
      "配套自研客户端优化线路，减少手动调参门槛",
      "支持 VLESS 与 Trojan 先进加密协议",
      "5–8 台设备上限与 7 大区域节点"
    ],
    disadvantages: [
      "月付门槛 ¥30 起，明显高于入门机场",
      "实际晚高峰表现待本地测速核实"
    ],
    suitableFor: ["高码率视频与进阶办公用户", "希望搭配优化客户端省心使用的多设备群体"],
    clientsSupported: ["官方优化客户端", "Clash Verge Rev", "Shadowrocket", "Stash", "v2rayN"],
    sources: ["https://jiediantuijian.shop/airport/wavenet/"],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "套餐定价与特性采集自参考站点公开页面；本地实际测速尚未开展。",
    unverifiedFields: ["国内三网晚高峰本地实测速度", "实时流媒体与 AI 解锁率"]
  },
  {
    id: "lingdongcloud",
    name: "灵动云",
    slug: "lingdongcloud",
    lineType: "优化节点",
    tagline: "优化节点加速 · ¥20/月 100GB 均衡档与 Trojan/SS 协议",
    description:
      "灵动云提供清晰简单的套餐梯度：均衡基础版 ¥20/月含 100GB 流量（¥0.20/GB），畅享月付版 ¥36/月含 260GB（800 Mbps 端口），采用 Trojan 与 Shadowsocks 协议。",
    affiliateUrl: "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    startingPrice: 20,
    currency: "CNY",
    baseTrafficGB: 100,
    perGbCost: 0.2,
    startingBillingNote: "均衡基础版 ¥20/月（100GB）",
    plans: [
      {
        id: "lingdong-base",
        name: "均衡基础版",
        billingCycle: "monthly",
        price: 20,
        currency: "CNY",
        monthlyEquivalent: 20,
        dataLimitGB: 100,
        bandwidthLimit: "400 Mbps",
        deviceLimit: "4 台设备",
        verified: true
      },
      {
        id: "lingdong-plus",
        name: "畅享月付版",
        billingCycle: "monthly",
        price: 36,
        currency: "CNY",
        monthlyEquivalent: 36,
        dataLimitGB: 260,
        bandwidthLimit: "800 Mbps",
        deviceLimit: "6 台设备",
        verified: true
      }
    ],
    protocols: ["Trojan", "Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude（来源标注支持，本地未实测）"],
    streamingSupport: ["Netflix", "YouTube 4K", "Disney+（来源标注支持，本地未实测）"],
    advantages: [
      "套餐结构直观简单，¥20/100GB 起步清晰",
      "Trojan 伪装 TLS 传输稳定",
      "支持 4–6 台设备并发"
    ],
    disadvantages: [
      "同价位下单位流量成本（¥0.20/GB）高于部分大流量专线",
      "优惠促销活动较少"
    ],
    suitableFor: ["流量需求适中、希望配置简单的日常用户"],
    clientsSupported: ["Clash Verge Rev", "Shadowrocket", "Stash", "Clash Meta for Android", "v2rayN"],
    sources: ["https://jiediantuijian.shop/airport/lingdongcloud/"],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "套餐定价与特性采集自参考站点公开页面；本地实际测速尚未开展。",
    unverifiedFields: ["国内三网晚高峰本地实测速度", "实时流媒体与 AI 解锁率"]
  },
  {
    id: "quanqiuyun",
    name: "全球云",
    slug: "quanqiuyun",
    lineType: "中转优化",
    tagline: "深度优化中转架构 · ¥20/月 120GB 与 VLESS/Trojan 双协议",
    description:
      "全球云采用深度优化的中转线路架构，中转经典版 ¥20/月提供 120GB 月度流量（约 ¥0.167/GB），中转海量版 ¥38/月提供 300GB，支持 VLESS 与 Trojan 两大现代协议。",
    affiliateUrl: "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    startingPrice: 20,
    currency: "CNY",
    baseTrafficGB: 120,
    perGbCost: 0.167,
    startingBillingNote: "中转经典版 ¥20/月（120GB）",
    plans: [
      {
        id: "quanqiuyun-classic",
        name: "中转经典版",
        billingCycle: "monthly",
        price: 20,
        currency: "CNY",
        monthlyEquivalent: 20,
        dataLimitGB: 120,
        bandwidthLimit: "500 Mbps",
        deviceLimit: "4 台设备",
        verified: true
      },
      {
        id: "quanqiuyun-heavy",
        name: "中转海量版",
        billingCycle: "monthly",
        price: 38,
        currency: "CNY",
        monthlyEquivalent: 38,
        dataLimitGB: 300,
        bandwidthLimit: "800 Mbps",
        deviceLimit: "6 台设备",
        verified: true
      }
    ],
    protocols: ["VLESS", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude（来源标注支持，本地未实测）"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K（来源标注支持，本地未实测）"],
    advantages: [
      "支持 VLESS 与 Trojan 双现代协议，抗干扰性好",
      "¥20/120GB 与 ¥38/300GB 梯度实用均衡",
      "中转多节点冗余可用性较强"
    ],
    disadvantages: [
      "相比纯内网 IPLC 专线，物理延迟理论上略高",
      "本地实测表现尚未验证"
    ],
    suitableFor: ["注重均衡实用与 VLESS 协议的日常用户", "流媒体与日常办公人群"],
    clientsSupported: ["Clash Verge Rev", "Shadowrocket", "Stash", "Clash Meta for Android", "v2rayN"],
    sources: ["https://jiediantuijian.shop/airport/quanqiuyun/"],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "套餐定价与协议特性采集自参考站点公开页面；本地实际测速尚未开展。",
    unverifiedFields: ["国内三网晚高峰本地实测速度", "实时流媒体与 AI 解锁率"]
  }
];
