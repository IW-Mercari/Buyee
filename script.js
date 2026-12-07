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

const meanings = [
  { id: "mini", label: "미니 파우치", japanese: "ポーチ", ids: ["monogram", "floral", "pink", "cotton", "mustard"] },
  { id: "drawstring", label: "조리개 파우치", japanese: "巾着", ids: ["character", "cat", "charcoal", "canvas", "leather"] },
];
const catalog = [
  {
    id: "chiikawa", label: "치이카와 키링", image: "chiikawa.png",
    aliases: ["치이카와", "키링", "하치와레", "치이카와 키홀더", "ちいかわ", "ハチワレ", "chiikawa"],
    types: [
      { label: "인형형", japanese: "ぬいぐるみマスコット", aliases: ["인형 키링", "인형형 키링", "ぬいぐるみ", "マスコット"], ids: ["hachiware"] },
      { label: "아크릴형", japanese: "アクリルキーホルダー", aliases: ["아크릴 키링", "아크릴"], ids: ["hachiwareAcrylic"] },
      { label: "고무형", japanese: "ラバーキーホルダー", aliases: ["고무 키링", "러버 키링", "ラバーチャーム"], ids: ["hachiwareRubber"] },
    ],
  },
  {
    id: "pokemon", label: "포켓몬 카드", image: "pokemon.png",
    aliases: ["포켓몬", "포켓몬카드", "포켓카", "ポケカ", "ポケモンカード", "pokemon"],
    types: [
      { label: "미감정 낱장", japanese: "未鑑定", aliases: ["낱장", "미감정", "シングルカード"], ids: ["pikachu"] },
      { label: "감정 카드", japanese: "PSA鑑定品", aliases: ["감정 카드", "PSA", "PSA10"], ids: ["pikachuPsa"] },
      { label: "미개봉 팩", japanese: "未開封パック", aliases: ["미개봉 팩", "카드 팩", "강화 확장팩", "ポケモンカード151"], ids: ["pokemon151Pack"] },
    ],
  },
  {
    id: "gunpla", label: "건프라", image: "gunpla-2.png",
    aliases: ["건담 프라모델", "건담", "ガンプラ", "ガンダム", "プラモデル", "gunpla"],
    types: [
      { label: "HG·HGUC", japanese: "HGUC 1/144", aliases: ["HG", "HGUC"], ids: ["hguc"] },
      { label: "RG", japanese: "RG 1/144", aliases: ["RG", "리얼 그레이드", "未組立", "미조립"], ids: ["gunplaRg"] },
      { label: "MG", japanese: "MG 1/100", aliases: ["MG", "마스터 그레이드"], ids: ["gunplaMg"] },
    ],
  },
  {
    id: "game-boy", label: "게임보이", image: "game-boy.png",
    aliases: ["게임 보이", "ゲームボーイ", "game boy", "gameboy", "닌텐도", "任天堂", "nintendo"],
    types: [
      { label: "컬러", japanese: "ゲームボーイカラー", aliases: ["게임보이 컬러", "GBC", "CGB-001"], ids: ["gameBoyColor"] },
      { label: "포켓", japanese: "ゲームボーイポケット", aliases: ["게임보이 포켓", "게임 보이 포켓", "MGB-001"], ids: ["gameBoyPocket"] },
      { label: "어드밴스 SP", japanese: "ゲームボーイアドバンスSP", aliases: ["게임보이 어드밴스 SP", "게임보이 SP", "어드밴스 SP", "GBA", "AGS-001"], ids: ["gameBoySp"] },
    ],
  },
  {
    id: "onitsuka", label: "오니츠카 스니커즈", image: "onitsuka.png",
    aliases: ["오니츠카", "오니츠카 타이거", "스니커즈", "オニツカタイガー", "onitsuka tiger", "onitsuka"],
    types: [
      { label: "MEXICO 66 기본형", japanese: "メキシコ66", aliases: ["MEXICO 66", "멕시코 66", "메키시코 66"], ids: ["mexico66"] },
      { label: "슬립온", japanese: "スリッポン", aliases: ["MEXICO 66 SLIP-ON", "슬립온", "SLIP ON"], ids: ["mexicoSlipOn"] },
      { label: "MEXICO 66 SD", japanese: "メキシコ66 SD", aliases: ["멕시코 66 SD", "MEXICO 66 SD", "1183C015"], ids: ["mexico66Sd"] },
    ],
  },
  {
    id: "casio", label: "카시오 시계", image: "casio.png",
    aliases: ["카시오", "시계", "카시오 손목시계", "カシオ", "腕時計", "CASIO"],
    types: [
      { label: "기본 디지털", japanese: "チープカシオ", aliases: ["F-91W", "F91W", "디지털 시계", "チプカシ"], ids: ["f91w"] },
      { label: "메탈 밴드", japanese: "メタルバンド", aliases: ["A158", "A158W", "A-158W", "메탈 밴드"], ids: ["casioA158w"] },
      { label: "G-SHOCK", japanese: "Gショック", aliases: ["지샥", "지쇼크", "G-SHOCK", "DW-5600", "DW-5600BB"], ids: ["casioDw5600"] },
    ],
  },
];

const featured = {
  hachiware: ["카니 하치와레 마스코트", 2500, "featured-hachiware.webp", "カニなハチワレ マスコット", "인형형 키링", "사진에서 포장과 연결 고리 상태를 확인할 수 있어요."],
  pikachu: ["피카츄 AR 173/165", 3800, "featured-pikachu.webp", "ピカチュウ AR 173/165", "미감정 낱장", "카드 모서리와 표면이 궁금하면 사진에서 위치를 선택하세요."],
  hguc: ["HGUC 1/144 RX-78-2", 3111, "featured-hguc.webp", "HGUC 1/144 RX-78-2 ガンダム", "1/144 조립 키트", "박스와 구성품은 사진을 확인하세요. 조립 여부는 별도 확인이 필요해요."],
  gameBoyColor: ["게임보이 컬러 클리어 퍼플", 9500, "featured-game-boy-color.webp", "ゲームボーイカラー クリアパープル", "클리어 퍼플 본체", "액정과 본체 외관을 사진에서 확인하세요. 작동 여부는 별도 확인이 필요해요."],
  mexico66: ["MEXICO 66 옐로우", 12800, "featured-mexico-66.webp", "メキシコ66 イエロー", "옐로우·레이스업", "사이즈와 밑창 상태가 궁금하면 사진에서 위치를 선택하세요."],
  f91w: ["카시오 F-91W", 2100, "featured-f91w.webp", "カシオ F-91W", "디지털 손목시계", "액정과 스트랩 외관을 확인하세요. 작동 여부는 별도 확인이 필요해요."],
};

const extraListings = {
  hachiwareAcrylic: ["하치와레 아크릴 키링", 1000, "hachiware-acrylic.webp", "ちいかわ アクリルキーホルダー ハチワレ", "아크릴형 키링", "고리와 아크릴 표면을 사진에서 확인하세요.", "https://jp.mercari.com/item/m12611860900"],
  hachiwareRubber: ["하치와레 고무 키링", 980, "hachiware-rubber.webp", "ハチワレ ラバーキーホルダー", "중고 · 고무형 키링", "고무 면과 연결 고리 상태를 사진에서 확인하세요.", "https://jp.mercari.com/shops/product/2JWXhvCZaBbeFsXZqcE2Qu"],
  pikachuPsa: ["피카츄 AR 173/165 · PSA 10", 12444, "pikachu-psa10.webp", "PSA10 ピカチュウ AR 173/165", "PSA 10 감정 카드", "감정 라벨과 케이스 상태를 사진에서 확인하세요.", "https://jp.mercari.com/item/m45977766051"],
  pokemon151Pack: ["포켓몬 카드 151 미개봉 팩", 1800, "pokemon-151-pack.webp", "ポケモンカード151 未開封パック", "미개봉 팩", "밀봉 상태와 포장면을 사진에서 확인하세요.", "https://jp.mercari.com/item/m44402498810"],
  gunplaRg: ["RG 1/144 RX-78-2 Ver.2.0", 4700, "gunpla-rg.webp", "RG 1/144 RX-78-2 ガンダム Ver.2.0 未組立", "미조립 · 1/144", "조립 전 키트예요. 박스와 부품 보관 상태를 확인하세요.", "https://jp.mercari.com/item/m52109278735"],
  gunplaMg: ["MG 1/100 RX-78-2", 5200, "gunpla-mg.webp", "MG RX-78-2 ガンダム 1/100", "1/100 조립 키트", "1/100 스케일이에요. 조립 및 구성품 상태는 매물 사진을 확인하세요.", "https://jp.mercari.com/item/m11719829169"],
  gameBoyPocket: ["게임보이 포켓 실버", 6200, "game-boy-pocket.webp", "ゲームボーイポケット 本体 シルバー", "실버 본체", "액정과 배터리 덮개가 궁금하면 사진에서 위치를 선택하세요.", "https://jp.mercari.com/item/m97564837313"],
  gameBoySp: ["게임보이 어드밴스 SP 본체", 11800, "game-boy-advance-sp.webp", "ゲームボーイアドバンスSP 本体", "접이식 본체", "액정과 힌지 상태를 사진에서 확인하세요.", "https://jp.mercari.com/item/m51720502153"],
  mexicoSlipOn: ["MEXICO 66 SLIP-ON 화이트·네이비", 6000, "mexico-66-slip-on.webp", "メキシコ66 スリッポン", "24 cm · 사용 흔적 있음", "끈 없이 신는 모델이에요. 판매자가 일부 흠집과 오염을 표시했어요.", "https://jp.mercari.com/item/m66352581525"],
  mexico66Sd: ["MEXICO 66 SD 오프화이트", 9800, "mexico-66-sd.webp", "メキシコ66 SD オフホワイト", "25.5 cm · 중고", "색상과 표면 사용감은 매물 사진을 확인하세요.", "https://jp.mercari.com/shops/product/tkTiYAANYjzjWJNC9Cg4jc"],
  casioA158w: ["카시오 A158W 실버", 1800, "casio-a158w.webp", "CASIO A158W シルバー", "실버 메탈 밴드", "밴드와 버클의 사용감을 사진에서 확인하세요.", "https://jp.mercari.com/item/m91373327041"],
  casioDw5600: ["카시오 G-SHOCK DW-5600BB", 4000, "casio-dw5600.webp", "CASIO G-SHOCK DW-5600BB ブラック", "블랙 디지털 모델", "베젤, 액정, 스트랩은 사진에서 확인하세요.", "https://jp.mercari.com/item/m38821184309"],
};
Object.assign(products, featured, extraListings);

