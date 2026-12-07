"use strict";

const imageUrls = {
  "pouch-1.jpg": "https://velog.velcdn.com/images/hyernglee/post/db7383e0-9c99-4e29-8475-67185a7d38e3/image.jpg",
  "pouch-2.jpg": "https://velog.velcdn.com/images/hyernglee/post/e73c7bf5-bf7a-4b99-9082-7a132c6f16bc/image.jpg",
  "pouch-3.jpg": "https://velog.velcdn.com/images/hyernglee/post/5845cb97-df29-46b8-b6bf-6387709e5385/image.jpg",
  "pouch-4.jpg": "https://velog.velcdn.com/images/hyernglee/post/56b03ab0-6456-4749-b43a-4d7955f501ba/image.jpg",
  "pouch-5.jpg": "https://velog.velcdn.com/images/hyernglee/post/319767bd-a534-4e9b-9912-bd08ec353463/image.jpg",
  "pouch-6.jpg": "https://velog.velcdn.com/images/hyernglee/post/63743fca-76f2-45cc-bcb7-7c1f9e3e63a6/image.jpg",
  "pouch-7.jpg": "https://velog.velcdn.com/images/hyernglee/post/c694644c-3828-40e8-9987-a9eb2c770f92/image.jpg",
  "pouch-8.jpg": "https://velog.velcdn.com/images/hyernglee/post/ab58ce77-e9fb-4012-9f8a-372486a46db2/image.jpg",
};
const products = {
  monogram: ["빈티지 모노그램 파우치", 3200, "pouch-1.jpg"],
  floral: ["플라워 미니 파우치", 1850, "pouch-2.jpg"],
  pink: ["핑크 레더 파우치", 2400, "pouch-3.jpg"],
  cotton: ["오프화이트 코튼 파우치", 1200, "pouch-4.jpg"],
  mustard: ["머스터드 미니 포치", 4900, "pouch-8.jpg"],
  character: ["캐릭터 조리개 파우치", 11000, "pouch-5.jpg"],
  cat: ["고양이 조리개 파우치", 2980, "pouch-6.jpg"],
  charcoal: ["차콜 코튼 조리개 파우치", 500, "pouch-7.jpg"],
  canvas: ["내추럴 캔버스 조리개 파우치", 1000, "pouch-4.jpg"],
  leather: ["미니 레더 조리개 파우치", 7000, "pouch-8.jpg"],
};

const mascotUrls = {
  parcel: "https://velog.velcdn.com/images/hyernglee/post/58790e51-70b6-40f1-a5f8-9a80eae1fab2/image.png",
  search: "https://velog.velcdn.com/images/hyernglee/post/7d0e9660-8bcf-4995-aed3-0b0284e8c33f/image.png",
  shipping: "https://velog.velcdn.com/images/hyernglee/post/893f7c73-274d-465d-9de8-23ac9d88b63b/image.png",
  complete: "https://velog.velcdn.com/images/hyernglee/post/6fa9934f-1549-4dcb-94e8-15c3f7aeb072/image.png",
};
const mercariLogo = '<img class="mercari-logo" src="https://velog.velcdn.com/images/hyernglee/post/794cb8a9-70db-4ee3-be4b-bcefffb9da4b/image.png" width="316" height="96" alt="Mercari">';

const recommendedIds = ["monogram", "floral", "character", "cat"];

const meanings = [
  { id: "mini", label: "미니 파우치", japanese: "ポーチ", ids: ["monogram", "floral", "pink", "cotton", "mustard"] },
  { id: "drawstring", label: "조리개 파우치", japanese: "巾着", ids: ["character", "cat", "charcoal", "canvas", "leather"] },
];
const allPouches = { id: "all", label: "파우치 전체", ids: meanings.map(item => item.ids[0]) };
const broadPouchQuery = /^(파우치|pouch)$/i;

const recentStorageKey = "buyee-v3-recent-products";
const recentLimit = 4;

function readRecentProducts() {
  try {
    const stored = JSON.parse(localStorage.getItem(recentStorageKey));
    return Array.isArray(stored)
      ? [...new Set(stored.filter(id => typeof id === "string" && Object.hasOwn(products, id)))].slice(0, recentLimit)
      : [];
  } catch {
    return [];
  }
}

const state = {
  screen: "home",
  query: "",
  submittedQuery: "",
  matches: [],
  meaning: null,
  sort: "recommended",
  saved: new Set(),
  cart: new Set(),
  signedIn: false,
  recent: readRecentProducts(),
  productId: null,
  productSource: "home",
  productFromRecent: false,
  paymentIds: [],
  included: new Set(),
  previousConfig: null,
  method: null,
  deliveries: [],
  point: null,
  hoverPoint: null,
  question: "",
  separate: new Set(),
};

