/* MOA · My Otaku Archive — local-first goods collection */
(() => {
  "use strict";

  const STORE_KEY = "moa:v1";
  const CATS = ["아크릴 스탠드", "캔뱃지", "누이/인형", "포토카드", "지류/기타"];
  const CAT_ART = { "아크릴 스탠드": "acrylic", "캔뱃지": "badge", "누이/인형": "plush", "포토카드": "photocard", "지류/기타": "paper" };
  const CAT_ICON = { "아크릴 스탠드": "square-user", "캔뱃지": "badge", "누이/인형": "smile", "포토카드": "id-card", "지류/기타": "layers" };
  const CONDITIONS = ["보관중", "전시중", "미개봉"];
  const VERIFY = {
    official: { label: "공식 확인", cls: "pill-lav", icon: "circle-check" },
    user: { label: "사용자 제공", cls: "pill-acorn", icon: "user-check" },
    unverified: { label: "미확인", cls: "pill-unverified", icon: "circle-question-mark" },
  };
  const PRIORITY = {
    high: { label: "높음", cls: "pill-solid", rank: 0 },
    medium: { label: "보통", cls: "pill-acorn", rank: 1 },
    low: { label: "낮음", cls: "pill-cream", rank: 2 },
  };

  /* ───────── sample data (from MOA.pen) ───────── */
  const sample = () => ({
    profile: { nickname: "도토리 수집가 다람", openedAt: "2025-04-02" },
    settings: { hidePriceDefault: false, offlineFirst: true, lastBackup: "2026-11-12 21:40" },
    products: [
      { id: "p1", work: "숲속의 작은 아카이브", character: "치즈", name: "도토리 숲의 다람쥐 아크릴 스탠드 Vol.1", category: "아크릴 스탠드", release: "2025-03", price: "¥1,650", store: "MOA 공식 온라인 스토어", url: "", verify: "official", checkedAt: "2025-03-15" },
      { id: "p2", work: "숲속의 작은 아카이브", character: "코코아", name: "가을 도토리 축제 홀로그램 캔뱃지 (전 8종)", category: "캔뱃지", release: "2025-09", price: "¥550", store: "애니메이트 온리샵", url: "", verify: "official", checkedAt: "2025-09-03" },
      { id: "p3", work: "별빛 수집가들", character: "루나", name: "폭신폭신 10cm 치비 다람쥐 누이구루미", category: "누이/인형", release: "2025-11", price: "24,000원", store: "팝업스토어 서울", url: "", verify: "official", checkedAt: "2025-11-02" },
      { id: "p4", work: "별빛 수집가들", character: "솔라", name: "극장판 2주차 관람 특전 홀로그램 포토카드", category: "포토카드", release: "2026-01", price: "무료 / 특전", store: "메가박스 단독 특전", url: "", verify: "user", checkedAt: "2026-01-12" },
      { id: "p5", work: "크로니클 오브 아크", character: "에린", name: "5주년 기념 일러스트 설정자료집 & 클리어파일 세트", category: "지류/기타", release: "2026-05", price: "¥3,800", store: "코토부키야 온라인", url: "", verify: "unverified", checkedAt: "" },
      { id: "p6", work: "숲속의 작은 아카이브", character: "치즈", name: "라벤더 티타임 미니 아크릴 디오라마", category: "아크릴 스탠드", release: "2026-08", price: "¥2,200", store: "MOA 공식 온라인 스토어", url: "", verify: "official", checkedAt: "2026-07-20" },
    ],
    items: [
      { id: "c1", productId: "p4", work: "별빛 수집가들", character: "솔라", name: "극장판 2주차 관람 특전 홀로그램 포토카드", category: "포토카드", createdAt: "2026-11-28T20:10:00", units: [
        { price: 5000, date: "2026-01-10", store: "메가박스 코엑스", location: "포토카드 바인더 A", condition: "보관중", memo: "1주차 특전과 세트로 바인더에 보관" },
        { price: 5000, date: "2026-01-11", store: "메가박스 성수", location: "포토카드 바인더 A", condition: "보관중", memo: "" },
        { price: 5000, date: "2026-01-17", store: "메가박스 코엑스", location: "포토카드 바인더 A", condition: "보관중", memo: "홀로그램 각도 다른 버전" },
      ] },
      { id: "c2", productId: "p3", work: "별빛 수집가들", character: "루나", name: "폭신폭신 10cm 치비 다람쥐 누이구루미", category: "누이/인형", createdAt: "2026-11-20T18:30:00", units: [
        { price: 24000, date: "2025-11-22", store: "팝업스토어 서울 (성수)", location: "침대 머리맡 선반", condition: "전시중", memo: "오픈런 성공! 태그는 따로 보관" },
      ] },
      { id: "c3", productId: "p2", work: "숲속의 작은 아카이브", character: "코코아", name: "가을 도토리 축제 홀로그램 캔뱃지 (전 8종)", category: "캔뱃지", createdAt: "2026-09-20T12:00:00", units: [
        { price: 6500, date: "2025-09-14", store: "애니메이트 온리샵", location: "캔뱃지 파우치", condition: "보관중", memo: "랜덤 4개 중 코코아 2개" },
        { price: 6500, date: "2025-09-14", store: "애니메이트 온리샵", location: "캔뱃지 파우치", condition: "보관중", memo: "" },
        { price: 6500, date: "2025-09-14", store: "애니메이트 온리샵", location: "캔뱃지 파우치", condition: "보관중", memo: "" },
        { price: 6500, date: "2025-09-14", store: "애니메이트 온리샵", location: "캔뱃지 파우치", condition: "보관중", memo: "" },
      ] },
      { id: "c4", productId: "p1", work: "숲속의 작은 아카이브", character: "치즈", name: "도토리 숲의 다람쥐 아크릴 스탠드 Vol.1", category: "아크릴 스탠드", createdAt: "2025-05-18T21:00:00", units: [
        { price: 9800, date: "2025-04-02", store: "해외 직구 (공식몰)", location: "책상 위 유리 장식장", condition: "전시중", memo: "전시용 · 보호필름 제거 완료, 받침대 각인 선명!" },
        { price: 8700, date: "2025-05-18", store: "중고거래 (번개장터)", location: "도토리 보관함 1번", condition: "미개봉", memo: "영구 소장용 · 보호필름 미제거 상태로 보관 중" },
      ] },
    ],
    wishes: [
      { id: "w1", productId: "p6", work: "숲속의 작은 아카이브", character: "치즈", name: "라벤더 티타임 미니 아크릴 디오라마", category: "아크릴 스탠드", priority: "high", expected: 24000, release: "2026-08", store: "공식 온라인 스토어 / 대행", memo: "배경 아크릴이랑 다람쥐 파츠 디테일이 너무 귀여워서 필구!" },
      { id: "w2", productId: "p5", work: "크로니클 오브 아크", character: "에린", name: "5주년 기념 일러스트 설정자료집 & 클리어파일 세트", category: "지류/기타", priority: "medium", expected: 42000, release: "2026-05", store: "알라딘 / 국내 수입 서점", memo: "초판 한정 특전 포함 여부 확인 필요" },
      { id: "w3", productId: null, work: "숲속의 작은 아카이브", character: "코코아", name: "겨울 목도리 버전 치비 다람쥐 파우치 (예정)", category: "누이/인형", priority: "low", expected: 19000, release: "2026-12", store: "미정 (SNS 공지 대기)", memo: "아카이브 미등록 신작 굿즈 메모" },
    ],
    recentViewed: ["p1", "p6"],
  });

  /* Sample yearly report shown on the stats page (MOA.pen 통계 화면) */
  const REPORT = {
    months: [
      { y: 2025, m: 12, works: [1, 2, 0], spend: 54000 },
      { y: 2026, m: 1, works: [1, 8, 0], spend: 168000, event: "극장판 특전" },
      { y: 2026, m: 2, works: [2, 1, 1], spend: 76000 },
      { y: 2026, m: 3, works: [1, 0, 1], spend: 38000 },
      { y: 2026, m: 4, works: [3, 1, 1], spend: 92000 },
      { y: 2026, m: 5, works: [2, 1, 8], spend: 248000, event: "5주년 기념" },
      { y: 2026, m: 6, works: [2, 1, 0], spend: 61000 },
      { y: 2026, m: 7, works: [1, 0, 1], spend: 35000 },
      { y: 2026, m: 8, works: [7, 1, 0], spend: 182000, event: "여름 축제" },
      { y: 2026, m: 9, works: [3, 1, 0], spend: 74000 },
      { y: 2026, m: 10, works: [4, 1, 1], spend: 118000 },
      { y: 2026, m: 11, works: [3, 3, 1], spend: 138000 },
    ],
    works: [
      { name: "숲속의 작은 아카이브", fav: "치즈", color: "#9775F8" },
      { name: "별빛 수집가들", fav: "루나", color: "#D98B3A" },
      { name: "크로니클 오브 아크", fav: "에린", color: "#A0502E" },
    ],
    cats: [["캔뱃지", 22], ["아크릴 스탠드", 18], ["포토카드", 13], ["누이/인형", 7], ["지류/기타", 4]],
  };

  /* ───────── state ───────── */
  let db = load();
  const ui = {
    hidePrice: db.settings.hidePriceDefault,
    col: { q: "", work: "", character: "", sort: "recent", cat: "", view: "grid" },
    arc: { q: "", verify: "", cat: "" },
    stats: { period: "12m", metric: "qty", table: false, sort: { key: "idx", dir: 1 } },
  };

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        if (d && Array.isArray(d.items) && Array.isArray(d.products)) return { ...sample(), ...d };
      }
    } catch (e) { /* fall through to sample */ }
    return sample();
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(db)); } catch (e) { toast("브라우저 저장 공간이 부족해 저장하지 못했어요"); }
  }
  const uid = (p) => p + Math.random().toString(36).slice(2, 9);

  /* ───────── helpers ───────── */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (n) => Number(n || 0).toLocaleString("ko-KR");
  const won = (n) => (ui.hidePrice ? "••••원" : fmt(n) + "원");
  const ico = (name, cls = "") => `<i data-lucide="${name}" class="${cls}" aria-hidden="true"></i>`;
  const art = (cat) => `assets/${CAT_ART[cat] || "paper"}.svg`;
  const acorn = `<img src="assets/acorn.svg" alt="" />`;
  const qty = (it) => it.units.length;
  const total = (it) => it.units.reduce((s, u) => s + (Number(u.price) || 0), 0);
  const lastUnit = (it) => it.units[it.units.length - 1] || {};
  const workChar = (o) => [o.work, o.character].filter(Boolean).join(" · ") || "작품 정보 없음";
  const product = (id) => db.products.find((p) => p.id === id);
  const ownedQty = (pid) => db.items.filter((i) => i.productId === pid).reduce((s, i) => s + qty(i), 0);
  const wishOf = (pid) => db.wishes.find((w) => w.productId === pid);
  const nowMonth = () => new Date().toISOString().slice(0, 7);
  const today = () => new Date().toISOString().slice(0, 10);

  function icons() { if (window.lucide) window.lucide.createIcons({ attrs: { "aria-hidden": "true" } }); }

  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.innerHTML = `${acorn}<span>${esc(msg)}</span>`;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ───────── routing ───────── */
  const ROUTES = [
    { id: "collection", label: "내 컬렉션", en: "My Collection", icon: "package", count: () => db.items.length },
    { id: "archive", label: "굿즈 아카이브", en: "Goods Archive", icon: "archive", count: () => db.products.length },
    { id: "wishlist", label: "위시리스트", en: "Wishlist", icon: "heart", count: () => db.wishes.length },
    { id: "stats", label: "통계", en: "Insights", icon: "chart-column" },
    { id: "settings", label: "설정", en: "Settings & Backup", icon: "settings" },
  ];
  const route = () => {
    const r = location.hash.replace(/^#\/?/, "");
    return ROUTES.some((x) => x.id === r) ? r : "collection";
  };

  function renderShell() {
    const cur = route();
    $("#sidebar").innerHTML = `
      <div class="brand">
        <div class="mascot-tile"><img src="assets/squirrel.svg" alt="" /></div>
        <div class="brand-text">
          <div class="wordmark"><b>MOA</b><span class="squirrel-pill">Squirrel</span></div>
          <span class="brand-sub">My Otaku Archive</span>
        </div>
      </div>
      <div class="cta-wrap">
        <button class="btn btn-primary btn-lg shadow" data-act="register">${ico("plus")}굿즈 등록하기</button>
      </div>
      <nav class="nav" aria-label="주요 메뉴">
        <span class="nav-label">MENU</span>
        ${ROUTES.map((r) => `
          <a href="#/${r.id}" ${r.id === cur ? 'aria-current="page"' : ""}>
            <span class="left">${ico(r.icon)}<span class="labels"><b>${r.label}</b><small>${r.en}</small></span></span>
            ${r.count ? `<span class="count">${r.count()}</span>` : ""}
          </a>`).join("")}
      </nav>
      <div class="side-footer">
        <div class="philosophy">
          <div class="head">${acorn}Local-first 도토리 창고</div>
          <p>“A little squirrel who collects everything.” 정보가 부족해도 내 굿즈를 자유롭게 기록하세요.</p>
          <div class="status"><span class="dot"></span>${db.settings.offlineFirst ? "오프라인 저장 정상 · 자동 저장됨" : "자동 저장됨"}</div>
        </div>
      </div>`;
    $("#mobile-header").innerHTML = `
      <a class="b" href="#/collection" style="color:inherit;text-decoration:none">
        <span class="mascot-tile"><img src="assets/squirrel.svg" alt="" /></span>
        <span class="wordmark"><b>MOA</b></span>
      </a>
      <button class="btn btn-primary shadow" data-act="register" aria-label="굿즈 등록하기">${ico("plus")}</button>`;
    $("#tabbar").innerHTML = ROUTES.map((r) => `
      <a href="#/${r.id}" ${r.id === cur ? 'aria-current="page"' : ""}>${ico(r.icon)}<span>${r.id === "settings" ? "설정" : r.label}</span></a>`).join("");
  }

  function render(focus) {
    const cur = route();
    renderShell();
    const pages = { collection: pageCollection, archive: pageArchive, wishlist: pageWishlist, stats: pageStats, settings: pageSettings };
    $("#main").innerHTML = pages[cur]();
    document.title = `${ROUTES.find((r) => r.id === cur).label} · MOA`;
    icons();
    if (cur === "stats" && !ui.stats.table) mountChart();
    if (focus) {
      const el = $(focus);
      if (el) { el.focus(); if (el.setSelectionRange && el.value) el.setSelectionRange(el.value.length, el.value.length); }
    }
  }

  /* ───────── page: collection ───────── */
  function pageCollection() {
    const f = ui.col;
    const totalQty = db.items.reduce((s, i) => s + qty(i), 0);
    const spend = db.items.reduce((s, i) => s + total(i), 0);
    const works = [...new Set(db.items.map((i) => i.work).filter(Boolean))];
    const chars = [...new Set(db.items.filter((i) => !f.work || i.work === f.work).map((i) => i.character).filter(Boolean))];

    const recent = [...db.items].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    const cutoff = new Date(Date.now() - 14 * 864e5).toISOString();
    const recentAdded = recent.filter((i) => i.createdAt >= cutoff);
    const viewed = db.recentViewed.map(product).filter(Boolean);

    const q = f.q.trim().toLowerCase();
    let list = db.items.filter((i) =>
      (!f.cat || i.category === f.cat) && (!f.work || i.work === f.work) && (!f.character || i.character === f.character) &&
      (!q || [i.name, i.work, i.character, ...i.units.map((u) => u.location)].join(" ").toLowerCase().includes(q)));
    const sorters = {
      recent: (a, b) => b.createdAt.localeCompare(a.createdAt),
      name: (a, b) => a.name.localeCompare(b.name, "ko"),
      price: (a, b) => total(b) - total(a),
      qty: (a, b) => qty(b) - qty(a),
    };
    list.sort(sorters[f.sort]);
    const listQty = list.reduce((s, i) => s + qty(i), 0);

    return `
      <section class="panel" aria-labelledby="welcome-title">
        <div class="welcome-top">
          <div class="greeting">
            <div class="mascot-tile"><img src="assets/squirrel-wink.svg" alt="" /></div>
            <div class="greeting-text">
              <span class="nick-pill">${acorn}${esc(db.profile.nickname)}님의 도토리 보물창고</span>
              <h1 class="h-title" id="welcome-title">소중한 굿즈들이 차곡차곡 모여 있어요!</h1>
            </div>
          </div>
          <button class="btn toggle-price" data-act="toggle-price" aria-pressed="${ui.hidePrice}">
            ${ico(ui.hidePrice ? "eye" : "eye-off")}${ui.hidePrice ? "구매 금액 보이기" : "구매 금액 숨기기"}
          </button>
        </div>
        <div class="stats-row">
          ${stat("총 보유 수량", totalQty, "개", "", acorn)}
          ${stat("고유 상품 종류", db.items.length, "종", "", ico("layers", "ico-sm"))}
          ${stat("위시리스트", db.wishes.length, "건", "wish", ico("heart", "ico-sm"), `<a class="view-link" href="#/wishlist">보기${ico("chevron-right")}</a>`)}
          ${stat("총 구매 금액 (환산)", ui.hidePrice ? "••••" : fmt(spend), "원", "money", ico("shopping-bag", "ico-sm"))}
        </div>
        <div class="recent-strip">
          <div class="recent">
            <span class="tag">최근 추가</span>
            ${recentAdded.length ? `<button class="chip" data-open="${recentAdded[0].id}">${esc(recentAdded[0].name)}</button>
              ${recentAdded.length > 1 ? `<span class="more">외 ${recentAdded.length - 1}건</span>` : ""}`
              : `<span class="more">최근 2주간 추가한 굿즈가 없어요</span>`}
          </div>
          <div class="recent">
            <span class="tag lav">최근 본 아카이브</span>
            ${viewed.length ? `<a class="chip" href="#/archive" data-arc-focus="${viewed[0].id}" style="color:inherit;text-decoration:none">${esc(viewed[0].name)}</a>
              ${viewed.length > 1 ? `<span class="more">외 ${viewed.length - 1}건</span>` : ""}`
              : `<span class="more">아카이브에서 상품을 둘러보세요</span>`}
          </div>
        </div>
      </section>

      <section class="panel tight filters" aria-label="검색 및 필터">
        <div class="search-row">
          <label class="field-input">${ico("search")}<span class="sr-only">컬렉션 검색</span>
            <input id="col-q" type="search" value="${esc(f.q)}" placeholder="굿즈명, 작품명, 캐릭터명, 보관 위치로 검색..." /></label>
          ${select("col-work", "작품", f.work, [["", "작품: 전체"], ...works.map((w) => [w, w])])}
          ${select("col-char", "캐릭터", f.character, [["", "캐릭터: 전체"], ...chars.map((c) => [c, c])])}
          ${select("col-sort", "정렬", f.sort, [["recent", "최신 등록순"], ["name", "이름순"], ["price", "구매가 높은순"], ["qty", "보유 수량순"]])}
        </div>
        <div class="chips" role="group" aria-label="종류">
          <span class="chips-label">${ico("funnel")}종류</span>
          ${["", ...CATS].map((c) => `<button class="chip-btn" data-col-cat="${c}" aria-pressed="${f.cat === c}">${c || "전체"}</button>`).join("")}
          <span class="spacer"></span>
          <span class="segmented icons" role="group" aria-label="보기 방식">
            <button data-view="grid" aria-pressed="${f.view === "grid"}" aria-label="카드로 보기">${ico("layout-grid")}</button>
            <button data-view="list" aria-pressed="${f.view === "list"}" aria-label="목록으로 보기">${ico("list")}</button>
          </span>
        </div>
      </section>

      <div class="section-head">
        <div class="title"><h2>보유 굿즈</h2><span class="count-pill">${list.length}종 · ${listQty}개</span></div>
        <span class="hint">카드를 누르면 상세 기록 팝업이 열려요</span>
      </div>
      ${!list.length ? emptyState(db.items.length ? "조건에 맞는 굿즈가 없어요" : "아직 모은 굿즈가 없어요",
        db.items.length ? "검색어나 필터를 바꿔 보세요." : "첫 도토리를 창고에 넣어 볼까요?",
        db.items.length ? `<button class="btn btn-cream shadow" data-act="reset-col">필터 초기화</button>` : `<button class="btn btn-primary shadow" data-act="register">${ico("plus", "ico-sm")}굿즈 등록하기</button>`)
      : f.view === "grid"
        ? `<div class="grid grid-collection">${list.map(collectionCard).join("")}</div>`
        : `<div class="list">${list.map(collectionRow).join("")}</div>`}`;
  }

  function stat(label, value, unit, cls, iconHtml, extra = "") {
    return `<div class="stat ${cls}">
      <div class="stat-head"><span>${label}</span>${iconHtml}</div>
      <div class="stat-value"><span class="num"><b>${value}</b><small>${unit}</small></span>${extra}</div>
    </div>`;
  }
  function select(id, label, value, opts) {
    return `<label class="select"><span class="sr-only">${label}</span>
      <select id="${id}">${opts.map(([v, t]) => `<option value="${esc(v)}" ${v === value ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>${ico("chevron-down")}</label>`;
  }
  function emptyState(title, body, action) {
    return `<div class="empty"><img src="assets/squirrel.svg" alt="" /><h3>${title}</h3><p>${body}</p>${action}</div>`;
  }
  function collectionCard(it) {
    return `<button class="card" data-open="${it.id}" aria-label="${esc(it.name)} 상세 보기">
      <div class="thumb">
        <img src="${art(it.category)}" alt="" />
        <div class="overlay">
          <span class="pill pill-white">${esc(lastUnit(it).condition || "보관중")}</span>
          <span class="pill pill-acorn">${acorn}×${qty(it)}</span>
        </div>
      </div>
      <div class="card-body">
        <span class="work">${esc(workChar(it))}</span>
        <span class="name">${esc(it.name)}</span>
        <div class="card-footer">
          <span class="price-label"><small>구매가</small><b>${won(total(it))}</b></span>
          <span class="cat-chip">${ico(CAT_ICON[it.category] || "tag")}${esc(it.category)}</span>
        </div>
      </div>
    </button>`;
  }
  function collectionRow(it) {
    const locs = [...new Set(it.units.map((u) => u.location).filter(Boolean))];
    return `<button class="row-card" data-open="${it.id}">
      <span class="mini-thumb"><img src="${art(it.category)}" alt="" /></span>
      <span class="meta"><span class="work">${esc(workChar(it))}</span><span class="name">${esc(it.name)}</span>
        <span class="loc">${esc(it.category)}${locs.length ? " · " + esc(locs.join(", ")) : ""}</span></span>
      <span class="price-label"><small>구매가</small><b>${won(total(it))}</b></span>
      <span class="qty">×${qty(it)}</span>
    </button>`;
  }

  /* ───────── page: archive ───────── */
  function pageArchive() {
    const f = ui.arc;
    const q = f.q.trim().toLowerCase();
    const list = db.products.filter((p) =>
      (!f.cat || p.category === f.cat) && (!f.verify || p.verify === f.verify) &&
      (!q || [p.name, p.work, p.character, p.store].join(" ").toLowerCase().includes(q)));
    const owned = db.products.filter((p) => ownedQty(p.id) > 0).length;
    const vc = (k) => db.products.filter((p) => p.verify === k).length;
    return `
      <section class="panel">
        <div class="header-top">
          <div class="title-block">
            <span class="pill pill-lav" style="border:0">${ico("archive")}공통 굿즈 카탈로그 · 정보 출처 표기</span>
            <h1 class="h-title">굿즈 아카이브 탐색</h1>
            <p class="lede">출시일·정가·공식 판매처 등 공통 상품 정보를 검색하고, 한 번의 클릭으로 내 컬렉션에 연결하세요.</p>
          </div>
          <div class="header-actions">
            <button class="btn shadow" data-act="new-product">${ico("plus", "ico-sm")}아카이브에 새 상품 정보 등록</button>
            <div class="legend" aria-label="정보 상태 범례">${Object.keys(VERIFY).map(verifyPill).join("")}</div>
          </div>
        </div>
        <div class="search-row archive-search">
          <label class="field-input">${ico("search")}<span class="sr-only">아카이브 검색</span>
            <input id="arc-q" type="search" value="${esc(f.q)}" placeholder="공식 상품명, 작품명, 캐릭터명, 판매처 검색..." /></label>
          ${select("arc-verify", "정보 상태", f.verify, [["", "정보 상태: 전체"], ...Object.entries(VERIFY).map(([k, v]) => [k, v.label])])}
        </div>
        <div class="chips archive-pills" role="group" aria-label="종류">
          ${["", ...CATS].map((c) => {
            const n = c ? db.products.filter((p) => p.category === c).length : db.products.length;
            return `<button class="chip-btn" data-arc-cat="${c}" aria-pressed="${f.cat === c}">${c || "전체"}<span class="n">${n}</span></button>`;
          }).join("")}
        </div>
      </section>
      <div class="section-head">
        <div class="title"><h2>카탈로그 상품</h2><span class="count-pill">${db.products.length}건 · 소장 ${owned}</span></div>
        <span class="hint">공식 확인 ${vc("official")} · 사용자 제공 ${vc("user")} · 미확인 ${vc("unverified")}</span>
      </div>
      ${list.length ? `<div class="grid grid-archive">${list.map(productCard).join("")}</div>`
        : emptyState("찾는 상품이 아카이브에 없어요", "직접 상품 정보를 등록하면 다른 기록에도 연결할 수 있어요.", `<button class="btn btn-primary shadow" data-act="new-product">${ico("plus", "ico-sm")}새 상품 정보 등록</button>`)}`;
  }
  function verifyPill(k) {
    const v = VERIFY[k] || VERIFY.unverified;
    return `<span class="pill ${v.cls}">${ico(v.icon)}${v.label}</span>`;
  }
  function productCard(p) {
    const own = ownedQty(p.id);
    const wish = wishOf(p.id);
    return `<article class="card" id="prod-${p.id}">
      <div class="thumb">
        <img src="${art(p.category)}" alt="" />
        <span class="cat-tag">${esc(p.category)}</span>
        <div class="overlay">
          ${verifyPill(p.verify)}
          ${own ? `<span class="pill pill-plum">${ico("package")}소장중 ${own}개</span>` : wish ? `<span class="pill pill-acorn">${ico("heart")}위시 담김</span>` : ""}
        </div>
      </div>
      <div class="card-body" style="padding:18px">
        <span class="work">${esc(workChar(p))}</span>
        <h3 class="name" style="font-size:16px;margin:0">${esc(p.name)}</h3>
        <div class="info-box">
          <div class="info-row"><span>${ico("calendar")}출시 시기</span><b>${esc(p.release || "–")}</b></div>
          <div class="info-row"><span>${ico("tag")}최초 정가</span><b>${esc(p.price || "–")}</b></div>
          <div class="info-row"><span>${ico("store")}공식 판매처</span><b>${esc(p.store || "–")}</b></div>
        </div>
        <div class="card-actions">
          <button class="btn btn-primary shadow" data-add-product="${p.id}">${ico("plus", "ico-sm")}내 컬렉션에 추가</button>
          <button class="btn wish-btn" data-wish-toggle="${p.id}" aria-pressed="${!!wish}" aria-label="${wish ? "위시리스트에서 빼기" : "위시리스트에 담기"}">${ico("heart")}</button>
        </div>
      </div>
    </article>`;
  }

  /* ───────── page: wishlist ───────── */
  function pageWishlist() {
    const list = [...db.wishes].sort((a, b) => PRIORITY[a.priority].rank - PRIORITY[b.priority].rank || (a.release || "").localeCompare(b.release || ""));
    const sum = db.wishes.reduce((s, w) => s + (Number(w.expected) || 0), 0);
    const dist = ["high", "medium", "low"].map((k) => db.wishes.filter((w) => w.priority === k).length);
    const upcoming = db.wishes.filter((w) => w.release && w.release >= nowMonth()).sort((a, b) => a.release.localeCompare(b.release))[0];
    return `
      <section class="panel">
        <div class="header-top">
          <div class="greeting">
            <div class="heart-tile">${ico("heart")}</div>
            <div class="title-block" style="gap:4px">
              <h1 class="h-title">위시리스트 · 데려올 도토리 목록</h1>
              <p class="lede">구매 완료 버튼을 누르면 내 컬렉션으로 바로 이동할 수 있어요!</p>
            </div>
          </div>
          <button class="btn btn-acorn shadow" style="padding:11px 16px;font-size:14px;border-radius:16px" data-act="new-wish">${ico("plus")}위시 굿즈 추가</button>
        </div>
        <div class="summary-row">
          <div class="summary lav"><span class="icon-box">${ico("wallet")}</span><span class="txt"><small>예상 총액</small>
            <span class="v"><b>${ui.hidePrice ? "••••" : fmt(sum)}</b><small>원</small></span></span></div>
          <div class="summary"><span class="icon-box">${ico("signal")}</span><span class="txt"><small>우선순위 분포</small>
            <span class="v"><b>${dist.join(" · ")}</b><small>높음 · 보통 · 낮음</small></span></span></div>
          <div class="summary acorn"><span class="icon-box">${ico("calendar-clock")}</span><span class="txt"><small>다음 발매 예정</small>
            <span class="v"><b>${upcoming ? esc(upcoming.release) : "–"}</b><small>${upcoming ? esc(upcoming.name) : "예정된 발매가 없어요"}</small></span></span></div>
        </div>
      </section>
      <div class="section-head">
        <div class="title"><h2>데려올 굿즈</h2><span class="count-pill">${db.wishes.length}건</span></div>
        <span class="hint">우선순위 높은 순으로 정렬됨</span>
      </div>
      <div class="grid grid-wish">
        ${list.map(wishCard).join("")}
        <div class="card add-slot">
          <img src="assets/squirrel.svg" alt="" />
          <h3>다음 도토리를 기다리는 중</h3>
          <p>갖고 싶은 굿즈나 발매 예정 상품을 미리 메모해 두세요</p>
          <button class="btn shadow" data-act="new-wish">${ico("plus", "ico-sm")}위시 굿즈 추가</button>
        </div>
      </div>`;
  }
  function wishCard(w) {
    const pr = PRIORITY[w.priority] || PRIORITY.medium;
    const when = w.release ? `${w.release} ${w.release < nowMonth() ? "발매" : "예정"}` : "시기 미정";
    return `<article class="card wish-card">
      <div class="wish-top">
        <span class="mini-thumb"><img src="${art(w.category)}" alt="" /></span>
        <div class="wish-info">
          <div class="tags">
            <span class="pill ${pr.cls}">우선순위 · ${pr.label}</span>
            <span class="link-tag">${w.productId ? ico("link") + "아카이브 연결" : ico("pencil-line") + "직접 메모"}</span>
          </div>
          <span class="work">${esc(workChar(w))}</span>
          <h3 class="name">${esc(w.name)}</h3>
          <div class="mini-chips">
            <span class="mini-chip">${ico("wallet")}예상가 ${won(w.expected)}</span>
            <span class="mini-chip">${ico("calendar")}시기 ${esc(when)}</span>
          </div>
        </div>
      </div>
      ${w.memo ? `<div class="memo">${acorn}<span>${esc(w.memo)}</span></div>` : ""}
      <div class="wish-foot">
        <span class="store">${ico("store")}희망처: ${esc(w.store || "미정")}</span>
        <span class="acts">
          <button class="btn icon-btn btn-cream" data-wish-edit="${w.id}" aria-label="${esc(w.name)} 수정">${ico("pencil", "ico-sm")}</button>
          <button class="btn icon-btn btn-cream" data-wish-del="${w.id}" aria-label="${esc(w.name)} 삭제">${ico("trash-2", "ico-sm")}</button>
          <button class="btn btn-primary shadow" data-wish-buy="${w.id}">${ico("check", "ico-sm")}구매 완료 · 컬렉션으로</button>
        </span>
      </div>
    </article>`;
  }

  /* ───────── page: stats ───────── */
  function reportMonths() {
    const p = ui.stats.period;
    return p === "year" ? REPORT.months.filter((m) => m.y === 2026) : REPORT.months;
  }
  function pageStats() {
    const s = ui.stats;
    const months = reportMonths();
    const qtyOf = (m) => m.works.reduce((a, b) => a + b, 0);
    const tq = months.reduce((a, m) => a + qtyOf(m), 0);
    const ts = months.reduce((a, m) => a + m.spend, 0);
    const peak = months.reduce((a, m) => (qtyOf(m) > qtyOf(a) ? m : a), months[0]);
    const range = `${months[0].y}.${String(months[0].m).padStart(2, "0")} – ${months.at(-1).y}.${String(months.at(-1).m).padStart(2, "0")}`;
    const periodBtn = (k, t) => `<button data-period="${k}" aria-pressed="${s.period === k}">${t}</button>`;

    return `
      <header class="page-header">
        <div class="title-block">
          <span class="kicker">${acorn}Collection Insights</span>
          <h1 class="page-title">통계 · 도토리 창고 리포트</h1>
          <p class="lede">어떤 굿즈를, 언제, 얼마나 모았는지 한눈에 돌아봐요. ${range} 기준</p>
        </div>
        <div class="header-controls">
          <span class="segmented solid" role="group" aria-label="기간">${periodBtn("12m", "최근 12개월")}${periodBtn("year", "올해")}${periodBtn("all", "전체 기간")}</span>
          <button class="btn ${s.table ? "btn-primary" : "btn-cream"} shadow" style="padding:10px 14px;border-radius:14px" data-act="toggle-table">
            ${ico(s.table ? "chart-column" : "table-2", "ico-sm")}${s.table ? "차트로 보기" : "표로 보기"}</button>
        </div>
      </header>
      <div class="kpi-row">
        ${kpi("총 구매 수량", tq, "개", `고유 상품 ${Math.round(tq * 0.44)}종`, acorn)}
        ${kpi("총 지출 (환산)", ui.hidePrice ? "••••" : fmt(ts), "원", `개당 평균 ${ui.hidePrice ? "••••" : fmt(Math.round(ts / tq))}원`, ico("wallet"))}
        ${kpi("가장 많이 산 달", `${peak.m}월`, "", `${qtyOf(peak)}개${peak.event ? " · " + peak.event + " 굿즈" : ""}`, ico("flame"), "lav")}
        ${kpi("월평균 구매", (tq / months.length).toFixed(1), "개", `지난 ${months.length}개월 기준`, ico("calendar-range"))}
      </div>
      ${s.table ? statsTables(months) : statsCharts(months, peak)}`;
  }
  function kpi(label, v, unit, foot, iconHtml, cls = "") {
    return `<div class="kpi ${cls}"><div class="kpi-head"><span>${label}</span>${iconHtml}</div>
      <span class="num"><b>${v}</b>${unit ? `<small>${unit}</small>` : ""}</span><span class="foot">${foot}</span></div>`;
  }
  function statsCharts(months, peak) {
    const s = ui.stats;
    const qtyOf = (m) => m.works.reduce((a, b) => a + b, 0);
    const workTotals = REPORT.works.map((w, i) => months.reduce((a, m) => a + m.works[i], 0));
    const tq = workTotals.reduce((a, b) => a + b, 0);
    const events = months.filter((m) => m.event);
    const evQty = events.reduce((a, m) => a + qtyOf(m), 0);
    const catTotal = REPORT.cats.reduce((a, c) => a + c[1], 0);
    const catMax = REPORT.cats[0][1];
    const lvl = (n) => (n === 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 5 ? 3 : n <= 8 ? 4 : 5);
    const ramp = [["1", "#BCA4FB"], ["2–3", "#A78BFA"], ["4–5", "#8B5CF6"], ["6–8", "#6D28D9"], ["9+", "#4C1D95"]];

    return `
      <section class="panel chart-panel" aria-labelledby="monthly-title">
        <div class="card-head">
          <div class="titles"><h2 class="panel-title" id="monthly-title">월별 구매 추이</h2>
            <p class="panel-sub">${s.metric === "qty" ? "구매 수량(개)" : "지출(원)"} · 막대에 마우스를 올리거나 선택하면 상세 정보가 보여요</p></div>
          <div class="header-controls">
            <span class="legend-inline"><span><i class="swatch" style="background:#A78BFA"></i>일반 달</span><span><i class="swatch" style="background:#8B5CF6"></i>이벤트가 있던 달</span></span>
            <span class="segmented" role="group" aria-label="지표">
              <button data-metric="qty" aria-pressed="${s.metric === "qty"}">수량</button>
              <button data-metric="spend" aria-pressed="${s.metric === "spend"}">금액</button>
            </span>
          </div>
        </div>
        <div>
          <div class="chart">
            <div class="y-axis" id="y-axis"></div>
            <div class="plot" id="plot" style="--n:${months.length}"></div>
          </div>
          <div class="x-axis" style="--n:${months.length}">
            ${months.map((m, i) => `<span class="${m === peak ? "peak" : ""}">${m.m}월${i === 0 || m.m === 1 ? `<small>${m.y}</small>` : ""}</span>`).join("")}
          </div>
        </div>
        ${events.length ? `<div class="insight-strip">
          <img src="assets/squirrel-wink.svg" alt="" />
          <div class="txt"><b>이벤트가 있던 ${events.length}개월에 전체 구매의 ${Math.round((evQty / tq) * 100)}%(${evQty}개)가 몰렸어요!</b>
            <p>특전·기념 굿즈가 나오는 달엔 지갑이 열리는 타입이에요. 다음 이벤트 전에 위시리스트를 정리해 두면 좋아요.</p></div>
          <div class="chips">${events.map((m) => `<span class="peak-chip"><b>${m.m}월</b>${m.event} · ${qtyOf(m)}개</span>`).join("")}</div>
        </div>` : ""}
      </section>

      <div class="breakdown">
        <section class="panel" style="display:flex;flex-direction:column;gap:18px">
          <div class="titles"><h2 class="panel-title">굿즈 종류별 보유 수량</h2><p class="panel-sub">총 ${catTotal}개 · 많은 순</p></div>
          <div class="bars">
            ${REPORT.cats.map(([c, n], i) => `<div class="hbar">
              <div class="label"><span class="tthumb"><img src="${art(c)}" alt="" /></span><div><b>${c}</b><small>${Math.round((n / catTotal) * 100)}%</small></div></div>
              <div class="area"><span class="fill" style="width:${(n / catMax) * 78}%"></span><b>${n}개</b>${i === 0 ? `<span class="pill pill-plum" style="font-size:10px;padding:1px 7px">최다</span>` : ""}</div>
            </div>`).join("")}
          </div>
          <div class="footnote">${acorn}${REPORT.cats[0][0]}와 ${REPORT.cats[1][0]}가 전체의 ${Math.round(((REPORT.cats[0][1] + REPORT.cats[1][1]) / catTotal) * 100)}%를 차지해요</div>
        </section>
        <section class="panel" style="display:flex;flex-direction:column;gap:18px">
          <div class="titles"><h2 class="panel-title">작품별 비중</h2><p class="panel-sub">보유 수량 기준 · ${REPORT.works.length}개 작품</p></div>
          <div class="stacked" role="img" aria-label="${REPORT.works.map((w, i) => `${w.name} ${Math.round((workTotals[i] / tq) * 100)}%`).join(", ")}">
            ${REPORT.works.map((w, i) => `<span style="flex:${workTotals[i]};background:${w.color}"></span>`).join("")}
          </div>
          <div class="work-list">
            ${REPORT.works.map((w, i) => `<div class="work-item"><i class="swatch" style="background:${w.color}"></i>
              <div><b>${w.name}</b><small>${workTotals[i]}개 · 최애 캐릭터 ${w.fav}</small></div><b>${Math.round((workTotals[i] / tq) * 100)}%</b></div>`).join("")}
          </div>
        </section>
      </div>

      <section class="panel" style="display:flex;flex-direction:column;gap:18px">
        <div class="card-head">
          <div class="titles"><h2 class="panel-title">언제, 어떤 작품을 샀을까?</h2><p class="panel-sub">작품 × 월 구매 수량 · 진할수록 많이 샀어요 · 테두리 = 이벤트 달</p></div>
          <div class="ramp" aria-hidden="true"><span>적음</span>${ramp.map(([t, c]) => `<span class="bin"><i style="background:${c}"></i>${t}</span>`).join("")}<span>많음</span></div>
        </div>
        <div class="heat-scroll">
          <div class="heat" style="grid-template-columns:180px repeat(${months.length},minmax(40px,1fr)) 56px" role="table" aria-label="작품별 월간 구매 수량">
            <span role="columnheader"></span>${months.map((m) => `<span class="h" role="columnheader">${m.m}월</span>`).join("")}<span class="h" role="columnheader">합계</span>
            ${REPORT.works.map((w, wi) => `
              <span class="rl" role="rowheader"><i class="swatch" style="background:${w.color}"></i>${w.name}</span>
              ${months.map((m) => { const n = m.works[wi]; return `<span class="cell l${lvl(n)} ${m.event && n >= 6 ? "ev" : ""}" role="cell" title="${w.name} · ${m.y}년 ${m.m}월 · ${n}개">${n || "–"}</span>`; }).join("")}
              <span class="tot" role="cell">${workTotals[wi]}개</span>`).join("")}
          </div>
        </div>
        <div class="heat-insights">
          <div>${ico("sparkles")}숲속의 작은 아카이브는 꾸준히 매달 모으는 중 (${months.filter((m) => m.works[0] > 0).length}개월 연속)</div>
          <div>${ico("sparkles")}별빛 수집가들은 1월 극장판 특전에 집중 구매</div>
          <div>${ico("sparkles")}크로니클 오브 아크는 5월 5주년에 8개 한 번에</div>
        </div>
      </section>`;
  }

  function mountChart() {
    const months = reportMonths();
    const metric = ui.stats.metric;
    const val = (m) => (metric === "qty" ? m.works.reduce((a, b) => a + b, 0) : m.spend);
    const raw = Math.max(...months.map(val));
    const step = metric === "qty" ? 4 : 100000;
    const max = Math.ceil((raw * 1.2) / step) * step;
    const ticks = []; for (let t = 0; t <= max; t += step) ticks.push(t);
    const plot = $("#plot"), yAxis = $("#y-axis");
    const peak = months.reduce((a, m) => (val(m) > val(a) ? m : a), months[0]);
    const label = (v) => (metric === "qty" ? v : v >= 10000 ? `${v / 10000}만` : v);
    yAxis.innerHTML = ticks.map((t) => `<span style="bottom:${(t / max) * 100}%">${label(t)}</span>`).join("");
    plot.innerHTML = ticks.slice(1).map((t) => `<span class="gridline" style="bottom:${(t / max) * 100}%"></span>`).join("") +
      `<div class="cols">${months.map((m, i) => {
        const v = val(m); const q = m.works.reduce((a, b) => a + b, 0);
        return `<button class="col ${m.event ? "event" : ""}" data-i="${i}" aria-label="${m.y}년 ${m.m}월 구매 ${q}개, 지출 ${ui.hidePrice ? "숨김" : fmt(m.spend) + "원"}${m.event ? ", " + m.event : ""}">
          ${m.event ? `<span class="event-pill">${m.event}</span><span class="bar-val">${metric === "qty" ? v + "개" : ui.hidePrice ? "••••" : label(v)}</span>` : ""}
          <span class="bar" style="height:0"></span></button>`;
      }).join("")}</div><div class="tooltip" id="tip" aria-hidden="true"></div>`;
    requestAnimationFrame(() => $$(".col .bar", plot).forEach((b, i) => { b.style.height = `${(val(months[i]) / max) * 100}%`; }));

    const tip = $("#tip");
    const show = (col) => {
      const m = months[+col.dataset.i];
      const top = REPORT.works.map((w, i) => [w.name, m.works[i]]).sort((a, b) => b[1] - a[1])[0];
      $$(".col", plot).forEach((c) => c.classList.toggle("active", c === col));
      tip.innerHTML = `<b>${m.y}년 ${m.m}월</b>
        <span class="r"><span>구매</span><b>${m.works.reduce((a, b) => a + b, 0)}개</b></span>
        <span class="r"><span>지출</span><b>${won(m.spend)}</b></span>
        <span class="r"><span>주요 작품</span><b>${top[1] ? `${top[0]} ${top[1]}개` : "–"}</b></span>`;
      const pr = plot.getBoundingClientRect(), cr = col.querySelector(".bar").getBoundingClientRect();
      let left = cr.right - pr.left + 10;
      if (left + 178 > pr.width) left = cr.left - pr.left - 188;
      tip.style.left = Math.max(0, left) + "px";
      tip.style.top = Math.max(0, Math.min(cr.top - pr.top, pr.height - 110)) + "px";
      tip.classList.add("show");
    };
    $$(".col", plot).forEach((c) => {
      c.addEventListener("mouseenter", () => show(c));
      c.addEventListener("focus", () => show(c));
      c.addEventListener("click", () => show(c));
    });
    plot.addEventListener("mouseleave", () => { if (!plot.contains(document.activeElement)) { tip.classList.remove("show"); $$(".col", plot).forEach((c) => c.classList.remove("active")); } });
    setTimeout(() => { const pc = $(`.col[data-i="${months.indexOf(peak)}"]`, plot); if (pc && !tip.classList.contains("show")) show(pc); }, 400);
  }

  function statsTables(months) {
    const s = ui.stats.sort;
    const qtyOf = (m) => m.works.reduce((a, b) => a + b, 0);
    const rows = months.map((m, idx) => ({ m, idx, qty: qtyOf(m), spend: m.spend }));
    rows.sort((a, b) => (a[s.key] - b[s.key]) * s.dir);
    const workTotals = REPORT.works.map((w, i) => months.reduce((a, m) => a + m.works[i], 0));
    const tq = workTotals.reduce((a, b) => a + b, 0);
    const ts = months.reduce((a, m) => a + m.spend, 0);
    const events = months.filter((m) => m.event);
    const evQty = events.reduce((a, m) => a + qtyOf(m), 0);
    const catTotal = REPORT.cats.reduce((a, c) => a + c[1], 0);
    const th = (key, label) => `<th aria-sort="${s.key === key ? (s.dir > 0 ? "ascending" : "descending") : "none"}"><button data-sort="${key}">${label}${s.key === key ? ico(s.dir > 0 ? "arrow-up" : "arrow-down") : ""}</button></th>`;
    const nil = (n) => (n ? `<td>${n}</td>` : `<td class="nil">–</td>`);
    const bestMonth = (wi) => months.reduce((a, m) => (m.works[wi] > a.works[wi] ? m : a), months[0]);
    const peak = months.reduce((a, m) => (qtyOf(m) > qtyOf(a) ? m : a), months[0]);

    return `
      <section class="panel" style="display:flex;flex-direction:column;gap:16px">
        <div class="card-head">
          <div class="titles"><h2 class="panel-title">월별 구매 내역</h2><p class="panel-sub">수량(개) / 지출(원, 엔화는 원화 환산) / 작품별 수량 · 머리글을 눌러 정렬해요</p></div>
          <button class="btn shadow" data-act="csv">${ico("download", "ico-sm")}CSV 내보내기</button>
        </div>
        <div class="table-wrap">
          <table class="data">
            <thead><tr>${th("idx", "월")}${th("qty", "구매 수량")}${th("spend", "지출")}${REPORT.works.map((w) => `<th>${w.name}</th>`).join("")}<th>이벤트</th></tr></thead>
            <tbody>
              ${rows.map(({ m, qty: q }) => `<tr class="${m.event ? "ev" : ""}"><td>${m.y}년 ${m.m}월</td><td>${q}개</td><td>${won(m.spend)}</td>
                ${m.works.map(nil).join("")}<td>${m.event ? `<span class="pill pill-acorn">${m.event}</span>` : `<span class="nil" style="color:rgba(48,40,61,.3)">–</span>`}</td></tr>`).join("")}
              <tr class="total"><td>합계</td><td>${tq}개</td><td>${won(ts)}</td>${workTotals.map((t) => `<td>${t}</td>`).join("")}<td>이벤트 ${events.length}회</td></tr>
            </tbody>
          </table>
        </div>
        <p class="table-note"><i class="swatch" style="background:rgba(167,139,250,.25);border-color:rgba(48,40,61,.2)"></i>연한 보라 배경 = 이벤트가 있던 달 · 전체 구매의 ${Math.round((evQty / tq) * 100)}%(${evQty}개)</p>
      </section>
      <div class="breakdown-tables">
        <section class="panel" style="display:flex;flex-direction:column;gap:16px">
          <div class="titles"><h2 class="panel-title">굿즈 종류별</h2><p class="panel-sub">보유 수량 많은 순</p></div>
          <div class="table-wrap"><table class="data compact">
            <thead><tr><th>종류</th><th>수량</th><th>비율</th></tr></thead>
            <tbody>${REPORT.cats.map(([c, n]) => `<tr><td>${c}</td><td>${n}개</td><td>${Math.round((n / catTotal) * 100)}%</td></tr>`).join("")}
              <tr class="total"><td>합계</td><td>${catTotal}개</td><td>100%</td></tr></tbody>
          </table></div>
        </section>
        <section class="panel" style="display:flex;flex-direction:column;gap:16px">
          <div class="titles"><h2 class="panel-title">작품별</h2><p class="panel-sub">보유 수량 많은 순 · 색은 차트의 작품 색과 같아요</p></div>
          <div class="table-wrap"><table class="data compact">
            <thead><tr><th>작품</th><th>수량</th><th>비율</th><th>최다 구매 달</th></tr></thead>
            <tbody>${REPORT.works.map((w, i) => `<tr><td><span style="display:inline-flex;gap:8px;align-items:center"><i class="swatch" style="background:${w.color}"></i>${w.name}</span></td>
              <td>${workTotals[i]}개</td><td>${Math.round((workTotals[i] / tq) * 100)}%</td><td>${bestMonth(i).m}월 · ${bestMonth(i).works[i]}개</td></tr>`).join("")}
              <tr class="total"><td>합계</td><td>${tq}개</td><td>100%</td><td>${peak.m}월 · ${qtyOf(peak)}개</td></tr></tbody>
          </table></div>
        </section>
      </div>`;
  }

  function exportCsv() {
    const months = reportMonths();
    const head = ["월", "구매 수량", "지출(원)", ...REPORT.works.map((w) => w.name), "이벤트"];
    const lines = [head, ...months.map((m) => [`${m.y}-${String(m.m).padStart(2, "0")}`, m.works.reduce((a, b) => a + b, 0), m.spend, ...m.works, m.event || ""])];
    const csv = "﻿" + lines.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\r\n");
    download(new Blob([csv], { type: "text/csv;charset=utf-8" }), `moa-monthly-${today()}.csv`);
    toast("CSV 파일을 내보냈어요");
  }

  /* ───────── page: settings ───────── */
  function pageSettings() {
    const units = db.items.reduce((s, i) => s + qty(i), 0);
    const sw = (key, title, desc) => `<div class="toggle-row" data-switch="${key}">
      <span class="t"><b id="sw-${key}">${title}</b><small>${desc}</small></span>
      <button class="switch" role="switch" aria-checked="${db.settings[key]}" aria-labelledby="sw-${key}"></button></div>`;
    return `
      <header class="title-block" style="padding:4px 4px 0;max-width:740px">
        <span class="kicker">${acorn}Settings & Backup</span>
        <h1 class="page-title">설정 및 데이터 관리</h1>
        <p class="lede">내 도토리 창고의 주인은 나! 언제든 JSON 파일로 백업하고 복원할 수 있어요.</p>
      </header>
      <div class="settings">
        <section class="panel">
          <h2 class="panel-title sm">내 아카이브 프로필</h2>
          <div class="profile-row">
            <div class="mascot-tile"><img src="assets/squirrel.svg" alt="" /></div>
            <div class="profile-fields">
              <label for="nick">수집가 닉네임</label>
              <span class="field-input"><input id="nick" value="${esc(db.profile.nickname)}" maxlength="24" autocomplete="nickname" /></span>
              <small>MOA Squirrel · A little squirrel who collects acorns & goods</small>
            </div>
          </div>
          <div class="profile-stats">
            <div><small>창고 개설일</small><b>${esc(db.profile.openedAt)}</b></div>
            <div><small>소장 굿즈</small><b>${db.items.length}종 · ${units}개</b></div>
            <div><small>위시리스트</small><b>${db.wishes.length}건</b></div>
          </div>
        </section>
        <section class="panel">
          <div class="card-head" style="align-items:center">
            <h2 class="panel-title sm">로컬 저장 및 오프라인 상태</h2>
            <span class="pill pill-acorn">${ico("cloud-check")}로컬 저장 완료</span>
          </div>
          <p class="lede">모든 컬렉션 기록과 위시리스트는 브라우저 로컬 저장소에 즉시 자동 저장돼요. 네트워크가 불안정해도 내 굿즈를 조회하고 기록할 수 있어요.</p>
          ${sw("hidePriceDefault", "구매 금액 기본 숨김 모드", "외부에서 화면을 볼 때 지출 금액을 ••••로 가려줘요.")}
          ${sw("offlineFirst", "오프라인 우선 저장", "변경 사항을 기기에 먼저 저장하고 나중에 동기화해요.")}
        </section>
        <section class="panel">
          <h2 class="panel-title sm">JSON 백업 및 복원</h2>
          <p class="lede">공통 상품 ${db.products.length}건 · 소장 기록 ${db.items.length}건 · 위시리스트 ${db.wishes.length}건 전체를 한 파일로 백업하거나 복원해요.</p>
          <div class="backup-buttons">
            <button class="btn btn-primary shadow" data-act="export">${ico("download", "ico-sm")}JSON 데이터 내보내기 (백업)</button>
            <button class="btn shadow" data-act="import">${ico("upload", "ico-sm")}JSON 파일로 복원</button>
            <button class="btn btn-quiet" data-act="reset-sample">${ico("rotate-ccw", "ico-sm")}샘플 데이터 복원</button>
          </div>
          <input type="file" id="import-file" accept="application/json,.json" hidden />
          <p class="panel-sub" style="display:flex;gap:6px;align-items:center">${ico("history", "ico-sm")}마지막 백업 · ${esc(db.settings.lastBackup || "아직 없음")}</p>
        </section>
        <section class="panel panel-cream">
          <h2 class="panel-title sm">MOA 데이터 분리 설계 원칙</h2>
          <div class="principle"><b>공통 상품 정보 · goods_products</b><p>공식 상품명, 작품·캐릭터, 출시일, 최초 정가, 공식 판매처, 출처 URL과 확인 상태</p></div>
          <div class="principle cocoa"><b>개인 소장 기록 · collection_items</b><p>보유 수량, 실제 구매가, 구매일·구매처, 상품 상태, 보관 위치, 개인 메모</p></div>
        </section>
      </div>`;
  }

  function download(blob, name) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* ───────── modal infra ───────── */
  let lastFocus = null;
  function openModal({ title, body, foot = "", wide = false, onMount }) {
    lastFocus = document.activeElement;
    $("#modal-root").innerHTML = `<div class="overlay" data-overlay>
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dlg-title" ${wide ? 'style="width:min(720px,100%)"' : ""}>
        <div class="dialog-head"><h2 id="dlg-title">${acorn}${title}</h2>
          <button class="btn icon-btn" data-close aria-label="닫기">${ico("x")}</button></div>
        <div class="dialog-body">${body}</div>
        ${foot ? `<div class="dialog-foot">${foot}</div>` : ""}
      </div></div>`;
    document.body.style.overflow = "hidden";
    icons();
    const root = $("#modal-root .overlay"); // recreated per open, so listeners never stack
    if (onMount) onMount(root);
    const first = $("input, select, textarea", root) || $("[data-close]", root);
    first && first.focus();
  }
  function closeModal() {
    $("#modal-root").innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }

  /* detail modal */
  function openDetail(itemId, startIdx = 0) {
    const it = db.items.find((i) => i.id === itemId);
    if (!it) return;
    const p = it.productId && product(it.productId);
    if (p) { db.recentViewed = [p.id, ...db.recentViewed.filter((x) => x !== p.id)].slice(0, 6); save(); }
    let idx = Math.min(startIdx, it.units.length - 1);
    const n = it.units.length;
    const sum = total(it);

    openModal({
      title: "내 컬렉션 상세 기록",
      body: `
        <div class="detail-top">
          <div class="big-thumb"><img src="${art(it.category)}" alt="" /></div>
          <div class="detail-info">
            <div class="chips" style="gap:6px">
              <span class="cat-chip">${ico(CAT_ICON[it.category] || "tag")}${esc(it.category)}</span>
              ${p ? `<span class="pill pill-lav">${ico("link")}아카이브 연결됨</span>` : `<span class="pill pill-cream">${ico("pencil-line")}직접 기록</span>`}
            </div>
            <span class="work">${esc(workChar(it))}</span>
            <h3>${esc(it.name)}</h3>
            <div class="qty-box">
              <span class="l"><b>현재 보유 수량</b><small>+를 누르면 새 개별 기록이 추가돼요</small></span>
              <span class="stepper">
                <button class="btn" data-qty="-1" aria-label="지금 보고 있는 개별 기록 삭제" ${n <= 1 ? "disabled" : ""}>${ico("minus")}</button>
                <span class="v" aria-live="polite"><b>${n}</b><small>개</small></span>
                <button class="btn btn-primary shadow" data-qty="1" aria-label="개별 기록 추가">${ico("plus")}</button>
              </span>
            </div>
          </div>
        </div>
        <div class="sec">
          <div class="sec-title">
            <span class="l">${acorn}나의 소장 기록 · 개별 기록</span>
            <span class="pager">
              <button class="btn" data-page="-1" aria-label="이전 기록">${ico("chevron-left", "ico-sm")}</button>
              <span class="c"><b id="pg-cur">${idx + 1}</b> / ${n}</span>
              <button class="btn" data-page="1" aria-label="다음 기록">${ico("chevron-right", "ico-sm")}</button>
            </span>
          </div>
          <div class="slider"><div class="slides" id="slides">
            ${it.units.map((u, i) => `<div class="unit" aria-hidden="${i !== idx}">
              <div class="unit-head"><span class="l"><span class="no-badge">${i + 1}</span>${i + 1}번째 굿즈</span>
                <span class="pill ${u.condition === "전시중" ? "pill-lav" : u.condition === "미개봉" ? "pill-acorn" : "pill-white"}">${esc(u.condition || "보관중")}</span></div>
              <div class="fields-2">
                <div class="f"><small>구매 가격</small><b>${u.price ? won(u.price) : "기록 없음"}</b></div>
                <div class="f"><small>구매일</small><b>${esc(u.date || "기록 없음")}</b></div>
                <div class="f"><small>구매처</small><b>${esc(u.store || "기록 없음")}</b></div>
                <div class="f"><small>보관 위치</small><b>${esc(u.location || "기록 없음")}</b></div>
              </div>
              ${u.memo ? `<div class="memo-box"><small>개인 메모</small><p>${esc(u.memo)}</p></div>` : ""}
            </div>`).join("")}
          </div></div>
          <div class="slider-foot">
            <span class="dots">${it.units.map((_, i) => `<button data-dot="${i}" aria-label="${i + 1}번째 기록 보기" aria-current="${i === idx}"></button>`).join("")}</span>
            <span class="sum">${n}개 합계 <b>${won(sum)}</b> · 평균 ${won(Math.round(sum / n))}</span>
          </div>
        </div>
        ${p ? `<div class="sec">
          <div class="sec-title"><span class="l ink">${ico("archive")}연결된 공통 상품 정보 (아카이브)</span>${verifyPill(p.verify)}</div>
          <div class="archive-box">
            <div class="fields-3">
              <div class="f"><small>출시 시기</small><b>${esc(p.release || "–")}</b></div>
              <div class="f"><small>최초 정가</small><b>${esc(p.price || "–")}</b></div>
              <div class="f"><small>공식 판매처</small><b>${esc(p.store || "–")}</b></div>
            </div>
            <div class="archive-foot"><span>마지막 정보 확인 · ${esc(p.checkedAt || "확인 전")}</span>
              <a class="link-btn" href="#/archive" data-arc-focus="${p.id}" data-close>아카이브에서 보기${ico("arrow-up-right")}</a></div>
          </div>
        </div>` : ""}`,
      foot: `<button class="btn btn-text" data-del-item>${ico("trash-2", "ico-sm")}컬렉션에서 삭제</button>
        <span class="right"><button class="btn btn-primary shadow" data-edit-unit>${ico("pencil", "ico-sm")}이 기록 수정하기</button></span>`,
      onMount(root) {
        const go = (i) => {
          idx = Math.max(0, Math.min(n - 1, i));
          $("#slides", root).style.transform = `translateX(-${idx * 100}%)`;
          $("#pg-cur", root).textContent = idx + 1;
          $$(".unit", root).forEach((u, j) => u.setAttribute("aria-hidden", j !== idx));
          $$("[data-dot]", root).forEach((d, j) => d.setAttribute("aria-current", j === idx));
          $('[data-page="-1"]', root).disabled = idx === 0;
          $('[data-page="1"]', root).disabled = idx === n - 1;
        };
        go(idx);
        root.addEventListener("click", (e) => {
          const t = e.target.closest("button, a");
          if (!t || !root.contains(t)) return;
          if (t.dataset.page) go(idx + +t.dataset.page);
          if (t.dataset.dot) go(+t.dataset.dot);
          if (t.dataset.qty === "1") {
            const base = it.units[idx] || {};
            it.units.push({ price: base.price || 0, date: today(), store: base.store || "", location: base.location || "", condition: "보관중", memo: "" });
            save(); render(); openDetail(it.id, it.units.length - 1);
            toast(`${it.units.length}번째 기록을 추가했어요. 수정하기로 내용을 채워 주세요`);
          }
          if (t.dataset.qty === "-1" && n > 1) {
            if (!confirm(`${idx + 1}번째 개별 기록을 삭제할까요? 되돌릴 수 없어요.`)) return;
            it.units.splice(idx, 1); save(); render(); openDetail(it.id, Math.max(0, idx - 1));
            toast("개별 기록을 삭제했어요");
          }
          if ("delItem" in t.dataset) {
            if (!confirm(`'${it.name}'의 기록 ${n}개를 모두 컬렉션에서 삭제할까요? 되돌릴 수 없어요.`)) return;
            db.items = db.items.filter((x) => x.id !== it.id); save(); closeModal(); render();
            toast("컬렉션에서 삭제했어요");
          }
          if ("editUnit" in t.dataset) openRegister({ itemId: it.id, unitIdx: idx });
        });
      },
    });
  }

  /* register / edit form */
  function openRegister({ productId = null, itemId = null, unitIdx = 0, fromWish = null } = {}) {
    const editing = itemId ? db.items.find((i) => i.id === itemId) : null;
    const unit = editing ? editing.units[unitIdx] : null;
    const p = productId ? product(productId) : editing && editing.productId ? product(editing.productId) : null;
    const src = editing || fromWish || p || {};
    const priceVal = unit ? unit.price : fromWish ? fromWish.expected : "";
    const opt = (arr, v) => arr.map((x) => `<option ${x === v ? "selected" : ""}>${x}</option>`).join("");

    openModal({
      title: editing ? `${unitIdx + 1}번째 기록 수정` : "굿즈 등록하기",
      body: `<form class="form" id="reg-form" novalidate>
        ${editing ? "" : `<label class="full">아카이브 상품 연결 <span class="opt">(선택)</span>
          <select name="productId"><option value="">연결 없이 직접 기록</option>
            ${db.products.map((x) => `<option value="${x.id}" ${p && p.id === x.id ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label>`}
        <label class="full">굿즈명 <input name="name" required value="${esc(src.name || "")}" placeholder="예: 도토리 숲의 다람쥐 아크릴 스탠드" /></label>
        <label>작품 <span class="opt">(선택)</span><input name="work" value="${esc(src.work || "")}" list="dl-works" /></label>
        <label>캐릭터 <span class="opt">(선택)</span><input name="character" value="${esc(src.character || "")}" /></label>
        <label>종류 <select name="category">${opt(CATS, src.category || "아크릴 스탠드")}</select></label>
        <label>상태 <select name="condition">${opt(CONDITIONS, unit ? unit.condition : "보관중")}</select></label>
        <label>구매 가격 (원) <span class="opt">(선택)</span><input name="price" inputmode="numeric" value="${priceVal || ""}" placeholder="0" /></label>
        <label>구매일 <span class="opt">(선택)</span><input name="date" type="date" value="${esc(unit ? unit.date : today())}" /></label>
        <label>구매처 <span class="opt">(선택)</span><input name="store" value="${esc(unit ? unit.store : "")}" /></label>
        <label>보관 위치 <span class="opt">(선택)</span><input name="location" value="${esc(unit ? unit.location : "")}" /></label>
        <label class="full">개인 메모 <span class="opt">(선택)</span><textarea name="memo">${esc(unit ? unit.memo : "")}</textarea></label>
        <p class="note full">${acorn}굿즈명만 있어도 저장돼요. 나머지는 나중에 채워도 괜찮아요.</p>
        <p class="error full" id="reg-err" hidden>굿즈명을 입력해 주세요.</p>
        <datalist id="dl-works">${[...new Set(db.products.map((x) => x.work))].map((w) => `<option value="${esc(w)}">`).join("")}</datalist>
      </form>`,
      foot: `<span class="right"><button class="btn btn-cream" data-close>취소</button>
        <button class="btn btn-primary shadow" type="submit" form="reg-form">${ico("check", "ico-sm")}${editing ? "변경 사항 저장" : "컬렉션에 저장"}</button></span>`,
      onMount(root) {
        const form = $("#reg-form", root);
        const link = form.productId;
        if (link) link.addEventListener("change", () => {
          const x = product(link.value);
          if (!x) return;
          form.name.value = x.name; form.work.value = x.work; form.character.value = x.character; form.category.value = x.category;
          if (!form.store.value) form.store.value = x.store;
        });
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const v = Object.fromEntries(new FormData(form));
          if (!v.name.trim()) { $("#reg-err", root).hidden = false; form.name.focus(); return; }
          const u = { price: Number(String(v.price).replace(/[^\d]/g, "")) || 0, date: v.date, store: v.store.trim(), location: v.location.trim(), condition: v.condition, memo: v.memo.trim() };
          const meta = { name: v.name.trim(), work: v.work.trim(), character: v.character.trim(), category: v.category };
          if (editing) {
            Object.assign(editing, meta); editing.units[unitIdx] = u;
            save(); render(); openDetail(editing.id, unitIdx); toast("변경 사항을 저장했어요");
            return;
          }
          const pid = (link && link.value) || null;
          const existing = pid && db.items.find((i) => i.productId === pid);
          if (existing) { existing.units.push(u); existing.createdAt = new Date().toISOString(); }
          else db.items.unshift({ id: uid("c"), productId: pid, ...meta, createdAt: new Date().toISOString(), units: [u] });
          if (fromWish) db.wishes = db.wishes.filter((w) => w.id !== fromWish.id);
          save(); closeModal();
          ui.col = { ...ui.col, q: "", cat: "", work: "", character: "", sort: "recent" };
          if (route() !== "collection") location.hash = "#/collection"; else render();
          toast(existing ? `보유 수량이 ${existing.units.length}개가 됐어요` : "컬렉션에 저장했어요");
        });
      },
    });
  }

  function openProductForm() {
    openModal({
      title: "아카이브에 새 상품 정보 등록",
      body: `<form class="form" id="prod-form" novalidate>
        <label class="full">공식 상품명 <input name="name" required /></label>
        <label>작품 <input name="work" /></label>
        <label>캐릭터 <input name="character" /></label>
        <label>종류 <select name="category">${CATS.map((c) => `<option>${c}</option>`).join("")}</select></label>
        <label>출시 시기 <input name="release" type="month" /></label>
        <label>최초 정가 <input name="price" placeholder="예: 24,000원 / ¥1,650" /></label>
        <label>공식 판매처 <input name="store" /></label>
        <label class="full">출처 URL <span class="opt">(선택)</span><input name="url" type="url" placeholder="https://" /></label>
        <label class="full">정보 상태 <select name="verify"><option value="user">사용자 제공 · 내가 직접 확인한 정보</option><option value="unverified">미확인 · 소문이나 추정 정보</option></select></label>
        <p class="note full">${acorn}공식 확인 표시는 출처 확인 후 붙어요. 지금은 사용자 제공 정보로 저장돼요.</p>
        <p class="error full" id="prod-err" hidden>공식 상품명을 입력해 주세요.</p>
      </form>`,
      foot: `<span class="right"><button class="btn btn-cream" data-close>취소</button>
        <button class="btn btn-primary shadow" type="submit" form="prod-form">${ico("check", "ico-sm")}아카이브에 등록</button></span>`,
      onMount(root) {
        $("#prod-form", root).addEventListener("submit", (e) => {
          e.preventDefault();
          const v = Object.fromEntries(new FormData(e.target));
          if (!v.name.trim()) { $("#prod-err", root).hidden = false; e.target.name.focus(); return; }
          db.products.unshift({ id: uid("p"), ...Object.fromEntries(Object.entries(v).map(([k, x]) => [k, String(x).trim()])), checkedAt: today() });
          save(); closeModal(); ui.arc = { q: "", verify: "", cat: "" }; render();
          toast("아카이브에 등록했어요");
        });
      },
    });
  }

  function openWishForm({ wishId = null, productId = null } = {}) {
    const w = wishId ? db.wishes.find((x) => x.id === wishId) : null;
    const p = productId ? product(productId) : null;
    const src = w || (p ? { ...p, release: p.release } : {});
    openModal({
      title: w ? "위시 굿즈 수정" : "위시 굿즈 추가",
      body: `<form class="form" id="wish-form" novalidate>
        <label class="full">아카이브 상품 연결 <span class="opt">(선택)</span>
          <select name="productId"><option value="">연결 없이 직접 메모</option>
          ${db.products.map((x) => `<option value="${x.id}" ${(w ? w.productId : productId) === x.id ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label>
        <label class="full">굿즈명 <input name="name" required value="${esc(src.name || "")}" /></label>
        <label>작품 <input name="work" value="${esc(src.work || "")}" /></label>
        <label>캐릭터 <input name="character" value="${esc(src.character || "")}" /></label>
        <label>종류 <select name="category">${CATS.map((c) => `<option ${c === src.category ? "selected" : ""}>${c}</option>`).join("")}</select></label>
        <label>우선순위 <select name="priority">${Object.entries(PRIORITY).map(([k, v]) => `<option value="${k}" ${(w ? w.priority : "medium") === k ? "selected" : ""}>${v.label}</option>`).join("")}</select></label>
        <label>예상가 (원) <input name="expected" inputmode="numeric" value="${w ? w.expected || "" : ""}" /></label>
        <label>발매 시기 <input name="release" type="month" value="${esc(src.release || "")}" /></label>
        <label class="full">희망 구매처 <input name="store" value="${esc(w ? w.store : p ? p.store : "")}" /></label>
        <label class="full">메모 <textarea name="memo">${esc(w ? w.memo : "")}</textarea></label>
        <p class="error full" id="wish-err" hidden>굿즈명을 입력해 주세요.</p>
      </form>`,
      foot: `<span class="right"><button class="btn btn-cream" data-close>취소</button>
        <button class="btn btn-acorn shadow" type="submit" form="wish-form">${ico("heart", "ico-sm")}${w ? "변경 사항 저장" : "위시리스트에 담기"}</button></span>`,
      onMount(root) {
        const form = $("#wish-form", root);
        form.productId.addEventListener("change", () => {
          const x = product(form.productId.value); if (!x) return;
          form.name.value = x.name; form.work.value = x.work; form.character.value = x.character; form.category.value = x.category; form.release.value = x.release; if (!form.store.value) form.store.value = x.store;
        });
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const v = Object.fromEntries(new FormData(form));
          if (!v.name.trim()) { $("#wish-err", root).hidden = false; form.name.focus(); return; }
          const data = { productId: v.productId || null, name: v.name.trim(), work: v.work.trim(), character: v.character.trim(), category: v.category, priority: v.priority,
            expected: Number(String(v.expected).replace(/[^\d]/g, "")) || 0, release: v.release, store: v.store.trim(), memo: v.memo.trim() };
          if (w) Object.assign(w, data); else db.wishes.push({ id: uid("w"), ...data });
          save(); closeModal(); render();
          toast(w ? "위시 정보를 저장했어요" : "위시리스트에 담았어요");
        });
      },
    });
  }

  /* ───────── events ───────── */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-act],[data-open],[data-col-cat],[data-view],[data-arc-cat],[data-add-product],[data-wish-toggle],[data-wish-buy],[data-wish-edit],[data-wish-del],[data-period],[data-metric],[data-sort],[data-switch],[data-close],[data-overlay],[data-arc-focus]");
    if (!t) return;
    if (t.matches("[data-overlay]") && e.target !== t) return;
    const d = t.dataset;

    if (d.arcFocus) {
      ui.arc = { q: "", verify: "", cat: "" };
      if ("close" in d) closeModal();
      setTimeout(() => { const el = $("#prod-" + d.arcFocus); if (el) { el.scrollIntoView({ block: "center" }); el.style.outline = "3px solid var(--lavender-deep)"; setTimeout(() => (el.style.outline = ""), 1600); } }, 60);
      return;
    }
    if ("close" in d || "overlay" in d) return closeModal();
    if (d.open) return openDetail(d.open);

    switch (d.act) {
      case "register": return openRegister();
      case "toggle-price": ui.hidePrice = !ui.hidePrice; return render('[data-act="toggle-price"]');
      case "reset-col": ui.col = { ...ui.col, q: "", work: "", character: "", cat: "" }; return render();
      case "new-product": return openProductForm();
      case "new-wish": return openWishForm();
      case "toggle-table": ui.stats.table = !ui.stats.table; return render('[data-act="toggle-table"]');
      case "csv": return exportCsv();
      case "export": {
        const stamp = new Date();
        db.settings.lastBackup = `${stamp.toISOString().slice(0, 10)} ${stamp.toTimeString().slice(0, 5)}`;
        save();
        download(new Blob([JSON.stringify({ app: "MOA", version: 1, exportedAt: stamp.toISOString(), ...db }, null, 2)], { type: "application/json" }), `moa-backup-${today()}.json`);
        toast("백업 파일을 내보냈어요");
        return render();
      }
      case "import": return $("#import-file").click();
      case "reset-sample":
        if (!confirm("지금 기록을 지우고 샘플 데이터로 되돌릴까요? 백업하지 않은 기록은 사라져요.")) return;
        db = sample(); save(); ui.hidePrice = db.settings.hidePriceDefault; render(); return toast("샘플 데이터로 되돌렸어요");
    }
    if (d.colCat !== undefined) { ui.col.cat = d.colCat; return render(); }
    if (d.view) { ui.col.view = d.view; return render(`[data-view="${d.view}"]`); }
    if (d.arcCat !== undefined) { ui.arc.cat = d.arcCat; return render(); }
    if (d.addProduct) return openRegister({ productId: d.addProduct });
    if (d.wishToggle) {
      const w = wishOf(d.wishToggle);
      if (w) { db.wishes = db.wishes.filter((x) => x !== w); save(); render(`[data-wish-toggle="${d.wishToggle}"]`); return toast("위시리스트에서 뺐어요"); }
      return openWishForm({ productId: d.wishToggle });
    }
    if (d.wishBuy) { const w = db.wishes.find((x) => x.id === d.wishBuy); return w && openRegister({ productId: w.productId, fromWish: w }); }
    if (d.wishEdit) return openWishForm({ wishId: d.wishEdit });
    if (d.wishDel) {
      const w = db.wishes.find((x) => x.id === d.wishDel);
      if (w && confirm(`'${w.name}'을(를) 위시리스트에서 삭제할까요?`)) { db.wishes = db.wishes.filter((x) => x !== w); save(); render(); toast("위시리스트에서 삭제했어요"); }
      return;
    }
    if (d.period) { ui.stats.period = d.period; return render(`[data-period="${d.period}"]`); }
    if (d.metric) { ui.stats.metric = d.metric; return render(`[data-metric="${d.metric}"]`); }
    if (d.sort) {
      const s = ui.stats.sort;
      ui.stats.sort = s.key === d.sort ? { key: d.sort, dir: -s.dir } : { key: d.sort, dir: d.sort === "idx" ? 1 : -1 };
      return render(`[data-sort="${d.sort}"]`);
    }
    if (d.switch) {
      db.settings[d.switch] = !db.settings[d.switch];
      if (d.switch === "hidePriceDefault") ui.hidePrice = db.settings.hidePriceDefault;
      save(); render(`[data-switch="${d.switch}"] .switch`);
    }
  });

  document.addEventListener("input", (e) => {
    const id = e.target.id;
    if (id === "col-q") { ui.col.q = e.target.value; render("#col-q"); }
    if (id === "arc-q") { ui.arc.q = e.target.value; render("#arc-q"); }
    if (id === "nick") { db.profile.nickname = e.target.value.trim() || "이름 없는 다람쥐"; save(); }
  });
  document.addEventListener("change", (e) => {
    const id = e.target.id, v = e.target.value;
    if (id === "col-work") { ui.col.work = v; ui.col.character = ""; render("#col-work"); }
    if (id === "col-char") { ui.col.character = v; render("#col-char"); }
    if (id === "col-sort") { ui.col.sort = v; render("#col-sort"); }
    if (id === "arc-verify") { ui.arc.verify = v; render("#arc-verify"); }
    if (id === "nick") { render(); toast("닉네임을 저장했어요"); }
    if (id === "import-file" && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const d = JSON.parse(reader.result);
          if (!Array.isArray(d.items) || !Array.isArray(d.products) || !Array.isArray(d.wishes)) throw new Error("shape");
          if (!confirm(`백업 파일로 복원할까요? 공통 상품 ${d.products.length}건 · 소장 기록 ${d.items.length}건 · 위시 ${d.wishes.length}건으로 바뀌어요.`)) return;
          const base = sample();
          db = { profile: { ...base.profile, ...d.profile }, settings: { ...base.settings, ...d.settings }, products: d.products, items: d.items, wishes: d.wishes, recentViewed: d.recentViewed || [] };
          save(); ui.hidePrice = db.settings.hidePriceDefault; render(); toast("백업 파일로 복원했어요");
        } catch (err) {
          toast("MOA 백업 파일이 아니에요. 내보내기로 만든 .json 파일을 골라 주세요");
        }
      };
      reader.readAsText(e.target.files[0]);
      e.target.value = "";
    }
  });
  document.addEventListener("keydown", (e) => {
    const modal = $("#modal-root .dialog");
    if (!modal) return;
    if (e.key === "Escape") return closeModal();
    if (e.key === "Tab") {
      const f = $$('button:not([disabled]), [href], input, select, textarea', modal).filter((x) => x.offsetParent !== null && !x.closest('[aria-hidden="true"]'));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener("hashchange", () => { closeModal(); render(); window.scrollTo(0, 0); });
  window.addEventListener("load", icons);

  render();
})();