const recommendedIds = Object.keys(featured);
const catalogIds = catalog.flatMap(category => category.types.flatMap(type => type.ids));
const pouchIds = meanings.flatMap(type => type.ids);
const broadPouchQuery = /^(파우치|pouch)$/i;

const recentStorageKey = "buyee-v3-recent-products";
const recentLimit = 4;
const shippingDemo = new URLSearchParams(location.search).get("demo") === "shipping";
const orderStorageKey = shippingDemo ? null : "buyee-orders-v1";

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
  category: null,
  listingView: null,
  sort: "recommended",
  saved: new Set(),
  cart: new Set(),
  cartExcluded: new Set(),
  signedIn: false,
  recent: readRecentProducts(),
  productId: null,
  productSource: "home",
  productFromRecent: false,
  productScroll: 0,
  firstPaymentIds: [],
  firstPaymentSource: null,
  purchased: new Set(),
  warehouse: new Set(),
  paymentIds: [],
  included: new Set(),
  previousConfig: null,
  deliveries: [],
  point: null,
  hoverPoint: null,
  question: "",
  separate: new Set(),
};

function storedProductIds(value) {
  return Array.isArray(value)
    ? [...new Set(value.filter(id => typeof id === "string" && Object.hasOwn(products, id)))]
    : [];
}

function restoreOrders() {
  let stored;
  try {
    stored = JSON.parse(localStorage.getItem(orderStorageKey));
  } catch {
    return;
  }
  if (!stored) return;

  if (Array.isArray(stored.deliveries)) {
    for (const entry of stored.deliveries) {
      const ids = storedProductIds(entry?.ids);
      const requestedAt = new Date(entry?.requestedAt);
      if (!ids.length || !Number.isFinite(+requestedAt)) continue;
      const plan = currentPlan(new Set(storedProductIds(entry.separate)), ids.map(shippingItem));
      if (Number.isSafeInteger(entry.shippingFee) && entry.shippingFee >= 0) plan.shippingFee = entry.shippingFee;
      state.deliveries.push({ ...plan, requestedAt });
      ids.forEach(id => state.purchased.add(id));
    }
  }
  state.warehouse = new Set(storedProductIds(stored.warehouse).filter(id => !state.purchased.has(id)));
  state.warehouse.forEach(id => state.purchased.add(id));
  state.cart = new Set(storedProductIds(stored.cart).filter(id => !state.purchased.has(id)));
  state.cartExcluded = new Set(storedProductIds(stored.cartExcluded).filter(id => state.cart.has(id)));

  if (stored.shipping && state.warehouse.size) {
    state.paymentIds = [...state.warehouse];
    state.included = new Set(storedProductIds(stored.shipping.included).filter(id => state.warehouse.has(id)));
    if (state.included.size > 1) {
      state.separate = new Set(storedProductIds(stored.shipping.separate).filter(id => state.included.has(id)));
    }
  }
}

function saveOrders() {
  if (!orderStorageKey) return;
  try {
    localStorage.setItem(orderStorageKey, JSON.stringify({
      cart: [...state.cart],
      cartExcluded: [...state.cartExcluded],
      warehouse: [...state.warehouse],
      deliveries: state.deliveries.map(plan => ({
        ids: plan.items.map(item => item.id),
        separate: plan.separate.map(item => item.id),
        requestedAt: +plan.requestedAt,
        shippingFee: plan.shippingFee,
      })),
      shipping: state.paymentIds.length ? { included: [...state.included], separate: [...state.separate] } : null,
    }));
  } catch {
    // Continue with in-memory orders when browser storage is unavailable.
  }
}

