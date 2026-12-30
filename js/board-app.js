(() => {
  // Miranda 当下行情逻辑：阶段权重 + 短/中画像 + 三逻辑；不引用课堂笔记口径
  // 展示按 moneyWeight（升→精选→等二次→观察）；core 仅作板块卡锚点代码
  const SECTORS = [
    {
      id: "newenergy",
      name: "新能源",
      thesis: "成长杀估值期优先「订单/政策可兑现」：储能与电网设备更贴近资本开支落地；光伏与笼统新能源主题先降权。",
      preferredHorizon: "both",
      moneyWeight: "elevate",
      gateHint: "新钱升：储能+电网回踩确认；少碰纯主题光伏",
      boards: ["BK0989", "BK0457", "BK1031"],
      core: [
        { code: "300274", tip: "储能" },
        { code: "300750", tip: "储能电芯" },
        { code: "600406", tip: "电网自动化" },
        { code: "601179", tip: "电网设备" },
        { code: "600089", tip: "电网/特高压" },
        { code: "000400", tip: "电网" },
        { code: "002028", tip: "电网" },
        { code: "600312", tip: "电网" },
      ],
    },
    {
      id: "memory",
      name: "存储",
      thesis: "周期修复可精选：优先原厂与接口环节，模组弹性票波动大、兑现差，适合回踩后的精选仓而非追涨。",
      preferredHorizon: "both",
      moneyWeight: "select",
      gateHint: "精选原厂/接口；模组谨慎",
      boards: ["BK1137", "BK1152"],
      core: [
        { code: "688825", tip: "DRAM 原厂" },
        { code: "688008", tip: "内存接口" },
        { code: "000021", tip: "封测" },
        { code: "600584", tip: "封测" },
        { code: "002156", tip: "封测" },
      ],
    },
    {
      id: "mlcc",
      name: "MLCC",
      thesis: "被动元件涨价与 AI 服务器用量是中期逻辑；短线拥挤时只做回踩精选，不追连板叙事。",
      preferredHorizon: "both",
      moneyWeight: "select",
      gateHint: "精选产业链，需量能回踩确认",
      boards: ["BK0890", "BK1339"],
      core: [
        { code: "300408", tip: "全产业链" },
        { code: "000636", tip: "陶瓷电容" },
        { code: "300285", tip: "粉料" },
      ],
    },
    {
      id: "abf",
      name: "ABF 膜",
      thesis: "高端载板材料国产替代仍是结构性机会，但弹性概念票噪声大；精选龙头、等回踩。",
      preferredHorizon: "both",
      moneyWeight: "select",
      gateHint: "精选龙头，勿追概念弹性",
      boards: ["BK0877"],
      core: [
        { code: "002436", tip: "载板" },
        { code: "002916", tip: "PCB/载板" },
      ],
    },
    {
      id: "pharma",
      name: "医药",
      thesis: "创新药仍属成长估值敏感带：可精选有订单/管线兑现的标的，但不再作为新钱唯一前置主线。",
      preferredHorizon: "both",
      moneyWeight: "select",
      gateHint: "精选回踩；不因叙事单独升仓",
      boards: ["BK1106", "BK1044", "BK1146"],
      core: [
        { code: "002821", tip: "CDMO" },
        { code: "603259", tip: "CDMO" },
        { code: "600276", tip: "创新药" },
        { code: "688235", tip: "创新药" },
        { code: "002422", tip: "创新药" },
      ],
    },
    {
      id: "aipcb",
      name: "AI PCB",
      thesis: "高阶板主题已交易充分：阶段门默认等二次（缩量回踩/分歧转一致），禁止放量追突破。",
      preferredHorizon: "both",
      moneyWeight: "wait",
      gateHint: "等二次：回踩确认，禁止追高",
      boards: ["BK0877", "BK1340"],
      core: [
        { code: "600183", tip: "覆铜板" },
        { code: "002463", tip: "MSAP" },
        { code: "603228", tip: "MSAP" },
        { code: "002938", tip: "MSAP" },
        { code: "002916", tip: "成品板" },
        { code: "300476", tip: "高阶板" },
      ],
    },
    {
      id: "optical",
      name: "光芯片",
      thesis: "光模块链估值仍偏贵、波动大；等杀估值后的回踩，不抢反弹第一波。",
      preferredHorizon: "both",
      moneyWeight: "wait",
      gateHint: "等二次：回踩确认再动手",
      boards: ["BK1136", "BK1128"],
      core: [
        { code: "300308", tip: "光模块" },
        { code: "300502", tip: "光模块" },
        { code: "000988", tip: "光通信" },
        { code: "002281", tip: "光器件" },
        { code: "688498", tip: "光芯片" },
      ],
    },
    {
      id: "opticfiber",
      name: "光纤",
      thesis: "跟随光通信资本开支，但单独弹性有限；等二次、不单独追高。",
      preferredHorizon: "mid",
      moneyWeight: "wait",
      gateHint: "等二次：跟随光通信链",
      boards: ["BK1660"],
      core: [
        { code: "601869", tip: "光纤" },
        { code: "600487", tip: "光纤" },
        { code: "600498", tip: "光通信" },
      ],
    },
    {
      id: "ptfe",
      name: "PTFE",
      thesis: "高频板材材料故事易被主题资金放大；已交易过的方向默认等二次。",
      preferredHorizon: "both",
      moneyWeight: "wait",
      gateHint: "等二次：勿追主题高潮",
      boards: ["BK1424", "BK0690"],
      core: [
        { code: "600378", tip: "氟化工" },
        { code: "301591", tip: "PTFE" },
      ],
    },
    {
      id: "liquidcool",
      name: "液冷",
      thesis: "数据中心散热是中期需求，但短线涨幅与拥挤度高；只等缩量回踩。",
      preferredHorizon: "both",
      moneyWeight: "wait",
      gateHint: "等二次：缩量回踩再说",
      boards: ["BK1138"],
      core: [
        { code: "002837", tip: "CDU" },
        { code: "301018", tip: "CDU" },
        { code: "002179", tip: "快接头" },
        { code: "600160", tip: "氟化液" },
        { code: "002536", tip: "液冷泵" },
      ],
    },
    {
      id: "fertilizer",
      name: "化肥",
      thesis: "周期品、弹性偶发；不占新钱主仓，仅作观察。",
      preferredHorizon: "short",
      moneyWeight: "watch",
      gateHint: "观察，不占主仓",
      boards: ["BK1435", "BK1432", "BK1434"],
      core: [
        { code: "600096", tip: "磷肥" },
        { code: "600426", tip: "氮肥" },
        { code: "000792", tip: "钾肥" },
      ],
    },
    {
      id: "refining",
      name: "大炼化",
      thesis: "中长线周期资产；当前阶段不占新钱权重。",
      preferredHorizon: "mid",
      moneyWeight: "watch",
      gateHint: "观察",
      boards: ["BK1274"],
      core: [
        { code: "600346", tip: "炼化" },
        { code: "002493", tip: "炼化" },
        { code: "002648", tip: "化工" },
      ],
    },
    {
      id: "fiberchem",
      name: "化纤",
      thesis: "中长线周期；非当前回踩主线。",
      preferredHorizon: "mid",
      moneyWeight: "watch",
      gateHint: "观察",
      boards: ["BK1413", "BK1412", "BK0471"],
      core: [
        { code: "601233", tip: "涤纶" },
        { code: "002064", tip: "氨纶" },
      ],
    },
    {
      id: "coalchem",
      name: "煤化工",
      thesis: "跟油价带波动；观察仓，不抢新钱。",
      preferredHorizon: "mid",
      moneyWeight: "watch",
      gateHint: "观察；盯油价带",
      boards: ["BK1419", "BK0492"],
      core: [
        { code: "600989", tip: "煤化工" },
        { code: "600426", tip: "煤化工" },
      ],
    },
    {
      id: "coal",
      name: "煤炭资源",
      thesis: "红利/资源属性可观察，但不作为成长杀估值期的新钱主线。",
      preferredHorizon: "mid",
      moneyWeight: "watch",
      gateHint: "观察红利属性",
      boards: ["BK0437", "BK1250"],
      core: [{ code: "600188", tip: "煤炭" }],
    },
  ];

  // 当前市场阶段门（Miranda 行情逻辑；可随行情改；不自动交易）
  const MARKET_STAGE = {
    id: "growth-derate",
    label: "成长杀估值 · 回踩优先",
    asOf: "2026-12-29",
    summary:
      "成长杀估值未结束：新钱优先「有兑现、可回踩」的方向；拥挤科技硬件先等二次。排序=阶段权重 + 行情画像 + 三逻辑。",
    rules: [
      "阶段门：只做回踩 / 缩半确认，禁止放量追突破",
      "板块门：新能源（储能+电网）新钱升；存储·MLCC·ABF·医药精选；AI PCB/光/液冷/PTFE 等二次；周期观察",
      "引擎门：上榜后给均线/量能/五哥三逻辑分；三栏同向才标「建议关注」",
    ],
  };

  const WEIGHT_RANK = { elevate: 0, select: 1, wait: 2, watch: 3 };
  const WEIGHT_LABEL = {
    elevate: "新钱升",
    select: "精选",
    wait: "等二次",
    watch: "观察",
  };

  const SCAN_POOL_CAP = 1200;
  const SECTOR_CARD_EXPAND_SHOW = 10;
  const QUOTE_CHUNK = 60;
  // 手机浏览器同域并发易堵，压到 4；单批/整轮都有硬超时，避免一直卡在「拉行情」
  const QUOTE_CONCURRENCY = 4;
  const QUOTE_SCRIPT_TIMEOUT_MS = 4500;
  const QUOTE_BUDGET_MS = 14000;
  const QUOTE_ENOUGH_RATIO = 0.5;
  const KLINE_CONCURRENCY = 6;
  const KLINE_ATTEMPT_MS = 5000;
  const QUOTE_TTL_MS = 90 * 1000;
  const KLINE_TTL_MS = 5 * 60 * 1000;
  const CLIST_HOSTS = [
    "https://push2.eastmoney.com",
    "https://push2delay.eastmoney.com",
    "https://82.push2.eastmoney.com",
    "https://79.push2.eastmoney.com",
  ];
  const CONSTITUENTS_URL = "./data/sector-constituents.json";
  let bakedConstituents = null;
  const quoteCache = { at: 0, map: new Map() };
  const klineCache = new Map();

  async function mapPool(items, concurrency, worker, onProgress) {
    const list = Array.from(items);
    const results = new Array(list.length);
    let next = 0;
    let done = 0;
    const limit = Math.max(1, Math.min(concurrency || 4, list.length || 1));
    async function run() {
      while (next < list.length) {
        const i = next++;
        results[i] = await worker(list[i], i);
        done += 1;
        if (onProgress) onProgress(done, list.length, list[i]);
      }
    }
    await Promise.all(Array.from({ length: limit }, () => run()));
    return results;
  }

  function rememberQuotes(map) {
    if (!map || !map.size) return;
    map.forEach((q, code) => quoteCache.map.set(code, q));
    quoteCache.at = Date.now();
  }

  function quotesAreFresh(maxAgeMs = QUOTE_TTL_MS) {
    return quoteCache.at > 0 && Date.now() - quoteCache.at < maxAgeMs && quoteCache.map.size > 0;
  }

  function fetchJsonp(url, timeoutMs = 14000, cbParam = "cb") {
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
      script.src = `${url}${joiner}${cbParam}=${cbName}`;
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

  function boardListUrl(host, bk, pn = 1, pz = 100) {
    const fields = "f12,f14,f2,f3,f8,f9,f10,f20,f21,f23,f115";
    return (
      host +
      "/api/qt/clist/get?pn=" +
      pn +
      "&pz=" +
      pz +
      "&po=1&np=1&fltt=2&invt=2&fid=f3&fs=" +
      encodeURIComponent("b:" + bk) +
      "&fields=" +
      fields
    );
  }

  const ULIST_HOSTS = [
    "https://push2delay.eastmoney.com",
    "https://push2.eastmoney.com",
    "https://82.push2.eastmoney.com",
  ];

  function ulistUrl(host, secids) {
    const fields = "f12,f14,f2,f3,f8,f9,f10,f20,f21,f23,f115";
    return (
      host +
      "/api/qt/ulist.np/get?fltt=2&invt=2&fields=" +
      fields +
      "&secids=" +
      encodeURIComponent(secids.join(","))
    );
  }

  function toMarketSymbol(code) {
    if (/^[6]\d{5}$/.test(code)) return "sh" + code;
    if (/^(00|30)\d{4}$/.test(code)) return "sz" + code;
    return null;
  }

  function loadScript(url, charset, timeoutMs = QUOTE_SCRIPT_TIMEOUT_MS) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      if (charset) script.charset = charset;
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error("脚本超时"));
      }, timeoutMs);
      function cleanup() {
        clearTimeout(timer);
        if (script.parentNode) script.parentNode.removeChild(script);
      }
      script.onload = () => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve();
      };
      script.onerror = () => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error("脚本加载失败"));
      };
      script.src = url;
      document.head.appendChild(script);
    });
  }

  function withBudget(promise, ms, fallback) {
    let timer = null;
    return Promise.race([
      Promise.resolve(promise).finally(() => {
        if (timer) clearTimeout(timer);
      }),
      new Promise((resolve) => {
        timer = setTimeout(() => resolve(fallback), ms);
      }),
    ]);
  }

  function quoteUrl(secid) {
    return (
      "https://push2delay.eastmoney.com/api/qt/stock/get?secid=" +
      secid +
      "&fields=f43,f57,f58,f170,f162,f167,f116,f117"
    );
  }

  function parseListRow(row, sectorId, tip) {
    const code = String(row.f12 || "");
    const name = String(row.f14 || "");
    if (!/^\d{6}$/.test(code) || !isCleanName(name)) return null;
    if (!/^(60|00|30|68)\d{4}$/.test(code)) return null;
    return {
      code,
      name,
      tip: tip || "",
      sectorId,
      isCore: false,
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

  async function fetchBoardRows(bk) {
    const pz = 100;
    const all = [];
    let total = null;
    for (let pn = 1; pn <= 20; pn++) {
      let page = null;
      let pageTotal = null;
      for (const host of CLIST_HOSTS) {
        try {
          const data = await fetchJsonp(boardListUrl(host, bk, pn, pz), 12000);
          const diff = data?.data?.diff;
          pageTotal = num(data?.data?.total) || null;
          if (Array.isArray(diff)) {
            page = diff;
            break;
          }
        } catch (_) {
          /* try next host */
        }
      }
      if (!page || !page.length) break;
      all.push(...page);
      if (total == null && pageTotal) total = pageTotal;
      if (page.length < pz) break;
      if (total != null && all.length >= total) break;
    }
    return all;
  }

  async function loadBakedConstituents() {
    if (bakedConstituents) return bakedConstituents;
    try {
      const res = await fetch(CONSTITUENTS_URL, { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      bakedConstituents = data?.sectors || {};
    } catch (_) {
      bakedConstituents = {};
    }
    return bakedConstituents;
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

  async function fetchEastmoneyUlistChunk(secids) {
    for (const host of ULIST_HOSTS) {
      try {
        const data = await fetchJsonp(ulistUrl(host, secids), 7000);
        const diff = data?.data?.diff;
        if (Array.isArray(diff) && diff.length) return diff;
      } catch (_) {
        /* next host */
      }
    }
    return [];
  }

  function chunkList(list, size) {
    const out = [];
    for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
    return out;
  }

  async function fetchTencentQuotes(
    codes,
    onProgress,
    scriptTimeoutMs = QUOTE_SCRIPT_TIMEOUT_MS,
    targetMap
  ) {
    const out = targetMap || new Map();
    const syms = codes.map(toMarketSymbol).filter(Boolean);
    const chunks = chunkList(syms, QUOTE_CHUNK);
    let finished = 0;
    await mapPool(chunks, QUOTE_CONCURRENCY, async (chunk) => {
      try {
        await loadScript("https://qt.gtimg.cn/q=" + chunk.join(","), null, scriptTimeoutMs);
        chunk.forEach((sym) => {
          const raw = window["v_" + sym];
          if (!raw || typeof raw !== "string") return;
          const p = raw.split("~");
          const code = p[2] || sym.slice(2);
          const name = p[1] || code;
          const price = num(p[3]);
          const prev = num(p[4]);
          const changePct = prev ? ((price - prev) / prev) * 100 : num(p[32]);
          const volumeRatio = num(p[49]);
          const mcap = num(p[45]) * 1e8; // 亿
          if (!/^\d{6}$/.test(code)) return;
          out.set(code, {
            code,
            name,
            price,
            changePct,
            turnover: num(p[38]),
            peDynamic: num(p[39]),
            volumeRatio,
            mcap,
            floatMcap: num(p[44]) * 1e8,
            pb: num(p[46]),
            peTtm: num(p[39]),
          });
        });
      } catch (_) {
        /* chunk optional */
      }
      finished += 1;
      if (onProgress) onProgress(finished, chunks.length, out.size);
    });
    return out;
  }

  async function fetchSinaQuotes(
    codes,
    onProgress,
    scriptTimeoutMs = QUOTE_SCRIPT_TIMEOUT_MS,
    targetMap
  ) {
    const out = targetMap || new Map();
    const before = out.size;
    const syms = codes.map(toMarketSymbol).filter(Boolean);
    const chunks = chunkList(syms, QUOTE_CHUNK);
    let finished = 0;
    await mapPool(chunks, QUOTE_CONCURRENCY, async (chunk) => {
      try {
        await loadScript("https://hq.sinajs.cn/list=" + chunk.join(","), "gbk", scriptTimeoutMs);
        chunk.forEach((sym) => {
          const raw = window["hq_str_" + sym];
          if (!raw || typeof raw !== "string") return;
          const p = raw.split(",");
          const code = sym.slice(2);
          const name = p[0] || code;
          const prev = num(p[2]);
          const price = num(p[3]) || prev;
          const changePct = prev ? ((price - prev) / prev) * 100 : 0;
          if (out.has(code) && out.get(code).price > 0) return;
          out.set(code, {
            code,
            name,
            price,
            changePct,
            turnover: 0,
            peDynamic: 0,
            volumeRatio: 0,
            mcap: 0,
            floatMcap: 0,
            pb: 0,
            peTtm: 0,
          });
        });
      } catch (_) {
        /* chunk optional */
      }
      finished += 1;
      if (onProgress) onProgress(finished, chunks.length, out.size - before);
    });
    return out;
  }

  async function fetchEastmoneyQuotesParallel(codes, onProgress, targetMap) {
    const out = targetMap || new Map();
    const before = out.size;
    const secids = codes.map(toSecId).filter(Boolean);
    const chunks = chunkList(secids, 40);
    let finished = 0;
    await mapPool(chunks, Math.min(4, QUOTE_CONCURRENCY), async (chunk) => {
      try {
        const diff = await fetchEastmoneyUlistChunk(chunk);
        diff.forEach((row) => {
          const parsed = parseUlistRow(row);
          if (!parsed) return;
          if (out.has(parsed.code) && out.get(parsed.code).price > 0) return;
          out.set(parsed.code, parsed);
        });
      } catch (_) {
        /* continue */
      }
      finished += 1;
      if (onProgress) onProgress(finished, chunks.length, out.size - before);
    });
    return out;
  }

  function quotesEnough(got, need) {
    if (need <= 0) return true;
    return got >= Math.min(need, Math.max(200, Math.ceil(need * QUOTE_ENOUGH_RATIO)));
  }

  // 腾讯优先；够量或超时就停，半成品也留下，绝不无限等
  async function fetchUlistByCodes(codes, onProgress, opts = {}) {
    const unique = Array.from(new Set(codes.filter((c) => /^\d{6}$/.test(c))));
    const out = new Map();
    const budgetMs = opts.budgetMs ?? QUOTE_BUDGET_MS;
    const started = Date.now();
    const remain = () => Math.max(0, budgetMs - (Date.now() - started));
    const report = (phase, done, total) => {
      if (onProgress) {
        onProgress({
          phase,
          done,
          total,
          got: out.size,
          need: unique.length,
          remainMs: remain(),
        });
      }
    };

    if (!unique.length) return out;

    await withBudget(
      fetchTencentQuotes(
        unique,
        (done, total) => report("tencent", done, total),
        QUOTE_SCRIPT_TIMEOUT_MS,
        out
      ),
      Math.min(budgetMs, Math.max(7000, budgetMs - 3000)),
      "timeout"
    );

    if (quotesEnough(out.size, unique.length) || remain() < 2500) {
      rememberQuotes(out);
      return out;
    }

    const missing = unique.filter((c) => !out.has(c) || !(out.get(c).price > 0));
    if (missing.length) {
      await withBudget(
        fetchSinaQuotes(
          missing,
          (done, total) => report("sina", done, total),
          Math.min(QUOTE_SCRIPT_TIMEOUT_MS, Math.max(1800, remain() - 400)),
          out
        ),
        remain(),
        "timeout"
      );
    }

    if (quotesEnough(out.size, unique.length) || remain() < 2000) {
      rememberQuotes(out);
      return out;
    }

    const still = unique.filter((c) => !out.has(c) || !(out.get(c).price > 0));
    if (still.length && remain() > 1500) {
      await withBudget(
        fetchEastmoneyQuotesParallel(still, (done, total) => report("eastmoney", done, total), out),
        remain(),
        "timeout"
      );
    }

    rememberQuotes(out);
    return out;
  }

  // 全成分池：挡无行情 / 极端涨跌；市值门槛对全员一视同仁
  function passesShort(s) {
    if (!s.price || s.price <= 0) return false;
    if (Math.abs(s.changePct) > 11) return false;
    if (s.mcap > 0 && s.mcap < 3e9) return false;
    return true;
  }

  function passesMid(s) {
    if (!s.price || s.price <= 0) return false;
    if (Math.abs(s.changePct) > 11) return false;
    if (s.mcap > 0 && s.mcap < 6e9) return false;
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
      bonus += 14;
      signals.push("行情逻辑·新钱升");
    } else if (w === "select") {
      bonus += 8;
      signals.push("行情逻辑·精选");
    } else if (w === "wait") {
      bonus -= 8;
      signals.push("行情逻辑·等二次（降追高分）");
    } else {
      bonus -= 2;
      signals.push("行情逻辑·观察");
    }
    return { bonus, note: signals.join(" · ") };
  }

  function engineVerdict(score) {
    if (score >= 62) return "yes";
    if (score >= 42) return "wait";
    return "no";
  }

  function engineLabel(verdict) {
    if (verdict === "yes") return "偏多";
    if (verdict === "wait") return "等待";
    return "暂不";
  }

  function scoreTripleEnginesFromQuote(quote) {
    // 日 K 全挂时的降级：用现价涨跌/量比给可区分粗分，绝不强推「建议关注」
    const px = quote?.price || 0;
    const changePct = quote?.changePct || 0;
    const volRatio = quote?.volumeRatio || 0;
    if (!px) {
      return {
        ma: { score: 35, verdict: "wait", label: "等待", note: "无行情" },
        volume: { score: 35, verdict: "wait", label: "等待", note: "无行情" },
        wuge: { score: 35, verdict: "wait", label: "等待", note: "无行情" },
        aligned: false,
        recommend: false,
        degraded: true,
        avg: 35,
      };
    }
    let maScore = 48;
    if (changePct >= 0.5 && changePct <= 3.5) maScore += 12;
    else if (changePct > 3.5 && changePct <= 6) maScore += 4;
    else if (changePct < -3) maScore -= 10;
    else if (changePct < 0) maScore += 4;
    maScore = Math.max(0, Math.min(100, Math.round(maScore)));

    let volScore = 46;
    if (volRatio >= 0.8 && volRatio <= 1.8) volScore += 14;
    else if (volRatio > 1.8 && volRatio <= 2.6) volScore += 6;
    else if (volRatio > 3) volScore -= 10;
    else if (volRatio > 0 && volRatio < 0.7) volScore += 4;
    if (changePct < 0 && volRatio > 0 && volRatio < 1) volScore += 8;
    if (changePct > 3 && volRatio < 0.8) volScore -= 8;
    volScore = Math.max(0, Math.min(100, Math.round(volScore)));

    let wugeScore = 46;
    if (changePct >= 0 && changePct <= 2.5 && volRatio >= 0.9 && volRatio <= 2.2) wugeScore += 12;
    else if (changePct > 4 && volRatio >= 2) wugeScore -= 8;
    else if (changePct < -4 && volRatio >= 1.5) wugeScore -= 12;
    else wugeScore += 4;
    wugeScore = Math.max(0, Math.min(100, Math.round(wugeScore)));

    const maV = engineVerdict(maScore);
    const volV = engineVerdict(volScore);
    const wuV = engineVerdict(wugeScore);
    return {
      ma: { score: maScore, verdict: maV, label: engineLabel(maV), note: "粗分·无日K" },
      volume: { score: volScore, verdict: volV, label: engineLabel(volV), note: "粗分·无日K" },
      wuge: { score: wugeScore, verdict: wuV, label: engineLabel(wuV), note: "粗分·无日K" },
      aligned: false,
      recommend: false,
      degraded: true,
      avg: Math.round((maScore + volScore + wugeScore) / 3),
    };
  }

  function scoreTripleEngines(klines, quote) {
    const px = quote?.price || klines[klines.length - 1]?.close || 0;
    if (!klines || klines.length < 30) {
      return scoreTripleEnginesFromQuote(quote || { price: px });
    }
    if (!px) {
      return scoreTripleEnginesFromQuote(quote);
    }
    const closes = klines.map((k) => k.close);
    const highs = klines.map((k) => k.high);
    const lows = klines.map((k) => k.low);
    const vols = klines.map((k) => k.volume || 0);
    const ma20 = sma(closes, 20);
    const ma99 = sma(closes, 99);
    const ma128 = sma(closes, 128);
    const ma225 = sma(closes, Math.min(225, closes.length));
    const avgVol10 =
      vols.slice(-10).reduce((a, b) => a + b, 0) / Math.min(10, vols.length) || 1;
    const lastVol = vols[vols.length - 1] || 0;
    const prev = closes[closes.length - 2] || px;
    const changePct = quote?.changePct ?? ((px - prev) / Math.max(prev, 0.01)) * 100;
    const volRatio = quote?.volumeRatio || lastVol / avgVol10;
    const win = Math.min(20, highs.length);
    const prev20High = Math.max(...highs.slice(-win));
    const prev20Low = Math.min(...lows.slice(-win));
    const last3 = klines.slice(-3);
    const downDays = last3.filter((k) => k.close < k.open).length;
    const reclaim =
      last3.length >= 2 &&
      last3[last3.length - 1].close > last3[last3.length - 2].high * 0.995;

    let maScore = 40;
    if (ma20 != null && px >= ma20 * 0.985) maScore += 12;
    if (ma99 != null && px >= ma99 * 0.97) maScore += 10;
    if (ma20 != null && ma99 != null && ma20 >= ma99 * 0.98) maScore += 8;
    if (ma128 != null && px < ma128 * 0.94) maScore -= 12;
    if (ma225 != null && px < ma225 * 0.92) maScore -= 10;
    const nearSupport =
      (ma20 != null && Math.abs(px - ma20) / px <= 0.02) ||
      (ma99 != null && Math.abs(px - ma99) / px <= 0.025) ||
      (prev20Low > 0 && Math.abs(px - prev20Low) / px <= 0.03);
    if (nearSupport && changePct <= 2) maScore += 10;
    if (changePct <= -6) maScore -= 10;
    maScore = Math.max(0, Math.min(100, Math.round(maScore)));

    let volScore = 42;
    if (volRatio >= 0.7 && volRatio <= 1.8) volScore += 16;
    else if (volRatio > 1.8 && volRatio <= 2.5) volScore += 6;
    else if (volRatio > 2.8) volScore -= 12;
    if (changePct < 0 && volRatio < 0.9) volScore += 12; // 缩量回调
    if (changePct > 3 && volRatio < 0.8) volScore -= 10; // 缩量冲高
    if (changePct > 0 && volRatio >= 1.0 && volRatio <= 2.2) volScore += 8;
    if (lastVol > avgVol10 * 3 && Math.abs(changePct) < 1) volScore -= 14; // 巨量滞涨
    volScore = Math.max(0, Math.min(100, Math.round(volScore)));

    let wugeScore = 40;
    if (downDays <= 1) wugeScore += 10;
    if (reclaim) wugeScore += 14;
    if (px >= prev20Low * 1.01) wugeScore += 8;
    if (px <= prev20High * 1.01 && px >= prev20High * 0.96) wugeScore += 6; // 平台附近试盘
    const rangePct = (prev20High - prev20Low) / Math.max(px, 0.01);
    if (rangePct > 0 && rangePct < 0.18) wugeScore += 8;
    if (changePct <= -5 && volRatio >= 1.5) wugeScore -= 16; // 放量砸
    if (last3.some((k) => (k.open - k.close) / Math.max(k.open, 0.01) >= 0.05)) wugeScore -= 10;
    wugeScore = Math.max(0, Math.min(100, Math.round(wugeScore)));

    const maV = engineVerdict(maScore);
    const volV = engineVerdict(volScore);
    const wuV = engineVerdict(wugeScore);
    const aligned = maV === "yes" && volV === "yes" && wuV === "yes";
    const softAligned =
      [maV, volV, wuV].filter((v) => v === "yes").length >= 2 &&
      ![maV, volV, wuV].includes("no");
    return {
      ma: { score: maScore, verdict: maV, label: engineLabel(maV), note: "均线结构" },
      volume: { score: volScore, verdict: volV, label: engineLabel(volV), note: "量能结构" },
      wuge: { score: wugeScore, verdict: wuV, label: engineLabel(wuV), note: "试盘结构" },
      aligned,
      recommend: aligned || softAligned,
      avg: Math.round((maScore + volScore + wugeScore) / 3),
    };
  }

  function roundPrice(v) {
    if (v == null || Number.isNaN(v)) return null;
    if (v >= 10) return Math.round(v * 100) / 100;
    return Math.round(v * 1000) / 1000;
  }

  function pctPrice(v) {
    const r = roundPrice(v);
    return r == null ? "--" : String(r);
  }

  function sma(closes, n) {
    if (!closes || closes.length < n) return null;
    let sum = 0;
    for (let i = closes.length - n; i < closes.length; i++) sum += closes[i];
    return sum / n;
  }

  async function fetchCorsJson(url, timeoutMs = KLINE_ATTEMPT_MS) {
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = setTimeout(() => {
      try {
        ctrl?.abort();
      } catch (_) {
        /* ignore */
      }
    }, timeoutMs);
    try {
      const res = await fetch(url, { mode: "cors", signal: ctrl?.signal });
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function firstKlineSuccess(tasks) {
    if (!tasks.length) return Promise.resolve([]);
    return new Promise((resolve) => {
      let pending = tasks.length;
      let done = false;
      tasks.forEach((task) => {
        Promise.resolve()
          .then(task)
          .then((bars) => {
            if (done) return;
            if (bars && bars.length >= 30) {
              done = true;
              resolve(bars);
            } else if (--pending === 0) {
              resolve([]);
            }
          })
          .catch(() => {
            if (!done && --pending === 0) resolve([]);
          });
      });
    });
  }

  async function fetchDayKlinesEastmoney(secid) {
    const url =
      "https://push2his.eastmoney.com/api/qt/stock/kline/get?secid=" +
      encodeURIComponent(secid) +
      "&ut=fa5fd1943c7b386f172d6893dbfba10b&fields1=f1,f2,f3,f4,f5,f6&fields2=f51,f52,f53,f54,f55,f56,f57&klt=101&fqt=1&end=20500101&lmt=260";
    const data = await fetchJsonp(url, KLINE_ATTEMPT_MS);
    const rows = data?.data?.klines;
    if (!Array.isArray(rows) || !rows.length) throw new Error("东财K线空");
    return rows.map((line) => {
      const p = String(line).split(",");
      return {
        open: parseFloat(p[1]),
        close: parseFloat(p[2]),
        high: parseFloat(p[3]),
        low: parseFloat(p[4]),
        volume: parseFloat(p[5] || 0),
      };
    });
  }

  async function fetchDayKlinesTencent(symbol) {
    // web.ifzq 常 501/CORS 失败；只走 proxy.finance.qq.com
    const data = await fetchCorsJson(
      "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/fqkline/get?param=" +
        symbol +
        ",day,,,180,qfq",
      KLINE_ATTEMPT_MS
    );
    const node = data?.data?.[symbol];
    const rows = node?.qfqday || node?.day || [];
    if (!Array.isArray(rows) || !rows.length) throw new Error("腾讯K线空");
    return rows.map((r) => ({
      open: parseFloat(r[1]),
      close: parseFloat(r[2]),
      high: parseFloat(r[3]),
      low: parseFloat(r[4]),
      volume: parseFloat(r[5] || 0),
    }));
  }

  async function fetchDayKlinesSohu(code) {
    const end = new Date();
    const start = new Date(end.getTime() - 400 * 86400000);
    const fmt = (d) => {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${y}${m}${day}`;
    };
    const url =
      "https://q.stock.sohu.com/hisHq?code=cn_" +
      encodeURIComponent(code) +
      "&start=" +
      fmt(start) +
      "&end=" +
      fmt(end) +
      "&stat=1&order=A&period=d&rt=jsonp";
    const data = await fetchJsonp(url, KLINE_ATTEMPT_MS, "callback");
    const block = Array.isArray(data) ? data[0] : null;
    const rows = block?.hq;
    if (!Array.isArray(rows) || !rows.length) throw new Error("搜狐K线空");
    return rows.map((r) => ({
      open: parseFloat(r[1]),
      close: parseFloat(r[2]),
      low: parseFloat(r[5]),
      high: parseFloat(r[6]),
      volume: parseFloat(r[7] || 0),
    }));
  }

  async function fetchDayKlinesBoard(code) {
    const cached = klineCache.get(code);
    if (cached && Date.now() - cached.at < KLINE_TTL_MS && cached.bars?.length >= 30) {
      return cached.bars;
    }
    const secid = toSecId(code);
    const symbol = toMarketSymbol(code);
    // 并行竞速：腾讯 proxy + 东财 + 搜狐，谁先够 30 根用谁
    const tasks = [];
    if (symbol) tasks.push(() => fetchDayKlinesTencent(symbol));
    if (secid) tasks.push(() => fetchDayKlinesEastmoney(secid));
    if (/^\d{6}$/.test(code)) tasks.push(() => fetchDayKlinesSohu(code));
    const bars = await firstKlineSuccess(tasks);
    if (bars && bars.length >= 30) {
      klineCache.set(code, { at: Date.now(), bars });
      return bars;
    }
    return cached?.bars || [];
  }

  function enrichRowWithEngines(row, klines) {
    const targets = buildBoardPriceTargets(klines, row.price);
    const engines = scoreTripleEngines(klines, row);
    const sector = SECTORS.find((s) => s.id === row.sectorId);
    const gate = sector?.moneyWeight || "watch";
    // 降级粗分绝不给「建议关注」
    const recommend =
      !engines.degraded && engines.recommend && (gate === "elevate" || gate === "select");
    const watchOnly =
      !engines.degraded && engines.recommend && (gate === "wait" || gate === "watch");
    return {
      ...row,
      targets,
      engines,
      recommend,
      watchOnly,
      tripleAvg: engines.avg,
      klineDegraded: !!engines.degraded,
    };
  }

  function sortEngineRows(rows) {
    return rows.slice().sort((a, b) => {
      const ra = a.recommend ? 0 : a.watchOnly ? 1 : 2;
      const rb = b.recommend ? 0 : b.watchOnly ? 1 : 2;
      if (ra !== rb) return ra - rb;
      if ((b.tripleAvg || 0) !== (a.tripleAvg || 0)) return (b.tripleAvg || 0) - (a.tripleAvg || 0);
      return (b.score || 0) - (a.score || 0);
    });
  }

  function buildBoardPriceTargets(klines, price) {
    const px = price > 0 ? price : klines[klines.length - 1]?.close || 0;
    if (!px || !klines.length) {
      return {
        buyText: pctPrice(px * 0.99),
        sellText: pctPrice(px * 1.02),
        stopText: pctPrice(px * 0.985),
        takeProfitText: pctPrice(px * 1.05),
        buyNote: "K 线不足，价格仅作粗略参考。",
        sellNote: "K 线不足，价格仅作粗略参考。",
        stopNote: "放量跌破止损参考且收不回，当笔逻辑失效。",
        takeProfitNote: "靠近上方粗略止盈带可分批减。",
      };
    }
    const closes = klines.map((k) => k.close);
    const highs = klines.map((k) => k.high);
    const lows = klines.map((k) => k.low);
    const ma20 = sma(closes, 20);
    const ma99 = sma(closes, 99);
    const ma128 = sma(closes, 128);
    const ma225 = sma(closes, 225);
    const win = Math.min(20, highs.length);
    const prev20High = Math.max(...highs.slice(-win));
    const prev20Low = Math.min(...lows.slice(-win));

    const supports = [
      { name: "MA20", v: ma20 },
      { name: "MA99", v: ma99 },
      { name: "MA128", v: ma128 },
      { name: "MA225", v: ma225 },
      { name: "近20日低", v: prev20Low },
    ]
      .filter((x) => x.v != null && x.v <= px * 1.002)
      .sort((a, b) => b.v - a.v);
    const pressures = [
      { name: "前高/平台", v: prev20High },
      { name: "MA99", v: ma99 },
      { name: "MA128", v: ma128 },
      { name: "MA225", v: ma225 },
      { name: "MA20", v: ma20 },
    ]
      .filter((x) => x.v != null && x.v >= px * 0.998)
      .sort((a, b) => a.v - b.v);

    const buyAnchor = supports[0] || { name: "现价回踩", v: px * 0.99 };
    const sellAnchor = pressures[0] || { name: "现价上方", v: px * 1.02 };
    const buyCore = buyAnchor.v;
    const sellCore = sellAnchor.v;
    const buyLow = roundPrice(Math.min(buyCore, px) * 0.995);
    const buyHigh = roundPrice(Math.min(Math.max(buyCore, buyCore * 1.005), px * 1.002));
    const sellLow = roundPrice(Math.max(sellCore * 0.995, px * 1.005));
    const sellHigh = roundPrice(sellCore * 1.008);
    const stop = roundPrice(buyCore * 0.985);
    const takeProfit = roundPrice(Math.max(sellCore * 1.02, px * 1.05));

    const buyText =
      buyLow != null && buyHigh != null
        ? buyLow === buyHigh
          ? pctPrice(buyLow)
          : pctPrice(buyLow) + " – " + pctPrice(buyHigh)
        : "--";
    const sellText =
      sellLow != null && sellHigh != null
        ? sellLow === sellHigh
          ? pctPrice(sellLow)
          : pctPrice(sellLow) + " – " + pctPrice(sellHigh)
        : "--";

    return {
      buyText,
      sellText,
      stopText: stop != null ? pctPrice(stop) : "--",
      takeProfitText: takeProfit != null ? pctPrice(takeProfit) : "--",
      buyNote: "观察买入：参考 " + buyAnchor.name + " " + pctPrice(buyAnchor.v) + " 回踩/确认。",
      sellNote: "建议卖出：参考 " + sellAnchor.name + " " + pctPrice(sellAnchor.v) + " 分批减。",
      stopNote: "止损参考：放量跌破 " + (stop != null ? pctPrice(stop) : "支撑") + " 且收不回则失效。",
      takeProfitNote: "止盈参考：靠近 " + pctPrice(takeProfit) + " 一带可兑现，勿等极端顶。",
    };
  }

  async function attachPriceAndEngines(rows, onProgress) {
    const out = await mapPool(
      rows,
      KLINE_CONCURRENCY,
      async (row) => {
        const klines = await fetchDayKlinesBoard(row.code);
        return enrichRowWithEngines(row, klines);
      },
      onProgress
    );
    return sortEngineRows(out);
  }

  // 短/中期去重并行拉 K，再各自挂上三逻辑
  async function attachPriceAndEnginesPair(shortRows, midRows, onProgress) {
    const byCode = new Map();
    [...shortRows, ...midRows].forEach((r) => {
      if (!byCode.has(r.code)) byCode.set(r.code, r);
    });
    const unique = Array.from(byCode.values());
    const klineByCode = new Map();
    await mapPool(
      unique,
      KLINE_CONCURRENCY,
      async (row) => {
        const bars = await fetchDayKlinesBoard(row.code);
        klineByCode.set(row.code, bars);
        return bars;
      },
      onProgress
    );
    return {
      short: sortEngineRows(shortRows.map((r) => enrichRowWithEngines(r, klineByCode.get(r.code) || []))),
      mid: sortEngineRows(midRows.map((r) => enrichRowWithEngines(r, klineByCode.get(r.code) || []))),
    };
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
      '<p class="muted-note">排序按 Miranda 当下行情逻辑（阶段权重 + 画像分 + 三逻辑）。观察分 ≠ 胜率。</p>' +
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
    loadingSectors: false,
    autoScannedOnce: false,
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

  function stockListItemHtml(s, sector) {
    const chg = (s.changePct >= 0 ? "+" : "") + s.changePct.toFixed(2) + "%";
    const cls = s.changePct >= 0 ? "up" : "down";
    const tag = '<em class="expand-tag">成分</em>';
    return (
      '<li class="sector-stock">' +
      '<a class="sector-stock-link" href="' +
      deskHrefFor(s, sector) +
      '">' +
      "<div><strong>" +
      escapeHtml(s.name) +
      "</strong> " +
      tag +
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
  }

  function renderSectorCards() {
    if (!els.sectorBoard) return;
    els.sectorBoard.innerHTML = sortedSectorsForDisplay()
      .map((sector) => {
        const pool = state.sectorPools[sector.id] || [];
        const cores = pool.filter((s) => s.isCore);
        const expands = pool
          .filter((s) => !s.isCore)
          .slice()
          .sort((a, b) => b.changePct - a.changePct);
        const shownExpand = expands.slice(0, SECTOR_CARD_EXPAND_SHOW);
        const w = sector.moneyWeight || "watch";
        const wLabel = WEIGHT_LABEL[w] || w;
        let body = "";
        if (!pool.length) {
          body = '<li class="empty-picks">尚未加载，点击上方「加载板块成分」。</li>';
        } else {
          body =
            cores.map((s) => stockListItemHtml(s, sector)).join("") +
            shownExpand.map((s) => stockListItemHtml(s, sector)).join("");
          if (expands.length > shownExpand.length) {
            body +=
              '<li class="sector-more muted">另有成分 ' +
              (expands.length - shownExpand.length) +
              " 只已入筛选池（卡片仅展示涨幅前列）</li>";
          }
        }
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

  function stockFromQuote(code, quote, sectorId, tip, isCore) {
    if (quote && isCleanName(quote.name)) {
      return {
        ...quote,
        tip: tip || "",
        sectorId,
        isCore: !!isCore,
        peTtm: quote.peTtm || quote.peDynamic || 0,
      };
    }
    return {
      code,
      name: (quote && quote.name) || code,
      tip: tip || "",
      sectorId,
      isCore: !!isCore,
      price: 0,
      changePct: 0,
      turnover: 0,
      peDynamic: 0,
      volumeRatio: 0,
      mcap: 0,
      floatMcap: 0,
      pb: 0,
      peTtm: 0,
    };
  }

  function buildSectorPoolFromQuotes(sector, bakedCodes, quoteMap) {
    const cores = sector.core || [];
    const byCode = new Map();
    for (const item of cores) {
      byCode.set(
        item.code,
        stockFromQuote(item.code, quoteMap.get(item.code), sector.id, item.tip || "", true)
      );
    }
    for (const code of bakedCodes || []) {
      if (byCode.has(code)) continue;
      const quote = quoteMap.get(code);
      if (quote && !isCleanName(quote.name)) continue;
      byCode.set(code, stockFromQuote(code, quote, sector.id, "", false));
    }
    return Array.from(byCode.values()).sort((a, b) => {
      if (a.isCore !== b.isCore) return a.isCore ? -1 : 1;
      return b.changePct - a.changePct;
    });
  }

  async function loadAllSectors() {
    if (!els.loadSectorsBtn) return;
    if (state.loadingSectors) return;
    state.loadingSectors = true;
    state.autoScannedOnce = false;
    els.loadSectorsBtn.disabled = true;
    if (els.sectorStatus) els.sectorStatus.textContent = "正在加载板块全成分（行情逻辑池）…";
    if (els.scanMeta) els.scanMeta.textContent = "板块池加载中…";
    try {
      const baked = await loadBakedConstituents();
      const codeSet = new Set();
      SECTORS.forEach((sector) => {
        (sector.core || []).forEach((c) => codeSet.add(c.code));
        (baked[sector.id] || []).forEach((c) => codeSet.add(c));
      });
      const allCodes = Array.from(codeSet);
      if (els.sectorStatus) {
        els.sectorStatus.textContent =
          "成分 " + allCodes.length + " 只，并行拉行情（最多约 " + Math.round(QUOTE_BUDGET_MS / 1000) + "s）…";
      }
      const quoteMap = await fetchUlistByCodes(allCodes, (p) => {
        if (!els.sectorStatus) return;
        const phase =
          p.phase === "tencent" ? "腾讯" : p.phase === "sina" ? "新浪" : "东财";
        const secLeft =
          p.remainMs != null ? " · 剩余≈" + Math.ceil(p.remainMs / 1000) + "s" : "";
        els.sectorStatus.textContent =
          "行情 " +
          phase +
          " " +
          p.done +
          "/" +
          p.total +
          " 批 · 已得 " +
          p.got +
          "/" +
          p.need +
          secLeft;
        if (els.scanMeta) {
          els.scanMeta.textContent = "加载中 " + p.got + "/" + p.need;
        }
      });

      for (let i = 0; i < SECTORS.length; i++) {
        const sector = SECTORS[i];
        if (els.sectorStatus) {
          els.sectorStatus.textContent = `组装 ${i + 1}/${SECTORS.length}：${sector.name}`;
        }
        let pool = buildSectorPoolFromQuotes(sector, baked[sector.id] || [], quoteMap);
        // 仅当本地成分缺失时，才尝试东财在线板块（常 502，不阻塞主路径）
        if (!(baked[sector.id] || []).length) {
          for (const bk of sector.boards || []) {
            try {
              const rows = await fetchBoardRows(bk);
              const byCode = new Map(pool.map((s) => [s.code, s]));
              for (const row of rows) {
                const parsed = parseListRow(row, sector.id, "");
                if (!parsed) continue;
                const existing = byCode.get(parsed.code);
                if (existing) {
                  byCode.set(parsed.code, {
                    ...existing,
                    ...parsed,
                    tip: existing.tip,
                    isCore: !!existing.isCore,
                    sectorId: sector.id,
                  });
                } else {
                  byCode.set(parsed.code, parsed);
                }
              }
              pool = Array.from(byCode.values()).sort((a, b) => {
                if (a.isCore !== b.isCore) return a.isCore ? -1 : 1;
                return b.changePct - a.changePct;
              });
            } catch (_) {
              /* optional */
            }
          }
        }
        state.sectorPools[sector.id] = pool;
        renderSectorCards();
      }
      const universeMap = new Map();
      Object.values(state.sectorPools).forEach((list) => {
        list.forEach((s) => {
          const prev = universeMap.get(s.code);
          if (!prev || (s.isCore && !prev.isCore)) universeMap.set(s.code, s);
        });
      });
      const ranked = Array.from(universeMap.values()).sort((a, b) => {
        const wa = WEIGHT_RANK[SECTORS.find((s) => s.id === a.sectorId)?.moneyWeight] ?? 9;
        const wb = WEIGHT_RANK[SECTORS.find((s) => s.id === b.sectorId)?.moneyWeight] ?? 9;
        if (wa !== wb) return wa - wb;
        const qa = a.price > 0 ? 1 : 0;
        const qb = b.price > 0 ? 1 : 0;
        if (qa !== qb) return qb - qa;
        return (b.mcap || 0) - (a.mcap || 0);
      });
      state.universe = ranked.slice(0, SCAN_POOL_CAP);
      const quoted = state.universe.filter((s) => s.price > 0).length;
      if (quoted < 30) {
        if (els.sectorStatus) {
          els.sectorStatus.textContent =
            "行情接口偏慢/受阻，仅得 " +
            quoted +
            " 只有价 · 可点「加载板块成分」重试，或换网络后再试";
        }
        if (els.scanMeta) {
          els.scanMeta.textContent = "有行情不足（" + quoted + "），建议重试";
        }
      } else {
        if (els.sectorStatus) {
          els.sectorStatus.textContent =
            "板块池就绪 · 去重 " +
            state.universe.length +
            " 只（有行情 " +
            quoted +
            "）· 可回上方看推荐";
        }
        if (els.scanMeta) {
          els.scanMeta.textContent = "筛选池 " + state.universe.length + " 只 · 自动筛选中…";
        }
        if (!state.autoScannedOnce) {
          state.autoScannedOnce = true;
          queueMicrotask(() => {
            if (typeof runPoolScan === "function") runPoolScan();
          });
        }
      }
    } catch (err) {
      if (els.sectorStatus) els.sectorStatus.textContent = "加载失败：" + (err?.message || String(err));
      if (els.scanMeta) els.scanMeta.textContent = "板块池加载失败，请重试";
    }
    state.loadingSectors = false;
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
        const t = r.targets;
        const e = r.engines;
        const badge = r.recommend
          ? '<em class="core-tag">建议关注</em>'
          : r.watchOnly
            ? '<em class="expand-tag">结构尚可·等二次</em>'
            : "";
        const enginesHtml = e
          ? '<ul class="board-engine-scores">' +
            '<li data-verdict="' +
            e.ma.verdict +
            '">均线 <strong>' +
            e.ma.score +
            "</strong> <span>" +
            e.ma.label +
            "</span></li>" +
            '<li data-verdict="' +
            e.volume.verdict +
            '">量能 <strong>' +
            e.volume.score +
            "</strong> <span>" +
            e.volume.label +
            "</span></li>" +
            '<li data-verdict="' +
            e.wuge.verdict +
            '">五哥 <strong>' +
            e.wuge.score +
            "</strong> <span>" +
            e.wuge.label +
            "</span></li>" +
            '<li class="board-engine-avg">综合 <strong>' +
            e.avg +
            "</strong></li>" +
            "</ul>" +
            (e.degraded || r.klineDegraded
              ? '<p class="muted-note">日 K 暂不可用，以上为行情粗分（不作建议关注）。</p>'
              : "")
          : '<p class="muted-note">三逻辑计算中…</p>';
        const targetsHtml = t
          ? '<p class="board-price-line">' +
            '<span data-kind="buy">买入 <strong>' +
            escapeHtml(t.buyText) +
            "</strong></span>" +
            '<span data-kind="sell">卖出 <strong>' +
            escapeHtml(t.sellText) +
            "</strong></span>" +
            '<span data-kind="stop">止损 <strong>' +
            escapeHtml(t.stopText) +
            "</strong></span>" +
            '<span data-kind="take">止盈 <strong>' +
            escapeHtml(t.takeProfitText) +
            "</strong></span>" +
            "</p>"
          : "";
        return (
          '<article class="pick-card board-rank-card">' +
          '<a class="board-rank-link" href="' +
          deskHref +
          '">' +
          '<div class="board-rank-body">' +
          '<div class="pick-top">' +
          "<div>" +
          '<p class="pick-code">' +
          (idx + 1) +
          ". " +
          escapeHtml(r.code) +
          " · " +
          escapeHtml(r.name) +
          " " +
          badge +
          "</p>" +
          '<h3 class="pick-title board-rank-title">' +
          escapeHtml(sector?.name || "板块池") +
          " · " +
          escapeHtml(WEIGHT_LABEL[sector?.moneyWeight] || "") +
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
          enginesHtml +
          targetsHtml +
          "</div>" +
          '<p class="sector-go">点进三逻辑台细看 →</p>' +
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
        const live = els.sectorStatus?.textContent || "";
        els.scanError.textContent = state.loadingSectors
          ? "板块池还在加载：" + live + "（约十几秒内会结束；也可回顶部看进度）"
          : "板块池还没好。请点上方「加载板块成分」重试；若一直停在拉行情，多半是行情接口被拦，可换网络/关代理后再试。";
      }
      const sectors = document.getElementById("sectors");
      if (sectors) sectors.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const quotedNow = state.universe.filter((s) => s.price > 0).length;
    if (quotedNow < 30) {
      if (els.scanError) {
        els.scanError.hidden = false;
        els.scanError.textContent =
          "有行情的股票太少（" + quotedNow + "），筛选结果会空。请先点「加载板块成分」重试。";
      }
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
      let fresh;
      if (quotesAreFresh()) {
        if (els.scanStatus) {
          els.scanStatus.textContent =
            "使用刚加载的行情（" + Math.round((Date.now() - quoteCache.at) / 1000) + "s 内）直接打分…";
        }
        fresh = new Map();
        codes.forEach((code) => {
          const q = quoteCache.map.get(code);
          if (q) fresh.set(code, q);
        });
      } else {
        fresh = await fetchUlistByCodes(codes, (p) => {
          if (!els.scanStatus) return;
          const phase =
            p.phase === "tencent" ? "腾讯" : p.phase === "sina" ? "新浪" : "东财";
          els.scanStatus.textContent =
            "刷新行情 " +
            phase +
            " " +
            p.done +
            "/" +
            p.total +
            " 批 · 已得 " +
            p.got +
            "/" +
            p.need;
        });
      }
      const refreshed = state.universe.map((item) => {
        const q = fresh.get(item.code);
        if (!q) return item;
        return {
          ...item,
          ...q,
          tip: item.tip,
          sectorId: item.sectorId,
          isCore: !!item.isCore,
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
        els.scanStatus.textContent = "画像完成，并行计算三逻辑分与价格带…";
      }
      const { short: shortWithPx, mid: midWithPx } = await attachPriceAndEnginesPair(
        shortRows,
        midRows,
        (done, total) => {
          if (!els.scanStatus) return;
          els.scanStatus.textContent =
            "三逻辑/价格带 " + done + "/" + total + "（并行）…";
        }
      );
      renderRankList(els.shortList, shortWithPx, "短期画像下暂无过线标的。");
      renderRankList(els.midList, midWithPx, "中期画像下暂无过线标的。");
      const shortRec = shortWithPx.filter((r) => r.recommend).length;
      const midRec = midWithPx.filter((r) => r.recommend).length;
      const degradedN =
        shortWithPx.filter((r) => r.klineDegraded).length +
        midWithPx.filter((r) => r.klineDegraded).length;

      if (els.scanStatus) {
        els.scanStatus.hidden = false;
        els.scanStatus.textContent =
          "筛选完成 · 短期 " +
          shortWithPx.length +
          "（建议关注 " +
          shortRec +
          "）· 中期 " +
          midWithPx.length +
          "（建议关注 " +
          midRec +
          "）· 已附三逻辑/价格带" +
          (degradedN
            ? " · 其中 " + degradedN + " 只日K失败改用行情粗分"
            : "");
      }
      if (els.scanMeta) {
        els.scanMeta.textContent =
          "池内 " +
          refreshed.length +
          " · 短期 " +
          shortWithPx.length +
          " · 中期 " +
          midWithPx.length +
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
