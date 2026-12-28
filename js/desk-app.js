(() => {
  const params = new URLSearchParams(window.location.search);
  const els = {
    title: document.getElementById("deskTitle"),
    lead: document.getElementById("deskLead"),
    input: document.getElementById("deskCodeInput"),
    loadBtn: document.getElementById("deskLoadBtn"),
    frameMa: document.getElementById("frameMa"),
    frameCoach: document.getElementById("frameCoach"),
    frameWuge: document.getElementById("frameWuge"),
    openMa: document.getElementById("deskOpenMa"),
    openCoach: document.getElementById("deskOpenCoach"),
    openWuge: document.getElementById("deskOpenWuge"),
    gate: document.getElementById("deskGate"),
    gateKicker: document.getElementById("deskGateKicker"),
    gateTitle: document.getElementById("deskGateTitle"),
    gateBody: document.getElementById("deskGateBody"),
    gateList: document.getElementById("deskGateList"),
  };

  const WEIGHT_LABEL = {
    elevate: "新钱升",
    select: "精选",
    wait: "等二次",
    watch: "观察",
  };

  const GATE_COPY = {
    elevate: "板块权重升：可相对积极，但仍须三栏同向；医药看首付款，不看总包。",
    select: "板块精选：只做笔记口径内的核心票，需量能确认后再加仓。",
    wait: "板块等二次：默认禁止突破追高；等缩量回踩 / 分歧转一致。",
    watch: "板块观察：不占主仓；有弹性再小仓试，先写止损。",
  };

  function cleanCode(raw) {
    const m = String(raw || "").match(/\d{6}/);
    return m ? m[0] : "";
  }

  function renderGate(gate, sector) {
    if (!els.gate) return;
    const w = GATE_COPY[gate] ? gate : "watch";
    els.gate.hidden = false;
    if (els.gateKicker) {
      els.gateKicker.textContent =
        "Buy Gate · " + (WEIGHT_LABEL[w] || w) + (sector ? " · " + sector : "");
    }
    if (els.gateTitle) els.gateTitle.textContent = "三引擎同向才加仓";
    if (els.gateBody) {
      els.gateBody.textContent =
        GATE_COPY[w] + " 当前阶段：成长杀估值 → 新钱默认回踩确认，不做放量追突破。";
    }
    if (els.gateList) {
      els.gateList.innerHTML = [
        "均线：不在空头加速段追；回踩有承接",
        "量能：过一条缩半 / 回踩剧本；禁止直接抄大阴",
        "五哥：试盘结构清楚，止损先写好",
        "任一引擎「暂不建议」→ 本票不加仓",
      ]
        .map((t) => "<li>" + t + "</li>")
        .join("");
    }
  }

  function loadDesk(code, name, gate, sector) {
    const c = cleanCode(code);
    if (!c) {
      if (els.lead) els.lead.textContent = "请输入六位股票代码后再打分。";
      return;
    }
    const label = name ? `${name}（${c}）` : c;
    if (els.title) els.title.textContent = label;
    if (els.lead) {
      els.lead.textContent =
        "下面三栏分别跑均线 / 量能 / 五哥，互不混用。先看上方买入门闩，再读三栏结论。";
    }
    if (els.input) els.input.value = c;
    renderGate(gate || params.get("gate") || "watch", sector || params.get("sector") || "");
    const q = encodeURIComponent(c);
    if (els.frameMa) els.frameMa.src = `./ma.html?code=${q}&embed=1#lab`;
    if (els.frameCoach) els.frameCoach.src = `./coach.html?code=${q}&embed=1#ask`;
    if (els.frameWuge) els.frameWuge.src = `./wuge.html?code=${q}&embed=1#ask`;
    if (els.openMa) els.openMa.href = `./ma.html?code=${q}#lab`;
    if (els.openCoach) els.openCoach.href = `./coach.html?code=${q}#ask`;
    if (els.openWuge) els.openWuge.href = `./wuge.html?code=${q}#ask`;
    const url = new URL(window.location.href);
    url.searchParams.set("code", c);
    if (name) url.searchParams.set("name", name);
    else url.searchParams.delete("name");
    const g = gate || params.get("gate");
    const sec = sector || params.get("sector");
    if (g) url.searchParams.set("gate", g);
    if (sec) url.searchParams.set("sector", sec);
    history.replaceState(null, "", url.pathname + url.search);
  }

  if (els.loadBtn) {
    els.loadBtn.addEventListener("click", () =>
      loadDesk(els.input?.value || "", "", params.get("gate") || "watch", params.get("sector") || "")
    );
  }
  if (els.input) {
    els.input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        loadDesk(els.input.value, "", params.get("gate") || "watch", params.get("sector") || "");
      }
    });
  }

  const bootCode = cleanCode(params.get("code"));
  const bootName = params.get("name") || "";
  const bootGate = params.get("gate") || "watch";
  const bootSector = params.get("sector") || "";
  if (bootCode) loadDesk(bootCode, bootName, bootGate, bootSector);
  else {
    renderGate("watch", "");
    if (els.lead) {
      els.lead.textContent = "从板块观察台点股票进来，或在上方输入代码后点「重新打分」。";
    }
  }
})();