const screen = document.querySelector("#screen");
const searchForm = document.querySelector("#search");
const queryInput = searchForm.elements.query;
// Fixed rate for the prototype. Price and shipping calculations use JPY.
const wonPerHundredYen = 950;
const numberFormat = new Intl.NumberFormat("ko-KR");
const money = yen => `${numberFormat.format(Math.round(yen * wonPerHundredYen / 100))}원`;
const originalPrice = yen => `${numberFormat.format(yen)}엔`;
const rateNote = `시연 환율 · 100엔 = ${numberFormat.format(wonPerHundredYen)}원`;
const escaped = value => String(value).replace(/[&<>"']/g, char =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]
);
const photo = (image, alt) => `<img src="${imageUrls[image] ?? `./assets/${image}`}" alt="${escaped(alt)}">`;
const cartBagIcon = '<img class="home-icon cart-bag-icon" src="./assets/home-bag.svg" width="20" height="20" alt="">';
const cardPhoto = (image, alt) => `<span class="product-image${image.startsWith("pouch-") ? "" : " listing-image"}">${photo(image, alt)}</span>`;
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

function renderCatalogCategories(title) {
  return `<section aria-labelledby="categories-title">
    <h2 id="categories-title">${title}</h2>
    <div class="category-grid">${catalog.map(category => action(
      "browse-category",
      `<span class="category-image">${photo(category.image, "")}</span><span>${category.label}</span>`,
      "category-link", category.id
    )).join("")}</div>
  </section>`;
}

let slideIndex = recommendedIds.indexOf("gameBoyColor");
let sliderPaused = false, sliderDark = false;
let disposeSlider;

function mountSlider(hero) {
  const stage = hero.querySelector(".momentum-stage");
  const cards = [...stage.querySelectorAll(".momentum-card")];
  const count = cards.length;
  const wrap = n => ((n % count) + count) % count;
  let position = slideIndex, goal = position, frame = 0, gesture = null, suppressClick = false;
  const span = () => cards[0].offsetWidth + (stage.offsetWidth < 768 ? 22 : 32);
  const modal = hero.querySelector(".run-modal");
  const pause = hero.querySelector("[data-pause]");
  let velocity = 0, travelling = false, visible = true, closing = false;
  let sourceCard, driftTime = 0, driftFrame;
  function updatePause() {
    pause.textContent = sliderPaused ? "▶" : "Ⅱ";
    pause.setAttribute("aria-label", sliderPaused ? "자동 이동 시작" : "자동 이동 일시정지");
  }
  pause.onclick = () => { sliderPaused = !sliderPaused; updatePause(); };
  updatePause();
  const theme = hero.querySelector("[data-run-theme]");
  function applyTheme() {
    hero.classList.toggle("night", sliderDark);
    theme.setAttribute("aria-pressed", String(sliderDark));
  }
  theme.onclick = () => { sliderDark = !sliderDark; applyTheme(); };
  applyTheme();
  const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
  visibility.observe(stage);
  function drift(now) {
    const dt = Math.min(48, now - driftTime);
    driftTime = now;
    if (!reducedMotion.matches && visible && !document.hidden && !sliderPaused && !gesture && !travelling && !modal.open && !stage.querySelector(":focus-visible")) {
      position += dt * .034 / span();
      goal = Math.round(position);
      const index = wrap(goal);
      if (slideIndex !== index) { slideIndex = index; updateIndex(); }
      paint();
    }
    driftFrame = requestAnimationFrame(drift);
  }
  function updateIndex() {
    cards.forEach((card,i) => { card.tabIndex = i === slideIndex ? 0 : -1; });
    hero.querySelector("output").textContent = String(slideIndex + 1).padStart(2,"0") + " / " + String(count).padStart(2,"0");
  }
  function modalContent(index) {
    const id = recommendedIds[index];
    const [name, price, file, , type, description] = products[id];
    modal.querySelector(".run-shop").dataset.value = id;
    modal.querySelector("img").src = "./assets/" + file;
    modal.querySelector("img").alt = name;
    modal.querySelector(".run-type").textContent = type;
    modal.querySelector(".run-subtitle").textContent = "메루카리";
    modal.querySelector("h2").textContent = name;
    modal.querySelector(".run-description").textContent = description;
    modal.querySelector(".run-price").textContent = "약 " + money(price);
    if (modal.open && !reducedMotion.matches) {
      modal.querySelector(".run-info").animate([{opacity: 0, translate: "12px 0"}, {opacity: 1, translate: "0 0"}], 280);
      modal.querySelector("img").animate([{opacity: .5}, {opacity: 1}], 260);
    }
  }
  function morph(reverse) {
    const sheet = modal.querySelector(".run-sheet");
    const a = sourceCard.getBoundingClientRect(), b = sheet.getBoundingClientRect();
    const start = { transform: `translate(${a.left+a.width/2-b.left-b.width/2}px, ${a.top+a.height/2-b.top-b.height/2}px) scale(${a.width/b.width}, ${a.height/b.height})`, opacity: .7 };
    return sheet.animate(reverse ? [{transform:"none",opacity:1},start] : [start,{transform:"none",opacity:1}], {duration: reducedMotion.matches ? 0 : reverse ? 260 : 500, easing:"cubic-bezier(.22,.8,.2,1)"});
  }
  function closeModal() {
    if (closing) return;
    closing = true;
    morph(true).finished.then(() => { modal.close(); closing = false; sourceCard.focus({preventScroll:true}); });
  }
  modal.oncancel = e => { e.preventDefault(); closeModal(); };
  modal.onclick = e => {
    if (e.target === modal || e.target.closest("[data-close-run]")) closeModal();
    const step = e.target.closest("[data-run-step]");
    if (step) { settle(goal + Number(step.dataset.runStep)); sourceCard = cards[slideIndex]; modalContent(slideIndex); }
  };
  driftFrame = requestAnimationFrame(drift);

  function paint() {
    const width = span();
    for (const [index, card] of cards.entries()) {
      const offset = wrap(index - position + count / 2) - count / 2;
      const depth = Math.abs(offset);
      card.style.transform = `translate(-50%, -50%) translate3d(${offset * width}px,0,${-depth * 62}px) rotateY(${-offset * 7.25}deg) scale(${1 - depth * .182})`;
      card.style.zIndex = String(10 - Math.round(depth * 2));
      card.style.opacity = String(Math.min(1, (count / 2 - depth) * 2));
    }
  }

  function settle(next) {
    cancelAnimationFrame(frame);
    goal = Math.round(next);
    slideIndex = wrap(goal);
    const hadFocus = stage.contains(document.activeElement);
    cards.forEach((card, i) => { card.tabIndex = i === slideIndex ? 0 : -1; });
    if (hadFocus) cards[slideIndex].focus({preventScroll: true});
    hero.querySelector("output").textContent = String(slideIndex + 1).padStart(2, "0") + " / " + String(count).padStart(2, "0");
    travelling = true;
    let last = performance.now();
    function tick(now) {
      const dt = Math.min(32, now - last) / 1000;
      last = now;
      velocity += ((goal - position) * 200 - velocity * 25) * dt;
      position += velocity * dt;
      if (reducedMotion.matches || Math.abs(goal - position) < .002) position = goal;
      paint();
      if (position !== goal) frame = requestAnimationFrame(tick);
      else { travelling = false; velocity = 0; }
    }
    tick(last);
  }

  stage.addEventListener("pointerdown", e => {
    if (!e.isPrimary || e.button !== 0) return;
    suppressClick = false;
    gesture = {id: e.pointerId, x: e.clientX, y: e.clientY, lastX: e.clientX, lastTime: e.timeStamp, speed: 0, dragging: false};
  });
  stage.addEventListener("pointermove", e => {
    if (!gesture || e.pointerId !== gesture.id) return;
    const dx = e.clientX - gesture.x;
    if (!gesture.dragging) {
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - gesture.y)) return;
      gesture.dragging = true;
      travelling = false; velocity = 0;
      cancelAnimationFrame(frame);
      stage.setPointerCapture(e.pointerId);
      stage.classList.add("dragging");
    }
    const step = (gesture.lastX - e.clientX) / span();
    position += step;
    gesture.speed = .35 * gesture.speed + .65 * step / Math.max(1, e.timeStamp - gesture.lastTime);
    gesture.lastX = e.clientX;
    gesture.lastTime = e.timeStamp;
    paint();
  });
  function release(e) {
    if (!gesture || e.pointerId !== gesture.id) return;
    if (gesture.dragging) {
      suppressClick = true;
      const speed = e.type === "pointerup" && e.timeStamp - gesture.lastTime < 100 ? gesture.speed : 0;
      settle(position + Math.max(-2, Math.min(2, speed * 180)));
    }
    stage.classList.remove("dragging");
    gesture = null;
  }
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);
  stage.addEventListener("lostpointercapture", e => {
    if (e.target === stage) release(e);
  });
  stage.addEventListener("dragstart", e => e.preventDefault());
  let wheelTimer;
  stage.addEventListener("wheel", e => {
    if (e.ctrlKey || (!e.shiftKey && Math.abs(e.deltaX) <= Math.abs(e.deltaY))) return;
    e.preventDefault();
    cancelAnimationFrame(frame);
    clearTimeout(wheelTimer);
    travelling = true;
    const delta = e.deltaX || e.deltaY;
    position += delta * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? stage.clientWidth : 1) / span();
    velocity = 0;
    paint();
    wheelTimer = setTimeout(() => settle(position), 100);
  }, {passive: false});
  stage.addEventListener("click", e => {
    const card = e.target.closest("[data-slide]");
    if (suppressClick && e.detail) {
      suppressClick = false;
      e.stopPropagation();
    } else if (card) {
      e.stopPropagation();
      sourceCard = card;
      settle(position + wrap(Number(card.dataset.slide) - position + count / 2) - count / 2);
      modalContent(slideIndex);
      modal.showModal();
      morph(false);
    }
  });
  hero.querySelector(".momentum-controls").addEventListener("click", e => {
    const button = e.target.closest("[data-shift]");
    if (button) settle(goal + Number(button.dataset.shift));
  });
  hero.addEventListener("keydown", e => {
    if (!e.target.closest(".momentum-stage, .momentum-controls")) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    settle(goal + (e.key === "ArrowRight" ? 1 : -1));
  });
  const observer = new ResizeObserver(paint);
  observer.observe(stage);
  settle(position);
  return () => { observer.disconnect(); visibility.disconnect(); clearTimeout(wheelTimer); cancelAnimationFrame(driftFrame); cancelAnimationFrame(frame); };
}

function renderHome() {
  return `<div class="shell discovery">
    <section class="momentum-hero" aria-label="Retro Reboot 기획전">
      <button type="button" data-run-theme aria-label="어두운 테마" class="run-theme">☼ <i></i></button>
      <div class="momentum-heading">
        <h1 tabindex="-1">Retro Reboot</h1>
        <p>2000년대 손안의 게임, 지금 다시 플레이</p>
        ${renderLargeSearch()}
        <div class="momentum-links">${action("browse-category", "게임보이 기획전", "", "game-boy")}${action("guide-screen", "구매 가이드", "")}</div>
      </div>
      <div class="momentum-stage" role="region" aria-roledescription="캐러셀" aria-label="추천 매물">
        ${recommendedIds.map((id, i) => {
          const [name,price,file,,type] = products[id];
          return `<button type="button" class="momentum-card" data-slide="${i}" aria-haspopup="dialog" aria-label="${name} 보기">
          ${photo(file, "")}<span class="run-type">${type}</span>
          <span class="momentum-caption"><span><strong>${name}</strong><small>메루카리</small></span><b>${money(price)}</b></span>
        </button>`; }).join("")}
      </div>
      <div class="momentum-controls" role="group" aria-label="추천 매물 이동"><button type="button" data-shift="-1" aria-label="이전 상품">←</button><output></output><button type="button" data-shift="1" aria-label="다음 상품">→</button><button type="button" data-pause></button></div>
      <dialog class="run-modal" aria-labelledby="run-title"><div class="run-sheet">
        <div class="run-visual"><img alt=""><span class="run-type"></span></div>
        <div class="run-info"><small class="run-subtitle"></small><h2 id="run-title"></h2><p class="run-description"></p><strong class="run-price"></strong>
          ${action("product", "상품 상세 보기 →", "run-shop", recommendedIds[slideIndex])}
        </div>
        <button type="button" data-close-run aria-label="닫기" autofocus>×</button>
      </div><button data-run-step="-1" aria-label="이전 모델">‹</button><button data-run-step="1" aria-label="다음 모델">›</button></dialog>
    </section>
    ${renderCatalogCategories("인기 카테고리")}
    <section class="discovery-products" aria-labelledby="recommendations-title">
      <div class="section-title">
        <h2 id="recommendations-title">추천 매물</h2>
        ${action("browse-listings", '전체 매물 보기 <img class="home-icon" src="./assets/home-arrow.svg" width="16" height="16" alt="">', "text-button", "all")}
      </div>
      <div class="product-grid discovery-grid">${recommendedIds.map(id => renderProductCard(id, { featured: true })).join("")}</div>
    </section>
    ${state.recent.length ? `<section class="discovery-products recent-products" aria-labelledby="recent-title">
      <div class="section-title"><h2 id="recent-title">최근 본 상품</h2></div>
      <div class="product-grid discovery-grid">${state.recent.map(id => renderProductCard(id, { featured: true })).join("")}</div>
    </section>` : ""}
  </div>`;
}

