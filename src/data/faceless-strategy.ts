// 無臉頻道 × 國際地產：前 10 大領域策略報告

export const brandPositioning =
  "全球頂尖地產情報局｜用數據替你選城市、用影像替你看房、讓每一塊錢跨境增值。";

export interface ChannelNiche {
  rank: number;
  name: string;
  tagline: string;
  revenueScore: number;    // 1-10
  audienceScore: number;   // 1-10
  easeScore: number;       // 1-10
  totalScore: number;
  aiVisualStyle: string;
  contentFormats: string[];
  competitors: {
    name: string;
    platform: string;
    weakness: string;
  }[];
  monetizationPaths: string[];
  keywordExamples: string[];
}

export const niches: ChannelNiche[] = [
  {
    rank: 1,
    name: "東南亞投資移民攻略",
    tagline: "100萬買海外第二人生",
    revenueScore: 10,
    audienceScore: 10,
    easeScore: 9,
    totalScore: 29,
    aiVisualStyle:
      "Midjourney 熱帶金融美學：霓虹城市天際線 + 護照/合約特寫 + 深藍黑底鍍金字體；每幀有輕微景深模糊，強調「精英嚮導」質感。",
    contentFormats: [
      "「在XX國買房全流程」系列（12 集）",
      "「移民成本大比拚」數據動態圖",
      "「身份規劃師問答」AI 配音 Q&A",
    ],
    competitors: [
      {
        name: "Nomad Capitalist",
        platform: "YouTube / 付費社群",
        weakness: "創辦人臉孔強綁定，受眾付費門檻過高（年費 $1,500+），缺乏中文市場。",
      },
      {
        name: "Flag Theory",
        platform: "YouTube / Blog",
        weakness: "更新頻率低（月均 1-2 支），視覺老舊，沒有短影音佈局。",
      },
      {
        name: "親愛的投資者（台灣頻道）",
        platform: "YouTube",
        weakness: "侷限台股，鮮少觸碰東南亞實地置產，受眾年齡偏高。",
      },
    ],
    monetizationPaths: ["仲介導流佣金", "移民顧問付費諮詢", "會員制數據庫", "電子書"],
    keywordExamples: ["馬來西亞移民", "泰國買房流程", "東南亞第二護照", "海外置產稅務"],
  },
  {
    rank: 2,
    name: "杜拜豪宅解析",
    tagline: "0稅率城市，年租酬7%的秘密",
    revenueScore: 10,
    audienceScore: 9,
    easeScore: 8,
    totalScore: 27,
    aiVisualStyle:
      "RunwayML + DALL·E 黃金沙漠未來主義：玻璃幕牆倒映落日、全息投影房型圖、24K 金色系 UI 元素；搭配阿拉伯幾何紋底紋，彰顯奢華且異域。",
    contentFormats: [
      "「杜拜房型 ROI 排行榜」週更",
      "「Off-Plan vs 現房」動畫對比",
      "「Dubai Creek vs Marina」地段深潛",
    ],
    competitors: [
      {
        name: "Enes Yilmazer",
        platform: "YouTube",
        weakness: "高度依賴創作者本人出鏡豪宅 tour，無法規模化複製，SEO 佈局薄弱。",
      },
      {
        name: "Dubai Property Market (DLD 官方)",
        platform: "YouTube",
        weakness: "政府公關語氣，缺乏投資者視角，無娛樂性，訂閱量停滯。",
      },
      {
        name: "Property Monitor UAE",
        platform: "LinkedIn / Web",
        weakness: "純B2B數據，沒有消費級影片內容，觸及率極低。",
      },
    ],
    monetizationPaths: ["UAE 代理商聯盟佣金", "線上研討會", "付費市場報告"],
    keywordExamples: ["Dubai real estate ROI", "杜拜買房免稅", "Dubai off-plan投資", "UAE黃金簽證"],
  },
  {
    rank: 3,
    name: "泰國置產完全指南",
    tagline: "月薪三萬，在曼谷擁有江景宅",
    revenueScore: 9,
    audienceScore: 10,
    easeScore: 9,
    totalScore: 28,
    aiVisualStyle:
      "Stable Diffusion 亞熱帶禪意現代風：佛寺金頂與現代玻璃塔並置、晨霧湄南河、泰絲紋路底板；色調以寶石翠綠 + 象牙白 + 薄金為主軸。",
    contentFormats: [
      "「曼谷 5 大外國人買房熱區」地圖動畫",
      "「泰國公寓外籍人士配額制」法規解說",
      "「每月 15,000 泰銖租金收入可行嗎？」試算",
    ],
    competitors: [
      {
        name: "Thailand Property Talk",
        platform: "YouTube",
        weakness: "製作質感粗糙，主持人口音重，中文受眾完全未觸及。",
      },
      {
        name: "Kosh Real Estate BKK",
        platform: "YouTube / IG",
        weakness: "偏向中高端客戶，忽略首購族入門市場，短影音策略缺位。",
      },
      {
        name: "DDproperty Thailand",
        platform: "YouTube",
        weakness: "純平台廣告性質，無教育型內容，觀眾留存率極低。",
      },
    ],
    monetizationPaths: ["泰國開發商合作佣金", "簽證代辦合作", "Airbnb 管理課程"],
    keywordExamples: ["曼谷買房外國人", "泰國置產陷阱", "Pattaya投資", "泰國租金報酬率"],
  },
  {
    rank: 4,
    name: "馬來西亞MM2H簽證 × 置產",
    tagline: "最低門檻的已開發國家第二家園",
    revenueScore: 9,
    audienceScore: 9,
    easeScore: 9,
    totalScore: 27,
    aiVisualStyle:
      "Firefly 雨林都會融合美學：KLCC 雙峰塔倒影 + 熱帶雨林植被 + 馬賽克伊斯蘭花紋；色系採翡翠綠 × 玫瑰金，傳遞「現代亞洲富裕感」。",
    contentFormats: [
      "「MM2H 2024 新規完整解析」",
      "「吉隆坡 vs 檳城：哪裡買最值？」",
      "「馬幣弱勢下的置產時機計算器」互動影片",
    ],
    competitors: [
      {
        name: "ExpatKings Malaysia",
        platform: "YouTube",
        weakness: "英文受眾為主，中文台灣/香港市場幾乎空白，內容偏生活而非投資。",
      },
      {
        name: "IQI Global Malaysia",
        platform: "YouTube / FB",
        weakness: "品牌廣告感重，缺乏中立第三方教育視角，信任度打折。",
      },
      {
        name: "Propertyguru Malaysia",
        platform: "YouTube",
        weakness: "操作型 How-To 為主，缺乏宏觀投資戰略視角，吸引不了高淨值受眾。",
      },
    ],
    monetizationPaths: ["MM2H申辦服務佣金", "馬來西亞開發商合作", "課程銷售"],
    keywordExamples: ["MM2H申請2024", "馬來西亞退休移民", "吉隆坡置產攻略", "大馬第二家園"],
  },
  {
    rank: 5,
    name: "日本不動產投資解碼",
    tagline: "零外籍限制 × 收益率5%+ 的亞洲優等生",
    revenueScore: 9,
    audienceScore: 8,
    easeScore: 8,
    totalScore: 25,
    aiVisualStyle:
      "ComfyUI 侘寂 × 數位未來風：京都木格窗透光 + 東京夜景長曝光 + 毛筆墨跡數位化圖層；深靛藍底色 + 白色漢字字幕，傳遞「穩健精準」感。",
    contentFormats: [
      "「外國人日本買房 Step by Step」",
      "「大阪 vs 東京：租金回報實測」",
      "「日元貶值下的置產時機窗口」",
    ],
    competitors: [
      {
        name: "Real Estate Japan (RE/MAX)",
        platform: "YouTube / Blog",
        weakness: "英文市場侷限，動畫製作少，中文投資者入門內容稀缺。",
      },
      {
        name: "George Takei Japan RE",
        platform: "YouTube",
        weakness: "個人品牌臉孔依賴，內容產出不穩定，缺乏系統化數據框架。",
      },
      {
        name: "JapanProperty.co",
        platform: "Blog / YouTube",
        weakness: "文字為主，影片製作水準低，無法吸引新世代投資者。",
      },
    ],
    monetizationPaths: ["日本地產代理導流", "貸款顧問合作", "稅務師合作佣金"],
    keywordExamples: ["日本外國人買房", "大阪套房投資", "日本民泊申請", "日圓匯率置產時機"],
  },
  {
    rank: 6,
    name: "全球豪宅價格大比拚",
    tagline: "同樣1億，在哪裡買最值？",
    revenueScore: 8,
    audienceScore: 10,
    easeScore: 10,
    totalScore: 28,
    aiVisualStyle:
      "純 AI 生成地標建築合成：同一視角下巴黎艾菲爾鐵塔旁的公寓 vs 杜拜哈里發塔旁的公寓；數據圖表動畫用 Motion Bro 模版，清晰、對比感強烈。",
    contentFormats: [
      "「$1M 在10個城市能買什麼？」系列",
      "「豪宅物業稅全球排行」信息圖",
      "「哪裡的房子最保值？」10年數據回測",
    ],
    competitors: [
      {
        name: "Luxury Listings (Sotheby's)",
        platform: "YouTube / IG",
        weakness: "純廣告展示，無數據教育內容，觸及僅限既有買家而非潛在投資者。",
      },
      {
        name: "Wealth Mastery",
        platform: "YouTube",
        weakness: "地產僅是其中一小部分，缺乏深度，無法成為垂直領域權威。",
      },
      {
        name: "MansionGlobal",
        platform: "YouTube / Web",
        weakness: "文章平台轉型影片失敗，拍攝成本高但訂閱轉化差，無 SEO 短影音策略。",
      },
    ],
    monetizationPaths: ["超高端仲介Lead generation", "豪宅平台廣告合作", "Sponsorship"],
    keywordExamples: ["百萬美金豪宅比較", "最便宜豪宅城市", "global luxury real estate"],
  },
  {
    rank: 7,
    name: "稅務天堂置產策略",
    tagline: "合法節稅 × 全球佈局的富人玩法",
    revenueScore: 10,
    audienceScore: 7,
    easeScore: 7,
    totalScore: 24,
    aiVisualStyle:
      "DALL·E 離岸金融極簡美學：空白白色空間 + 黑色線條地圖 + 紅色資金流向箭頭；大量留白象徵「隱形財富」，配合銀行保險庫質感紋路。",
    contentFormats: [
      "「0稅率國家置產比較：杜拜 vs 開曼 vs 巴拿馬」",
      "「CRS 共同申報制下如何合規布局？」",
      "「香港人/台灣人的境外架構入門」",
    ],
    competitors: [
      {
        name: "Offshore Citizen",
        platform: "YouTube",
        weakness: "資訊過於分散，缺乏地產聚焦，對中文圈高淨值客群無觸及策略。",
      },
      {
        name: "Andrew Henderson (Nomad Capitalist)",
        platform: "YouTube",
        weakness: "付費牆擋住核心內容，免費影片過於表淺，吸引不到專業投資者深入。",
      },
      {
        name: "Tax-Free Living",
        platform: "YouTube",
        weakness: "更新停滯，最後一支影片多為2年前，SEO 已嚴重老化。",
      },
    ],
    monetizationPaths: ["稅務律師合作導流", "離岸帳戶開戶佣金", "高端會員制社群"],
    keywordExamples: ["免稅國家置產", "境外公司架構", "合法節稅房產", "CRS申報地產"],
  },
  {
    rank: 8,
    name: "葡萄牙／西班牙黃金簽證攻略",
    tagline: "花500萬，入場歐盟永居俱樂部",
    revenueScore: 9,
    audienceScore: 8,
    easeScore: 8,
    totalScore: 25,
    aiVisualStyle:
      "Midjourney 南歐地中海敘事風：白牆藍頂聖托里尼式村莊 + 里斯本電車 + 古銅色橄欖樹；採Wes Anderson 對稱構圖美學，溫暖且充滿文化底蘊。",
    contentFormats: [
      "「葡萄牙黃金簽證2024：新規全解析」",
      "「里斯本 vs 波多：哪裡房子更值得買？」",
      "「申請全流程時間線：從簽約到拿永居」",
    ],
    competitors: [
      {
        name: "Portugal Living",
        platform: "YouTube",
        weakness: "生活 Vlog 調性強，投資數據薄弱，吸引移居者多、投資者少。",
      },
      {
        name: "Goldvisa.io",
        platform: "Web / YouTube",
        weakness: "SEO 導向文字多，影片質感差，無 Shorts 佈局。",
      },
      {
        name: "BTC / Crypto Nomad Channels",
        platform: "YouTube",
        weakness: "把葡萄牙黃金簽證與幣圈話題混搭，定位模糊，流量雖大但轉化率極低。",
      },
    ],
    monetizationPaths: ["移民律師合作佣金", "歐洲開發商推廣", "簽證申辦服務"],
    keywordExamples: ["葡萄牙黃金簽證2024", "Portugal Golden Visa", "歐洲永居買房", "西班牙置產移民"],
  },
  {
    rank: 9,
    name: "台灣人海外置產入門",
    tagline: "台幣換美元，資產跨境分散的第一步",
    revenueScore: 8,
    audienceScore: 9,
    easeScore: 9,
    totalScore: 26,
    aiVisualStyle:
      "Firefly 台式現代美學混搭：台北 101 + 東南亞地圖 + 繁體中文粗體字幕；以橘紅色作為品牌主色（代表積極行動），搭配暗灰背景的「專業報告感」。",
    contentFormats: [
      "「台灣人最常買的3個海外市場比較」",
      "「從台灣匯款出境：合規步驟指南」",
      "「海外置產 vs 台股 ETF：10年對決」",
    ],
    competitors: [
      {
        name: "地產小哥 (Taiwan RE YouTuber)",
        platform: "YouTube",
        weakness: "聚焦台灣本島，海外地產觸及極少，無系統性跨境投資內容。",
      },
      {
        name: "我是有錢人迷思 (理財頻道)",
        platform: "YouTube",
        weakness: "地產內容僅佔 10%，無海外實地調研，缺乏操作細節。",
      },
      {
        name: "Smart移民 (FB 社群)",
        platform: "Facebook",
        weakness: "平台紅利殆盡，影片製作差，SEO 能力近乎為零。",
      },
    ],
    monetizationPaths: ["台灣僑外購房顧問合作", "外匯換匯合作", "海外地產課程"],
    keywordExamples: ["台灣人海外買房", "資產配置海外", "台幣換匯買房", "海外置產注意事項"],
  },
  {
    rank: 10,
    name: "城市生活成本 × 房租報酬分析",
    tagline: "數據不說謊：這裡才是真正的高報酬城市",
    revenueScore: 7,
    audienceScore: 10,
    easeScore: 10,
    totalScore: 27,
    aiVisualStyle:
      "純數據視覺化動態風：Flourish / Datawrapper 動態長條賽跑圖 + 城市照片縮圖圓角卡片 + 亮黃色高亮標記；零出鏡、全程螢幕錄製 + AI 配音，製作成本最低。",
    contentFormats: [
      "「全球25城市租金報酬率即時排行」季更",
      "「月薪多少才能在曼谷/KL/杜拜舒適租房？」",
      "「生活成本地圖：Asia Pacific 版」",
    ],
    competitors: [
      {
        name: "Numbeo (資料平台)",
        platform: "Web",
        weakness: "純數據庫，無影片內容，用戶無法快速消化，社群媒體存在感接近零。",
      },
      {
        name: "Cost of Living Channel",
        platform: "YouTube",
        weakness: "更新不規律，無品牌識別，演算法推薦極差，已近乎停更。",
      },
      {
        name: "Expatistan / Mercer Cost Reports",
        platform: "Web / B2B",
        weakness: "企業級報告，對個人投資者毫無娛樂性，無法在社群媒體傳播。",
      },
    ],
    monetizationPaths: ["數據工具 Affiliate", "城市旅居課程", "房租平台廣告合作"],
    keywordExamples: ["城市生活成本比較", "最便宜宜居城市", "亞洲租金報酬", "全球房價收入比"],
  },
];

export default { brandPositioning, niches };
