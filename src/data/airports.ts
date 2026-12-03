export interface Plan {
  name: string;
  billingCycle: "monthly" | "quarterly" | "yearly" | "one-time";
  price: number;
  priceNote?: string;
  trafficGb: number;
  trafficNote?: string;
  multiplier: number;
  deviceLimit?: string;
  verified: boolean;
}

export interface Airport {
  id: string;
  name: string;
  slug: string;
  description: string;

  officialUrl?: string;
  affiliateUrl: string;
  couponCode?: string;

  startingPrice?: number;
  startingBillingNote?: string;
  currency?: string;

  plans: Plan[];

  protocols: string[];
  regions: string[];

  deviceLimit?: string;
  lineArchitecture?: string;

  aiSupport?: string[];
  streamingSupport?: string[];

  advantages: string[];
  disadvantages: string[];

  suitableFor: string[];

  sources: string[];

  lastVerified?: string;

  testStatus: "tested" | "official-data" | "unverified";
}

export const AIRPORTS: Airport[] = [
  {
    id: "breezenet",
    name: "微风网络 Breezenet",
    slug: "breezenet",
    description: "主打 IEPL/IPLC 专线架构与 VLESS 协议的高性价比入门之选，月付 ¥8 起即可获得 200 GB 流量。",
    officialUrl: "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    affiliateUrl: "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    couponCode: "weifeng90",
    startingPrice: 8,
    startingBillingNote: "月付 ¥8 起（200 GB/月）；另有进阶版 ¥18/月（500 GB）",
    currency: "CNY",
    plans: [
      {
        name: "微风入门版",
        billingCycle: "monthly",
        price: 8,
        priceNote: "¥8/月（可试使用优惠码 weifeng90）",
        trafficGb: 200,
        trafficNote: "200 GB/月（约 ¥0.040/GB）",
        multiplier: 1,
        deviceLimit: "4台设备",
        verified: true
      },
      {
        name: "微风进阶版",
        billingCycle: "monthly",
        price: 18,
        priceNote: "¥18/月",
        trafficGb: 500,
        trafficNote: "500 GB/月（约 ¥0.036/GB）",
        multiplier: 1,
        deviceLimit: "6台设备",
        verified: true
      }
    ],
    protocols: ["VLESS", "Shadowsocks", "Trojan"],
    regions: ["参考资料提及覆盖香港、日本、新加坡、台湾、美国及欧洲等常见区域（实时节点以面板为准）"],
    deviceLimit: "4–6 台设备并发（按套餐档位区分）",
    lineArchitecture: "IEPL / IPLC 专线架构",
    aiSupport: ["参考资料提及支持 ChatGPT / Claude / Gemini 等常见 AI 服务（本站尚未独立实测）"],
    streamingSupport: ["参考资料提及支持 Netflix / Disney+ / YouTube（本站尚未独立实测）"],
    advantages: [
      "月付 ¥8 起提供 200 GB 大流量，单 GB 标称成本低至 ¥0.036–¥0.040",
      "支持 VLESS (Reality)、Shadowsocks 与 Trojan 多协议",
      "提供专属优惠码 weifeng90"
    ],
    disadvantages: [
      "限制 4–6 台设备并发，超多设备共享用户需注意",
      "本站暂未对其晚高峰实时带宽做独立采样测速"
    ],
    suitableFor: [
      "预算有限但需要 200–500 GB 大流量的月付用户",
      "偏好 VLESS 等新协议客户端的用户"
    ],
    sources: ["参考站公开资料提取（jiediantuijian.shop，核验于 2026-12-03）"],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  },
  {
    id: "muguang",
    name: "暮光网络",
    slug: "muguang",
    description: "部署亚太与欧美专线节点的 VLESS 协议机场，月付 ¥20 起含 120 GB，兼顾家庭多设备与常规大流量需求。",
    officialUrl: "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    affiliateUrl: "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    startingPrice: 20,
    startingBillingNote: "月付 ¥20 起（120 GB/月）；进阶版 ¥38/月（300 GB）",
    currency: "CNY",
    plans: [
      {
        name: "专线基础月付",
        billingCycle: "monthly",
        price: 20,
        priceNote: "¥20/月",
        trafficGb: 120,
        trafficNote: "120 GB/月（约 ¥0.167/GB）",
        multiplier: 1,
        deviceLimit: "4台设备",
        verified: true
      },
      {
        name: "海量进阶月付",
        billingCycle: "monthly",
        price: 38,
        priceNote: "¥38/月",
        trafficGb: 300,
        trafficNote: "300 GB/月（约 ¥0.127/GB）",
        multiplier: 1,
        deviceLimit: "6台设备",
        verified: true
      }
    ],
    protocols: ["VLESS", "Shadowsocks"],
    regions: ["参考资料提及覆盖香港、日本、新加坡、台湾、美国、欧洲（实时节点以面板为准）"],
    deviceLimit: "4–6 台设备并发",
    lineArchitecture: "IEPL / IPLC 专线节点架构",
    aiSupport: ["参考资料提及支持主流 AI 工具（本站尚未独立实测）"],
    streamingSupport: ["参考资料提及支持 Netflix / Disney+ 等流媒体（本站尚未独立实测）"],
    advantages: [
      "起步 120 GB 与进阶 300 GB 月付档位划分清晰",
      "支持 VLESS 与 Shadowsocks 协议",
      "定价透明，无复杂隐藏门槛"
    ],
    disadvantages: [
      "设备并发上限为 4–6 台，无免费试用通道",
      "本站暂未对其当前网络进行独立实测"
    ],
    suitableFor: [
      "月流量需求在 120–300 GB 之间的常规与家庭用户",
      "使用 Clash Verge Rev / FlClash 等支持 VLESS 的用户"
    ],
    sources: ["参考站公开资料提取（jiediantuijian.shop，核验于 2026-12-03）"],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  },
  {
    id: "feimaoyun",
    name: "飞猫云",
    slug: "feimaoyun",
    description: "采用 IEPL/IPLC 专线与优质中转混合调度，年付折算约 ¥7/月起含 150 GB/月，畅享月付 ¥16/350 GB。",
    officialUrl: "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    affiliateUrl: "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    couponCode: "flycat888",
    startingPrice: 16,
    startingBillingNote: "畅享月付 ¥16/月（350 GB）；特惠年付折算约 ¥7/月起（150 GB/月）",
    currency: "CNY",
    plans: [
      {
        name: "特惠年付折算",
        billingCycle: "yearly",
        price: 7,
        priceNote: "年付折算约 ¥7/月（需按年支付，具体年费以官网下单页为准；优惠码 flycat888）",
        trafficGb: 150,
        trafficNote: "150 GB/月（约 ¥0.047/GB）",
        multiplier: 1,
        deviceLimit: "4台设备",
        verified: true
      },
      {
        name: "畅享月付版",
        billingCycle: "monthly",
        price: 16,
        priceNote: "¥16/月",
        trafficGb: 350,
        trafficNote: "350 GB/月（约 ¥0.046/GB）",
        multiplier: 1,
        deviceLimit: "6台设备",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "V2Ray", "Trojan"],
    regions: ["参考资料提及覆盖香港、日本、新加坡、台湾、美国、韩国及欧洲（实时以面板为准）"],
    deviceLimit: "4–6 台设备并发",
    lineArchitecture: "IEPL/IPLC 与优质中转混合调度",
    aiSupport: ["参考资料提及支持 ChatGPT / Claude 等 AI 服务（本站尚未独立实测）"],
    streamingSupport: ["参考资料提及支持 Netflix / Disney+ 等流媒体（本站尚未独立实测）"],
    advantages: [
      "畅享月付 ¥16 给到 350 GB（约 ¥0.046/GB），月付性价比突出",
      "支持 Shadowsocks / V2Ray / Trojan 经典协议，全端客户端零门槛兼容",
      "提供优惠码 flycat888"
    ],
    disadvantages: [
      "¥7/月档属于年付折算口径，需留意年付周期锁定风险",
      "本站暂未对其带宽进行独立实测"
    ],
    suitableFor: [
      "追求超低每 GB 月付成本的大流量用户（推荐优先月付 ¥16 档）",
      "需要韩国等亚太节点或经典 SS/Trojan 兼容性的用户"
    ],
    sources: ["参考站公开资料提取（jiediantuijian.shop，核验于 2026-12-03）"],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  },
  {
    id: "wuyou",
    name: "无忧",
    slug: "wuyou",
    description: "主打 IPLC 专线与均衡配置，月付 ¥19 起含 100 GB 流量，进阶版 ¥36 含 260 GB。",
    officialUrl: "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    affiliateUrl: "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    couponCode: "wuyou666",
    startingPrice: 19,
    startingBillingNote: "月付 ¥19 起（100 GB/月）；进阶版 ¥36/月（260 GB）",
    currency: "CNY",
    plans: [
      {
        name: "无忧基础版",
        billingCycle: "monthly",
        price: 19,
        priceNote: "¥19/月（优惠码 wuyou666）",
        trafficGb: 100,
        trafficNote: "100 GB/月（约 ¥0.190/GB）",
        multiplier: 1,
        deviceLimit: "4台设备",
        verified: true
      },
      {
        name: "无忧进阶版",
        billingCycle: "monthly",
        price: 36,
        priceNote: "¥36/月",
        trafficGb: 260,
        trafficNote: "260 GB/月（约 ¥0.138/GB）",
        multiplier: 1,
        deviceLimit: "6台设备",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "V2Ray"],
    regions: ["参考资料提及覆盖香港、日本、新加坡、台湾、美国、欧洲（实时以面板为准）"],
    deviceLimit: "4–6 台设备并发",
    lineArchitecture: "IPLC 专线链路",
    aiSupport: ["参考资料提及支持主流 AI 平台（本站尚未独立实测）"],
    streamingSupport: ["参考资料提及支持主流流媒体（本站尚未独立实测）"],
    advantages: [
      "¥19/月提供 100 GB，月付试错成本适中",
      "支持优惠码 wuyou666 与 Shadowsocks/V2Ray 通用协议",
      "进阶版 260 GB 折算约 ¥0.138/GB，适合日常办公"
    ],
    disadvantages: [
      "基础版仅 100 GB 且带宽上限参考资料标注处于中等水平",
      "本站暂未独立测速"
    ],
    suitableFor: [
      "日常查阅资料、办公与轻中度影音的用户",
      "看重月付门槛低且预算在 ¥20 左右的新手"
    ],
    sources: ["参考站公开资料提取（jiediantuijian.shop，核验于 2026-12-03）"],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  },
  {
    id: "lingmao",
    name: "灵猫",
    slug: "lingmao",
    description: "纯正 IPLC 专线定位，月付 ¥25 起步提供 150 GB 月度流量，旗舰版 ¥48 含 350 GB。",
    officialUrl: "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    affiliateUrl: "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    startingPrice: 25,
    startingBillingNote: "月付 ¥25 起（150 GB/月）；旗舰版 ¥48/月（350 GB）",
    currency: "CNY",
    plans: [
      {
        name: "IPLC专线版",
        billingCycle: "monthly",
        price: 25,
        priceNote: "¥25/月",
        trafficGb: 150,
        trafficNote: "150 GB/月（约 ¥0.167/GB）",
        multiplier: 1,
        deviceLimit: "4台设备",
        verified: true
      },
      {
        name: "旗舰大流量版",
        billingCycle: "monthly",
        price: 48,
        priceNote: "¥48/月",
        trafficGb: 350,
        trafficNote: "350 GB/月（约 ¥0.137/GB）",
        multiplier: 1,
        deviceLimit: "6台设备",
        verified: true
      }
    ],
    protocols: ["V2Ray", "Shadowsocks"],
    regions: ["参考资料提及覆盖香港、日本、新加坡、台湾、美国、欧洲（实时以面板为准）"],
    deviceLimit: "4–6 台设备并发",
    lineArchitecture: "IPLC 专线网络架构",
    aiSupport: ["参考资料提及支持主流 AI 与原生 IP 解锁（本站尚未独立实测）"],
    streamingSupport: ["参考资料提及支持流媒体解锁（本站尚未独立实测）"],
    advantages: [
      "150 GB 起步配额满足多数日常办公与中度视频需求",
      "支持 V2Ray 与 Shadowsocks，客户端兼容面广",
      "定位专注 IPLC 专线稳定性"
    ],
    disadvantages: [
      "¥25 起步价高于入门平价机场（如微风网络、飞V）",
      "本站暂未独立测速"
    ],
    suitableFor: [
      "优先考虑专线架构与 150–350 GB 配额的办公、编程及观影用户"
    ],
    sources: ["参考站公开资料提取（jiediantuijian.shop，核验于 2026-12-03）"],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  },
  {
    id: "flashleap",
    name: "闪跃 FlashLeap",
    slug: "flashleap",
    description: "主打 IPLC 纯专线与低延迟体验，月付 ¥24 起含 150 GB，进阶版 ¥46 含 360 GB。",
    officialUrl: "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    affiliateUrl: "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    couponCode: "shanyue",
    startingPrice: 24,
    startingBillingNote: "月付 ¥24 起（150 GB/月）；进阶版 ¥46/月（360 GB）",
    currency: "CNY",
    plans: [
      {
        name: "纯专线入门版",
        billingCycle: "monthly",
        price: 24,
        priceNote: "¥24/月（优惠码 shanyue）",
        trafficGb: 150,
        trafficNote: "150 GB/月（约 ¥0.160/GB）",
        multiplier: 1,
        deviceLimit: "4台设备",
        verified: true
      },
      {
        name: "纯专线进阶版",
        billingCycle: "monthly",
        price: 46,
        priceNote: "¥46/月",
        trafficGb: 360,
        trafficNote: "360 GB/月（约 ¥0.128/GB）",
        multiplier: 1,
        deviceLimit: "6台设备",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "V2Ray"],
    regions: ["参考资料提及覆盖香港、日本、新加坡、台湾、美国、欧洲（实时以面板为准）"],
    deviceLimit: "4–6 台设备并发",
    lineArchitecture: "IPLC 纯专线架构",
    aiSupport: ["参考资料提及支持主流 AI 工具（本站尚未独立实测）"],
    streamingSupport: ["参考资料提及支持 4K 流媒体解锁（本站尚未独立实测）"],
    advantages: [
      "同时支持 Shadowsocks、Trojan 与 V2Ray 三种经典协议",
      "¥24/150 GB 与 ¥46/360 GB 价格梯度均衡",
      "提供专属优惠码 shanyue"
    ],
    disadvantages: [
      "4–6 台设备并发上限，多设备环境需合理分配",
      "本站暂未独立测速延迟"
    ],
    suitableFor: [
      "需要低延迟交互、跨区浏览与流媒体的常规专线用户"
    ],
    sources: ["参考站公开资料提取（jiediantuijian.shop，核验于 2026-12-03）"],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  },
  {
    id: "firefly",
    name: "萤火虫（Firefly）",
    slug: "firefly",
    description: "主打优质 BGP 隧道线路与 VLESS/Trojan 协议，年付折算约 ¥8/月起含 60 GB/月，标准月付 ¥16 含 160 GB。",
    officialUrl: "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    affiliateUrl: "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    couponCode: "firefly",
    startingPrice: 16,
    startingBillingNote: "标准月付 ¥16/月（160 GB）；特惠年付折算约 ¥8/月起（60 GB/月）",
    currency: "CNY",
    plans: [
      {
        name: "特惠年付折算",
        billingCycle: "yearly",
        price: 8,
        priceNote: "年付折算约 ¥8/月（需按年支付，优惠码 firefly）",
        trafficGb: 60,
        trafficNote: "60 GB/月（约 ¥0.133/GB）",
        multiplier: 1,
        deviceLimit: "3台设备",
        verified: true
      },
      {
        name: "标准月付版",
        billingCycle: "monthly",
        price: 16,
        priceNote: "¥16/月",
        trafficGb: 160,
        trafficNote: "160 GB/月（约 ¥0.100/GB）",
        multiplier: 1,
        deviceLimit: "5台设备",
        verified: true
      }
    ],
    protocols: ["VLESS", "Trojan"],
    regions: ["参考资料提及覆盖香港、日本、新加坡、台湾、美国、欧洲（实时以面板为准）"],
    deviceLimit: "3–5 台设备并发",
    lineArchitecture: "优质多线 BGP 隧道线路",
    aiSupport: ["参考资料提及支持主流 AI 工具（本站尚未独立实测）"],
    streamingSupport: ["参考资料提及支持主流流媒体（本站尚未独立实测）"],
    advantages: [
      "标准月付 ¥16 即享 160 GB（¥0.100/GB）及 5 台设备并发",
      "支持现代 VLESS 与 Trojan 协议",
      "提供专属优惠码 firefly"
    ],
    disadvantages: [
      "年付折算基础档仅 60 GB/月且限 3 台设备，仅适合轻度用户",
      "属于优质隧道中转架构而非纯内网 IEPL，极端高峰表现尚未实测"
    ],
    suitableFor: [
      "月度预算控制在 ¥16 左右、流量需求在 60–160 GB 的轻中度用户"
    ],
    sources: ["参考站公开资料提取（jiediantuijian.shop，核验于 2026-12-03）"],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  },
  {
    id: "kuajiecloud",
    name: "跨界",
    slug: "kuajiecloud",
    description: "全专线架构与 Shadowsocks/Trojan 轻量协议组合，月付 ¥20 起含 120 GB，旗舰版 ¥42 含 320 GB。",
    officialUrl: "https://vip02.kuajieaff.com/#/?code=gUdHVaoC",
    affiliateUrl: "https://vip02.kuajieaff.com/#/?code=gUdHVaoC",
    startingPrice: 20,
    startingBillingNote: "月付 ¥20 起（120 GB/月）；旗舰版 ¥42/月（320 GB）",
    currency: "CNY",
    plans: [
      {
        name: "全专线基础版",
        billingCycle: "monthly",
        price: 20,
        priceNote: "¥20/月",
        trafficGb: 120,
        trafficNote: "120 GB/月（约 ¥0.167/GB）",
        multiplier: 1,
        deviceLimit: "4台设备",
        verified: true
      },
      {
        name: "全专线旗舰版",
        billingCycle: "monthly",
        price: 42,
        priceNote: "¥42/月",
        trafficGb: 320,
        trafficNote: "320 GB/月（约 ¥0.131/GB）",
        multiplier: 1,
        deviceLimit: "6台设备",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["参考资料提及覆盖香港、日本、新加坡、台湾、美国、欧洲（实时以面板为准）"],
    deviceLimit: "4–6 台设备并发",
    lineArchitecture: "全专线网络架构",
    aiSupport: ["参考资料提及支持主流 AI 服务（本站尚未独立实测）"],
    streamingSupport: ["参考资料提及支持主流流媒体（本站尚未独立实测）"],
    advantages: [
      "Shadowsocks + Trojan 双经典轻量协议，移动端较省电且全客户端通用",
      "120–320 GB 月付配置结构清晰",
      "全专线架构定位"
    ],
    disadvantages: [
      "参考资料提及月付套餐偶有售罄需等补货",
      "本站暂未独立测速"
    ],
    suitableFor: [
      "跨境电商、多任务办公及偏爱极简轻量 SS/Trojan 连接的用户"
    ],
    sources: ["参考站公开资料提取（jiediantuijian.shop，核验于 2026-12-03）"],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  },
  {
    id: "yinxingren",
    name: "隐形人",
    slug: "yinxingren",
    description: "定位 IEPL 纯专线高稳定架构，月付 ¥24 起含 144 GB 与 5 台设备，主力版 ¥48 含 350 GB 与 8 台设备。",
    officialUrl: "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    affiliateUrl: "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    couponCode: "yxr888",
    startingPrice: 24,
    startingBillingNote: "月付 ¥24 起（144 GB/月）；主力版 ¥48/月（350 GB）",
    currency: "CNY",
    plans: [
      {
        name: "纯专线入门版",
        billingCycle: "monthly",
        price: 24,
        priceNote: "¥24/月（优惠码 yxr888）",
        trafficGb: 144,
        trafficNote: "144 GB/月（约 ¥0.167/GB）",
        multiplier: 1,
        deviceLimit: "5台设备",
        verified: true
      },
      {
        name: "纯专线主力版",
        billingCycle: "monthly",
        price: 48,
        priceNote: "¥48/月",
        trafficGb: 350,
        trafficNote: "350 GB/月（约 ¥0.137/GB）",
        multiplier: 1,
        deviceLimit: "8台设备",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "Hysteria 2"],
    regions: ["参考资料提及覆盖香港、日本、新加坡、台湾、美国、韩国及欧洲（实时以面板为准）"],
    deviceLimit: "5–8 台设备并发（支持多设备场景相对宽松）",
    lineArchitecture: "IEPL 纯专线架构",
    aiSupport: ["参考资料提及全节点支持 ChatGPT / Claude 等 AI 平台（本站尚未独立实测）"],
    streamingSupport: ["参考资料提及支持流媒体解锁（本站尚未独立实测）"],
    advantages: [
      "设备并发支持高达 5–8 台，适合多终端工作或家庭分享",
      "除 SS/Trojan 外额外支持 Hysteria 2 弱网抗丢包协议",
      "提供优惠码 yxr888"
    ],
    disadvantages: [
      "月付 ¥24 起步低于超低价档但高于高流量平价入门款",
      "本站暂未独立测速"
    ],
    suitableFor: [
      "多设备同时在线（5 台以上）、关注弱网抗丢包（Hysteria 2）与专线体验的用户"
    ],
    sources: ["参考站公开资料提取（jiediantuijian.shop，核验于 2026-12-03）"],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  },
  {
    id: "feiv",
    name: "飞V",
    slug: "feiv",
    description: "主打极低月付门槛与少见的不限时流量包，轻量月付仅 ¥4.9 起（100 GB），不限时海量版 ¥29（200 GB）。",
    officialUrl: "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    affiliateUrl: "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    startingPrice: 4.9,
    startingBillingNote: "月付 ¥4.9 起（100 GB/月）；另有不限时套餐 ¥29（200 GB 永久不清零）",
    currency: "CNY",
    plans: [
      {
        name: "轻量入门版",
        billingCycle: "monthly",
        price: 4.9,
        priceNote: "¥4.9/月",
        trafficGb: 100,
        trafficNote: "100 GB/月（约 ¥0.049/GB）",
        multiplier: 1,
        deviceLimit: "3台设备",
        verified: true
      },
      {
        name: "不限时海量版",
        billingCycle: "one-time",
        price: 29,
        priceNote: "¥29 一次性不限时",
        trafficGb: 200,
        trafficNote: "200 GB 不限时间用完为止（约 ¥0.145/GB）",
        multiplier: 1,
        deviceLimit: "5台设备",
        verified: true
      }
    ],
    protocols: ["Trojan", "V2Ray"],
    regions: ["参考资料提及覆盖香港、日本、新加坡、台湾、美国、欧洲（节点相对精简）"],
    deviceLimit: "3–5 台设备并发",
    lineArchitecture: "优化线路（非全内网 IEPL 专线）",
    aiSupport: ["参考资料提及支持常见 AI 工具（本站尚未独立实测）"],
    streamingSupport: ["参考资料提及支持主流流媒体（本站尚未独立实测）"],
    advantages: [
      "¥4.9/月试错门槛极低，包含 100 GB 月度流量",
      "提供市面上少见的 ¥29 / 200 GB 不限时流量包，非常适合作为备用机场",
      "支持 Trojan 与 V2Ray 主流协议"
    ],
    disadvantages: [
      "参考资料明确提示晚高峰带宽有一定限制，且节点数量相比高价专线偏精简",
      "入门月付限 3 台设备，本站暂未独立测速"
    ],
    suitableFor: [
      "极低预算入门体验的用户、学生群体，以及需要购买“不限时备用梯子”的用户"
    ],
    sources: ["参考站公开资料提取（jiediantuijian.shop，核验于 2026-12-03）"],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  },
  {
    id: "laddercloud",
    name: "梯子云 LadderCloud",
    slug: "laddercloud",
    description: "优化中转与专线结合架构，月付 ¥25 起步含 125 GB，大流量方案覆盖 350 GB 至 500 GB 弹性配额。",
    officialUrl: "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    affiliateUrl: "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    startingPrice: 25,
    startingBillingNote: "月付 ¥25 起（125 GB/月）；海量专线版 ¥48/月（350 GB，最高可达 500 GB 方案）",
    currency: "CNY",
    plans: [
      {
        name: "中转基础版",
        billingCycle: "monthly",
        price: 25,
        priceNote: "¥25/月",
        trafficGb: 125,
        trafficNote: "125 GB/月（约 ¥0.200/GB）",
        multiplier: 1,
        deviceLimit: "4台设备",
        verified: true
      },
      {
        name: "海量专线版",
        billingCycle: "monthly",
        price: 48,
        priceNote: "¥48/月",
        trafficGb: 350,
        trafficNote: "350 GB/月起（最高可达 500 GB 方案，按 350 GB 计约 ¥0.137/GB）",
        multiplier: 1,
        deviceLimit: "6台设备",
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "V2Ray"],
    regions: ["参考资料提及覆盖香港、日本、新加坡、台湾、美国、欧洲（实时以面板为准）"],
    deviceLimit: "4–6 台设备并发",
    lineArchitecture: "优化中转与专线结合",
    aiSupport: ["参考资料提及支持主流 AI 服务（本站尚未独立实测）"],
    streamingSupport: ["参考资料提及支持主流流媒体（本站尚未独立实测）"],
    advantages: [
      "兼容 Shadowsocks、Trojan 与 V2Ray 三种协议",
      "支持最高可达 500 GB 的大流量弹性方案",
      "中转与专线混合架构，兼顾日常稳定与大文件下载"
    ],
    disadvantages: [
      "¥25 起步仅 125 GB（约 ¥0.200/GB），入门单价高于高流量平价方案",
      "本站暂未独立测速"
    ],
    suitableFor: [
      "需要较大月度流量弹性（350–500 GB）、偏好 SS/Trojan/V2Ray 多协议兼容的用户"
    ],
    sources: ["参考站公开资料提取（jiediantuijian.shop，核验于 2026-12-03）"],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  },
  {
    id: "wavenet",
    name: "浪网 WaveNet",
    slug: "wavenet",
    description: "主打自研客户端优化线路与 VLESS/Trojan 协议，月付 ¥30 起含 150 GB 与 5 台设备，旗舰版 ¥58 含 360 GB 与 8 台设备。",
    officialUrl: "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    affiliateUrl: "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    startingPrice: 30,
    startingBillingNote: "月付 ¥30 起（150 GB/月）；旗舰版 ¥58/月（360 GB）",
    currency: "CNY",
    plans: [
      {
        name: "自研优化版",
        billingCycle: "monthly",
        price: 30,
        priceNote: "¥30/月",
        trafficGb: 150,
        trafficNote: "150 GB/月（约 ¥0.200/GB）",
        multiplier: 1,
        deviceLimit: "5台设备",
        verified: true
      },
      {
        name: "自研旗舰版",
        billingCycle: "monthly",
        price: 58,
        priceNote: "¥58/月",
        trafficGb: 360,
        trafficNote: "360 GB/月（约 ¥0.161/GB）",
        multiplier: 1,
        deviceLimit: "8台设备",
        verified: true
      }
    ],
    protocols: ["VLESS", "Trojan"],
    regions: ["参考资料提及覆盖香港、日本、新加坡、台湾、美国、欧洲（实时以面板为准）"],
    deviceLimit: "5–8 台设备并发",
    lineArchitecture: "自研客户端优化线路",
    aiSupport: ["参考资料提及支持主流 AI 服务（本站尚未独立实测）"],
    streamingSupport: ["参考资料提及支持 4K 流媒体（本站尚未独立实测）"],
    advantages: [
      "设备并发数宽松（5–8 台），适合多设备用户",
      "支持 VLESS 与 Trojan 现代加密协议",
      "具备自研客户端路线优化特征"
    ],
    disadvantages: [
      "月付 ¥30 起步门槛偏高，定位偏向进阶用户",
      "本站暂未独立测速"
    ],
    suitableFor: [
      "多台设备同时使用（5–8 台）、预算在 ¥30–58/月且关注线路优化体验的用户"
    ],
    sources: ["参考站公开资料提取（jiediantuijian.shop，核验于 2026-12-03）"],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  },
  {
    id: "lingdongcloud",
    name: "灵动云",
    slug: "lingdongcloud",
    description: "主打均衡配置的优化节点加速服务，Trojan 与 Shadowsocks 协议，月付 ¥20 起含 100 GB，畅享版 ¥36 含 260 GB。",
    officialUrl: "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    affiliateUrl: "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    startingPrice: 20,
    startingBillingNote: "月付 ¥20 起（100 GB/月）；畅享版 ¥36/月（260 GB）",
    currency: "CNY",
    plans: [
      {
        name: "均衡基础版",
        billingCycle: "monthly",
        price: 20,
        priceNote: "¥20/月",
        trafficGb: 100,
        trafficNote: "100 GB/月（约 ¥0.200/GB）",
        multiplier: 1,
        deviceLimit: "4台设备",
        verified: true
      },
      {
        name: "畅享月付版",
        billingCycle: "monthly",
        price: 36,
        priceNote: "¥36/月",
        trafficGb: 260,
        trafficNote: "260 GB/月（约 ¥0.138/GB）",
        multiplier: 1,
        deviceLimit: "6台设备",
        verified: true
      }
    ],
    protocols: ["Trojan", "Shadowsocks"],
    regions: ["参考资料提及覆盖香港、日本、新加坡、台湾、美国、欧洲（实时以面板为准）"],
    deviceLimit: "4–6 台设备并发",
    lineArchitecture: "优化节点加速架构",
    aiSupport: ["参考资料提及支持常见 AI 工具（本站尚未独立实测）"],
    streamingSupport: ["参考资料提及支持主流流媒体（本站尚未独立实测）"],
    advantages: [
      "Trojan + Shadowsocks 协议配置简单，全平台开源客户端即插即用",
      "100–260 GB 档位明晰，无复杂倍率或隐藏套路",
      "月付 ¥20 试错门槛友好"
    ],
    disadvantages: [
      "参考资料提示促销折扣活动较少，无专属优惠码",
      "本站暂未独立测速"
    ],
    suitableFor: [
      "偏好参数简洁、日常办公和轻中度影音的用户"
    ],
    sources: ["参考站公开资料提取（jiediantuijian.shop，核验于 2026-12-03）"],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  },
  {
    id: "quanqiuyun",
    name: "全球云",
    slug: "quanqiuyun",
    description: "深度优化中转架构与 VLESS/Trojan 双协议组合，月付 ¥20 起含 120 GB，海量版 ¥38 含 300 GB，支持优惠码 tt88。",
    officialUrl: "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    affiliateUrl: "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    couponCode: "tt88",
    startingPrice: 20,
    startingBillingNote: "月付 ¥20 起（120 GB/月）；海量版 ¥38/月（300 GB）",
    currency: "CNY",
    plans: [
      {
        name: "中转经典版",
        billingCycle: "monthly",
        price: 20,
        priceNote: "¥20/月（优惠码 tt88）",
        trafficGb: 120,
        trafficNote: "120 GB/月（约 ¥0.167/GB）",
        multiplier: 1,
        deviceLimit: "4台设备",
        verified: true
      },
      {
        name: "中转海量版",
        billingCycle: "monthly",
        price: 38,
        priceNote: "¥38/月",
        trafficGb: 300,
        trafficNote: "300 GB/月（约 ¥0.127/GB）",
        multiplier: 1,
        deviceLimit: "6台设备",
        verified: true
      }
    ],
    protocols: ["VLESS", "Trojan"],
    regions: ["参考资料提及覆盖香港、日本、新加坡、台湾、美国、欧洲（实时以面板为准）"],
    deviceLimit: "4–6 台设备并发",
    lineArchitecture: "深度优化中转架构",
    aiSupport: ["参考资料提及支持主流 AI 工具（本站尚未独立实测）"],
    streamingSupport: ["参考资料提及支持主流流媒体（本站尚未独立实测）"],
    advantages: [
      "VLESS 与 Trojan 双主流协议，兼具抗探测与通用性",
      "¥20/120 GB 与 ¥38/300 GB 阶梯实用",
      "支持优惠码 tt88"
    ],
    disadvantages: [
      "属于中转优化架构，参考资料提及延迟相比全内网 IEPL 专线略高约 20ms",
      "本站暂未独立测速"
    ],
    suitableFor: [
      "预算在 ¥20–38/月、注重 VLESS/Trojan 双协议稳定日常使用的用户"
    ],
    sources: ["参考站公开资料提取（jiediantuijian.shop，核验于 2026-12-03）"],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  }
];
