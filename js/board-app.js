(() => {
  // 只收录老师笔记点名票（09-14 / 09-15 / 09-21 / 10-07），不做东财板块扩展
  // 数组顺序 = 笔记目录序；页面展示按 moneyWeight（升→精选→等二次→观察）重排
  const SECTORS = [
    {
      id: "aipcb",
      name: "AI PCB",
      thesis: "K 型分化：只盯 AI 相关高阶板，不看传统 FR4 消费板。材料看生益，工艺 MSAP 看沪电/景旺/鹏鼎，成品看深南/胜宏。已炒一轮，操作勿追高。来源 09-15 学习2。",
      preferredHorizon: "both",
      moneyWeight: "wait",
      gateHint: "等二次：缩量回踩 / 分歧转一致，禁止突破追高",
      core: [
        { code: "600183", tip: "生益科技 · 覆铜板（转写生意）" },
        { code: "002463", tip: "沪电 · MSAP（转写铜底/万科）" },
        { code: "603228", tip: "景旺 · MSAP" },
        { code: "002938", tip: "鹏鼎控股 · MSAP" },
        { code: "002916", tip: "深南电路 · 成品板（转写生产电路）" },
        { code: "300476", tip: "胜宏科技 · AI 高阶板（转写盛宏）" },
      ],
    },
    {
      id: "pharma",
      name: "医药",
      thesis: "只谈创新药 BD 出海，不谈仿制/集采老逻辑。看首付款勿看总包；CDMO 卖铲逻辑最硬。港股信达等见摘要。来源 10-07 学习。",
      preferredHorizon: "both",
      moneyWeight: "elevate",
      gateHint: "新钱可前置；看首付款与经常性收入，CDMO 优先",
      core: [
        { code: "002821", tip: "CDMO 优先 · 凯莱英（转写凯莱因/00281）" },
        { code: "603259", tip: "CDMO 龙头 · 药明康德（价高注意双顶）" },
        { code: "600276", tip: "创新药 · 恒瑞（肿瘤+减肥 · 小雷后爬坡）" },
        { code: "688506", tip: "ADC · 百利天恒（三阴乳腺癌）" },
        { code: "688331", tip: "双抗/ADC · 荣昌生物（警惕一次性扭亏）" },
        { code: "603087", tip: "减肥药 · 甘李药业（出海点名）" },
        { code: "688235", tip: "创新药 · 百济神州（长期 BD）" },
        { code: "002422", tip: "科伦药业 · 科伦博泰相关" },
        { code: "603127", tip: "实验猴弹性 · 昭衍新药（转写昭元/张新奥）" },
        { code: "002653", tip: "授权收入观察 · 海思科（一次性到账注意）" },
      ],
    },
    {
      id: "mlcc",
      name: "MLCC",
      thesis: "多层陶瓷电容：日韩涨价 + AI 服务器用量跳升；高端国产落后，讲话口径偏国产替代概念，业绩或滞后到三四季度。",
      preferredHorizon: "both",
      moneyWeight: "select",
      gateHint: "精选卖铲 / 全产业链，需量能确认",
      core: [
        { code: "300408", tip: "全产业链 · 原料到成品" },
        { code: "000636", tip: "英伟达服务器认证相关（转写凤凰高科）" },
        { code: "300285", tip: "陶瓷粉卖铲人 · 供三星/风华" },
        { code: "002138", tip: "跟涨观察 · 纯正度弱于前三" },
      ],
    },
    {
      id: "memory",
      name: "存储",
      thesis: "AI 换爹后的周期+成长：讲话更看原厂 / 接口芯片，跳过模组与纯设计大仓位；HBM 仍是短板。",
      preferredHorizon: "both",
      moneyWeight: "select",
      gateHint: "精选原厂 / 接口；模组跳过",
      core: [
        { code: "688825", tip: "长鑫 · DRAM 原厂（勿盲目大仓）" },
        { code: "688008", tip: "澜起 · 内存接口双寡头" },
        { code: "603986", tip: "设计全品类 · 讲话建议跳过大仓" },
        { code: "000021", tip: "封测 · 美光/长鑫相关" },
        { code: "600667", tip: "封测 · 海力士链" },
        { code: "600584", tip: "封测龙头之一" },
        { code: "002156", tip: "封测 · HBM 封装突破中" },
        { code: "688525", tip: "模组弹性大 · 利润逻辑变弱" },
        { code: "301308", tip: "模组龙头 · 同上谨慎" },
      ],
    },
    {
      id: "abf",
      name: "ABF 膜",
      thesis: "高端载板核心材料：味之素垄断到约 2030；国产替代看兴森、深南；莲花偏弹性概念。来源 09-15 学习。",
      preferredHorizon: "both",
      moneyWeight: "select",
      gateHint: "精选国产替代龙头，勿追概念弹性票",
      core: [
        { code: "002436", tip: "载板领先 · 英伟达/华为链（转写新生）" },
        { code: "002916", tip: "深南 · PCB/载板大厂（转写生产电路）" },
        { code: "600186", tip: "宣称国产 ABF · 弹性/偏妖" },
      ],
    },
    {
      id: "optical",
      name: "光芯片",
      thesis: "顺着整条链看：模块赚规模钱，光芯片 / DSP 才是发动机。A 股高端 DSP 讲话口径先放弃；CPO 不是可插拔模块。",
      preferredHorizon: "both",
      moneyWeight: "wait",
      gateHint: "等二次：光模块杀估值期，回踩确认再动手",
      core: [
        { code: "300308", tip: "光模块海外链 · 光老大" },
        { code: "300502", tip: "光模块海外链" },
        { code: "000988", tip: "华工 · 偏国内亦有出口" },
        { code: "002281", tip: "光迅 · IDM 全产业链" },
        { code: "002384", tip: "东山精密 · 模块五家之一" },
        { code: "688498", tip: "国产光芯片领军（源杰）" },
        { code: "002428", tip: "磷化铟衬底 · 云南锗业" },
      ],
    },
    {
      id: "opticfiber",
      name: "光纤",
      thesis: "光通信路基：AI 机柜光纤用量抬升；龙头长飞最纯，亨通 / 烽火可看，注意估值与扩产时间差。",
      preferredHorizon: "mid",
      moneyWeight: "wait",
      gateHint: "等二次：跟随光通信链，勿单独追高",
      core: [
        { code: "601869", tip: "光棒工艺最全 · 最纯" },
        { code: "600487", tip: "光纤龙头之一 · 散户多" },
        { code: "600498", tip: "烽火 · 业务较杂" },
      ],
    },
    {
      id: "ptfe",
      name: "PTFE",
      thesis: "AI 板材升级到 M10：PTFE（聚四氟乙烯）是核心树脂；讲话点名昊华、肯特，东岳仅捎带。勿追高，等二次叙事。来源 09-15 学习2。",
      preferredHorizon: "both",
      moneyWeight: "wait",
      gateHint: "等二次叙事；已炒一轮勿追高",
      core: [
        { code: "600378", tip: "昊华 · 氟化工龙头（转写浩华）" },
        { code: "301591", tip: "肯特股份 · PTFE 相关" },
      ],
    },
    {
      id: "liquidcool",
      name: "液冷",
      thesis: "PUE 政策把液冷从可选项推成刚需；当下以冷板为主。看 CDU、冷板、快接头、氟化液、泵。已涨多的勿追高。",
      preferredHorizon: "both",
      moneyWeight: "wait",
      gateHint: "等二次：已涨多，缩量回踩再说",
      core: [
        { code: "002837", tip: "CDU / 系统级一线" },
        { code: "301018", tip: "CDU · 国产 / 华为链" },
        { code: "300990", tip: "CDU · 机架式" },
        { code: "300499", tip: "CDU / 浸没静默观察" },
        { code: "300602", tip: "微通道冷板" },
        { code: "301128", tip: "冷板 + 快接头 · 华为链" },
        { code: "002126", tip: "冷板相关" },
        { code: "002179", tip: "UQD 快接头龙头" },
        { code: "002475", tip: "快接头供应链" },
        { code: "600160", tip: "氟化液大厂" },
        { code: "300037", tip: "半导体冷却液" },
        { code: "605020", tip: "电子氟化液后来者" },
        { code: "002536", tip: "液冷水泵 · 订单可见" },
        { code: "603757", tip: "屏蔽泵竞争者" },
        { code: "300547", tip: "管路 / 软管" },
      ],
    },
    {
      id: "newenergy",
      name: "新能源",
      thesis: "发电→储能→输电一条链。讲话重点盯储能与电网，风电次之；光伏少碰，动力电池暂缓。勿买笼统新能源 ETF。来源 09-21 学习。",
      preferredHorizon: "both",
      moneyWeight: "select",
      gateHint: "只做储能+电网；光伏少碰；不买笼统 ETF",
      core: [
        { code: "300274", tip: "储能优先 · 阳光电源（逆变器+储能）" },
        { code: "300750", tip: "储能优先 · 宁德时代（储能电芯）" },
        { code: "600406", tip: "电网优先 · 国电南瑞（自动化/二次设备）" },
        { code: "601179", tip: "电网优先 · 中国西电（换流变/GIS）" },
        { code: "600089", tip: "电网 · 特变电工（换流变龙头 · 业务较杂）" },
        { code: "600550", tip: "电网 · 保变电气（换流变三家之一）" },
        { code: "000400", tip: "电网 · 许继电气（换流阀）" },
        { code: "002028", tip: "电网 · 思源电气（GIS）" },
        { code: "600312", tip: "电网 · 平高电气（GIS）" },
        { code: "002270", tip: "电网零件 · 华明装备（分接开关）" },
        { code: "002606", tip: "电网零件 · 大连电瓷（绝缘子 · 转写大连电池）" },
        { code: "300831", tip: "电网零件 · ST派瑞（晶闸管 · 处罚风险）" },
        { code: "002202", tip: "风电 · 金风科技（整机龙头）" },
        { code: "603606", tip: "风电 · 东方电缆（海缆 · 转写东方电脑）" },
        { code: "601012", tip: "光伏少碰 · 隆基绿能（绿王）" },
        { code: "002129", tip: "光伏少碰 · TCL中环" },
        { code: "603806", tip: "光伏辅材 · 福斯特（胶膜卖铲）" },
      ],
    },
    {
      id: "fertilizer",
      name: "化肥",
      thesis: "吃的线：磷 / 氮 / 钾龙头。讲话口径可做超短，复合肥略过；价格有限价，弹性偶发。",
      preferredHorizon: "short",
      moneyWeight: "watch",
      gateHint: "观察短线弹性，不占主仓",
      core: [
        { code: "600096", tip: "磷肥龙头 · 矿化一体" },
        { code: "600426", tip: "氮肥 / 尿素 · 煤化工交叉" },
        { code: "000792", tip: "钾肥龙头 · 察尔汗盐湖" },
      ],
    },
    {
      id: "refining",
      name: "大炼化",
      thesis: "穿的线上游：炼化一体化偏中长线；无中长思维勿碰。优先龙头，卫星化学作丙烯补充。",
      preferredHorizon: "mid",
      moneyWeight: "watch",
      gateHint: "观察；无中长思维勿碰",
      core: [
        { code: "600346", tip: "大炼化优先观察" },
        { code: "002493", tip: "芳烃 / 烯烃" },
        { code: "000301", tip: "盛虹 · 差异化路线" },
        { code: "002648", tip: "丙烯 / 乙二醇蓝筹" },
      ],
    },
    {
      id: "fiberchem",
      name: "化纤",
      thesis: "涤纶长丝 / 氨纶等：中长线；讲话点名桐昆、华峰，江南高纤偏弹性。",
      preferredHorizon: "mid",
      moneyWeight: "watch",
      gateHint: "观察中长线，非当前新钱主线",
      core: [
        { code: "601233", tip: "涤纶长丝龙头" },
        { code: "002064", tip: "氨纶龙头 · 非万华" },
        { code: "600527", tip: "小票弹性观察" },
      ],
    },
    {
      id: "coalchem",
      name: "煤化工",
      thesis: "盯油价黄金点约 85 美元（约 75–95）。宝丰偏基本面，华鲁次之，金牛偏高弹性。",
      preferredHorizon: "mid",
      moneyWeight: "watch",
      gateHint: "观察；盯油价带",
      core: [
        { code: "600989", tip: "基本面优先" },
        { code: "600426", tip: "煤化工 + 氮肥" },
        { code: "600722", tip: "高弹性 · 波动大" },
      ],
    },
    {
      id: "coal",
      name: "煤炭资源",
      thesis: "讲话捎带：后续或单独讲资源类；现阶段先盯兖矿能源。",
      preferredHorizon: "mid",
      moneyWeight: "watch",
      gateHint: "观察红利属性，样本仓",
      core: [{ code: "600188", tip: "煤炭蓝筹样本" }],
    },
  ];

  // 当前市场阶段门（可随行情手动改 stage / 文案；不自动交易）
  const MARKET_STAGE = {
    id: "growth-derate",
    label: "成长杀估值 · 防御占优",
    asOf: "2026-12",
    summary: "宽基偏弱、科技成长回撤；新钱默认「回踩确认」，禁止「突破追高」。三逻辑须同向才加仓。",
    rules: [
      "阶段门：成长杀估值期 → 只做回踩 / 缩半，不做放量追突破",
      "板块门：医药可前置；AI PCB / 光 / 液冷 / PTFE 等二次；存储·MLCC·电网精选",
      "引擎门：均线 + 量能 + 五哥任一「暂不」→ 不加仓",
    ],
  };

  const WEIGHT_RANK = { elevate: 0, select: 1, wait: 2, watch: 3 };
  const WEIGHT_LABEL = {
    elevate: "新钱升",
    select: "精选",
    wait: "等二次",
    watch: "观察",
  };

  const SCAN_POOL_CAP = 90;

  function fetchJsonp(url, timeoutMs = 14000) {
    return new Promise((resolve, reject) => {
      const cbName = `__miranda_board_${Date.now()}_${Math.floor(Math.random() * 1e6)}`;
      const script = document.createElement("script");
      const timer = setTimeout(() => {
        cleanup();
        reject(new Error("行情请求超时"));
      }, timeoutMs);

      function cleanup() {
        clearTimeout(timer);
        delete window[cbName];
        if (script.parentNode) script.parentNode.removeChild(script);
      }

      window[cbName] = (data) => {
        cleanup();
        resolve(data);
      };
      script.onerror = () => {
        cleanup();
        reject(new Error("行情接口加载失败"));
      };
      const joiner = url.includes("?") ? "&" : "?";
      script.src = `${url}${joiner}cb=${cbName}`;
      document.head.appendChild(script);
    });
  }

  function num(v) {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  }

  function isCleanName(name) {
    return name && !/ST|退|^N|^C/i.test(name);
  }

  function toSecId(code) {
    if (/^[6]\d{5}$/.test(code)) return "1." + code;
    if (/^(00|30)\d{4}$/.test(code)) return "0." + code;
    return null;
  }

  function ulistUrl(secids) {
    const fields = "f12,f14,f2,f3,f8,f9,f10,f20,f21,f23,f115";
    return (
      "https://push2delay.eastmoney.com/api/qt/ulist.np/get?fltt=2&invt=2&fields=" +
      fields +
      "&secids=" +
      encodeURIComponent(secids.join(","))
    );
  }

  function quoteUrl(secid) {
    return (
      "https://push2delay.eastmoney.com/api/qt/stock/get?secid=" +
      secid +
      "&fields=f43,f57,f58,f170,f162,f167,f116,f117"
    );
  }

  function parseUlistRow(row) {
    const code = String(row.f12 || "");
    if (!/^\d{6}$/.test(code)) return null;
    return {
      code,
      name: String(row.f14 || code),
      price: num(row.f2),
      changePct: num(row.f3),
      turnover: num(row.f8),
      peDynamic: num(row.f9),
      volumeRatio: num(row.f10),
      mcap: num(row.f20),
      floatMcap: num(row.f21),
      pb: num(row.f23),
      peTtm: num(row.f115) || num(row.f9),
    };
  }

  async function fetchUlistByCodes(codes) {
    const secids = codes.map(toSecId).filter(Boolean);
    const out = new Map();
    const chunkSize = 40;
    for (let i = 0; i < secids.length; i += chunkSize) {
      const chunk = secids.slice(i, i + chunkSize);
      try {
        const data = await fetchJsonp(ulistUrl(chunk), 16000);
        const diff = data?.data?.diff;
        if (!Array.isArray(diff)) continue;
        diff.forEach((row) => {
          const parsed = parseUlistRow(row);
          if (parsed) out.set(parsed.code, parsed);
        });
      } catch (_) {
        /* chunk optional */
      }
    }
    return out;
  }

  // 笔记点名池很小：只挡无行情，按短/中评分排序，避免“点了像没反应”
  function passesShort(s) {
    if (!s.price || s.price <= 0) return false;
    if (Math.abs(s.changePct) > 11) return false;
    return true;
  }

  function passesMid(s) {
    if (!s.price || s.price <= 0) return false;
    if (Math.abs(s.changePct) > 11) return false;
    return true;
  }

  function sectorBiasBonus(s, horizon) {
    const sector = SECTORS.find((x) => x.id === s.sectorId);
    const bias = sector?.preferredHorizon || "both";
    let bonus = 0;
    const signals = [];
    if (bias === "both" || bias === horizon) {
      bonus += bias === horizon ? 8 : 4;
      signals.push(
        bias === horizon
          ? "板块口径偏" + (horizon === "short" ? "短期" : "中期")
          : "板块短/中均可观察"
      );
    }
    const w = sector?.moneyWeight || "watch";
    if (w === "elevate") {
      bonus += 10;
      signals.push("阶段权重·新钱升");
    } else if (w === "select") {
      bonus += 5;
      signals.push("阶段权重·精选");
    } else if (w === "wait") {
      bonus -= 4;
      signals.push("阶段权重·等二次（降追高分）");
    }
    return { bonus, note: signals.join(" · ") };
  }

  function sortedSectorsForDisplay() {
    return SECTORS.slice().sort((a, b) => {
      const ra = WEIGHT_RANK[a.moneyWeight] ?? 9;
      const rb = WEIGHT_RANK[b.moneyWeight] ?? 9;
      if (ra !== rb) return ra - rb;
      return SECTORS.indexOf(a) - SECTORS.indexOf(b);
    });
  }

  function renderStageBanner() {
    const host = document.getElementById("stageBanner");
    if (!host || !MARKET_STAGE) return;
    host.innerHTML =
      '<div class="stage-banner-inner">' +
      '<p class="portal-kicker">Stage Gate · ' +
      escapeHtml(MARKET_STAGE.asOf) +
      "</p>" +
      "<h3>" +
      escapeHtml(MARKET_STAGE.label) +
      "</h3>" +
      "<p>" +
      escapeHtml(MARKET_STAGE.summary) +
      "</p>" +
      '<ol class="stage-rules">' +
      MARKET_STAGE.rules.map((r) => "<li>" + escapeHtml(r) + "</li>").join("") +
      "</ol>" +
      '<p class="muted-note">展示按「新钱权重」排序（升 → 精选 → 等二次 → 观察）；笔记池名单不变。观察分 ≠ 胜率。</p>' +
      "</div>";
  }

  function scoreShort(s) {
    let score = 0;
    const signals = [];
    const yi = s.mcap / 1e8;
    if (yi >= 500) {
      score += 16;
      signals.push("市值流动性较好");
    } else if (yi >= 200) {
      score += 13;
      signals.push("中大市值");
    } else {
      score += 9;
      signals.push("市值达标");
    }
    if (s.changePct >= 1 && s.changePct <= 4) {
      score += 25;
      signals.push("趋势温和走强");
    } else if (s.changePct > 4 && s.changePct <= 6) {
      score += 18;
      signals.push("趋势较强，注意追高");
    } else {
      score += 12;
      signals.push("趋势刚启动/偏弱");
    }
    if (s.volumeRatio >= 1.1 && s.volumeRatio <= 2) {
      score += 22;
      signals.push("量能放大适中");
    } else if (s.volumeRatio > 2 && s.volumeRatio <= 3) {
      score += 15;
      signals.push("量能偏强");
    } else {
      score += 10;
      signals.push("量能信息有限");
    }
    if (s.turnover >= 2 && s.turnover <= 6) {
      score += 18;
      signals.push("换手活跃");
    } else if (s.turnover > 0 && s.turnover <= 10) {
      score += 12;
      signals.push("换手偏高/偏低");
    } else {
      score += 7;
      signals.push("换手待观察");
    }
    if (s.peTtm > 0 && s.peTtm <= 45) {
      score += 12;
      signals.push("估值未过热");
    } else if (s.peTtm > 0 && s.peTtm <= 65) {
      score += 8;
      signals.push("估值偏高");
    } else {
      score += 4;
      signals.push("估值信息弱");
    }
    if (s.pb > 0 && s.pb <= 5) {
      score += 7;
      signals.push("PB可接受");
    } else {
      score += 4;
      signals.push("PB偏高/缺失");
    }
    const bias = sectorBiasBonus(s, "short");
    if (bias.bonus) {
      score += bias.bonus;
      signals.push(bias.note);
    }
    if (s.tip) signals.push(s.tip);
    return { score, signals };
  }

  function scoreMid(s) {
    let score = 0;
    const signals = [];
    const yi = s.mcap / 1e8;
    if (yi >= 1000) {
      score += 25;
      signals.push("超大市值");
    } else if (yi >= 500) {
      score += 21;
      signals.push("大市值");
    } else if (yi >= 300) {
      score += 17;
      signals.push("中大市值");
    } else {
      score += 12;
      signals.push("市值达标");
    }
    if (s.peTtm >= 8 && s.peTtm <= 25) {
      score += 20;
      signals.push("PE适中");
    } else if (s.peTtm > 0 && s.peTtm < 8) {
      score += 14;
      signals.push("PE较低，需查周期");
    } else {
      score += 10;
      signals.push("PE偏高或缺失");
    }
    if (s.pb > 0 && s.pb <= 2) {
      score += 15;
      signals.push("PB较稳");
    } else if (s.pb <= 3) {
      score += 11;
      signals.push("PB可接受");
    } else {
      score += 7;
      signals.push("PB偏高");
    }
    const absChg = Math.abs(s.changePct);
    if (absChg <= 2) {
      score += 15;
      signals.push("当日波动温和");
    } else if (absChg <= 4) {
      score += 11;
      signals.push("当日波动可控");
    } else {
      score += 6;
      signals.push("当日波动偏大");
    }
    if (s.turnover >= 0.5 && s.turnover <= 3) {
      score += 13;
      signals.push("换手适中");
    } else if (s.turnover <= 5) {
      score += 9;
      signals.push("换手略高");
    } else {
      score += 5;
      signals.push("换手偏高/缺失");
    }
    if (s.volumeRatio >= 0.7 && s.volumeRatio <= 1.8) {
      score += 12;
      signals.push("量比平稳");
    } else if (s.volumeRatio <= 2.5) {
      score += 8;
      signals.push("量比略高");
    } else {
      score += 4;
      signals.push("量比偏高/缺失");
    }
    const bias = sectorBiasBonus(s, "mid");
    if (bias.bonus) {
      score += bias.bonus;
      signals.push(bias.note);
    }
    if (s.tip) signals.push(s.tip);
    return { score, signals };
  }

  const state = {
    sectorPools: {},
    universe: [],
  };

  const els = {
    sectorBoard: document.getElementById("sectorBoard"),
    sectorStatus: document.getElementById("sectorStatus"),
    loadSectorsBtn: document.getElementById("loadSectorsBtn"),
    scanBtn: document.getElementById("boardScanBtn"),
    scanStatus: document.getElementById("boardScanStatus"),
    scanError: document.getElementById("boardScanError"),
    shortList: document.getElementById("shortRankList"),
    midList: document.getElementById("midRankList"),
    scanMeta: document.getElementById("boardScanMeta"),
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function deskHrefFor(s, sector) {
    const w = sector?.moneyWeight || "watch";
    return (
      "./desk.html?code=" +
      encodeURIComponent(s.code) +
      "&name=" +
      encodeURIComponent(s.name || s.code) +
      "&sector=" +
      encodeURIComponent(sector?.id || "") +
      "&gate=" +
      encodeURIComponent(w)
    );
  }

  function renderSectorCards() {
    if (!els.sectorBoard) return;
    els.sectorBoard.innerHTML = sortedSectorsForDisplay()
      .map((sector) => {
        const pool = state.sectorPools[sector.id] || [];
        const rows = pool;
        const w = sector.moneyWeight || "watch";
        const wLabel = WEIGHT_LABEL[w] || w;
        const body = rows.length
          ? rows
              .map((s) => {
                const chg = (s.changePct >= 0 ? "+" : "") + s.changePct.toFixed(2) + "%";
                const cls = s.changePct >= 0 ? "up" : "down";
                return (
                  '<li class="sector-stock">' +
                  '<a class="sector-stock-link" href="' +
                  deskHrefFor(s, sector) +
                  '">' +
                  "<div><strong>" +
                  escapeHtml(s.name) +
                  "</strong> " +
                  '<em class="core-tag">笔记</em>' +
                  '<span class="muted"> ' +
                  escapeHtml(s.code) +
                  (s.tip ? " · " + escapeHtml(s.tip) : "") +
                  '</span><span class="sector-go">三逻辑打分 →</span></div>' +
                  '<div class="sector-px ' +
                  cls +
                  '">' +
                  (s.price ? s.price.toFixed(2) : "--") +
                  " <em>" +
                  chg +
                  "</em></div>" +
                  "</a>" +
                  "</li>"
                );
              })
              .join("")
          : '<li class="empty-picks">尚未加载，点击上方「加载笔记点名票」。</li>';
        return (
          '<article class="sector-card sector-weight-' +
          escapeHtml(w) +
          '" id="sector-' +
          sector.id +
          '">' +
          '<div class="sector-head">' +
          "<div>" +
          '<p class="portal-kicker">' +
          escapeHtml(sector.id) +
          "</p>" +
          "<h3>" +
          escapeHtml(sector.name) +
          "</h3>" +
          "</div>" +
          '<div class="sector-head-meta">' +
          '<span class="weight-tag weight-' +
          escapeHtml(w) +
          '">' +
          escapeHtml(wLabel) +
          "</span>" +
          '<span class="sector-count">' +
          pool.length +
          " 只</span>" +
          "</div>" +
          "</div>" +
          '<p class="sector-thesis">' +
          escapeHtml(sector.thesis) +
          "</p>" +
          (sector.gateHint
            ? '<p class="sector-gate-hint">' + escapeHtml(sector.gateHint) + "</p>"
            : "") +
          '<ul class="sector-list">' +
          body +
          "</ul>" +
          "</article>"
        );
      })
      .join("");
  }

  async function buildSectorPool(sector) {
    const cores = sector.core || [];
    const fresh = await fetchUlistByCodes(cores.map((c) => c.code));
    const byCode = new Map();
    for (const item of cores) {
      const quote = fresh.get(item.code);
      if (quote && isCleanName(quote.name)) {
        byCode.set(item.code, {
          ...quote,
          tip: item.tip || "",
          sectorId: sector.id,
          peTtm: quote.peTtm || quote.peDynamic || 0,
        });
        continue;
      }
      // 行情失败也保留笔记点名票，避免池子缺人
      byCode.set(item.code, {
        code: item.code,
        name: item.code,
        tip: item.tip || "",
        sectorId: sector.id,
        price: 0,
        changePct: 0,
        turnover: 0,
        peDynamic: 0,
        volumeRatio: 0,
        mcap: 0,
        floatMcap: 0,
        pb: 0,
        peTtm: 0,
      });
    }
    return Array.from(byCode.values());
  }

  async function loadAllSectors() {
    if (!els.loadSectorsBtn) return;
    els.loadSectorsBtn.disabled = true;
    if (els.sectorStatus) els.sectorStatus.textContent = "正在加载笔记点名票…";
    try {
      for (let i = 0; i < SECTORS.length; i++) {
        const sector = SECTORS[i];
        if (els.sectorStatus) {
          els.sectorStatus.textContent = `加载 ${i + 1}/${SECTORS.length}：${sector.name}`;
        }
        state.sectorPools[sector.id] = await buildSectorPool(sector);
        renderSectorCards();
      }
      const universeMap = new Map();
      Object.values(state.sectorPools).forEach((list) => {
        list.forEach((s) => {
          if (!universeMap.has(s.code)) universeMap.set(s.code, s);
        });
      });
      state.universe = Array.from(universeMap.values()).slice(0, SCAN_POOL_CAP);
      if (els.sectorStatus) {
        els.sectorStatus.textContent =
          "笔记点名池已就绪 · 合计去重 " + state.universe.length + " 只（可点下方全员筛选）";
      }
      if (els.scanMeta) {
        els.scanMeta.textContent = "笔记池 " + state.universe.length + " 只待筛选";
      }
    } catch (err) {
      if (els.sectorStatus) els.sectorStatus.textContent = "加载失败：" + (err?.message || String(err));
    }
    els.loadSectorsBtn.disabled = false;
  }

  function renderRankList(target, rows, emptyText) {
    if (!target) return;
    if (!rows.length) {
      target.innerHTML = '<p class="empty-picks">' + escapeHtml(emptyText) + "</p>";
      return;
    }
    target.innerHTML = rows
      .map((r, idx) => {
        const sector = SECTORS.find((s) => s.id === r.sectorId);
        const chg = (r.changePct >= 0 ? "+" : "") + r.changePct.toFixed(2) + "%";
        const cls = r.changePct >= 0 ? "up" : "down";
        const deskHref = deskHrefFor(r, sector);
        return (
          '<article class="pick-card board-rank-card">' +
          '<a class="board-rank-link" href="' +
          deskHref +
          '">' +
          '<div class="pick-top">' +
          "<div>" +
          '<p class="pick-code">' +
          (idx + 1) +
          ". " +
          escapeHtml(r.code) +
          " · " +
          escapeHtml(r.name) +
          "</p>" +
          '<h3 class="pick-title">' +
          escapeHtml(sector?.name || "板块池") +
          (r.tip ? " · " + escapeHtml(r.tip) : "") +
          "</h3>" +
          "</div>" +
          '<span class="pick-fit">' +
          r.score +
          "</span>" +
          "</div>" +
          '<p class="pick-meta ' +
          cls +
          '">' +
          (r.price ? r.price.toFixed(2) : "--") +
          " · " +
          chg +
          " · 量比 " +
          (r.volumeRatio ? r.volumeRatio.toFixed(2) : "--") +
          "</p>" +
          '<p class="pick-why">' +
          escapeHtml((r.signals || []).slice(0, 3).join("；")) +
          "</p>" +
          '<p class="sector-go">点进三逻辑打分 →</p>' +
          "</a>" +
          "</article>"
        );
      })
      .join("");
  }

  async function runPoolScan() {
    if (!els.scanBtn) return;
    if (!state.universe.length) {
      if (els.scanError) {
        els.scanError.hidden = false;
        els.scanError.textContent = "笔记池还没好，请稍等自动加载完成，或先点上方「加载笔记点名票」。";
      }
      const sectors = document.getElementById("sectors");
      if (sectors) sectors.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    els.scanBtn.disabled = true;
    if (els.scanError) els.scanError.hidden = true;
    if (els.scanStatus) {
      els.scanStatus.hidden = false;
      els.scanStatus.textContent = "正在刷新池内行情并打分…";
    }
    renderRankList(els.shortList, [], "正在筛选短期…");
    renderRankList(els.midList, [], "正在筛选中期…");

    try {
      const codes = state.universe.map((s) => s.code);
      const fresh = await fetchUlistByCodes(codes);
      const refreshed = state.universe.map((item) => {
        const q = fresh.get(item.code);
        if (!q) return item;
        return {
          ...item,
          ...q,
          tip: item.tip,
          sectorId: item.sectorId,
          peTtm: q.peTtm || q.peDynamic || item.peTtm || 0,
        };
      });

      const shortRows = refreshed
        .filter(passesShort)
        .map((s) => {
          const scored = scoreShort(s);
          return { ...s, ...scored, horizon: "short" };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 20);

      const midRows = refreshed
        .filter(passesMid)
        .map((s) => {
          const scored = scoreMid(s);
          return { ...s, ...scored, horizon: "mid" };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 20);

      renderRankList(els.shortList, shortRows, "短期画像下暂无过线标的。");
      renderRankList(els.midList, midRows, "中期画像下暂无过线标的。");
      if (els.scanStatus) {
        els.scanStatus.hidden = false;
        els.scanStatus.textContent =
          "筛选完成 · 短期 " + shortRows.length + " · 中期 " + midRows.length + " · 结果在下方两栏";
      }
      if (els.scanMeta) {
        els.scanMeta.textContent =
          "池内 " +
          refreshed.length +
          " · 短期 " +
          shortRows.length +
          " · 中期 " +
          midRows.length +
          " · 观察分≠胜率";
      }
      const resultsAnchor = document.getElementById("boardScanStatus") || document.getElementById("scan");
      if (resultsAnchor) resultsAnchor.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      if (els.scanStatus) els.scanStatus.hidden = true;
      if (els.scanError) {
        els.scanError.hidden = false;
        els.scanError.textContent = "筛选失败：" + (err?.message || String(err));
      }
    }
    els.scanBtn.disabled = false;
  }

  renderStageBanner();
  renderSectorCards();
  if (els.loadSectorsBtn) els.loadSectorsBtn.addEventListener("click", loadAllSectors);
  if (els.scanBtn) els.scanBtn.addEventListener("click", runPoolScan);
  // 进页自动加载，避免「全员筛选像消失/没反应」
  loadAllSectors();

  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  }
})();