const screen = document.querySelector("#screen");
const searchForm = document.querySelector("#search");
const queryInput = searchForm.elements.query;
const money = amount => `${amount.toLocaleString("ko-KR")}엔`;
const escaped = value => String(value).replace(/[&<>"']/g, char =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]
);
const photo = (image, alt) => `<img src="${imageUrls[image]}" alt="${escaped(alt)}">`;
const cardPhoto = (image, alt) => `<span class="product-image">${photo(image, alt)}</span>`;
const mascot = (pose, style = "") => `<img class="${style ? `mascot ${style}` : "mascot"}" src="${mascotUrls[pose]}" width="1254" height="1254" alt="">`;
const action = (name, label, css = "", value = "") => `
  <button type="button" class="${css}" data-action="${name}" data-value="${value}">${label}</button>`;
const heading = (eyebrow, title, note = "") => `
  <header class="page-heading">
    ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ""}
    <h1 tabindex="-1">${title}</h1>
    ${note ? `<p class="secondary">${note}</p>` : ""}
  </header>`;

function rememberProduct(id) {
  state.recent = [id, ...state.recent.filter(previous => previous !== id)].slice(0, recentLimit);
  try {
    localStorage.setItem(recentStorageKey, JSON.stringify(state.recent));
  } catch {
    // The in-memory list still works when browser storage is unavailable.
  }
}

function renderLargeSearch() {
  return `<form class="large-search" role="search" aria-label="상품 검색">
    <label class="large-query">
      <span class="nav-icon nav-search" aria-hidden="true"></span>
      <input type="search" name="query" aria-label="상품 검색어" value="${escaped(state.query)}"
             placeholder="찾고 싶은 상품을 검색해 보세요" required>
    </label>
    <button type="submit" class="primary">검색</button>
  </form>`;
}

function renderSearchArea(results = "") {
  return `<section class="shell search-stack">
    <div class="home-search">
      <h1 class="sr-only" tabindex="-1">일본 상품 검색</h1>
      ${mascot("search", "search-mascot")}
      ${renderLargeSearch()}
      <div class="search-example"><span>추천 검색어</span>${action("quick-search", "파우치", "example-keyword", "파우치")}</div>
    </div>
    ${results}
  </section>`;
}

function renderHome() {
  return `
    ${renderSearchArea()}
    <section class="shell home-products" aria-labelledby="recommendations-title">
      <div class="section-title">
        <h2 id="recommendations-title">회원님을 위한 상품</h2>
        ${action("all-pouches", "파우치 전체 보기", "text-button")}
      </div>
      <div class="product-grid home-grid">${recommendedIds.map(renderProductCard).join("")}</div>
    </section>
    ${state.recent.length ? `<section class="shell home-products recent-products" aria-labelledby="recent-title">
      <div class="section-title"><h2 id="recent-title">최근 본 상품</h2></div>
      <div class="product-grid home-grid">${state.recent.map(renderProductCard).join("")}</div>
    </section>` : ""}`;
}

function renderSearch() {
  if (!state.matches.length) {
    return renderSearchArea(`<section class="panel search-step empty-search" aria-labelledby="results-title">
      ${mascot("search")}
      <h2 id="results-title">검색 결과가 없어요</h2>
      <p class="secondary">다른 검색어를 입력하거나 파우치 상품을 둘러보세요.</p>
      ${action("quick-search", "파우치 검색", "outline", "파우치")}
    </section>`);
  }
  return renderSearchArea(`${renderMeanings()}${state.meaning ? renderResults() : ""}`);
}

function renderSaved() {
  return `<section class="shell page">
    ${heading("", "찜한 상품")}
    ${state.saved.size ? `<div class="product-grid home-grid">${[...state.saved].map(renderProductCard).join("")}</div>`
      : `<div class="panel account-panel">
        <p class="secondary">상품의 하트를 눌러 찜 목록에 담아보세요.</p>
        ${action("all-pouches", "상품 둘러보기", "outline")}
      </div>`}
  </section>`;
}

function renderResults() {
  const ids = visibleProducts();
  const meaning = meanings.find(item => item.id === state.meaning);
  return `<section class="panel search-step results" aria-labelledby="results-title">
    <div class="section-title">
      <div>
        <h2 id="results-title" tabindex="-1">${(meaning ?? allPouches).label} 검색 결과</h2>
        <p class="secondary" role="status">${ids.length}개 상품</p>
      </div>
      <div class="segmented" aria-label="결과 정렬">
        <button type="button" data-action="sort" data-value="recommended" aria-pressed="${state.sort === "recommended"}">추천순</button>
        <button type="button" data-action="sort" data-value="lowest" aria-pressed="${state.sort === "lowest"}">낮은 가격순</button>
      </div>
    </div>
    <div class="product-grid">${ids.map(renderProductCard).join("")}</div>
  </section>`;
}

function renderGuide() {
  const steps = [
    ["search", "상품 찾기", "상품명으로 검색하고 사진과 상태를 확인하세요. 궁금한 부분은 사진에서 위치를 표시해 문의할 수 있어요."],
    ["parcel", "대리구매 요청하기", "원하는 상품을 상자바구니에 담고 결제를 요청하세요. Buyee가 상품을 대신 구매해 일본 창고에서 받아요."],
    ["shipping", "배송 상자 구성하기", "결제 진행 화면에서 상품을 함께 받을지, 나눠 받을지 정하세요. 배송료와 도착 예정일을 비교한 뒤 신청할 수 있어요."],
  ];
  return `<section class="shell page guide-page">
    ${heading("", "구매가이드")}
    <ol class="guide-steps" role="list">
      ${steps.map(([pose, title, description], index) => `<li>
        ${mascot(pose)}
        <div><h2>${index + 1}. ${title}</h2><p class="secondary">${description}</p></div>
      </li>`).join("")}
    </ol>
    ${renderLargeSearch()}
  </section>`;
}

function renderLogin() {
  return `<section class="shell page account-page">
    ${heading("", state.signedIn ? "내 계정" : "로그인")}
    <div class="panel account-panel">
      ${action("toggle-login", state.signedIn ? "로그아웃" : "로그인", "primary")}
    </div>
  </section>`;
}

function renderCart() {
  const ids = [...state.cart];
  const total = ids.reduce((sum, id) => sum + products[id][1], 0);
  return `<section class="shell page cart-page">
    ${heading("", "상자바구니")}
    ${ids.length ? `
      <ul class="cart-items">
        ${ids.map(id => {
          const [name, price, image] = products[id];
          return `<li class="panel cart-item">
            ${action("product", photo(image, "") + `<span>${name}</span>`, "cart-product", id)}
            <strong>${money(price)}</strong>
            ${action("remove-cart", "삭제", "outline small", id)}
          </li>`;
        }).join("")}
      </ul>
      <div class="cart-payment">
        <dl class="data-list">
          <div><dt>상품 금액</dt><dd>${money(total)}</dd></div>
          <div><dt>구매 수수료</dt><dd>${money(purchaseFee * ids.length)}</dd></div>
          <div class="total-row"><dt>1차 결제 합계</dt><dd>${money(total + purchaseFee * ids.length)}</dd></div>
        </dl>
        ${action("pay-cart", "결제 요청", "primary full")}
      </div>
    ` : `<div class="panel account-panel">
      <p class="secondary">상자바구니에 담긴 상품이 없어요.</p>
      ${action("search-screen", "상품 검색하기", "primary")}
    </div>`}
  </section>`;
}

function renderDeliveryStatus() {
  return `<section class="shell page delivery-page">
    ${heading("", "배송현황")}
    ${state.deliveries.length ? `<div class="delivery-list">
      ${state.deliveries.map(plan => `<article class="panel">
        <div class="section-title"><h2>배송 신청 완료</h2><strong>${plan.boxes}상자</strong></div>
        ${renderBoxes(plan)}
      </article>`).join("")}
    </div>` : '<div class="panel account-panel"><p class="secondary">배송 신청 내역이 없어요.</p></div>'}
  </section>`;
}

function renderMeanings() {
  const choices = broadPouchQuery.test(state.submittedQuery.replace(/\s+/g, "")) ? [allPouches, ...meanings] : meanings;
  return `<section class="panel search-step meaning-panel" aria-labelledby="meaning-title">
    <h2 id="meaning-title">찾는 상품 유형을 선택하세요</h2>
    ${choices.map(item => {
      const ids = item.ids.filter(id => state.matches.includes(id));
      if (!ids.length) return "";
      const selected = state.meaning === item.id;
      return `<button type="button" class="meaning-choice" data-action="meaning" data-value="${item.id}"
              aria-pressed="${selected}">
        <span><strong>${item.label}</strong>${item.japanese ? `<small lang="ja">${item.japanese}</small>` : ""}</span>
        <span class="meaning-samples">${ids.slice(0, 3).map(id => photo(products[id][2], "")).join("")}</span>
        <span class="meaning-mark" aria-hidden="true">${selected ? "✓" : "→"}</span>
      </button>`;
    }).join("")}
  </section>`;
}

function visibleProducts() {
  const meaning = meanings.find(item => item.id === state.meaning);
  const ids = meaning ? state.matches.filter(id => meaning.ids.includes(id)) : state.matches;
  return state.sort === "lowest" ? [...ids].sort((a, b) => products[a][1] - products[b][1]) : ids;
}

function renderProductCard(id) {
  const [name, price, image] = products[id];
  const saved = state.saved.has(id);
  const inCart = state.cart.has(id);
  return `<article class="product-card">
    <button type="button" class="product-link" data-action="product" data-value="${id}">
      ${cardPhoto(image, "")}
      <span class="product-copy">${mercariLogo}<strong>${name}</strong><span class="price">${money(price)}</span></span>
    </button>
    <button type="button" class="save" data-action="save" data-value="${id}" aria-pressed="${saved}" aria-label="${name} 찜"><svg class="heart-icon" aria-hidden="true"><use href="#heart-icon"/></svg></button>
    <button type="button" class="card-cart" data-action="card-cart" data-value="${id}" data-added="${inCart}" aria-label="${name} ${inCart ? "담기 취소하기" : "담기"}">
      <span class="cart-glyph" aria-hidden="true"><i class="nav-icon nav-cart"></i><i class="cart-check">×</i></span><span class="cart-label">${inCart ? "취소하기" : "담기"}</span>
    </button>
  </article>`;
}

function marker() {
  return state.point
    ? `<span class="marker" style="left:${state.point.x}%;top:${state.point.y}%" role="img" aria-label="선택한 위치"></span>`
    : "";
}

const purchaseFee = 500;

function renderProduct() {
  const [name, price, image] = products[state.productId];
  const inCart = state.cart.has(state.productId);
  const point = state.point ?? { x: 50, y: 50 };
  const backLabel = { home: "HOME", search: "← 검색 결과로 돌아가기", cart: "← 상자바구니로 돌아가기", saved: "← 찜한 상품으로 돌아가기" };
  const fromHome = state.productSource === "home";
  return `<section class="shell page product-page">
    ${action("back-to-products", backLabel[state.productSource], fromHome ? "back" : "back back-to-results")}
    <header class="page-heading">
      ${mercariLogo}
      <h1 tabindex="-1">${name}</h1>
    </header>
    <div class="detail-layout">
      <section>
        <p class="photo-hint">사진에 마우스를 올리거나 궁금한 부분을 눌러 문의하세요.</p>
        <div class="photo-frame product-photo" data-pinned="${Boolean(state.point)}"
             style="--point-x:${point.x}%;--point-y:${point.y}%">
          <button type="button" data-action="point" aria-label="사진에서 문의 위치 선택"
                  aria-describedby="photo-keys">${photo(image, name)}</button>
          ${marker()}
          <button class="inquiry-overlay" type="button" data-action="inquiry">
            <span class="inquiry-symbol" aria-hidden="true">?</span>
            <span><strong>이 부분에 대해 문의하기</strong><small>사진에 문의 위치가 함께 표시됩니다.</small></span>
          </button>
        </div>
        <p id="photo-keys" class="sr-only">Enter로 가운데 지점을 선택하고 방향키로 표시점을 옮길 수 있습니다.</p>
      </section>
      <aside class="panel purchase-panel">
        <p class="eyebrow">상품 가격</p>
        <strong class="large-price">${money(price)}</strong>
        <dl class="data-list">
          <div><dt>판매처</dt><dd>${mercariLogo}</dd></div>
          <div><dt>상품 상태</dt><dd>상태 양호</dd></div>
        </dl>
        <div class="payment-breakdown">
          <div><strong>1차 · 구매 요청 시</strong><span>${money(price + purchaseFee)}</span></div>
          <p class="secondary">상품가 ${money(price)} + 구매 수수료 ${money(purchaseFee)}</p>
          <div><strong>2차 · 창고 입고 후</strong></div>
          <p class="secondary">일본 국내 배송료(발생 시)와 국제 배송료를 확인해요.</p>
        </div>
        <div class="purchase-actions">
          ${action("purchase-screen", "대리구매 요청", "outline purchase-secondary")}
          ${action(inCart ? "cart-screen" : "add-cart",
            `<span class="nav-icon nav-cart" aria-hidden="true"></span>${inCart ? "상자바구니 보기" : "상자바구니 담기"}`, "primary")}
        </div>
      </aside>
    </div>
  </section>`;
}

function renderPurchase() {
  const [name, price, image] = products[state.productId];
  return `<section class="shell page order-page">
    ${action("product-screen", "← 상품 상세로 돌아가기", "back")}
    ${heading("", "1차 대리구매 요청을 확인해 주세요")}
    <div class="detail-layout">
      <section class="panel order-item">${photo(image, name)}<div>${mercariLogo}<h2>${name}</h2></div></section>
      <aside class="panel summary">
        <h2>예상 결제 금액</h2>
        <dl class="data-list costs">
          <div><dt>상품 금액</dt><dd>${money(price)}</dd></div>
          <div><dt>구매 수수료</dt><dd>${money(purchaseFee)}</dd></div>
          <div class="total-row"><dt>1차 결제 합계</dt><dd>${money(price + purchaseFee)}</dd></div>
        </dl>
        <p class="secondary">구매를 요청하면 상자바구니에서 결제를 진행할 수 있어요.</p>
        ${action("request-purchase", "구매 요청하기", "primary full")}
      </aside>
    </div>
  </section>`;
}

function renderInquiry() {
  const [name, , image] = products[state.productId];
  const reviewing = state.screen === "review";
  return `<section class="shell page inquiry-page ${reviewing ? "is-review" : ""}">
    ${heading(reviewing ? "전송 전 확인" : "상품 문의", reviewing ? "문의 내용을 확인해 주세요." : "문의 작성", name)}
    <div class="detail-layout">
      <section class="panel attachment">
        <div class="section-title"><h2>첨부 사진</h2>${action("product-screen", "위치 다시 고르기", "text-button")}</div>
        <div class="photo-frame">${photo(image, name)}${marker()}</div>
        
      </section>
      ${reviewing ? `
        <section class="panel inquiry">
          <h2>문의 내용</h2>
          <dl class="data-list">
            <div><dt>상품</dt><dd>${name}</dd></div>
            <div><dt>받는 곳</dt><dd>Buyee 고객지원</dd></div>
          </dl>
          <p class="question-copy">${escaped(state.question)}</p>
          <div class="actions">${action("inquiry", "수정하기", "outline")}${action("send", "문의 보내기", "primary")}</div>
        </section>` : `
        <form id="inquiry" class="panel inquiry">
          <h2>문의 양식</h2>
          <p class="secondary">선택한 위치에 대해 궁금한 점을 적어 주세요.</p>
          <label for="question">질문</label>
          <textarea id="question" name="question" rows="6" placeholder="궁금한 내용을 입력하세요." required>${escaped(state.question)}</textarea>
          <button type="submit" class="primary full" ${state.question.trim() ? "" : "disabled"}>작성 내용 확인</button>
        </form>`}
    </div>
  </section>`;
}

// Demo inventory: these products need three additional preparation days.
const preparationDays = { floral: 3, cotton: 3, character: 3, leather: 3 };
function arrivalWindow(type, items) {
  const preparation = Math.max(0, ...items.map(item => preparationDays[item.id] ?? 0));
  const first = preparation + (type === "together" ? 10 : 4);
  return [first, first + 2];
}
const deliveryLabels = { together: "같이 받는 상자", separate: "먼저 받는 상자" };
const deliveryDateFormat = new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric" });
const calendarMonthFormat = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long" });

function deliveryDate(base, days) {
  return new Date(base.getFullYear(), base.getMonth(), base.getDate() + days, 12);
}

function deliveryRange(base, [first, last]) {
  return `${deliveryDateFormat.format(deliveryDate(base, first))}–${deliveryDateFormat.format(deliveryDate(base, last))}`;
}

function firstOfCalendarMonth(offset, today = new Date()) {
  return new Date(today.getFullYear(), today.getMonth() + offset, 1, 12);
}

function renderCalendarMonth(base, shipments, monthOffset) {
  const today = deliveryDate(new Date(), 0);
  const first = firstOfCalendarMonth(monthOffset, today);
  const last = new Date(first.getFullYear(), first.getMonth() + 1, 0, 12);
  const firstWeekday = first.getDay();
  const windows = shipments.map(({ type, names, ids, days, key }) => {
    const [start, end] = days;
    return { type, names, ids, days, key, start: deliveryDate(base, start), end: deliveryDate(base, end) };
  });
  const weekCount = Math.ceil((firstWeekday + last.getDate()) / 7);
  const ranges = [];
  const rows = Array.from({ length: weekCount }, (_, week) => {
    const weekDates = Array.from({ length: 7 }, (_, column) => deliveryDate(first, week * 7 + column - firstWeekday));
    for (const { type, names, ids, days, key, start, end } of windows) {
      const visible = weekDates.filter(date => date >= first && date <= last && date >= start && date <= end);
      if (!visible.length) continue;
      const rangeInfo = `${deliveryLabels[type]} · ${deliveryRange(base, days)}`;
      ranges.push(`<div class="calendar-shipment ${type}" data-members="${ids.join(" ")}" data-range="${key}-${week}" style="--fill-delay:${Math.round((visible[0] - start) / 86400000) * 170}ms;--fill-time:${visible.length * 170}ms;--week:${week + 1};--column:${visible[0].getDay() + 1};--span:${visible.length}">
        <button type="button" class="calendar-range" data-action="calendar-range" aria-expanded="false" aria-label="${escaped(`${rangeInfo} · ${names.join(", ")}`)}"></button>
        <div class="calendar-popover" aria-hidden="true"><strong>${rangeInfo}</strong>
          <ul>${names.map(name => `<li>${escaped(name)}</li>`).join("")}</ul>
        </div>
      </div>`);
    }

    return `<tr>${weekDates.map(date => {
      if (date < first || date > last) return "<td></td>";
      const arrivals = windows.filter(({ start, end }) => date >= start && date <= end);
      return `<td><span class="calendar-day" ${+date === +today ? 'aria-current="date"' : ""}>${date.getDate()}
        ${arrivals.map(({ type }) => `<span class="sr-only"> ${deliveryLabels[type]} 예상 도착일</span>`).join("")}
      </span></td>`;
    }).join("")}</tr>`;
  });
  return `<table class="calendar-grid" aria-label="${calendarMonthFormat.format(first)} 배송 달력">
    <thead><tr>${["일", "월", "화", "수", "목", "금", "토"].map(day => `<th scope="col">${day}</th>`).join("")}</tr></thead>
    <tbody>${rows.join("")}</tbody>
  </table><div class="calendar-ranges">${ranges.join("")}</div>`;
}

function shippingItems() {
  return state.paymentIds.map(id => {
    const [name, price, image] = products[id];
    return { id, name, price, image };
  });
}

function currentPlan(separateIds = state.separate, items = shippingItems().filter(item => state.included.has(item.id))) {
  const together = items.filter(item => !separateIds.has(item.id));
  const separate = items.filter(item => separateIds.has(item.id));
  // Sample rates based on the contents of each box.
  const sharedRates = [0, 2400, 3050, 3650];
  const sharedFee = sharedRates[together.length] ?? (3650 + (together.length - 3) * 600);
  const shippingFee = sharedFee + separate.length * 2500;
  return { items, together, separate, shippingFee, boxes: separate.length + Number(together.length > 0) };
}

function renderMovePreview(item, separate, plan, base) {
  const nextSeparate = new Set(state.separate);
  if (separate) nextSeparate.delete(item.id);
  else nextSeparate.add(item.id);
  const included = state.included.has(item.id);
  const next = currentPlan(nextSeparate, included ? plan.items : [...plan.items, item]);
  const days = separate ? arrivalWindow("together", next.together) : arrivalWindow("separate", [item]);
  const delta = next.shippingFee - plan.shippingFee;
  return `<details class="move-preview"><summary>이동 미리보기</summary>
    <div><strong>${separate ? "같이 받는 경우" : "먼저 받는 경우"}</strong>
    <p>${deliveryRange(base, days)} 도착 예정</p>
    <p>총 ${next.boxes}상자 · ${money(next.shippingFee)}</p>
    <small>${delta ? `현재보다 ${money(Math.abs(delta))} ${delta > 0 ? "증가" : "절약"}` : "배송료 동일"}</small>
    </div></details>`;
}

function renderShippingItem(item, separate, canSplit, base, plan) {
  const selected = state.included.has(item.id);
  return `<article class="shipping-item selectable" data-selected="${selected}" draggable="${canSplit}" data-item="${item.id}">
    <button type="button" class="select-item" data-action="select-item" data-value="${item.id}" aria-pressed="${selected}" aria-label="${escaped(item.name)} 발송 선택"><span aria-hidden="true">${selected ? "✓" : "+"}</span></button>
    ${cardPhoto(item.image, item.name)}
    <div>
      <h3>${item.name}</h3>
      <p class="secondary">${deliveryRange(base, separate ? arrivalWindow("separate", [item]) : arrivalWindow("together", [...plan.together, item]))}</p>
      ${canSplit ? renderMovePreview(item, separate, plan, base) : ""}
      ${canSplit ? action("move-item", separate ? "함께 받기" : "먼저 받기", "outline small", item.id) : ""}
    </div>
  </article>`;
}

function renderBoxes(plan, base = plan.requestedAt ?? new Date(), monthOffset) {
  const boxes = plan.separate.map(item => ({ items: [item], type: "separate" }));
  if (plan.together.length) boxes.push({ items: plan.together, type: "together" });
  if (!boxes.length) return "";
  if (monthOffset == null) {
    const arrival = deliveryDate(base, Math.min(...boxes.map(box => arrivalWindow(box.type, box.items)[0])));
    const today = new Date();
    monthOffset = (arrival.getFullYear() - today.getFullYear()) * 12 + arrival.getMonth() - today.getMonth();
  }

  const shipments = [];
  for (const box of boxes) {
    const days = arrivalWindow(box.type, box.items);
    const key = box.type === "together" ? "together" : "separate-" + days[0];
    const names = box.items.map(item => item.name);
    const existing = shipments.find(group => group.key === key);
    const ids = box.items.map(item => item.id);
    if (existing) {
      existing.names.push(...names);
      existing.ids.push(...ids);
    } else shipments.push({ key, days, names, ids, type: box.type });
  }
  return `<div class="delivery-calendar" role="group" aria-label="예상 도착일" data-base="${base.getTime()}" data-shipments="${escaped(JSON.stringify(shipments))}" data-month="${monthOffset}">
    <strong class="calendar-heading">예상 도착일</strong>
    <div class="calendar-navigation">
      ${action("calendar-month", '<span aria-hidden="true">‹</span><span class="sr-only">이전 달</span>', "calendar-arrow", "-1")}
      <strong class="calendar-month" aria-live="polite">${calendarMonthFormat.format(firstOfCalendarMonth(monthOffset))}</strong>
      ${action("calendar-month", '<span aria-hidden="true">›</span><span class="sr-only">다음 달</span>', "calendar-arrow", "1")}
    </div>
    <div class="calendar-days">${renderCalendarMonth(base, shipments, monthOffset)}</div>
    <ul class="box-list">
      ${boxes.map(({ items, type }) => `<li data-box-items="${items.map(item => item.id).join(" ")}">
        <div class="calendar-box ${type}"><strong>${deliveryLabels[type]}</strong><span>${deliveryRange(base, arrivalWindow(type, items))}</span></div>
        <small>${items.map(item => item.name).join(" · ")}</small>
        ${action("locate-arrival", "달력에서 보기", "locate-arrival", items[0].id)}
      </li>`).join("")}
    </ul>
  </div>`;
}

function renderCost(plan) {
  const extra = plan.shippingFee - currentPlan(new Set()).shippingFee;
  return `<dl class="data-list costs">
    <div class="total-row"><dt>예상 국제 배송료</dt><dd>${money(plan.shippingFee)}</dd></div>
  </dl>
  ${extra > 0 ? `<p class="difference">모두 함께 받을 때보다 +${money(extra)}</p>` : ""}`;
}

const parcelMascot = mascot("parcel");

function renderShippingOption(value, label, itemLabel, timing, plan, selected) {
  const isSplit = value === "first";
  return `<button type="button" data-action="priority" data-value="${value}" aria-pressed="${selected}">
    <span class="option-art ${isSplit ? "option-art-split" : ""}" aria-hidden="true">
      ${parcelMascot.repeat(plan.boxes)}
    </span>
    <span class="option-copy">
      <strong>${label}</strong>
      <span class="option-item">${itemLabel}</span>
      <span class="option-timing">${plan.boxes}상자 · ${timing}</span>
      <span class="option-price">${money(plan.shippingFee)}</span>
    </span>
    <span class="option-check" aria-hidden="true"></span>
  </button>`;
}

function renderProgress(plan, review = false) {
  const stage = review ? 4 : !state.method ? 1 : plan.items.length ? 3 : 2;
  const labels = ["배송 방식", "상자 구성", "예상 결과", "신청 확인"];
  return `<div class="shipping-progress">
    <ol aria-label="배송 신청 단계">${labels.map((label, index) => {
      const step = index + 1;
      return `<li class="${step < stage ? "done" : ""}" ${step === stage ? 'aria-current="step"' : ""}>
        <b aria-hidden="true">${step < stage ? "✓" : step}</b>${label}</li>`;
    }).join("")}</ol>
  </div>`;
}

function renderShipping({ monthOffset } = {}) {
  const plan = currentPlan();
  const base = new Date();
  const available = shippingItems();
  const canSplit = available.length > 1;
  const first = available.find(item => state.included.has(item.id)) ?? available[0];
  const previewItems = plan.items.length ? plan.items : available;
  const togetherPlan = currentPlan(new Set(), previewItems);
  return `<section class="shell page shipping-page">
    ${heading("", "결제 진행", "배송 상자를 구성하고 도착 예정일과 배송료를 확인하세요.")}
    ${renderProgress(plan)}
    <section class="priority" aria-label="배송 구성 선택">
      <h2 class="planner-step"><span aria-hidden="true">1</span>배송 구성 선택</h2>
      <div class="priority-options">
        ${renderShippingOption("together", canSplit ? "모두 함께 받기" : "한 상자로 받기", `상품 ${previewItems.length}개 기준`, deliveryRange(base, arrivalWindow("together", previewItems)), togetherPlan, state.method === "together")}
        ${canSplit ? renderShippingOption("first", "준비된 상품 먼저 받기", first.name, `첫 상자 ${deliveryRange(base, arrivalWindow("separate", [first]))}`, currentPlan(new Set([first.id]), previewItems),
          state.method === "first" && state.separate.has(first.id)) : ""}
      </div>
    </section>
    <div class="shipping-edit-heading"><h2 class="planner-step split-step"><span aria-hidden="true">2</span>발송 상품 선택 <small>${plan.items.length} / ${available.length}개</small></h2>
      <button class="outline small" type="button" data-action="undo-shipping" ${state.previousConfig ? "" : "disabled"}>변경 취소</button>
    </div>
    <div class="shipping-layout">
      <section aria-label="배송 상품">
        ${(canSplit ? [["같이 받을 상품", "together", available.filter(item => !state.separate.has(item.id))], ["먼저 받을 상품", "separate", available.filter(item => state.separate.has(item.id))]] : [["받을 상품", "together", available]]).map(([label, type, items]) => `
          <section class="panel drop-zone" data-zone="${type}">
            <div class="section-title"><h2>${label}</h2><span class="secondary">${items.length}개</span></div>
            ${items.length ? `<div class="shipping-items">${items.map(item => renderShippingItem(item, type === "separate", canSplit, base, plan)).join("")}</div>`
              : '<p class="drop-empty secondary">상품을 여기로 끌어오거나 ‘먼저 받기’를 누르세요.</p>'}
          </section>`).join("")}
      </section>
      <aside class="panel summary">
        <div class="summary-heading">
          <h2 class="planner-step"><span aria-hidden="true">3</span>예상 결과</h2>
          <div class="summary-count">
            <span class="summary-parcels" aria-hidden="true">${parcelMascot.repeat(Math.min(plan.boxes, 3))}</span>
            <strong>${plan.boxes}상자</strong>
          </div>
        </div>
        ${plan.items.length ? renderBoxes(plan, base, monthOffset) : '<p class="estimate-empty">발송할 상품을 선택하면 예상 도착일이 표시돼요.</p>'}
        ${renderCost(plan)}
        <div class="shipping-estimate-note">
          <p class="secondary">일본 국내 배송료, 세금, 옵션 비용은 발생 시 별도입니다.</p>
          ${mascot("shipping", "shipping-mascot")}
        </div>
        <button type="button" data-action="checkout" class="primary full" ${plan.items.length && state.method ? "" : "disabled"}>신청 내용 확인</button>
      </aside>
    </div>
    <p id="shipping-status" class="sr-only" role="status"></p>
  </section>`;
}

function renderCheckout() {
  const plan = currentPlan();
  const itemTotal = plan.items.reduce((sum, item) => sum + item.price, 0);
  return `<section class="shell page checkout-page">
    ${action("shipping-screen", "배송 구성 수정", "back")}
    ${heading("배송 신청 확인", "발송 구성을 확인하세요.")}
    ${renderProgress(plan, true)}
    <div class="shipping-layout">
      <section class="checkout-main">
        <section class="panel"><h2>발송 상품</h2><div class="shipping-items">
          ${plan.items.map(item => `<article class="shipping-item">${cardPhoto(item.image, item.name)}<div><h3>${item.name}</h3></div></article>`).join("")}
        </div></section>
        <section class="panel"><div class="section-title"><h2>국제 배송</h2><strong>${plan.boxes}상자</strong></div>${renderBoxes(plan)}</section>
      </section>
      <aside class="panel summary">
        <h2>2차 결제 · 배송료</h2>
        <p class="secondary">상품 금액 ${money(itemTotal)}은 상품 결제 단계의 참고 금액입니다.</p>
        ${renderCost(plan)}
        <p class="secondary">일본 국내 배송료, 세금, 옵션 비용은 발생 시 별도입니다.</p>
        ${action("complete", "배송 신청 확정", "primary full")}
      </aside>
    </div>
  </section>`;
}

function renderComplete(isInquiry) {
  return `<section class="complete-page">
    <div class="panel complete-card">
      ${isInquiry ? '<span class="complete-mark" aria-hidden="true">✓</span>' : mascot("complete", "complete-mascot")}
      <h1 tabindex="-1">${isInquiry ? "문의 완료" : "배송 신청 완료"}</h1>
      <div class="actions">
        ${isInquiry ? action("product-screen", "상품으로 돌아가기", "outline") : ""}
        ${action(isInquiry ? "back-to-products" : "delivery-screen", isInquiry ? "상품 목록으로 돌아가기" : "배송현황 보기", "primary")}
      </div>
    </div>
  </section>`;
}

const views = {
  home: renderHome,
  search: renderSearch,
  guide: renderGuide,
  login: renderLogin,
  saved: renderSaved,
  cart: renderCart,
  product: renderProduct,
  purchase: renderPurchase,
  delivery: renderDeliveryStatus,
  inquiry: renderInquiry,
  review: renderInquiry,
  sent: () => renderComplete(true),
  shipping: renderShipping,
  checkout: renderCheckout,
  complete: () => renderComplete(false),
};

function render(update = {}) {
  const { focusTitle = false, restore } = update;
  const payment = ["shipping", "checkout"].includes(state.screen);
  const productViews = ["product", "purchase", "inquiry", "review", "sent"];
  const navView = productViews.includes(state.screen) ? state.productSource : state.screen;
  const navActions = { home: "home-screen", guide: "guide-screen", login: "login-screen", saved: "saved-screen",
    cart: "cart-screen", delivery: "delivery-screen", search: state.meaning === allPouches.id ? "all-pouches" : "browse-category" };
  const activeNav = payment ? "cart-screen" : navActions[navView];
  document.querySelector("#account-label").textContent = state.signedIn ? "내 계정" : "로그인";
  updateCartCount();
  document.querySelectorAll("nav [data-action]").forEach(button => {
    const active = button.dataset.action === activeNav &&
      (activeNav !== "browse-category" || button.dataset.value === state.meaning);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  if (queryInput.value !== state.query) queryInput.value = state.query;
  screen.innerHTML = views[state.screen](update);
  if (focusTitle) {
    window.scrollTo(0, 0);
    screen.querySelector("h1").focus({ preventScroll: true });
  } else if (restore) {
    screen.querySelector(restore)?.focus({ preventScroll: true });
  }
}

function show(next) {
  state.screen = next;
  render({ focusTitle: true });
}

function updateCartCount() {
  const badge = document.querySelector("#cart-count");
  badge.hidden = !state.cart.size;
  badge.textContent = state.cart.size;
  return badge;
}

function photoPoint(event, button) {
  const rect = button.getBoundingClientRect();
  const clamp = offset => Math.max(0, Math.min(100, Math.round(offset * 100)));
  return { x: clamp((event.clientX - rect.left) / rect.width), y: clamp((event.clientY - rect.top) / rect.height) };
}

function setPoint(event, button) {
  state.hoverPoint = null;
  state.point = event.detail ? photoPoint(event, button) : { x: 50, y: 50 };
  render({ restore: '[data-action="point"]' });
  screen.querySelector(".marker").classList.add("pin-placed");
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const cartFlights = new Map();

function flyToCart(button, id) {
  const target = document.querySelector('.topbar .utility-nav [data-action="cart-screen"] .nav-cart');
  const start = button.getBoundingClientRect();
  const end = target.getBoundingClientRect();
  const x = start.left + start.width / 2, y = start.top + start.height / 2;
  const dx = end.left + end.width / 2 - x, dy = end.top + end.height / 2 - y;
  const thumbnail = button.closest(".product-card").querySelector(".product-image img").cloneNode();
  thumbnail.className = "cart-flight";
  thumbnail.alt = "";
  // Position the path origin at the button, independent of the document scroll.
  const origin = document.createElement("span");
  origin.className = "cart-flight-origin";
  origin.style.left = `${x - 21}px`;
  origin.style.top = `${y - 21}px`;
  origin.append(thumbnail);
  document.body.append(origin);
  const frames = Array.from({length: 21}, (_, index) => {
    const t = index / 20, arc = 2 * t * (1 - t);
    const left = dx * (arc * .25 + t * t);
    const top = arc * dy * .87 + t * t * dy;
    const scale = .82 - .62 * t + .3 * Math.sin(Math.PI * t);
    return { transform: `translate(${left}px, ${top}px) scale(${scale})` };
  });
  const flight = thumbnail.animate(frames, { duration: 620, easing: "cubic-bezier(.28,.1,.52,1)", fill: "both" });
  cartFlights.set(id, flight);
  flight.finished.then(() => {
    if (!reducedMotion.matches && state.cart.has(id)) target.animate([{scale: "1"}, {scale: "1.25"}, {scale: "1"}], 240);
  }, () => {}).finally(() => {
    origin.remove();
    if (cartFlights.get(id) === flight) cartFlights.delete(id);
  });
}
const settle = "cubic-bezier(.2,.85,.25,1.04)";

function layoutPositions(selector, key) {
  return new Map(Array.from(screen.querySelectorAll(selector), node => [node.dataset[key], node.getBoundingClientRect()]));
}

function glide(node, from) {
  if (!from) return;
  const to = node.getBoundingClientRect();
  const x = from.left - to.left, y = from.top - to.top;
  if (Math.abs(x) + Math.abs(y) < 1) return;
  node.animate([{ transform: `translate(${x}px,${y}px)` }, { transform: "translate(0,0)" }], { duration: 400, easing: settle });
}

function countFee(node, from, to) {
  if (from === to) return;
  const start = performance.now();
  function frame(now) {
    if (!node.isConnected) return;
    const t = Math.min(1, (now - start) / 560);
    node.textContent = money(Math.round(to + (from - to) * (1 - t) ** 3));
    if (t < 1 && !reducedMotion.matches) requestAnimationFrame(frame);
    else node.textContent = money(to);
  }
  frame(start);
}

function refreshShipping(restore) {
  const cards = layoutPositions("[data-item]", "item");
  const ranges = layoutPositions("[data-range]", "range");
  const oldFee = Number(screen.querySelector(".costs dd").textContent.replace(/\D/g, ""));
  const oldStage = screen.querySelector('[aria-current="step"]').textContent;
  const calendar = screen.querySelector(".delivery-calendar");
  const plan = currentPlan();
  let monthOffset = calendar ? Number(calendar.dataset.month) : undefined;
  if (calendar && plan.items.length) {
    const base = new Date();
    const focusedId = screen.querySelector(restore)?.dataset.value;
    const first = plan.separate.find(item => item.id === focusedId) ??
      (plan.together.some(item => item.id === focusedId) ? null : plan.separate[0]);
    const days = first ? arrivalWindow("separate", [first]) : arrivalWindow("together", plan.together);
    const monthOf = day => {
      const date = deliveryDate(base, day);
      return (date.getFullYear() - base.getFullYear()) * 12 + date.getMonth() - base.getMonth();
    };
    if (monthOffset < monthOf(days[0]) || monthOffset > monthOf(days[1])) monthOffset = monthOf(days[0]);
  }
  render({ restore, monthOffset });
  if (!reducedMotion.matches) {
    screen.querySelectorAll("[data-item]").forEach(node => glide(node, cards.get(node.dataset.item)));
    screen.querySelectorAll("[data-range]").forEach(node => {
      glide(node, ranges.get(node.dataset.range) ?? ranges.values().next().value);
    });
    const reveal = [{ opacity: .45, translate: "0 7px" }, { opacity: 1, translate: "0 0" }];
    screen.querySelectorAll(".summary-count, .calendar-days, .box-list li, .estimate-empty, .costs").forEach((node, i) =>
      node.animate(reveal, { duration: 280, delay: Math.min(i, 6) * 30, fill: "backwards", easing: "ease-out" }));
    if (oldStage !== screen.querySelector('[aria-current="step"]').textContent) {
      screen.querySelector(".split-step").animate(reveal, 320);
    }
    countFee(screen.querySelector(".costs dd"), oldFee, plan.shippingFee);
  }
  document.querySelector("#shipping-status").textContent = `상품 ${plan.items.length}개, ${plan.boxes}상자, 예상 국제 배송료 ${money(plan.shippingFee)}`;
}

function rememberShipping() {
  state.previousConfig = { included: new Set(state.included), separate: new Set(state.separate), method: state.method };
}

function moveItem(id, intoSeparate) {
  if (!shippingItems().some(item => item.id === id)) return;
  if (state.separate.has(id) === intoSeparate) return;
  rememberShipping();
  state.included.add(id);
  state.method = "custom";
  if (intoSeparate) state.separate.add(id);
  else state.separate.delete(id);
  refreshShipping(`[data-action="move-item"][data-value="${id}"]`);
}

function searchProducts(value, meaning = null) {
  const query = value.trim();
  if (!query) return;
  const keyword = query.toLowerCase().replace(/\s+/g, "");
  const mini = /^(미니파우치|포치|ポーチ|minipouch)$/.test(keyword);
  const drawstring = /^(조리개파우치|조임파우치|조임주머니|주머니|巾着|巾着ポーチ|drawstringpouch)$/.test(keyword);
  const broad = broadPouchQuery.test(keyword);
  const exactMeaning = meanings.find(item => item.id === (mini ? "mini" : drawstring ? "drawstring" : ""));
  state.query = query;
  state.submittedQuery = query;
  state.matches = exactMeaning?.ids ?? (broad
    ? Object.keys(products)
    : Object.keys(products).filter(id => products[id][0].replace(/\s+/g, "").includes(keyword)));
  state.meaning = meaning;
  state.sort = "recommended";
  show("search");
  screen.querySelector(meaning ? ".results" : ".search-step").classList.add("is-opening");
  if (meaning) screen.querySelector("#results-title").focus();
  else screen.querySelector(".meaning-choice")?.focus({ preventScroll: true });
}

const footerContactTopics = {
  seller: "판매자 입점 신청",
  partner: "제휴·광고 문의",
  support: "1:1 문의",
};

const footerDocuments = {
  faq: ["자주 묻는 질문", `
    <details open><summary>상품의 특정 부분을 어떻게 문의하나요?</summary><p>상품 상세 사진에서 궁금한 위치를 선택한 뒤 ‘이 부분에 대해 문의하기’를 누르세요.</p></details>
    <details><summary>상품을 나눠서 받을 수 있나요?</summary><p>상자바구니에서 결제를 진행한 뒤 ‘준비된 상품 먼저 받기’를 선택하세요. 상자별 예상 도착일과 배송료를 확인할 수 있어요.</p></details>
    <details><summary>신청한 배송은 어디에서 볼 수 있나요?</summary><p>상단의 ‘배송현황’에서 신청한 배송을 확인할 수 있어요.</p></details>`],
  notices: ["공지사항", `
    <article><h3>예상 도착일 표시 변경</h3><p>배송 예상 결과에서 상자별 도착 날짜 범위를 타임라인으로 확인할 수 있습니다.</p></article>
    <article><h3>고객센터 메뉴 추가</h3><p>자주 묻는 질문, 공지사항, 1:1 문의를 고객센터에서 확인할 수 있습니다.</p></article>`],
  privacy: ["개인정보처리방침", `<p>최근 본 상품 목록은 이 브라우저에 저장됩니다. 고객센터 입력 내용은 서버에 전송되지 않습니다. 최근 본 상품 목록은 브라우저의 사이트 데이터를 삭제하면 지울 수 있습니다.</p>`],
  terms: ["이용약관", `<p>상품 금액과 국제 배송료는 결제 단계에서 각각 확인할 수 있습니다. 배송 신청 전에 상자 구성과 예상 도착일을 확인해 주세요.</p>`],
  disputes: ["분쟁 처리 절차", `<p>상품 또는 배송에 문제가 있다면 고객센터의 ‘1:1 문의’에 상황을 적어 주세요. 배송 구성과 도착 예정일은 배송현황에서 확인할 수 있습니다.</p>`],
  youth: ["청소년 보호 안내", `<p>문의 내용에 이름, 연락처, 주소 등 개인정보를 입력하지 마세요.</p>`],
};

const footerDialog = document.querySelector("#footer-dialog");
const footerDialogBody = document.querySelector("#footer-dialog-body");

function openFooterDialog(topic) {
  const contactTitle = footerContactTopics[topic];
  const [title, body] = contactTitle ? [contactTitle, `
    <form class="footer-contact-form">
      <label>제목 <input name="subject" maxlength="100" required></label>
      <label>문의 내용 <textarea name="message" rows="4" maxlength="1000" required></textarea></label>
      <button type="submit" class="footer-button footer-button-featured">작성 완료</button>
      <p role="status"></p>
    </form>`] : footerDocuments[topic];
  footerDialog.querySelector("h2").textContent = title;
  footerDialogBody.innerHTML = body;
  footerDialog.showModal();
}

footerDialogBody.addEventListener("submit", event => {
  event.preventDefault();
  event.target.reset();
  event.target.querySelector('[role="status"]').textContent = "작성이 완료됐습니다.";
});

const handlers = {
  "home-screen": () => {
    state.query = "";
    show("home");
  },
  "search-screen": () => {
    state.query = state.submittedQuery;
    show(state.submittedQuery ? "search" : "home");
    (screen.querySelector(".large-search input") ?? queryInput).focus();
  },
  "guide-screen": () => show("guide"),
  "footer-dialog": (_, button) => openFooterDialog(button.dataset.value),
  "login-screen": () => show("login"),
  "saved-screen": () => show("saved"),
  "cart-screen": () => show("cart"),
  "card-cart": (_, button) => {
    const id = button.dataset.value;
    const adding = !state.cart.has(id);
    if (adding) state.cart.add(id);
    else state.cart.delete(id);
    cartFlights.get(id)?.cancel();
    screen.querySelectorAll(`[data-action="card-cart"][data-value="${id}"]`).forEach(control => {
      control.dataset.added = String(adding);
      control.setAttribute("aria-label", products[id][0] + (adding ? " 담기 취소하기" : " 담기"));
      control.querySelector(".cart-label").textContent = adding ? "취소하기" : "담기";
    });
    updateCartCount();
    if (adding && !reducedMotion.matches) flyToCart(button, id);
  },
  "toggle-login": () => {
    state.signedIn = !state.signedIn;
    render({ restore: '[data-action="toggle-login"]' });
  },
  "add-cart": () => {
    state.cart.add(state.productId);
    render({ restore: '.purchase-panel [data-action="cart-screen"]' });
    screen.querySelector('.purchase-panel [data-action="cart-screen"]').classList.add("cart-added");
  },
  "remove-cart": (_, button) => {
    state.cart.delete(button.dataset.value);
    render({ restore: state.cart.size ? '[data-action="remove-cart"]' : '[data-action="search-screen"]' });
  },
  "pay-cart": () => {
    if (state.screen !== "cart" || !state.cart.size) return;
    state.paymentIds = [...state.cart];
    state.previousConfig = null;
    state.included.clear();
    state.method = null;
    state.separate.clear();
    show("shipping");
  },
  "quick-search": (_, button) => searchProducts(button.dataset.value),
  "all-pouches": () => searchProducts("파우치", allPouches.id),
  "browse-category": (_, button) => searchProducts("파우치", button.dataset.value),
  "delivery-screen": () => show("delivery"),
  "back-to-products": () => {
    state.screen = state.productSource;
    if (state.screen === "search") state.query = state.submittedQuery;
    render();
    const list = state.productFromRecent ? screen.querySelector(".recent-products") : screen;
    list?.querySelector(`[data-action="product"][data-value="${state.productId}"]`)?.focus();
  },
  "product-screen": () => show("product"),
  meaning: (_, button) => {
    state.meaning = button.dataset.value;
    render({ restore: `[data-action="meaning"][data-value="${state.meaning}"]` });
    screen.querySelector(".results").classList.add("is-opening");
  },
  sort: (_, button) => {
    state.sort = button.dataset.value;
    render({ restore: `[data-action="sort"][data-value="${state.sort}"]` });
  },
  save: (_, button) => {
    const id = button.dataset.value;
    if (state.saved.has(id)) state.saved.delete(id);
    else state.saved.add(id);
    if (state.screen === "saved") {
      render({ restore: state.saved.size ? '[data-action="save"]' : '[data-action="all-pouches"]' });
    } else {
      screen.querySelectorAll(`[data-action="save"][data-value="${id}"]`).forEach(control =>
        control.setAttribute("aria-pressed", String(state.saved.has(id))));
      if (!reducedMotion.matches) button.querySelector("svg").animate(
        [{scale: ".85"}, {scale: "1.22"}, {scale: "1"}], {duration: 320, easing: "ease-out"});
    }
  },
  product: (_, button) => {
    state.productSource = state.screen;
    state.productFromRecent = Boolean(button.closest(".recent-products"));
    state.productId = button.dataset.value;
    rememberProduct(state.productId);
    state.point = null;
    state.hoverPoint = null;
    state.question = "";
    show("product");
  },
  point: setPoint,
  inquiry: (event) => {
    state.point ??= (event.detail && state.hoverPoint) || { x: 50, y: 50 };
    show("inquiry");
  },
  send: () => show("sent"),
  "purchase-screen": () => show("purchase"),
  "request-purchase": () => {
    state.cart.add(state.productId);
    show("cart");
  },
  "shipping-screen": () => { if (state.screen === "checkout") show("shipping"); },
  "locate-arrival": (_, button) => {
    const calendar = button.closest(".delivery-calendar");
    const id = button.dataset.value;
    const shipment = JSON.parse(calendar.dataset.shipments).find(group => group.ids.includes(id));
    const date = deliveryDate(new Date(Number(calendar.dataset.base)), shipment.days[0]);
    const today = new Date();
    const offset = (date.getFullYear() - today.getFullYear()) * 12 + date.getMonth() - today.getMonth();
    updateCalendarMonth(calendar, offset);
    const range = calendar.querySelector(`[data-members~="${id}"] .calendar-range`);
    range?.focus();
    range?.setAttribute("aria-expanded", "true");
  },
  "calendar-month": (_, button) => {
    const calendar = button.closest(".delivery-calendar");
    updateCalendarMonth(calendar, Number(calendar.dataset.month) + Number(button.dataset.value));
  },
  "calendar-range": (_, button) => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.removeAttribute("data-dismissed");
    button.setAttribute("aria-expanded", String(!expanded));
  },
  priority: (_, button) => {
    if (button.getAttribute("aria-pressed") === "true") return;
    rememberShipping();
    const previous = currentPlan();
    const { value } = button.dataset;
    state.separate.clear();
    state.method = value;
    if (value === "first") state.separate.add((previous.items[0] ?? shippingItems()[0]).id);
    refreshShipping(`[data-action="priority"][data-value="${value}"]`);
  },
  "select-item": (_, button) => {
    rememberShipping();
    const id = button.dataset.value;
    if (state.included.has(id)) state.included.delete(id);
    else state.included.add(id);
    if (state.method === "first") {
      const available = shippingItems();
      state.separate = new Set([(available.find(item => state.included.has(item.id)) ?? available[0]).id]);
    }
    refreshShipping(`[data-action="select-item"][data-value="${id}"]`);
  },
  "move-item": (_, button) => moveItem(button.dataset.value, !state.separate.has(button.dataset.value)),
  "undo-shipping": () => {
    if (!state.previousConfig) return;
    Object.assign(state, state.previousConfig);
    state.previousConfig = null;
    refreshShipping('[data-action="priority"]');
  },
  checkout: () => { if (state.screen === "shipping" && state.method && state.included.size) show("checkout"); },
  complete: () => {
    if (state.screen !== "checkout" || !state.paymentIds.length) return;
    state.deliveries.unshift({ ...currentPlan(), requestedAt: new Date() });
    state.included.forEach(id => state.cart.delete(id));
    state.paymentIds = [];
    state.separate.clear();
    show("complete");
  },
};

function updateCalendarMonth(calendar, offset) {
  const { base, shipments } = calendar.dataset;
  calendar.dataset.month = offset;
  calendar.querySelector(".calendar-month").textContent = calendarMonthFormat.format(firstOfCalendarMonth(offset));
  calendar.querySelector(".calendar-days").innerHTML = renderCalendarMonth(new Date(Number(base)), JSON.parse(shipments), offset);
}

function highlightShipment(target) {
  const page = screen.querySelector(".shipping-page");
  if (!page) return;
  const source = target?.closest?.("[data-item], [data-members], [data-box-items]");
  const pinned = page.querySelector('.calendar-range[aria-expanded="true"]')?.parentElement;
  const group = source ?? pinned;
  const ids = (group?.dataset.item ?? group?.dataset.members ?? group?.dataset.boxItems ?? "").split(" ");
  page.querySelectorAll("[data-item], [data-members], [data-box-items]").forEach(node => {
    const members = (node.dataset.item ?? node.dataset.members ?? node.dataset.boxItems).split(" ");
    node.classList.toggle("shipment-linked", members.some(id => ids.includes(id)));
  });
}

for (const eventName of ["pointerover", "focusin", "pointerout", "focusout"]) {
  screen.addEventListener(eventName, event => {
    if (state.screen !== "shipping") return;
    const target = eventName.endsWith("out") ? event.relatedTarget : event.target;
    highlightShipment(target);
  });
}

document.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  screen.querySelectorAll('.calendar-range[aria-expanded="true"]').forEach(range => {
    if (range !== button) range.setAttribute("aria-expanded", "false");
  });
  if (button) handlers[button.dataset.action]?.(event, button);
  if (state.screen === "shipping") highlightShipment(document.activeElement);
});

screen.addEventListener("pointerover", event => {
  if (state.point || event.pointerType !== "mouse") return;
  const photo = event.target.closest('[data-action="point"]');
  if (!photo || photo.contains(event.relatedTarget)) return;
  state.hoverPoint = photoPoint(event, photo);
  photo.parentElement.style.setProperty("--point-x", `${state.hoverPoint.x}%`);
  photo.parentElement.style.setProperty("--point-y", `${state.hoverPoint.y}%`);
});

screen.addEventListener("keydown", event => {
  if (event.key === "Escape" && event.target.matches(".calendar-range")) {
    event.target.setAttribute("aria-expanded", "false");
    event.target.setAttribute("data-dismissed", "");
    return;
  }
  if (event.target.dataset.action !== "point" || !state.point) return;
  const shifts = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] };
  if (!shifts[event.key]) return;
  event.preventDefault();
  const [x, y] = shifts[event.key];
  const clamp = value => Math.max(0, Math.min(100, value));
  state.point = { x: clamp(state.point.x + x), y: clamp(state.point.y + y) };
  render({ restore: '[data-action="point"]' });
});