function renderCatalog() {
  return `<div class="shell page catalog-page">
    ${heading("", "전체 카테고리")}
    ${renderCatalogCategories("인기 카테고리")}
    <div class="actions catalog-actions">
      ${action("browse-listings", "전체 매물 보기", "outline", "all")}
      ${action("all-pouches", "파우치 둘러보기", "outline")}
    </div>
  </div>`;
}

function renderSearch() {
  if (!state.matches.length) {
    return renderSearchArea(`<section class="panel search-step empty-search" aria-labelledby="results-title">
      ${mascot("search")}
      <h2 id="results-title" tabindex="-1">검색 결과가 없어요</h2>
      <p class="secondary">다른 검색어를 입력하거나 카테고리를 둘러보세요.</p>
      ${action("catalog-screen", "전체 카테고리", "outline")}
    </section>`);
  }
  const choices = searchChoices();
  const selected = choices.find(item => item.id === state.meaning);
  return renderSearchArea(`${choices.length ? renderMeanings(choices) : ""}
    ${state.meaning ? renderResults(selected) : ""}`);
}

function renderSaved() {
  return `<section class="shell page shopping-page saved-page">
    ${heading("", "찜한 상품")}
    ${state.saved.size ? `<div class="product-grid home-grid">${[...state.saved].map(renderProductCard).join("")}</div>`
      : renderShoppingEmpty({
        icon: '<img class="home-icon" src="./assets/home-heart.svg" width="17" height="17" alt="">',
        title: "아직 찜한 상품이 없어요",
        description: "상품의 하트를 눌러 나중에 다시 볼 수 있어요.",
      })}
  </section>`;
}

function renderResults(selected) {
  const ids = selected?.ids ?? state.matches;
  const sorted = state.sort === "lowest" ? [...ids].sort((a, b) => products[a][1] - products[b][1]) : ids;
  const title = selected ? `${selected.label} 검색 결과` : listingTitles[state.listingView] ?? "검색 결과";
  return `<section class="panel search-step results" aria-labelledby="results-title">
    <div class="section-title">
      <div>
        <h2 id="results-title" tabindex="-1">${title}</h2>
        <p class="secondary" role="status">${ids.length}개 상품</p>
      </div>
      <div class="segmented" aria-label="결과 정렬">
        <button type="button" data-action="sort" data-value="recommended" aria-pressed="${state.sort === "recommended"}">${state.listingView === "new" ? "등록순" : "추천순"}</button>
        <button type="button" data-action="sort" data-value="lowest" aria-pressed="${state.sort === "lowest"}">낮은 가격순</button>
      </div>
    </div>
    <div class="product-grid">${sorted.map(id => renderProductCard(id)).join("")}</div>
  </section>`;
}

