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
  category: "proxy-airport" | "privacy-vpn";
  tagline: string;
  description: string;

  officialUrl?: string;
  affiliateUrl?: string;

  startingPrice?: number;
  currency?: "USD" | "EUR" | "CNY";
  startingBillingNote?: string;

  plans: Plan[];

  protocols: string[];
  regions: string[];
  regionCountNote: string;

  deviceLimit?: string;

  aiSupport?: string[];
  streamingSupport?: string[];

  advantages: string[];
  disadvantages: string[];

  suitableFor: string[];
  paymentMethods: string[];
  refundPolicy: string;
  clientsSupported: string[];

  sources: string[];
  lastVerified?: string;

  testStatus: "tested" | "official-data" | "unverified";
  verificationNotes: string;
  unverifiedFields: string[];
}

export const AIRPORTS: Airport[] = [
  {
    id: "just-my-socks",
    name: "Just My Socks",
    slug: "just-my-socks",
    category: "proxy-airport",
    tagline: "IT7 / BandwagonHost 官方直营代理机场，主打 CN2 GIA、CMI 与 IPLC 线路及被封自动换 IP",
    description:
      "Just My Socks 是老牌主机商 IT7 Networks（搬瓦工母公司）推出的官方代理机场服务。全系采用 Shadowsocks 与 V2Ray 协议，提供美国洛杉矶 CN2 GIA、英国伦敦、香港 CMI 以及东京/香港 IPLC 专线套餐，核心卖点是节点 IP 被阻断后自动更换，避免用户手动折腾服务器。",
    officialUrl: "https://justmysocks.net",
    startingPrice: 5.88,
    currency: "USD",
    startingBillingNote: "月付（LA 500 套餐，500GB/月）",
    plans: [
      {
        id: "jms-la-500",
        name: "LA 500（洛杉矶 CN2 GIA）",
        billingCycle: "monthly",
        price: 5.88,
        currency: "USD",
        monthlyEquivalent: 5.88,
        dataLimitGB: 500,
        multiplierNote: "官方未标注额外高倍率扣费（按实际传输字节计算）",
        bandwidthLimit: "2.5 Gbps",
        deviceLimit: "5 台设备",
        verified: true
      },
      {
        id: "jms-la-1000",
        name: "LA 1000（洛杉矶 CN2 GIA）",
        billingCycle: "monthly",
        price: 9.88,
        currency: "USD",
        monthlyEquivalent: 9.88,
        dataLimitGB: 1000,
        multiplierNote: "官方未标注额外高倍率扣费",
        bandwidthLimit: "5 Gbps",
        deviceLimit: "不限设备数量",
        verified: true
      },
      {
        id: "jms-hk-cmi-500",
        name: "HK China Mobile 500（香港 CMI）",
        billingCycle: "monthly",
        price: 8.99,
        currency: "USD",
        monthlyEquivalent: 8.99,
        dataLimitGB: 500,
        bandwidthLimit: "2.5 Gbps",
        deviceLimit: "5 台设备",
        verified: true
      },
      {
        id: "jms-iplc-hk-300",
        name: "IPLC HK 300 V2（香港专线）",
        billingCycle: "monthly",
        price: 21.0,
        currency: "USD",
        monthlyEquivalent: 21.0,
        dataLimitGB: 300,
        bandwidthLimit: "300 Mbps",
        deviceLimit: "3 台设备",
        verified: true
      },
      {
        id: "jms-tokyo-100",
        name: "Tokyo 100（日本东京直连）",
        billingCycle: "monthly",
        price: 29.99,
        currency: "USD",
        monthlyEquivalent: 29.99,
        dataLimitGB: 100,
        bandwidthLimit: "100 Mbps",
        deviceLimit: "3 台设备",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "V2Ray (VMess)"],
    regions: ["美国洛杉矶 (CN2 GIA)", "中国香港 (CMI / IPLC)", "日本东京", "英国伦敦"],
    regionCountNote: "按所购区域套餐独立分配节点（非全区混合订阅）",
    deviceLimit: "入门套餐限 3–5 台设备；1TB 及以上部分套餐不限设备数",
    aiSupport: ["尚未核实（部分美国/日本节点受出口 IP 共享情况影响）"],
    streamingSupport: ["尚未核实（官方未对流媒体解锁作出 SLA 保证）"],
    advantages: [
      "由 IT7 Networks 官方直接运营，品牌存续时间长，透明度高于匿名小型机场",
      "支持节点 IP 异常自动替换，降低断连维护成本",
      "按月明确标示流量（500GB / 1TB）与端口带宽上限，每 GB 单价可精确核算",
      "支持支付宝、PayPal、银联等常见支付方式，提供 7 天退款政策"
    ],
    disadvantages: [
      "单个套餐通常只对应单一地区组（如美国或香港），跨多国切换不够灵活",
      "未提供原生 Clash 一键客户端，需配合第三方客户端导入订阅或节点参数",
      "未支持 VLESS Reality 或 Hysteria 2 等新协议",
      "香港 IPLC 与东京低延迟套餐单价明显高于美国套餐"
    ],
    suitableFor: [
      "希望按月付费、不愿绑定年付合约的机场用户",
      "需要大流量美国 CN2 GIA 或香港 CMI 稳定连接的用户",
      "熟悉 Shadowsocks / V2Ray 客户端导入的桌面与移动端用户"
    ],
    paymentMethods: ["支付宝 (Alipay)", "PayPal", "银联 (UnionPay)"],
    refundPolicy: "官方公开说明提供 7 天退款保障（具体以账单后台条款为准）",
    clientsSupported: ["Clash Verge Rev", "Shadowrocket", "Stash", "v2rayN", "Clash Meta for Android"],
    sources: [
      "https://justmysocks.net",
      "https://github.com/tangtang856/fastvpn.world (资料核验记录 2026-12-04)"
    ],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "套餐价格、流量额度、协议与退款政策均源自公开官方资料；晚高峰国内三网实际吞吐、ChatGPT/Netflix 实时解锁状态尚未执行本地实测。",
    unverifiedFields: ["国内晚高峰三网实测速度", "各区域节点 AI 平台实时风控率", "Netflix/Disney+ 稳定解锁率"]
  },
  {
    id: "proton-vpn",
    name: "Proton VPN",
    slug: "proton-vpn",
    category: "privacy-vpn",
    tagline: "瑞士开源零日志隐私 VPN，提供永久免费无限流量档与支持 Stealth 混淆的 Plus 付费方案",
    description:
      "Proton VPN 由位于瑞士的 Proton AG 运营（与 Proton Mail 同源），全平台客户端开源并经过独立安全审计。提供无流量上限的免费版（限 1 台设备）以及支持 10 台设备、10 Gbps 服务器、Stealth 抗审查协议与流媒体优化节点的 Plus 付费方案。",
    officialUrl: "https://protonvpn.com",
    startingPrice: 0,
    currency: "USD",
    startingBillingNote: "免费版 $0（限1台设备）；Plus 月付 $9.99 / 长期低至约 $2.99–$3.99/月",
    plans: [
      {
        id: "proton-free",
        name: "Proton Free（基础免费版）",
        billingCycle: "free",
        price: 0,
        currency: "USD",
        monthlyEquivalent: 0,
        dataLimitGB: "unlimited",
        deviceLimit: "1 台设备",
        verified: true
      },
      {
        id: "proton-plus-monthly",
        name: "Proton VPN Plus（月付）",
        billingCycle: "monthly",
        price: 9.99,
        currency: "USD",
        monthlyEquivalent: 9.99,
        dataLimitGB: "unlimited",
        bandwidthLimit: "官方标注最高 10 Gbps 节点",
        deviceLimit: "10 台设备",
        verified: true
      },
      {
        id: "proton-plus-yearly",
        name: "Proton VPN Plus（1 年付促销档）",
        billingCycle: "yearly",
        price: 47.88,
        currency: "USD",
        monthlyEquivalent: 3.99,
        dataLimitGB: "unlimited",
        deviceLimit: "10 台设备",
        verified: true
      },
      {
        id: "proton-plus-2year",
        name: "Proton VPN Plus（2 年付促销档）",
        billingCycle: "two-year",
        price: 83.76,
        currency: "USD",
        monthlyEquivalent: 3.49,
        dataLimitGB: "unlimited",
        deviceLimit: "10 台设备",
        verified: true
      }
    ],
    protocols: ["WireGuard", "OpenVPN (UDP/TCP)", "Stealth (HTTPS 混淆)"],
    regions: ["瑞士", "美国", "日本", "新加坡", "英国", "德国", "荷兰等全球多国"],
    regionCountNote: "免费版约 10 国自动分配；Plus 版覆盖全球大量国家与地区",
    deviceLimit: "免费版 1 台设备；Plus / Unlimited 付费版支持同时 10 台设备",
    aiSupport: ["官方未作专项承诺；实测可否直通 ChatGPT / Claude 尚未核实"],
    streamingSupport: ["Netflix（Plus 版官方支持）", "Disney+（Plus 版官方支持）", "Amazon Prime Video（Plus 版官方支持）", "Max / BBC iPlayer（Plus 版官方支持）"],
    advantages: [
      "瑞士司法管辖与开源客户端，经过公开第三方安全审计",
      "免费版不设总流量上限，适合临时验证与极轻度隐私保护",
      "自带 Stealth 混淆协议，可在受限网络环境下伪装为常规 HTTPS 流量",
      "Plus 付费版支持 10 台设备，并提供 30 天退款保证"
    ],
    disadvantages: [
      "单月短付价格（$9.99/月）偏高，低价需绑定 1–2 年周期且首期后按标准价续费",
      "无针对中国大陆三网优化的 CN2 GIA 或 IEPL 专线节点",
      "免费版不支持流媒体解锁且限制同时仅 1 台设备",
      "无法直接生成 Clash / Mihomo 订阅链接"
    ],
    suitableFor: [
      "注重瑞士隐私法律、开源审计与官方全平台客户端的用户",
      "需要多台设备共享且以海外流媒体、日常办公为主的用户",
      "希望先通过零成本官方免费版体验的入门用户"
    ],
    paymentMethods: ["信用卡 / 借记卡", "PayPal", "加密货币 (BTC)", "现金"],
    refundPolicy: "付费套餐支持 30 天退款保证",
    clientsSupported: ["Proton VPN 官方客户端 (Windows / macOS / Linux / iOS / Android / Apple TV)"],
    sources: [
      "https://protonvpn.com/pricing",
      "https://protonvpn.com/features/stealth-protocol"
    ],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "价格、设备限制、协议与流媒体说明基于 Proton VPN 官方页面公开信息；中国大陆复杂网络环境下的 Stealth 实际连通率与延迟尚未实测。",
    unverifiedFields: ["中国大陆三网直连连通率与延迟", "AI 服务风控拦截情况"]
  },
  {
    id: "mullvad-vpn",
    name: "Mullvad VPN",
    slug: "mullvad-vpn",
    category: "privacy-vpn",
    tagline: "瑞典极简隐私标杆，全系固定 €5/月 无长期套路差价，支持匿名账号与加密货币折扣",
    description:
      "Mullvad VPN 是业内透明度最高的隐私 VPN 之一。无需邮箱或手机号即可生成随机数字账号，所有用户统一享受固定 €5/月 的价格（无年付锁客套路），目前已全面转向高性能 WireGuard 协议并内置多种反审查混淆传输选项。",
    officialUrl: "https://mullvad.net",
    startingPrice: 5.0,
    currency: "EUR",
    startingBillingNote: "固定 €5/月（约 $5.50 USD），加密货币支付享 9 折（€4.50/月）",
    plans: [
      {
        id: "mullvad-standard",
        name: "Mullvad 标准计时订阅",
        billingCycle: "monthly",
        price: 5.0,
        currency: "EUR",
        monthlyEquivalent: 5.0,
        dataLimitGB: "unlimited",
        deviceLimit: "5 台设备（5 组 WireGuard 密钥）",
        verified: true
      }
    ],
    protocols: ["WireGuard", "WireGuard + UDP-over-TCP", "QUIC / LWO 反审查混淆"],
    regions: ["瑞典", "美国", "日本", "新加坡", "英国", "德国等全球多国节点"],
    regionCountNote: "全区统一开放，无高低配地区分级",
    deviceLimit: "最多 5 台设备同时在线",
    aiSupport: ["尚未核实（共享数据中心 IP 容易触发部分 AI 站点的验证码或拦截）"],
    streamingSupport: ["尚未核实（Mullvad 官方主打隐私而非流媒体解锁）"],
    advantages: [
      "定价极度透明：月付即最低价（€5/月），无需预付两年也能获得单月低价",
      "支持完全匿名注册（仅数字账号 ID）及现金/门罗币/比特币付款（加密支付再减 10%）",
      "全面聚焦 WireGuard，并已下线老旧 OpenVPN，客户端轻量高效",
      "内置 UDP-over-TCP、QUIC 等抗干扰混淆选项"
    ],
    disadvantages: [
      "官方不以解锁 Netflix、Disney+ 等跨区流媒体作为产品目标",
      "无 CN2 GIA / IPLC 等大陆优化中转专线",
      "不支持支付宝或微信支付，国内用户支付门槛相对较高",
      "不提供传统机场常用的 Clash 订阅链接"
    ],
    suitableFor: [
      "厌恶首年低价次年暴涨、只想按月透明付费的用户",
      "把账号匿名性与独立安全审计放在第一位的开发者或隐私用户",
      "具备外币卡或加密货币支付条件的海外/跨境办公人群"
    ],
    paymentMethods: ["信用卡", "PayPal", "银行转账", "比特币 (BTC) / 门罗币 (XMR)（9折）", "邮寄现金"],
    refundPolicy: "支持 14 天退款保证（现金支付除外）",
    clientsSupported: ["Mullvad 官方客户端 (Windows / macOS / Linux / iOS / Android)", "标准 WireGuard 配置文件"],
    sources: [
      "https://mullvad.net/en/pricing",
      "https://mullvad.net/en/help/wireguard-and-mullvad-vpn"
    ],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "€5/月统一定价、下线 OpenVPN 全面采用 WireGuard、5 设备限制及反审查传输选项均来自 Mullvad 官方文档；国内实测速度与流媒体解锁状态尚未核实。",
    unverifiedFields: ["国内各地宽带实测丢包与速度", "流媒体与 AI 平台实际可用度"]
  },
  {
    id: "windscribe",
    name: "Windscribe",
    slug: "windscribe",
    category: "privacy-vpn",
    tagline: "支持 $3/月 起 Build A Plan 自由拼装的低预算工具，全付费档不限同时在线设备数量",
    description:
      "Windscribe 总部位于加拿大，在预算友好型 VPN 领域具有独特优势：不仅提供每月 10GB 免费额度（验证邮箱后），还允许用户通过 Build A Plan 按每个地区 $1/月、最低 $3/月起自由搭配地区与无限流量，且所有账户均不限制同时连接的设备数量。",
    officialUrl: "https://windscribe.com",
    startingPrice: 0,
    currency: "USD",
    startingBillingNote: "免费版 10GB/月；Build A Plan $3/月起；Pro 月付 $9 / 年付 $69",
    plans: [
      {
        id: "windscribe-free",
        name: "Windscribe 免费版（需验证邮箱）",
        billingCycle: "free",
        price: 0,
        currency: "USD",
        monthlyEquivalent: 0,
        dataLimitGB: 10,
        deviceLimit: "不限设备数量",
        verified: true
      },
      {
        id: "windscribe-build-a-plan",
        name: "Build A Plan（自选 2 地区 + 无限流量）",
        billingCycle: "monthly",
        price: 3.0,
        currency: "USD",
        monthlyEquivalent: 3.0,
        dataLimitGB: "unlimited",
        deviceLimit: "不限设备数量",
        verified: true
      },
      {
        id: "windscribe-pro-monthly",
        name: "Windscribe Pro（月付全区）",
        billingCycle: "monthly",
        price: 9.0,
        currency: "USD",
        monthlyEquivalent: 9.0,
        dataLimitGB: "unlimited",
        deviceLimit: "不限设备数量",
        verified: true
      },
      {
        id: "windscribe-pro-yearly",
        name: "Windscribe Pro（年付全区）",
        billingCycle: "yearly",
        price: 69.0,
        currency: "USD",
        monthlyEquivalent: 5.75,
        dataLimitGB: "unlimited",
        deviceLimit: "不限设备数量",
        verified: true
      }
    ],
    protocols: ["WireGuard", "OpenVPN (UDP/TCP)", "IKEv2", "WSTunnel (WebSocket)", "Stealth (HTTPS 混淆)"],
    regions: ["美国", "英国", "加拿大", "日本", "新加坡", "香港等 69+ 国家/地区"],
    regionCountNote: "免费版开放 10+ 地区；Pro 覆盖 69+ 国家 112+ 城市；Build A Plan 按需自选",
    deviceLimit: "不限同时在线设备数量（个人合理使用范围）",
    aiSupport: ["尚未核实（不同自选城市出口风控差异较大）"],
    streamingSupport: ["Netflix（Pro 及对应自选地区支持）", "BBC iPlayer / Disney+ / Prime Video（付费档支持）"],
    advantages: [
      "Build A Plan 最低 $3/月即可获得 2 个自选地区 + 无限流量 + R.O.B.E.R.T. 拦截，低预算友好",
      "全系不限设备数量，适合多设备用户或家庭场景",
      "协议栈丰富，同时包含 WSTunnel 与 Stealth 混淆，应对防火墙限制的选项较多",
      "免费版提供每月 10GB 真实可用流量（验证邮箱），足够轻量日常测试"
    ],
    disadvantages: [
      "加拿大属于五眼联盟成员司法辖区，极度在意管辖权的用户需自行权衡",
      "非专门的中国大陆优化专线机场，晚高峰直连表现受本地运营商国际出口影响",
      "免费版不支持流媒体专用服务器，10GB 流量看高清视频会很快耗尽",
      "原生客户端体系为主，无标准 Clash 订阅"
    ],
    suitableFor: [
      "预算控制在每月 3 美元左右、只需 1–2 个固定目标地区的低预算用户",
      "同时拥有手机、平板、电脑、电视等多终端设备的用户",
      "需要 WSTunnel / Stealth 等混淆协议应对校园网或企业网限制的用户"
    ],
    paymentMethods: ["信用卡", "PayPal", "加密货币 (BTC 等)", "Paymentwall 部分本地支付"],
    refundPolicy: "购买后 3 天内且流量消耗低于 10GB 可申请退款（条件较严，买前需留意）",
    clientsSupported: ["Windscribe 官方客户端 (Windows / macOS / Linux / iOS / Android / FireTV)", "浏览器扩展"],
    sources: [
      "https://windscribe.com/upgrade",
      "https://windscribe.com/features"
    ],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "Build A Plan $1/地区（$3 起）、Pro $9/月与 $69/年、10GB 免费额度、不限设备与协议列表核验自 Windscribe 官方说明；实际中国地区连接速率尚未测试。",
    unverifiedFields: ["国内各宽带运营商直连晚高峰速度", "特定城市节点解锁 AI 工具的稳定性"]
  },
  {
    id: "ivpn",
    name: "IVPN",
    slug: "ivpn",
    category: "privacy-vpn",
    tagline: "直布罗陀高透明度隐私 VPN，全档标配 Multi-hop 多跳与抗量子加密，支持短周期周付试用",
    description:
      "IVPN 是一家以极高透明度、定期第三方安全审计及不收集个人邮箱著称的隐私 VPN 服务商。提供周付（$2 起）、月付（$6 起）与年付（$60 起），全系标配 WireGuard、Multi-hop 多跳路由与 AntiTracker 追踪拦截，Pro Suite 还附带 Portmaster 防火墙工具。",
    officialUrl: "https://www.ivpn.net",
    startingPrice: 6.0,
    currency: "USD",
    startingBillingNote: "Standard 月付 $6（1 周试用 $2 / 年付 $60）；Plus $8/月；Pro $10/月",
    plans: [
      {
        id: "ivpn-standard-week",
        name: "IVPN Standard（1 周）",
        billingCycle: "weekly",
        price: 2.0,
        currency: "USD",
        dataLimitGB: "unlimited",
        deviceLimit: "5 台设备",
        verified: true
      },
      {
        id: "ivpn-standard-monthly",
        name: "IVPN Standard（月付）",
        billingCycle: "monthly",
        price: 6.0,
        currency: "USD",
        monthlyEquivalent: 6.0,
        dataLimitGB: "unlimited",
        deviceLimit: "5 台设备",
        verified: true
      },
      {
        id: "ivpn-standard-yearly",
        name: "IVPN Standard（年付）",
        billingCycle: "yearly",
        price: 60.0,
        currency: "USD",
        monthlyEquivalent: 5.0,
        dataLimitGB: "unlimited",
        deviceLimit: "5 台设备",
        verified: true
      },
      {
        id: "ivpn-pro-monthly",
        name: "IVPN Pro Suite（月付）",
        billingCycle: "monthly",
        price: 10.0,
        currency: "USD",
        monthlyEquivalent: 10.0,
        dataLimitGB: "unlimited",
        deviceLimit: "10 台设备",
        verified: true
      }
    ],
    protocols: ["WireGuard (含抗量子密钥协商)", "OpenVPN (UDP/TCP)", "Obfuscation 混淆", "SOCKS5", "Multi-hop 多跳"],
    regions: ["美国", "英国", "瑞士", "新加坡", "日本", "德国等 30+ 国家/地区"],
    regionCountNote: "全档开放 Multi-hop 双跳自定义入口/出口节点组合",
    deviceLimit: "Standard 与 Plus 支持 5 台设备；Pro Suite 支持 10 台设备",
    aiSupport: ["尚未核实（官方主打安全隐私而非商业解锁）"],
    streamingSupport: ["尚未核实（官方未承诺流媒体专项解锁）"],
    advantages: [
      "提供 $2 起的 1 周短周期付费，方便先低成本测试实际链路表现再决定续费",
      "全线支持 Multi-hop 双重跳板与 WireGuard 抗量子安全连接",
      "注册无需填写邮箱，支持 Monero / Bitcoin / 现金等匿名方式付款，并提供 30 天退款",
      "每年公开财务与安全审计报告，商业定位清晰诚实"
    ],
    disadvantages: [
      "节点覆盖国家数量少于部分大型商业 VPN，不以流媒体解锁为卖点",
      "无国内中转专线（IEPL/CN2 GIA）",
      "对需要机场订阅格式（Clash/Surge）的用户不够友好"
    ],
    suitableFor: [
      "需要 Multi-hop 多跳链路与极高隐私审计透明度的用户",
      "希望花 $2 先测一周、不愿盲目包年的理性消费者",
      "开发、远程运维及需要原生 WireGuard / SOCKS5 的专业用户"
    ],
    paymentMethods: ["信用卡", "PayPal", "Bitcoin / Monero", "现金"],
    refundPolicy: "所有新购套餐均支持 30 天无理由退款保证",
    clientsSupported: ["IVPN 官方客户端 (Windows / macOS / Linux / iOS / Android)", "标准 WireGuard / OpenVPN 配置"],
    sources: [
      "https://www.ivpn.net/pricing/",
      "https://www.ivpn.net/en/features/"
    ],
    lastVerified: "2026-12-04",
    testStatus: "official-data",
    verificationNotes: "Standard/Plus/Pro 定价、$2 周付选项、5–10 台设备限制与 Multi-hop 特性均核验自 IVPN 官方信息；实际流媒体、AI 解锁与国内测速尚未核实。",
    unverifiedFields: ["国内跨境延迟与抖动实测", "Netflix/ChatGPT 可用率"]
  }
];