screen.addEventListener("focusout", event => {
  if (event.target.matches(".calendar-range")) event.target.removeAttribute("data-dismissed");
});

queryInput.addEventListener("input", () => {
  state.query = queryInput.value;
  const largeQuery = screen.querySelector(".large-search input");
  if (largeQuery) largeQuery.value = state.query;
});
searchForm.addEventListener("submit", event => {
  event.preventDefault();
  searchProducts(queryInput.value);
});

screen.addEventListener("input", event => {
  if (event.target.matches(".large-search input")) {
    state.query = event.target.value;
    queryInput.value = state.query;
  }
  if (event.target.id === "question") {
    state.question = event.target.value;
    event.target.form.querySelector("[type=submit]").disabled = !state.question.trim();
  }
});

screen.addEventListener("submit", event => {
  event.preventDefault();
  if (event.target.matches(".large-search")) searchProducts(event.target.elements.query.value);
  if (event.target.id === "inquiry" && state.question.trim()) show("review");
});

screen.addEventListener("dragstart", event => {
  const item = event.target.closest("[data-item]");
  if (!item) return;
  event.dataTransfer.setData("text/plain", item.dataset.item);
  event.dataTransfer.effectAllowed = "move";
});

screen.addEventListener("dragover", event => {
  const zone = event.target.closest("[data-zone]");
  if (!zone) return;
  event.preventDefault();
  zone.classList.add("drag-over");
});

screen.addEventListener("dragleave", event => {
  const zone = event.target.closest("[data-zone]");
  if (zone && !zone.contains(event.relatedTarget)) zone.classList.remove("drag-over");
});

screen.addEventListener("dragend", () => {
  screen.querySelectorAll(".drag-over").forEach(zone => zone.classList.remove("drag-over"));
});

screen.addEventListener("drop", event => {
  const zone = event.target.closest("[data-zone]");
  if (!zone) return;
  event.preventDefault();
  zone.classList.remove("drag-over");
  moveItem(event.dataTransfer.getData("text/plain"), zone.dataset.zone === "separate");
});

if (new URLSearchParams(location.search).get("demo") === "shipping") {
  state.cart = new Set(["monogram", "floral"]);
  state.screen = "cart";
  handlers["pay-cart"]();
} else {
  render();
}