function renderGuide() {
  const steps = [
    ["search", "상품 찾기", "상품명으로 검색하고 사진과 상태를 확인하세요. 궁금한 부분은 사진에서 위치를 표시해 문의할 수 있어요."],
    ["parcel", "상품 구매하기", "바로 구매하거나 장바구니에서 상품을 골라 결제하세요. Buyee가 상품을 대신 구매해 일본 창고에서 받아요."],
    ["shipping", "배송 상자 구성하기", "배송 구성 화면에서 상품을 함께 받을지, 나눠 받을지 정하세요. 배송료와 도착 예정일을 비교한 뒤 신청할 수 있어요."],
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

function selectedCartIds() {
  return [...state.cart].filter(id => !state.cartExcluded.has(id));
}

function renderShoppingEmpty({ icon, title, description }) {
  return `<div class="panel shopping-empty">
    <span class="shopping-empty-icon" aria-hidden="true">${icon}</span>
    <h2>${title}</h2>
    <p class="secondary">${description}</p>
    ${action("home-screen", "상품 둘러보기", "primary")}
  </div>`;
}

function renderCart() {
  const selected = selectedCartIds();
  const total = selected.reduce((sum, id) => sum + products[id][1], 0);
  const fees = purchaseFee * selected.length;
  return `<section class="shell page shopping-page cart-page">
    ${heading("", "장바구니")}
    ${state.cart.size ? `
      <div class="cart-layout">
        <section class="panel shopping-panel cart-list" aria-labelledby="cart-heading">
          <div class="section-title">
            <h2 id="cart-heading">담은 상품</h2><span class="secondary">${state.cart.size}개</span>
          </div>
          <ul class="cart-items">
            ${[...state.cart].map(id => {
              const [name, price, image] = products[id];
              const checked = !state.cartExcluded.has(id);
              return `<li class="cart-item">
                <button type="button" class="choice-toggle" data-action="select-cart" data-value="${id}"
                  aria-pressed="${checked}" aria-label="${escaped(name)} 구매 대상"><span aria-hidden="true">✓</span></button>
                ${action("product", `${photo(image, "")}<span class="cart-product-name">${name}</span>
                  <strong class="cart-product-price">${money(price)}</strong>`, "cart-product", id)}
                <button type="button" class="outline small cart-remove" data-action="remove-cart" data-value="${id}"
                  aria-label="${escaped(name)} 삭제">삭제</button>
              </li>`;
            }).join("")}
          </ul>
        </section>
        <aside class="panel shopping-panel cart-payment" aria-labelledby="cart-payment-heading">
          <div class="section-title">
            <h2 id="cart-payment-heading">결제 요약</h2>
            <p class="secondary" role="status">${selected.length}개 선택</p>
          </div>
          <dl class="data-list">
            <div><dt>상품 금액</dt><dd>${money(total)}</dd></div>
            <div><dt>구매 수수료</dt><dd>${money(fees)}</dd></div>
            <div class="total-row"><dt>예상 결제 금액</dt><dd>${money(total + fees)}</dd></div>
          </dl>
          <p class="secondary exchange-note">${rateNote} · 국제 배송비 별도</p>
          <button type="button" data-action="pay-cart" class="primary full" ${selected.length ? "" : "disabled"}>선택 상품 구매</button>
        </aside>
      </div>
    ` : renderShoppingEmpty({
      icon: cartBagIcon,
      title: "장바구니가 비어 있어요",
      description: "마음에 드는 상품을 담아 한 번에 구매할 수 있어요.",
    })}
  </section>`;
}

function renderDeliveryStatus({ orderNotice = "" } = {}) {
  const waiting = [...state.warehouse];
  return `<section class="shell page shopping-page delivery-page">
    ${heading("", "내 주문")}
    ${orderNotice ? `<p id="order-notice" class="order-notice" role="status" tabindex="-1">${orderNotice}</p>` : ""}
    ${waiting.length || state.deliveries.length ? `
      <div class="order-sections">
        ${waiting.length ? `<section class="panel shopping-panel warehouse-panel" aria-labelledby="warehouse-heading">
          <div class="section-title warehouse-heading">
            <div><h2 id="warehouse-heading">배송 신청 가능한 상품</h2>
              <p class="secondary">일본 창고에 보관 중인 상품 ${waiting.length}개</p></div>
            ${action("start-shipping", state.paymentIds.length ? "배송 구성 이어서" : "배송 구성하기", "primary")}
          </div>
          ${renderPurchaseItems(waiting, { warehouse: true })}
        </section>` : ""}
        ${state.deliveries.length ? `<section class="delivery-list" aria-labelledby="deliveries-heading">
          <div class="section-title"><h2 id="deliveries-heading">배송 신청 내역</h2>
            <span class="secondary">${state.deliveries.length}건</span></div>
          ${state.deliveries.map((plan, index) => `<article class="panel shopping-panel order-shipment">
            <div class="order-overview">
              <div class="section-title order-shipment-heading">
                <div><h3>${plan.items.length}개 상품 · ${plan.boxes}상자</h3>
                  <span class="secondary">${orderDateFormat.format(plan.requestedAt)} 신청</span></div>
                <span class="order-status">배송 신청 완료</span>
              </div>
              <p class="order-names">${plan.items.map(item => escaped(item.name)).join(" · ")}</p>
              <p class="secondary">예상 국제 배송료 <strong>${money(plan.shippingFee)}</strong></p>
              ${action("cancel-delivery", "배송 신청 취소", "outline small shipment-cancel", index)}
            </div>
            <details class="order-calendar" ${index === 0 ? "open" : ""}>
              <summary>상자별 도착일 보기</summary>
              ${renderBoxes(plan)}
            </details>
          </article>`).join("")}
        </section>` : ""}
      </div>
    ` : renderShoppingEmpty({
      icon: '<span class="nav-icon nav-package"></span>',
      title: "아직 주문이 없어요",
      description: "상품을 구매하면 창고 입고와 배송 신청 내역을 여기서 확인할 수 있어요.",
    })}
  </section>`;
}

function searchChoices() {
  if (state.listingView) return [];
  const category = catalog.find(item => item.id === state.category);
  const all = { id: "all", label: "전체 상품", ids: state.matches };
  let choices;
  if (state.category === "pouch") {
    choices = broadPouchQuery.test(normalizeQuery(state.submittedQuery))
      ? [{ ...all, label: "파우치 전체" }, ...meanings]
      : meanings;
  } else if (category) {
    choices = [{ ...all, label: `${category.label} 전체` },
      ...category.types.map((type, index) => ({ ...type, id: String(index) }))];
  } else {
    choices = [all, ...meanings, ...catalog.flatMap(item => item.types.map((type, index) => ({
      ...type, id: `${item.id}-${index}`, label: `${item.label} · ${type.label}`,
    })))];
  }
  const matched = new Set(state.matches);
  return choices.map(choice => ({ ...choice, ids: choice.ids.filter(id => matched.has(id)) }))
    .filter(choice => choice.ids.length);
}

function renderMeanings(choices) {
  return `<section class="panel search-step meaning-panel" aria-labelledby="meaning-title">
    <h2 id="meaning-title">찾는 상품 유형을 선택하세요</h2>
    ${choices.map(({ id, label, japanese, ids }) => {
      const selected = state.meaning === id;
      return `<button type="button" class="meaning-choice" data-action="meaning" data-value="${id}"
              aria-pressed="${selected}">
        <span><strong>${label}</strong>${japanese ? `<small lang="ja">${japanese}</small>` : ""}</span>
        <span class="meaning-samples" aria-hidden="true">${ids.slice(0, 3).map(id => photo(products[id][2], "")).join("")}</span>
        <span class="meaning-mark" aria-hidden="true">${selected ? "✓" : "→"}</span>
      </button>`;
    }).join("")}
  </section>`;
}

function renderProductCard(id, { featured = false } = {}) {
  const [name, price, image] = products[id];
  const saved = state.saved.has(id);
  const inCart = state.cart.has(id);
  const purchased = state.purchased.has(id);
  const caption = `메루카리 · ${purchased ? "구매 완료" : "즉시구매"}`;
  return `<article class="product-card${featured ? " discovery-card" : ""}">
    <button type="button" class="product-link" data-action="product" data-value="${id}">
      ${cardPhoto(image, "")}
      <span class="product-copy"><strong>${name}</strong><span class="price">약 ${money(price)}</span><small>${caption}</small></span>
    </button>
    <button type="button" class="save" data-action="save" data-value="${id}" aria-pressed="${saved}" aria-label="${name} 찜"><span class="save-glyph" aria-hidden="true">
      <img class="home-icon" src="./assets/home-save.svg" width="17" height="17" alt="">
      <svg class="heart-icon"><use href="#heart-icon"/></svg></span></button>
    ${purchased ? "" : `<button type="button" class="card-cart" data-action="card-cart" data-value="${id}" data-added="${inCart}" aria-label="${name} ${inCart ? "담기 취소하기" : "담기"}">
      <span class="cart-glyph" aria-hidden="true">${cartBagIcon}<span class="cart-check">×</span></span><span class="cart-label">${inCart ? "취소하기" : "담기"}</span>
    </button>`}
  </article>`;
}

function marker() {
  return state.point
    ? `<span class="marker" style="left:${state.point.x}%;top:${state.point.y}%" role="img" aria-label="선택한 위치"></span>`
    : "";
}

const purchaseFee = 500;

function renderProduct() {
  const [name, price, image, japanese, condition, notes, source] = products[state.productId];
  const purchased = state.purchased.has(state.productId);
  const inCart = state.cart.has(state.productId);
  const point = state.point ?? { x: 50, y: 50 };
  const backLabel = { home: "← 발견으로 돌아가기", search: "← 검색 결과로 돌아가기", cart: "← 장바구니로 돌아가기", saved: "← 찜한 상품으로 돌아가기" };
  const fromHome = state.productSource === "home";
  return `<section class="shell page product-page">
    ${action("back-to-products", backLabel[state.productSource], fromHome ? "back" : "back back-to-results")}
    <header class="page-heading">
      ${mercariLogo}
      <h1 tabindex="-1">${name}</h1>
      ${japanese ? `<p class="secondary" lang="ja">${japanese}</p>` : ""}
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
        <strong class="large-price">약 ${money(price)}</strong>
        <p class="secondary exchange-note">원본 가격 ${originalPrice(price)} · ${rateNote}</p>
        <dl class="data-list">
          <div><dt>판매처</dt><dd>${mercariLogo}</dd></div>
          <div><dt>상품 상태</dt><dd>${condition ?? "상태 양호"}</dd></div>
        </dl>
        ${notes ? `<p class="secondary listing-note">${notes}</p>` : ""}
        ${source ? `<a class="listing-source" href="${source}" target="_blank" rel="noopener noreferrer">메루카리 사진 출처 ↗</a>` : ""}
        <div class="payment-breakdown">
          <div><strong>상품 결제</strong><span>${money(price + purchaseFee)}</span></div>
          <p class="secondary">상품가 ${money(price)} + 구매 수수료 ${money(purchaseFee)}</p>
          <div><strong>창고 입고 후 · 국제 배송비 결제</strong></div>
          <p class="secondary">일본 국내 배송료(발생 시)와 국제 배송료를 확인해요.</p>
        </div>
        <div class="purchase-actions">
          ${purchased ? action("delivery-screen", "내 주문 보기", "primary") : `
            ${action("purchase-screen", "바로 구매", "primary")}
            ${action(inCart ? "cart-screen" : "add-cart",
              `${cartBagIcon}${inCart ? "장바구니 보기" : "장바구니 담기"}`, "outline purchase-secondary")}
          `}
        </div>
      </aside>
    </div>
  </section>`;
}

function renderPurchaseItems(ids, { warehouse = false } = {}) {
  return `<ul class="purchase-items">${ids.map(id => {
    const [name, price, image] = products[id];
    return `<li>${photo(image, "")}<span>${name}</span>${warehouse
      ? `<button type="button" class="outline small purchase-cancel" data-action="cancel-purchase" data-value="${id}"
          aria-label="${escaped(name)} 구매 취소">구매 취소</button>`
      : `<strong>${money(price)}</strong>`}</li>`;
  }).join("")}</ul>`;
}

function renderPurchase() {
  const ids = state.firstPaymentIds;
  const itemTotal = ids.reduce((total, id) => total + products[id][1], 0);
  const fee = purchaseFee * ids.length;
  const fromCart = state.firstPaymentSource === "cart";
  return `<section class="shell page order-page">
    ${action(fromCart ? "cart-screen" : "product-screen", fromCart ? "← 장바구니로 돌아가기" : "← 상품 상세로 돌아가기", "back")}
    ${heading("", "구매 확인", "Buyee가 상품을 대신 구매해 일본 창고에서 받아요. 국제 배송비는 창고 입고 후 결제해요.")}
    <div class="detail-layout">
      <section class="panel"><h2>구매 상품</h2>${renderPurchaseItems(ids)}</section>
      <aside class="panel summary">
        <h2>상품 결제</h2>
        <dl class="data-list costs">
          <div><dt>상품 금액</dt><dd>${money(itemTotal)}</dd></div>
          <div><dt>구매 수수료</dt><dd>${money(fee)}</dd></div>
          <div class="total-row"><dt>상품 결제 예상 합계</dt><dd>${money(itemTotal + fee)}
            <small class="original-amount">${originalPrice(itemTotal + fee)}</small></dd></div>
        </dl>
        ${action("request-purchase", "상품 결제하기", "primary full")}
        <p class="secondary exchange-note">${rateNote}</p>
      </aside>
    </div>
  </section>`;
}

function renderPurchaseConfirmed() {
  return `<section class="complete-page">
    <div class="panel complete-card">
      ${mascot("parcel", "complete-mascot")}
      <h1 tabindex="-1">구매 완료</h1>
      <p class="secondary">실제 이용 시 일본 창고에 상품이 도착하면 배송을 신청할 수 있어요. 시연에서는 바로 이어서 체험할 수 있어요.</p>
      <div class="actions">
        ${action("delivery-screen", "내 주문 보기", "outline")}
        ${action("start-shipping", state.paymentIds.length ? "배송 구성 이어서" : "배송 구성하기", "primary")}
      </div>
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
const preparationDays = { floral: 3, cotton: 3, character: 3, leather: 3, gameBoySp: 3, gunplaMg: 3 };
function arrivalWindow(type, items) {
  const preparation = Math.max(0, ...items.map(item => preparationDays[item.id] ?? 0));
  const first = preparation + (type === "together" ? 10 : 4);
  return [first, first + 2];
}
function firstReadyItem(items) {
  return items.reduce((first, item) =>
    (preparationDays[item.id] ?? 0) < (preparationDays[first.id] ?? 0) ? item : first
  );
}

const deliveryLabels = { together: "묶음 상자", separate: "개별 상자" };
const deliveryDateFormat = new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric" });
const orderDateFormat = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric" });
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

function shippingItem(id) {
  const [name, price, image] = products[id];
  return { id, name, price, image };
}

function shippingItems() {
  return state.paymentIds.map(shippingItem);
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

function renderShippingChoice(item) {
  const selected = state.included.has(item.id);
  return `<li>
    <button type="button" class="shipping-choice" data-item="${item.id}" data-action="select-item" data-value="${item.id}"
      aria-pressed="${selected}">
      <span class="choice-mark" aria-hidden="true">✓</span>
      ${photo(item.image, "")}
      <span class="shipping-choice-copy"><strong>${item.name}</strong>
        <small>${selected ? "이번에 배송" : "창고에 보관"}</small></span>
    </button>
  </li>`;
}

function renderBoxGroup(items, separate) {
  const zone = separate ? "separate" : "together";
  return `<section class="panel drop-zone" data-zone="${zone}">
    <div class="section-title"><h3>${deliveryLabels[zone]}</h3><span class="secondary">${items.length}개 상품</span></div>
    ${items.length ? `<ul class="box-editor-items">${items.map(item => `
      <li data-item="${item.id}" draggable="true">
        <span class="box-drag-grip" aria-hidden="true"></span>
        ${photo(item.image, "")}<strong class="box-item-name">${item.name}</strong>
        <button type="button" class="outline small" data-action="move-item" data-value="${item.id}"
          aria-label="${escaped(item.name)}을 ${separate ? "묶음" : "개별"} 상자로 이동">
          ${separate ? "묶음 상자로 이동" : "개별 상자로 이동"}
        </button>
      </li>`).join("")}</ul>` : '<p class="drop-empty secondary">이 상자에 담긴 상품이 없어요.</p>'}
  </section>`;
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
    <div class="total-row"><dt>예상 국제 배송료</dt><dd>
      <span data-shipping-fee-yen="${plan.shippingFee}">${money(plan.shippingFee)}</span>
      <small class="original-amount">${originalPrice(plan.shippingFee)}</small>
    </dd></div>
  </dl>
  <p class="secondary exchange-note">${rateNote}</p>
  ${extra > 0 ? `<p class="difference">모두 함께 받을 때보다 +${money(extra)}</p>` : ""}`;
}

function renderShippingOption(value, label, plan, selected) {
  return `<button type="button" class="shipping-option" data-action="priority" data-value="${value}" aria-pressed="${selected}">
    <strong>${label}</strong><span>${plan.boxes}상자 · ${money(plan.shippingFee)}</span>
  </button>`;
}

function renderShipping({ monthOffset } = {}) {
  const plan = currentPlan();
  const base = new Date();
  const available = shippingItems();
  const hasItems = plan.items.length > 0;
  const canSplit = plan.items.length > 1;
  const isSplit = plan.separate.length > 0;
  const togetherPlan = currentPlan(new Set(), plan.items);
  const splitPlan = canSplit && (isSplit ? plan : currentPlan(new Set([firstReadyItem(plan.items).id]), plan.items));
  return `<section class="shell page shipping-page">
    ${action("delivery-screen", "← 내 주문으로 돌아가기", "back back-to-results")}
    ${heading("", "배송 구성", "이번에 받을 상품을 고르고 상자별 도착 예정일과 배송비를 확인하세요.")}
    <div class="shipping-layout">
      <div class="shipping-editor">
        <section class="panel shipping-selection" aria-labelledby="shipping-selection-title">
          <div class="section-title">
            <h2 id="shipping-selection-title" tabindex="-1">이번에 보낼 상품</h2>
            <span class="secondary">${plan.items.length} / ${available.length}개 선택</span>
          </div>
          <ul class="shipping-choice-list">${available.map(renderShippingChoice).join("")}</ul>
          <p class="secondary">선택하지 않은 상품은 창고에 보관돼요.</p>
        </section>
        <section class="panel shipping-method" aria-labelledby="shipping-method-title">
          <div class="section-title">
            <h2 id="shipping-method-title">받는 방법</h2>
            <button type="button" class="outline small" data-action="undo-shipping" ${state.previousConfig ? "" : "disabled"}>변경 취소</button>
          </div>
          ${canSplit ? `<div class="shipping-options" role="group" aria-label="받는 방법">
            ${renderShippingOption("together", "한 상자로 받기", togetherPlan, !isSplit)}
            ${renderShippingOption("split", "나눠 받기", splitPlan, isSplit)}
          </div>` : `<p class="secondary">${hasItems ? "선택한 상품을 한 상자로 보내요." : "상품을 선택하면 받는 방법이 표시돼요."}</p>`}
          ${isSplit ? `<div class="box-editor">
            <p class="secondary box-editor-hint"><span class="box-drag-grip" aria-hidden="true"></span>
              <span class="box-drag-hint">상품을 끌어 옮길 상자에 놓으세요.</span>
              <span class="box-touch-hint">이동 버튼을 눌러 상품을 다른 상자로 옮길 수 있어요.</span>
            </p>
            ${renderBoxGroup(plan.together, false)}
            ${renderBoxGroup(plan.separate, true)}
          </div>` : ""}
        </section>
      </div>
      <aside class="panel summary">
        <div class="summary-heading"><h2>도착 예정일과 배송비</h2><strong>${plan.boxes}상자</strong></div>
        ${hasItems ? `${renderBoxes(plan, base, monthOffset)}${renderCost(plan)}
          <p class="secondary">일본 국내 배송료, 세금, 옵션 비용은 발생 시 별도입니다.</p>`
          : '<p class="estimate-empty">이번에 보낼 상품을 선택하면 예상 도착일과 배송비가 표시돼요.</p>'}
        <div class="shipping-submit">
          <div class="mobile-shipping-total">
            <span>상품 ${plan.items.length}개 · ${plan.boxes}상자</span>
            <strong>${hasItems ? `예상 ${money(plan.shippingFee)}` : "상품을 선택하세요"}</strong>
          </div>
          <button type="button" data-action="checkout" class="primary full" ${hasItems ? "" : "disabled"}>배송 확인</button>
        </div>
      </aside>
    </div>
    <p id="shipping-status" class="sr-only" role="status"></p>
  </section>`;
}

function renderCheckout() {
  const plan = currentPlan();
  return `<section class="shell page checkout-page">
    ${action("shipping-screen", "배송 구성 수정", "back")}
    ${heading("", "배송 확인")}
    <div class="shipping-layout">
      <section class="checkout-main">
        <section class="panel"><h2>발송 상품</h2><div class="shipping-items">
          ${plan.items.map(item => `<article class="shipping-item">${cardPhoto(item.image, item.name)}<div><h3>${item.name}</h3></div></article>`).join("")}
        </div></section>
        <section class="panel"><div class="section-title"><h2>국제 배송</h2><strong>${plan.boxes}상자</strong></div>${renderBoxes(plan)}</section>
      </section>
      <aside class="panel summary">
        <h2>국제 배송비 결제</h2>
        ${renderCost(plan)}
        <p class="secondary">일본 국내 배송료, 세금, 옵션 비용은 발생 시 별도입니다.</p>
        ${action("complete", "배송비 결제하고 신청", "primary full")}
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
        ${action(isInquiry ? "back-to-products" : "delivery-screen", isInquiry ? "상품 목록으로 돌아가기" : "내 주문 보기", "primary")}
      </div>
    </div>
  </section>`;
}

const views = {
  home: renderHome,
  catalog: renderCatalog,
  search: renderSearch,
  guide: renderGuide,
  login: renderLogin,
  saved: renderSaved,
  cart: renderCart,
  product: renderProduct,
  purchase: renderPurchase,
  purchased: renderPurchaseConfirmed,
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
  const navActions = {
    home: "home-screen", catalog: "catalog-screen", guide: "guide-screen",
    login: "login-screen", saved: "saved-screen", cart: "cart-screen",
    delivery: "delivery-screen", shipping: "delivery-screen", checkout: "delivery-screen",
    complete: "delivery-screen", purchased: "delivery-screen",
  };
  const productViews = ["product", "purchase", "inquiry", "review", "sent"];
  const navView = state.screen === "purchase" ? state.firstPaymentSource
    : productViews.includes(state.screen) ? state.productSource : state.screen;
  document.querySelector("#account-label").textContent = state.signedIn ? "내 계정" : "로그인";
  document.body.dataset.view = state.screen;
  updateCartCount();
  document.querySelectorAll(".topbar nav [data-action]").forEach(button => {
    const { action: name, value } = button.dataset;
    const active = name === navActions[navView] ||
      (navView === "search" && (state.listingView === "new"
        ? name === "browse-listings" && value === "new"
        : name === "catalog-screen"));
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  if (queryInput.value !== state.query) queryInput.value = state.query;
  disposeSlider?.();
  disposeSlider = null;
  screen.innerHTML = views[state.screen](update);
  if (state.screen === "home") disposeSlider = mountSlider(screen.querySelector(".momentum-hero"));
  if (focusTitle) {
    window.scrollTo(0, 0);
    (screen.querySelector("h1") ?? screen).focus({ preventScroll: true });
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

function flyToCart(button, id, image) {
  const target = document.querySelector('.topbar .utility-nav [data-action="cart-screen"] .cart-bag-icon');
  if (!image || !target || reducedMotion.matches) return;

  cartFlights.get(id)?.cancel();
  const start = button.getBoundingClientRect();
  const end = target.getBoundingClientRect();
  const x = start.left + start.width / 2, y = start.top + start.height / 2;
  const dx = end.left + end.width / 2 - x, dy = end.top + end.height / 2 - y;
  const thumbnail = image.cloneNode();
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

function refreshShipping(restore, { showEarliest = false } = {}) {
  const cards = layoutPositions(".box-editor-items [data-item]", "item");
  const ranges = layoutPositions("[data-range]", "range");
  const oldFee = Number(screen.querySelector("[data-shipping-fee-yen]")?.dataset.shippingFeeYen ?? 0);
  const oldHasOptions = Boolean(screen.querySelector(".shipping-options"));
  const calendar = screen.querySelector(".delivery-calendar");
  const plan = currentPlan();
  let monthOffset = calendar && !showEarliest ? Number(calendar.dataset.month) : undefined;
  if (monthOffset !== undefined && plan.items.length) {
    const base = new Date();
    const monthOf = day => {
      const date = deliveryDate(base, day);
      return (date.getFullYear() - base.getFullYear()) * 12 + date.getMonth() - base.getMonth();
    };
    const windows = plan.separate.map(item => arrivalWindow("separate", [item]));
    if (plan.together.length) windows.push(arrivalWindow("together", plan.together));
    if (!windows.some(([first, last]) => monthOffset >= monthOf(first) && monthOffset <= monthOf(last))) {
      monthOffset = undefined;
    }
  }
  saveOrders();
  render({ monthOffset });
  (screen.querySelector(restore) ?? screen.querySelector("#shipping-selection-title"))?.focus({ preventScroll: true });
  if (!reducedMotion.matches) {
    const reveal = [{ opacity: .45, translate: "0 7px" }, { opacity: 1, translate: "0 0" }];
    screen.querySelectorAll(".box-editor-items [data-item]").forEach((node, index) => {
      const from = cards.get(node.dataset.item);
      if (from) glide(node, from);
      else node.animate(reveal, { duration: 280, delay: Math.min(index, 6) * 30, fill: "backwards" });
    });
    screen.querySelectorAll("[data-range]").forEach(node => {
      glide(node, ranges.get(node.dataset.range) ?? ranges.values().next().value);
    });
    screen.querySelectorAll(".summary-heading strong, .calendar-days, .box-list li, .estimate-empty, .costs").forEach((node, i) =>
      node.animate(reveal, { duration: 280, delay: Math.min(i, 6) * 30, fill: "backwards", easing: "ease-out" }));
    if (oldHasOptions !== (plan.items.length > 1)) {
      screen.querySelector(".shipping-method h2").animate(reveal, 320);
    }
    const feeNode = screen.querySelector("[data-shipping-fee-yen]");
    if (feeNode) countFee(feeNode, oldFee, plan.shippingFee);
  }
  document.querySelector("#shipping-status").textContent = `상품 ${plan.items.length}개, ${plan.boxes}상자, 예상 국제 배송료 ${money(plan.shippingFee)}`;
}

function rememberShipping() {
  state.previousConfig = { included: new Set(state.included), separate: new Set(state.separate) };
}

function moveItem(id, intoSeparate) {
  if (!state.included.has(id) || state.included.size < 2 || !state.separate.size) return;
  if (state.separate.has(id) === intoSeparate) return;
  rememberShipping();
  if (intoSeparate) state.separate.add(id);
  else state.separate.delete(id);
  const focus = state.separate.size
    ? `[data-action="move-item"][data-value="${id}"]`
    : '[data-action="priority"][data-value="together"]';
  refreshShipping(focus);
}

const normalizeQuery = value => value.normalize("NFKC").toLowerCase()
  .replace(/[\s\p{Dash_Punctuation}·・]/gu, "");
const listingTitles = { all: "전체 매물", new: "신규 매물" };

function setSearchResults({ query = "", ids, category = null, meaning = "all", listingView = null }) {
  state.query = query;
  state.submittedQuery = query;
  state.matches = ids;
  state.category = category;
  state.meaning = meaning;
  state.listingView = listingView;
  state.sort = "recommended";
  show("search");
  const result = screen.querySelector(".meaning-panel, .results, .empty-search");
  result?.classList.add("is-opening");
  if (result) (result.querySelector("#results-title, .meaning-choice") ?? screen).focus({ preventScroll: true });
}

function browseCategory(category, query = category.label, meaning = "all") {
  setSearchResults({ query, ids: category.types.flatMap(type => type.ids), category: category.id, meaning });
}

function searchProducts(value, meaning = null) {
  const query = value.trim();
  if (!query) return;
  const key = normalizeQuery(query);
  if (!key) {
    setSearchResults({ query, ids: [] });
    return;
  }
  const mini = /^(미니파우치|포치|ポーチ|minipouch)$/.test(key);
  const drawstring = /^(조리개파우치|조임파우치|조임주머니|주머니|巾着|巾着ポーチ|drawstringpouch)$/.test(key);
  if (broadPouchQuery.test(key) || mini || drawstring) {
    const kind = meanings.find(type => type.id === (mini ? "mini" : drawstring ? "drawstring" : meaning));
    setSearchResults({
      query, ids: kind?.ids ?? pouchIds, category: "pouch",
      meaning: kind?.id ?? meaning,
    });
    return;
  }

  const exact = aliases => aliases.some(alias => normalizeQuery(alias) === key);
  const category = catalog.find(item => exact([item.label, ...item.aliases]));
  if (category) {
    browseCategory(category, query, null);
    return;
  }

  const tokens = query.split(/\s+/).map(normalizeQuery).filter(Boolean);
  const candidates = catalog.map(item => ({
    item,
    scope: [item.label, ...item.aliases].map(normalizeQuery),
    type: item.types.findIndex(type => exact([type.label, type.japanese, ...type.aliases])),
  }));
  const typeMatches = candidates.filter(candidate => candidate.type >= 0);
  if (typeMatches.length === 1) {
    const [{ item, type }] = typeMatches;
    browseCategory(item, query, String(type));
    return;
  }

  const ids = candidates.flatMap(({ item, scope }) => item.types.flatMap(type => type.ids.filter(id => {
    const [name, , , japanese, condition] = products[id];
    const terms = [...scope, ...[name, japanese, condition, type.label, type.japanese, ...type.aliases].map(normalizeQuery)];
    return terms.some(term => term.includes(key)) || tokens.every(token => terms.some(term => term.includes(token)));
  })));
  const legacyMatches = pouchIds.filter(id => normalizeQuery(products[id][0]).includes(key));
  setSearchResults({ query, ids: [...new Set([...ids, ...legacyMatches])] });
}

function beginPurchase(ids, source) {
  state.firstPaymentIds = ids.filter(id => !state.purchased.has(id));
  if (!state.firstPaymentIds.length) return;
  state.firstPaymentSource = source;
  show("purchase");
}

function beginShipping() {
  if (!state.warehouse.size) return;
  const resume = state.paymentIds.length > 0;
  state.paymentIds = [...state.warehouse];
  if (!resume) state.included = new Set(state.paymentIds);
  saveOrders();
  show("shipping");
}

const footerContactTopics = {
  seller: "판매자 입점 신청",
  partner: "제휴·광고 문의",
  support: "1:1 문의",
};

const footerDocuments = {
  faq: ["자주 묻는 질문", `
    <details open><summary>상품의 특정 부분을 어떻게 문의하나요?</summary><p>상품 상세 사진에서 궁금한 위치를 선택한 뒤 ‘이 부분에 대해 문의하기’를 누르세요.</p></details>
    <details><summary>상품을 나눠서 받을 수 있나요?</summary><p>내 주문에서 배송 구성을 열고 ‘나눠 받기’를 선택하세요. 상자별 예상 도착일과 배송료를 확인할 수 있어요.</p></details>
    <details><summary>신청한 배송은 어디에서 볼 수 있나요?</summary><p>상단의 ‘내 주문’에서 신청한 배송을 확인할 수 있어요.</p></details>`],
  notices: ["공지사항", `
    <article><h3>예상 도착일 표시 변경</h3><p>배송 예상 결과에서 상자별 도착 날짜 범위를 타임라인으로 확인할 수 있습니다.</p></article>
    <article><h3>고객센터 메뉴 추가</h3><p>자주 묻는 질문, 공지사항, 1:1 문의를 고객센터에서 확인할 수 있습니다.</p></article>`],
  privacy: ["개인정보처리방침", `<p>최근 본 상품, 장바구니와 시연 주문은 이 브라우저에 저장됩니다. 고객센터 입력 내용은 서버에 전송되지 않습니다. 최근 본 상품 목록은 브라우저의 사이트 데이터를 삭제하면 지울 수 있습니다.</p>`],
  terms: ["이용약관", `<p>상품 금액과 국제 배송료는 결제 단계에서 각각 확인할 수 있습니다. 배송 신청 전에 상자 구성과 예상 도착일을 확인해 주세요.</p>`],
  disputes: ["분쟁 처리 절차", `<p>상품 또는 배송에 문제가 있다면 고객센터의 ‘1:1 문의’에 상황을 적어 주세요. 배송 구성과 도착 예정일은 내 주문에서 확인할 수 있습니다.</p>`],
  youth: ["청소년 보호 안내", `<p>문의 내용에 이름, 연락처, 주소 등 개인정보를 입력하지 마세요.</p>`],
};

const orderCancelDialog = document.querySelector("#order-cancel-dialog");

function openOrderCancellation(kind, value) {
  const purchase = kind === "purchase";
  const items = purchase
    ? (state.warehouse.has(value) ? [products[value][0]] : [])
    : state.deliveries[value]?.items.map(item => item.name);
  if (!items?.length) return;

  orderCancelDialog.dataset.kind = kind;
  orderCancelDialog.dataset.value = value;
  orderCancelDialog.querySelector("#order-cancel-title").textContent = purchase
    ? "이 상품의 구매를 취소할까요?" : "배송 신청을 취소할까요?";
  orderCancelDialog.querySelector("#order-cancel-items").textContent = items.join(" · ");
  orderCancelDialog.querySelector("#order-cancel-description").textContent = purchase
    ? "상품이 창고 보관 목록에서 빠지고 다시 구매할 수 있게 돼요."
    : "이 배송에 포함된 상품이 모두 창고 보관 목록으로 돌아가요.";
  orderCancelDialog.showModal();
}

function confirmOrderCancellation() {
  if (state.screen !== "delivery" || !orderCancelDialog.open) return;
  const { kind, value } = orderCancelDialog.dataset;
  orderCancelDialog.close();
  let orderNotice;

  if (kind === "purchase") {
    if (!state.warehouse.delete(value)) return;
    state.purchased.delete(value);
    state.paymentIds = state.paymentIds.filter(id => id !== value);
    state.included.delete(value);
    state.separate.delete(value);
    if (state.included.size < 2) state.separate.clear();
    state.previousConfig = null;
    orderNotice = "상품 구매를 취소했어요.";
  } else if (kind === "delivery") {
    const plan = state.deliveries[value];
    if (!plan) return;
    state.deliveries.splice(Number(value), 1);
    plan.items.forEach(item => state.warehouse.add(item.id));
    orderNotice = "배송 신청을 취소했어요. 상품은 창고에 보관 중이에요.";
  } else return;

  saveOrders();
  render({ orderNotice, restore: "#order-notice" });
  screen.querySelector("#order-notice").scrollIntoView({ block: "nearest" });
}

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
    show(state.submittedQuery || state.listingView ? "search" : "home");
    (screen.querySelector(".large-search input") ?? queryInput).focus();
  },
  "guide-screen": () => show("guide"),
  "catalog-screen": () => { state.query = ""; show("catalog"); },
  "footer-dialog": (_, button) => openFooterDialog(button.dataset.value),
  "login-screen": () => show("login"),
  "saved-screen": () => show("saved"),
  "cart-screen": () => show("cart"),
  "card-cart": (_, button) => {
    const id = button.dataset.value;
    if (state.purchased.has(id)) return;
    const adding = !state.cart.has(id);
    if (adding) state.cart.add(id);
    else state.cart.delete(id);
    state.cartExcluded.delete(id);
    saveOrders();
    cartFlights.get(id)?.cancel();
    screen.querySelectorAll(`[data-action="card-cart"][data-value="${id}"]`).forEach(control => {
      control.dataset.added = String(adding);
      control.setAttribute("aria-label", products[id][0] + (adding ? " 담기 취소하기" : " 담기"));
      control.querySelector(".cart-label").textContent = adding ? "취소하기" : "담기";
    });
    updateCartCount();
    if (adding) flyToCart(button, id, button.closest(".product-card").querySelector(".product-image img"));
  },
  "toggle-login": () => {
    state.signedIn = !state.signedIn;
    render({ restore: '[data-action="toggle-login"]' });
  },
  "add-cart": (_, button) => {
    const id = state.productId;
    if (state.purchased.has(id) || state.cart.has(id)) return;
    state.cart.add(id);
    saveOrders();
    flyToCart(button, id, screen.querySelector(".product-photo img"));
    render({ restore: '.purchase-panel [data-action="cart-screen"]' });
    screen.querySelector('.purchase-panel [data-action="cart-screen"]').classList.add("cart-added");
  },
  "remove-cart": (_, button) => {
    cartFlights.get(button.dataset.value)?.cancel();
    state.cart.delete(button.dataset.value);
    state.cartExcluded.delete(button.dataset.value);
    saveOrders();
    render({ restore: state.cart.size ? '[data-action="remove-cart"]' : '[data-action="home-screen"]' });
  },
  "select-cart": (_, button) => {
    const id = button.dataset.value;
    if (state.cartExcluded.has(id)) state.cartExcluded.delete(id);
    else state.cartExcluded.add(id);
    saveOrders();
    render({ restore: `[data-action="select-cart"][data-value="${id}"]` });
  },
  "pay-cart": () => {
    if (state.screen === "cart") beginPurchase(selectedCartIds(), "cart");
  },
  "quick-search": (_, button) => searchProducts(button.dataset.value),
  "all-pouches": () => searchProducts("파우치", "all"),
  "browse-category": (_, button) => {
    const category = catalog.find(item => item.id === button.dataset.value);
    if (category) browseCategory(category);
  },
  "browse-listings": (_, button) => {
    const listingView = button.dataset.value;
    const ids = listingView === "new" ? Object.keys(extraListings).reverse() : catalogIds;
    setSearchResults({ ids, listingView });
  },
  "delivery-screen": () => show("delivery"),
  "cancel-purchase": (_, button) => openOrderCancellation("purchase", button.dataset.value),
  "cancel-delivery": (_, button) => openOrderCancellation("delivery", button.dataset.value),
  "confirm-order-cancel": confirmOrderCancellation,
  "back-to-products": () => {
    state.screen = state.productSource;
    if (state.screen === "search") state.query = state.submittedQuery;
    render();
    const list = state.productFromRecent ? screen.querySelector(".recent-products") : screen;
    list?.querySelector(`[data-action="product"][data-value="${state.productId}"]`)?.focus({ preventScroll: true });
    window.scrollTo(0, state.productScroll);
  },
  "product-screen": () => show("product"),
  meaning: (_, button) => {
    state.meaning = button.dataset.value;
    render({ restore: `[data-action="meaning"][data-value="${state.meaning}"]` });
    screen.querySelector(".search-step.results")?.classList.add("is-opening");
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
      render({ restore: state.saved.size ? '[data-action="save"]' : '[data-action="home-screen"]' });
    } else {
      screen.querySelectorAll(`[data-action="save"][data-value="${id}"]`).forEach(control =>
        control.setAttribute("aria-pressed", String(state.saved.has(id))));
      if (!reducedMotion.matches) button.querySelector(".save-glyph").animate(
        [{scale: ".85"}, {scale: "1.22"}, {scale: "1"}], {duration: 320, easing: "ease-out"});
    }
  },
  product: (_, button) => {
    state.productSource = state.screen;
    state.productScroll = window.scrollY;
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
  "purchase-screen": () => beginPurchase([state.productId], "product"),
  "request-purchase": () => {
    if (state.screen !== "purchase" || !state.firstPaymentIds.length) return;
    for (const id of state.firstPaymentIds) {
      state.cart.delete(id);
      state.cartExcluded.delete(id);
      state.purchased.add(id);
      state.warehouse.add(id);
    }
    state.firstPaymentIds = [];
    saveOrders();
    show("purchased");
  },
  "start-shipping": () => beginShipping(),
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
    const items = currentPlan().items;
    if (items.length < 2) return;
    rememberShipping();
    const { value } = button.dataset;
    state.separate = new Set(value === "split" ? [firstReadyItem(items).id] : []);
    refreshShipping(`[data-action="priority"][data-value="${value}"]`, { showEarliest: true });
  },
  "select-item": (_, button) => {
    const id = button.dataset.value;
    rememberShipping();
    if (state.included.has(id)) {
      state.included.delete(id);
      state.separate.delete(id);
    } else state.included.add(id);
    if (state.included.size < 2) state.separate.clear();
    refreshShipping(`[data-action="select-item"][data-value="${id}"]`);
  },
  "move-item": (_, button) => moveItem(button.dataset.value, !state.separate.has(button.dataset.value)),
  "undo-shipping": () => {
    if (!state.previousConfig) return;
    Object.assign(state, state.previousConfig);
    state.previousConfig = null;
    refreshShipping('#shipping-selection-title');
  },
  checkout: () => { if (state.screen === "shipping" && state.included.size) show("checkout"); },
  complete: () => {
    if (state.screen !== "checkout" || !state.included.size) return;
    state.deliveries.unshift({ ...currentPlan(), requestedAt: new Date() });
    state.included.forEach(id => state.warehouse.delete(id));
    state.paymentIds = [];
    state.included.clear();
    state.separate.clear();
    state.previousConfig = null;
    saveOrders();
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

function clearBoxDrag() {
  screen.querySelector(".is-dragging")?.classList.remove("is-dragging");
  screen.querySelector(".drop-target")?.classList.remove("drop-target", "drag-over");
}

screen.addEventListener("dragstart", event => {
  const item = event.target.closest('.box-editor-items li[draggable="true"]');
  if (!item) return;
  const source = item.closest("[data-zone]");
  const destination = screen.querySelector(source.dataset.zone === "separate" ? '[data-zone="together"]' : '[data-zone="separate"]');
  clearBoxDrag();
  item.classList.add("is-dragging");
  destination.classList.add("drop-target");
  event.dataTransfer.setData("text/plain", item.dataset.item);
  event.dataTransfer.effectAllowed = "move";
});

screen.addEventListener("dragover", event => {
  const zone = event.target.closest(".drop-target");
  if (!zone) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
  zone.classList.add("drag-over");
});

screen.addEventListener("dragleave", event => {
  const zone = event.target.closest(".drop-target");
  if (zone && !zone.contains(event.relatedTarget)) zone.classList.remove("drag-over");
});

screen.addEventListener("dragend", clearBoxDrag);

screen.addEventListener("drop", event => {
  const zone = event.target.closest(".drop-target");
  if (!zone) return;
  event.preventDefault();
  const id = event.dataTransfer.getData("text/plain");
  clearBoxDrag();
  moveItem(id, zone.dataset.zone === "separate");
});

if (shippingDemo) {
  state.warehouse = new Set(["monogram", "floral"]);
  state.purchased = new Set(state.warehouse);
  beginShipping();
} else {
  restoreOrders();
  render();
}
