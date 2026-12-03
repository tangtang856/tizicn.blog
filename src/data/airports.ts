export interface Plan {
  name: string;
  billingCycle: "monthly" | "quarterly" | "yearly" | "one-time";
  price: number;
  priceNote?: string;
  trafficGb: number;
  trafficNote?: string;
  multiplier: number;
  verified: boolean;
}

export interface Airport {
  id: string;
  name: string;
  slug: string;
  description: string;

  officialUrl?: string;
  affiliateUrl?: string;

  startingPrice?: number;
  startingBillingNote?: string;
  currency?: string;

  plans: Plan[];

  protocols: string[];
  regions: string[];

  deviceLimit?: string;
  lineArchitecture?: string;
  foundedYear?: string;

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
    id: "flowercloud",
    name: "花云 (FlowerCloud)",
    slug: "flowercloud",
    description: "老牌一线 IEPL 专线机场之一，提供从年付轻量包到月付大流量的多档方案，支持 Shadowsocks 与 Trojan 协议。",
    officialUrl: "尚未核实（官方域名存在动态防屏蔽轮换，建议经其官方公告渠道确认）",
    startingPrice: 39,
    startingBillingNote: "月付 Lite 约 ¥39/月起（另有仅年付 Air 约 ¥128/年）",
    currency: "CNY",
    plans: [
      {
        name: "Air（仅限年付）",
        billingCycle: "yearly",
        price: 128,
        priceNote: "约 ¥128/年（折合月均约 ¥10.67）",
        trafficGb: 20,
        trafficNote: "每月 20 GB（年付周期）",
        multiplier: 1,
        verified: true
      },
      {
        name: "Lite（月付入门）",
        billingCycle: "monthly",
        price: 39,
        priceNote: "约 ¥39/月",
        trafficGb: 150,
        trafficNote: "公开资料区间 150–200 GB/月（按保守 150 GB 计）",
        multiplier: 1,
        verified: true
      },
      {
        name: "Plus（月付进阶）",
        billingCycle: "monthly",
        price: 58,
        priceNote: "约 ¥58/月",
        trafficGb: 300,
        trafficNote: "公开资料区间 300–400 GB/月（按保守 300 GB 计）",
        multiplier: 1,
        verified: true
      },
      {
        name: "Max（月付大流量）",
        billingCycle: "monthly",
        price: 113,
        priceNote: "约 ¥113/月",
        trafficGb: 1000,
        trafficNote: "每月 1000 GB",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["公开资料提及包含港、台、日、新、美等常用地区（完整实时节点列表尚未核实）"],
    deviceLimit: "尚未核实",
    lineArchitecture: "公开资料标称为 IEPL 专线架构",
    foundedYear: "尚未核实",
    aiSupport: ["公开资料提及支持常见 AI 服务访问，实际可用性与地区风控尚未实测"],
    streamingSupport: ["公开资料提及支持 Netflix / Disney+ 等主流流媒体解锁，实际解锁率尚未实测"],
    advantages: [
      "提供月付入门与年付轻量多档位选择，试错门槛相对可控",
      "支持 Shadowsocks 与 Trojan 常见协议，主流客户端兼容度高",
      "采用订阅开关等安全策略以降低订阅泄露风险（以官网规则为准）"
    ],
    disadvantages: [
      "Air 套餐仅限年付且每月仅 20 GB，不适合高频用户",
      "官方入口域名可能动态变更，首次使用需留意防钓鱼核对",
      "本站暂未对其当前时段带宽与延迟进行独立实测"
    ],
    suitableFor: [
      "希望选择月付起步（¥39/月级）的稳定向常规用户",
      "需要低频备用年付小流量的用户（仅限评估风险后考虑 Air）"
    ],
    sources: [
      "公开社区整理与机场资料汇总（2025–2026 公开套餐区间记录）"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  },
  {
    id: "kuromi",
    name: "Kuromi (库洛米)",
    slug: "kuromi",
    description: "定位中高端的 IEPL 专线机场，已演进支持 Shadowsocks-2022 与 AnyTLS 等新加密协议，公开资料提及具备夜间闲时低倍率机制。",
    officialUrl: "尚未核实（请核对官方发布渠道，警惕仿冒域名）",
    startingPrice: 32,
    startingBillingNote: "月付 Air 约 ¥32–40/月起",
    currency: "CNY",
    plans: [
      {
        name: "Air / 迷你套餐",
        billingCycle: "monthly",
        price: 32,
        priceNote: "公开区间约 ¥32–40/月",
        trafficGb: 50,
        trafficNote: "每月 50 GB（限制 2–3 个在线 IP）",
        multiplier: 1,
        verified: true
      },
      {
        name: "Base / 个人基础",
        billingCycle: "monthly",
        price: 40,
        priceNote: "公开区间约 ¥40–52/月",
        trafficGb: 200,
        trafficNote: "每月 200 GB",
        multiplier: 1,
        verified: true
      },
      {
        name: "Pro / 高级套餐",
        billingCycle: "monthly",
        price: 66,
        priceNote: "公开区间约 ¥66–75/月起",
        trafficGb: 500,
        trafficNote: "每月 500 GB",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["Shadowsocks-2022", "AnyTLS"],
    regions: ["公开资料提及覆盖主流亚洲与欧美区域（完整国家清单尚未核实）"],
    deviceLimit: "入门档公开资料提及限制 2–3 个在线 IP；高阶档位尚未核实",
    lineArchitecture: "公开资料标称为 IEPL 专线",
    foundedYear: "尚未核实",
    aiSupport: ["公开资料提及针对 ChatGPT 等 AI 服务优化，尚未实测"],
    streamingSupport: ["公开资料提及支持主流流媒体解锁，实际状态尚未实测"],
    advantages: [
      "较早跟进 Shadowsocks-2022 与 AnyTLS 协议（需客户端支持 Mihomo/sing-box 内核）",
      "Base 与 Pro 档位单位 GB 标称成本在同级专线中相对较低",
      "公开资料提及夜间特定时段提供低流量倍率优惠（具体时段以面板为准）"
    ],
    disadvantages: [
      "SS-2022 与 AnyTLS 要求使用较新内核客户端，老旧客户端可能无法直接导入",
      "入门 Air 档位有 2–3 个在线 IP 限制且基础流量仅 50 GB",
      "本站尚未完成该品牌各时段的独立测速"
    ],
    suitableFor: [
      "使用 Clash Verge Rev、FlClash、Shadowrocket 等新版客户端的用户",
      "夜间用网较多、关注单 GB 标称成本的中度至重度用户"
    ],
    sources: [
      "公开社区整理与产品资料摘要（2025–2026 公开信息）"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  },
  {
    id: "tag",
    name: "TAG 机场",
    slug: "tag",
    description: "运营时间较长的老牌 Shadowsocks 机场，以多国家与冷门地区节点覆盖及原生/家宽特征节点著称，套餐门槛相对较高。",
    officialUrl: "尚未核实（建议通过其官方认证入口核实最新地址）",
    startingPrice: 99,
    startingBillingNote: "月付 Silver 约 ¥99/月起（另有季付 Bronze ¥160/季与年付 Special ¥140/年）",
    currency: "CNY",
    plans: [
      {
        name: "Special（年付流量包）",
        billingCycle: "yearly",
        price: 140,
        priceNote: "公开区间约 ¥140–162/年",
        trafficGb: 200,
        trafficNote: "年付周期共约 200 GB 流量（不作月付平均）",
        multiplier: 1,
        verified: true
      },
      {
        name: "Bronze（季付基础）",
        billingCycle: "quarterly",
        price: 160,
        priceNote: "公开区间约 ¥160–185/季",
        trafficGb: 250,
        trafficNote: "每月 250 GB",
        multiplier: 1,
        verified: true
      },
      {
        name: "Silver（月付主力）",
        billingCycle: "monthly",
        price: 99,
        priceNote: "公开区间约 ¥99–114/月",
        trafficGb: 500,
        trafficNote: "每月 500 GB",
        multiplier: 1,
        verified: true
      },
      {
        name: "Gold（高流量）",
        billingCycle: "monthly",
        price: 190,
        priceNote: "约 ¥190/月",
        trafficGb: 999,
        trafficNote: "每月 999 GB",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["Shadowsocks"],
    regions: ["公开资料以极多国家和冷门地区节点著称（具体在线国家数实时变动，尚未逐一核实）"],
    deviceLimit: "尚未核实",
    lineArchitecture: "公开资料标称为 IEPL 专线",
    foundedYear: "公开资料提及成立于 2016–2018 年前后（具体注册日期尚未核实）",
    aiSupport: ["多国原生 IP 有助于跨区服务适配，但具体模型平台风控表现尚未实测"],
    streamingSupport: ["多地区节点覆盖范围广，具体片源实时解锁情况尚未实测"],
    advantages: [
      "运营历史较长，品牌认知度较高",
      "地区节点覆盖广，适合需要非主流国家 IP 的特定业务场景",
      "主力协议为 Shadowsocks，客户端兼容性广泛"
    ],
    disadvantages: [
      "月付起步价接近百元（Silver ¥99+），预算门槛明显高于入门级机场",
      "低价档 Special 为年付形式且总流量约 200 GB，不适合月度高频使用",
      "缺少独立实测延迟与丢包记录"
    ],
    suitableFor: [
      "有冷门国家/多地区节点需求的外贸、跨境电商或调研用户",
      "对价格敏感度较低、看重老牌运营资历的用户"
    ],
    sources: [
      "公开机场评测汇编与社群参数记录（2025–2026）"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  },
  {
    id: "wgetcloud",
    name: "WgetCloud (全球加速)",
    slug: "wgetcloud",
    description: "主打 BGP 专线与高可用分组的高端加速服务，采用 Trojan 为主协议并提供自研后台与增值定制。",
    officialUrl: "尚未核实（域名可能随策略调整）",
    startingPrice: 79,
    startingBillingNote: "基础专线月付约 ¥79/月起",
    currency: "CNY",
    plans: [
      {
        name: "基础专线（月付）",
        billingCycle: "monthly",
        price: 79,
        priceNote: "约 ¥79/月（另有季付约 ¥225、年付约 ¥758）",
        trafficGb: 160,
        trafficNote: "约 160 GB/月",
        multiplier: 1,
        verified: true
      },
      {
        name: "优质专线（月付）",
        billingCycle: "monthly",
        price: 89,
        priceNote: "约 ¥89/月（另有季付约 ¥253、年付约 ¥854）",
        trafficGb: 180,
        trafficNote: "约 180 GB/月",
        multiplier: 1,
        verified: true
      },
      {
        name: "精品专线（月付）",
        billingCycle: "monthly",
        price: 99,
        priceNote: "约 ¥99/月（另有季付约 ¥281、年付约 ¥950）",
        trafficGb: 200,
        trafficNote: "约 200 GB/月",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["Trojan", "Shadowsocks (部分节点)", "V2Ray (部分节点)"],
    regions: ["公开资料提及覆盖常用亚太与欧美专线节点（具体清单尚未核实）"],
    deviceLimit: "支持后台增值服务扩展定制；默认并发设备上限尚未核实",
    lineArchitecture: "公开资料标称为 BGP 专线 / 云厂商全球加速专线",
    foundedYear: "尚未核实",
    aiSupport: ["公开资料提及支持常见 AI 工具访问，实际风控情况尚未实测"],
    streamingSupport: ["公开资料提及支持主流流媒体，实际解锁率尚未实测"],
    advantages: [
      "按基础/优质/精品明确区分线路档位，付费结构清晰",
      "以 Trojan 为主力协议，传输特征稳定且主流客户端支持良好",
      "支持在后台通过增值选项调整部分规格"
    ],
    disadvantages: [
      "无低预算平价套餐，基础月付即 ¥79 起步",
      "单 GB 标称价格（约 ¥0.49–0.50/GB）高于高流量性价比机场",
      "实际高峰期速率与稳定性尚未在本站完成实测"
    ],
    suitableFor: [
      "注重稳定性与办公/开发场景、预算较为充足的用户",
      "偏好 Trojan 协议与明确分级专线架构的用户"
    ],
    sources: [
      "公开资料汇编与第三方档案记录（2025–2026）"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  },
  {
    id: "nexitally",
    name: "Nexitally (奶昔)",
    slug: "nexitally",
    description: "成立于 2017 年左右的高价标杆型老牌专线机场，以高冗余与多端定制客户端闻名，但入门档位常年缺货且限制在线 IP 数。",
    officialUrl: "公开资料提及常见入口包含 naixinternet.com / nxonearth.com / nexitally.com（存在变动可能，请核验官方公告）",
    startingPrice: 71,
    startingBillingNote: "Smart Air 约 ¥71/月（常年缺货）；常规可购 Smart Access 约 ¥111–123/月",
    currency: "CNY",
    plans: [
      {
        name: "Smart Air（常年缺货）",
        billingCycle: "monthly",
        price: 71,
        priceNote: "约 ¥71/月（公开资料注明常处于售罄状态）",
        trafficGb: 200,
        trafficNote: "每月 200 GB（限制 2 个在线 IP）",
        multiplier: 1,
        verified: true
      },
      {
        name: "Smart Access（主力月付）",
        billingCycle: "monthly",
        price: 111,
        priceNote: "公开区间约 ¥111–123/月（半年约 ¥577、年付约 ¥1048）",
        trafficGb: 500,
        trafficNote: "每月 500 GB（限制 2 个在线 IP）",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "AnyTLS"],
    regions: ["公开资料提及覆盖全球主流节点，部分方案提供独立 IP 选项（实时节点数尚未核实）"],
    deviceLimit: "入门与主力个人套餐公开资料提及限制 2 个同时在线 IP",
    lineArchitecture: "公开资料标称为多线高冗余专线架构",
    foundedYear: "公开资料提及成立于 2017 年前后",
    aiSupport: ["公开资料提及支持 ChatGPT / OpenAI 等常用 AI 平台，尚未独立实测"],
    streamingSupport: ["公开资料提及支持 Netflix / YouTube 等流媒体全节点解锁，尚未实测"],
    advantages: [
      "多年运营历史，在高端专线分类中知名度高",
      "支持 Shadowsocks、Trojan 及 AnyTLS 多协议并配有一键客户端",
      "主力套餐含 500 GB 月流量，适合中高消耗的固定设备使用"
    ],
    disadvantages: [
      "售价处于行业高位，Smart Access 月付超过百元且 Smart Air 常年缺货",
      "明确限制 2 个在线 IP，多设备并发或家庭共享用户需谨慎核对",
      "任何机场均存在不可抗力风险，高价长周期预付需自行评估风险"
    ],
    suitableFor: [
      "预算充裕、主要在 1–2 台主力设备上长期使用的开发者或专业用户",
      "重视品牌存续时间与协议多元支持的重度用户"
    ],
    sources: [
      "公开社区整理与历史定价记录（2025–2026）"
    ],
    lastVerified: "2026-12-03",
    testStatus: "official-data"
  }
];
