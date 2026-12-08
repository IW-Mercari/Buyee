"use strict";

const products = {
  monogram: ["페일러 코프레 드 쇼콜라 펜 파우치", 8900, "pouch-feiler-chocolat.webp", "フェイラー コフレドゥショコラ ペンケース チョコレート ポーチ", "판매자 정보 확인 필요", "초콜릿 무늬와 지퍼 주변 상태를 사진에서 확인하세요.", "https://jp.mercari.com/item/m50091808499"],
  pink: ["마리메꼬 카이카 미니 우니코 파우치", 3100, "pouch-marimekko-unikko.webp", "marimekko Kaika Mini Unikko ポーチ", "판매자 정보 확인 필요", "파우치 표면과 모서리를 살펴보고 태그 상태를 확인하세요.", "https://jp.mercari.com/item/m66874563213"],
  cotton: ["무인양품 재생 나일론 컴팩트 파우치 블랙", 399, "pouch-muji-black.webp", "MUJI 無印良品 再生ナイロンコンパクトポーチ ブラック", "판매자 정보 확인 필요", "지퍼와 검은색 나일론 표면의 사용감을 확인하세요.", "https://jp.mercari.com/item/m52900743793"],
  mustard: ["시나모롤 파우치 2종 세트", 699, "pouch-cinnamoroll-set.webp", "シナモロール ポーチ 2種セット", "판매자 정보 확인 필요", "두 파우치의 구성과 포장 상태를 사진에서 확인하세요.", "https://jp.mercari.com/item/m60315615296"],
  character: ["치이카와 라이트 블루 조리개 주머니", 600, "pouch-chiikawa-drawstring.webp", "ちいかわ 巾着袋 ライトブルー", "판매자 정보 확인 필요", "그림과 조임 끈 주변에 궁금한 부분이 있으면 사진을 선택하세요.", "https://jp.mercari.com/item/m61854513837"],
  cat: ["미피 핑크 조리개 파우치", 300, "pouch-miffy-pink.webp", "miffy ミッフィー 巾着 ポーチ ピンク", "판매자 정보 확인 필요", "미피 그림과 조임 끈의 상태를 사진에서 확인하세요.", "https://jp.mercari.com/item/m31123344235"],
  charcoal: ["이웃집 토토로 조리개 주머니 2개 세트", 1200, "pouch-totoro-set.webp", "となりのトトロ 巾着 ２枚組 小トトロ どんぐり", "판매자 정보 확인 필요", "두 주머니의 그림과 조임 끈 상태를 각각 살펴보세요.", "https://jp.mercari.com/item/m82209302050"],
  leather: ["무인양품 그레이 조리개 주머니", 399, "pouch-muji-gray.webp", "無印良品 巾着袋 グレー", "판매자 정보 확인 필요", "원단과 조임 끈의 상태를 사진에서 확인하세요.", "https://jp.mercari.com/item/m24491339246"],
};

const mascotUrls = {
  parcel: "https://velog.velcdn.com/images/hyernglee/post/58790e51-70b6-40f1-a5f8-9a80eae1fab2/image.png",
  search: "https://velog.velcdn.com/images/hyernglee/post/7d0e9660-8bcf-4995-aed3-0b0284e8c33f/image.png",
  shipping: "https://velog.velcdn.com/images/hyernglee/post/893f7c73-274d-465d-9de8-23ac9d88b63b/image.png",
  complete: "https://velog.velcdn.com/images/hyernglee/post/6fa9934f-1549-4dcb-94e8-15c3f7aeb072/image.png",
};
const mercariLogo = '<img class="mercari-logo" src="https://velog.velcdn.com/images/hyernglee/post/794cb8a9-70db-4ee3-be4b-bcefffb9da4b/image.png" width="316" height="96" alt="Mercari">';

const catalog = [
  {
    id: "chiikawa", label: "치이카와 키링", image: "chiikawa.png",
    aliases: ["치이카와", "키링", "하치와레", "치이카와 키홀더", "ちいかわ", "ハチワレ", "chiikawa"],
    types: [
      { label: "인형형", japanese: "ぬいぐるみマスコット", aliases: ["인형 키링", "인형형 키링", "ぬいぐるみ", "マスコット"], ids: ["hachiware", "chiikawaClinic", "chiikawaWarm", "usagiClinic"] },
      { label: "아크릴형", japanese: "アクリルキーホルダー", aliases: ["아크릴 키링", "아크릴"], ids: ["hachiwareAcrylic", "kaniAcrylic", "rakkoAcrylic"] },
      { label: "고무형", japanese: "ラバーキーホルダー", aliases: ["고무 키링", "러버 키링", "ラバーチャーム"], ids: ["hachiwareRubber", "usagiChristmas"] },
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
  {
    id: "sanrio", label: "산리오 굿즈", image: "category-sanrio.webp",
    aliases: ["산리오", "サンリオ", "Sanrio"],
    types: [
      { label: "시나모롤", japanese: "シナモロール", aliases: ["시나몬", "シナモン", "Cinnamoroll"], ids: ["sanrioCinnamoroll"] },
      { label: "우사하나", japanese: "ウサハナ", aliases: ["우사하나 굿즈", "Usahana"], ids: ["sanrioUsahana"] },
      { label: "폼폼푸린", japanese: "ポムポムプリン", aliases: ["폼푸린", "폼폼 푸린", "Pompompurin"], ids: ["sanrioPompompurin"] },
    ],
  },
  {
    id: "stationery", label: "일본 문구", image: "category-stationery.png",
    aliases: ["문구", "문구류", "文房具", "文具", "stationery"],
    types: [
      { label: "마스킹테이프", japanese: "マスキングテープ", aliases: ["마테", "와시테이프", "マステ", "mt"], ids: ["mtWashi", "washiFloral", "washiMarks"] },
      { label: "스티커", japanese: "シール", aliases: ["문구 스티커", "ステッカー", "미도리", "MIDORI"], ids: ["midoriStickers", "stickerFlower", "stickerRetro"] },
      { label: "메모지", japanese: "メモ帳", aliases: ["메모장", "롤반", "ロルバーン", "Rollbahn"], ids: ["rollbahnMemo", "memoLittleTwin", "memoPrince"] },
    ],
  },
  {
    id: "camera", label: "카메라", image: "category-camera.webp",
    aliases: ["중고 카메라", "カメラ", "camera"],
    types: [
      { label: "필름 카메라", japanese: "フィルムカメラ", aliases: ["필카", "올림푸스", "OLYMPUS"], ids: ["olympusFilm"] },
      { label: "콤팩트 디지털카메라", japanese: "コンパクトデジタルカメラ", aliases: ["디카", "디지털카메라", "컴팩트 디카", "コンデジ", "DSC-WX350"], ids: ["sonyCompact"] },
      { label: "미러리스", japanese: "ミラーレス一眼", aliases: ["미러리스 카메라", "ミラーレス", "EOS M100"], ids: ["canonMirrorless"] },
    ],
  },
  {
    id: "portable-audio", label: "휴대용 오디오", image: "category-audio.png",
    aliases: ["오디오", "휴대용 플레이어", "워크맨", "ウォークマン", "ポータブルプレーヤー", "walkman"],
    types: [
      { label: "카세트 플레이어", japanese: "カセットプレーヤー", aliases: ["카세트 워크맨", "カセット", "cassette"], ids: ["audioCassette"] },
      { label: "CD 플레이어", japanese: "CDプレーヤー", aliases: ["CD 워크맨", "CDウォークマン", "시디플레이어"], ids: ["audioCd"] },
      { label: "MD 플레이어", japanese: "MDプレーヤー", aliases: ["MD 워크맨", "MDウォークマン"], ids: ["audioMd"] },
    ],
  },
  {
    id: "fountain-pen", label: "만년필", image: "category-fountain-pen.png",
    aliases: ["일본 만년필", "万年筆", "fountain pen"],
    types: [
      { label: "파일럿", japanese: "パイロット", aliases: ["PILOT", "파일럿 만년필"], ids: ["penPilot"] },
      { label: "세일러", japanese: "セーラー", aliases: ["SAILOR", "세일러 만년필"], ids: ["penSailor"] },
      { label: "플래티넘", japanese: "プラチナ", aliases: ["PLATINUM", "플래티넘 만년필"], ids: ["penPlatinum"] },
    ],
  },
  {
    id: "manga", label: "일본 만화책", image: "category-manga.webp",
    aliases: ["만화", "만화책", "漫画", "マンガ", "manga", "장송의 프리렌", "프리렌", "葬送のフリーレン"],
    types: [
      { label: "낱권", japanese: "単行本", aliases: ["만화 낱권", "단행본", "単品"], ids: ["frierenSingle", "frierenSpecial"] },
      { label: "전권 세트", japanese: "全巻セット", aliases: ["만화 세트", "전권", "전집"], ids: ["frierenSet"] },
    ],
  },
  {
    id: "pouch", label: "파우치", image: "category-pouch.webp",
    aliases: ["pouch"],
    types: [
      { id: "mini", label: "미니 파우치", japanese: "ポーチ", aliases: ["포치", "minipouch"], ids: ["monogram", "pink", "cotton", "mustard"] },
      { id: "drawstring", label: "조리개 파우치", japanese: "巾着", aliases: ["조임 파우치", "조임 주머니", "주머니", "巾着ポーチ", "drawstring pouch"], ids: ["character", "cat", "charcoal", "leather"] },
    ],
  },
];

const popularCategoryIds = ["chiikawa", "sanrio", "pokemon", "game-boy", "stationery", "camera"];
const categoryGroups = [
  { id: "hobby", label: "캐릭터 · 취미", ids: ["chiikawa", "sanrio", "pokemon", "gunpla"] },
  { id: "electronics", label: "게임 · 전자기기", ids: ["game-boy", "camera", "portable-audio"] },
  { id: "fashion", label: "패션 · 잡화", ids: ["onitsuka", "casio", "pouch"] },
  { id: "books", label: "문구 · 책", ids: ["stationery", "fountain-pen", "manga"] },
];
const categoryById = new Map(catalog.map(category => [category.id, category]));
const specialEditionIds = new Set(["frierenSpecial"]);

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
  kaniAcrylic: ["카니 반짝이 아크릴 키링", 444, "kani-acrylic.webp", "ちいかわ ラメアクリルキーホルダー 古本屋", "판매자 정보 확인 필요", "아크릴 표면과 연결 고리의 상태를 사진에서 확인하세요.", "https://jp.mercari.com/item/m19924553529"],
  rakkoAcrylic: ["랏코 반짝이 아크릴 키링", 666, "rakko-acrylic.webp", "ちいかわ ラッコ アクリルキーホルダー ラメ入り", "판매자 정보 확인 필요", "아크릴 테두리와 고리의 상태가 궁금하면 사진에서 위치를 선택하세요.", "https://jp.mercari.com/item/m68382149543"],
  hachiwareRubber: ["하치와레 고무 키링", 980, "hachiware-rubber.webp", "ハチワレ ラバーキーホルダー", "중고 · 고무형 키링", "고무 면과 연결 고리 상태를 사진에서 확인하세요.", "https://jp.mercari.com/shops/product/2JWXhvCZaBbeFsXZqcE2Qu"],
  chiikawaClinic: ["치이카와 클리닉 간호사 마스코트·아크릴 세트", 2900, "chiikawa-clinic-mascot.webp", "ちいかわクリニック おだいじにね。マスコット ナースなちいかわ アクスタ", "판매자 정보 확인 필요", "마스코트와 아크릴 구성, 연결 고리의 상태를 사진에서 확인하세요.", "https://jp.mercari.com/item/m77398383662"],
  chiikawaWarm: ["치이카와 따뜻한 차림 마스코트", 1500, "chiikawa-warm-mascot.webp", "ちいかわ ぬくぬく装いマスコット", "판매자 정보 확인 필요", "인형과 포장, 연결 고리의 상태를 사진에서 확인하세요.", "https://jp.mercari.com/item/m95037101478"],
  usagiClinic: ["우사기 치이카와 클리닉 마스코트", 2599, "usagi-clinic-mascot.webp", "うさぎ ちいかわクリニック おだいじにね。マスコット ぬいぐるみ キーホルダー", "판매자 정보 확인 필요", "마스코트의 얼굴과 연결 고리를 사진에서 살펴보세요.", "https://jp.mercari.com/item/m16129082408"],
  usagiChristmas: ["우사기 크리스마스 마켓 고무 키홀더", 1200, "usagi-christmas-rubber.webp", "ちいかわ クリスマスマーケット ラバーキーホルダー ゲーム景品 うさぎ", "판매자 정보 확인 필요", "고무 표면과 고리의 상태가 궁금하면 사진에서 위치를 선택하세요.", "https://jp.mercari.com/item/m42738408915"],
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
  sanrioCinnamoroll: ["시나모롤 인형 숄더백", 1750, "sanrio-cinnamoroll-bag.webp", "サンリオ シナモロール ぬいぐるみ ショルダーバッグ ポシェット", "판매자 정보 확인 필요", "얼굴과 손잡이의 사용감이 궁금하면 사진에서 위치를 선택하세요.", "https://jp.mercari.com/item/m71476137639"],
  sanrioUsahana: ["우사하나 미니미니 마스코트", 900, "sanrio-usahana-mascot.webp", "サンリオ ミニミニChibiぬいぐるみマスコット ウサハナ", "판매자 정보 확인 필요", "마스코트와 포장 상태를 사진에서 확인하세요.", "https://jp.mercari.com/item/m52667317829"],
  sanrioPompompurin: ["폼폼푸린 레트로 인형 키홀더", 5000, "sanrio-pompompurin-retro.webp", "ポムポムプリン ぬいぐるみ マスコット キーホルダー サンリオ レトロ", "판매자 정보 확인 필요", "인형 표면과 연결 고리의 상태를 사진에서 살펴보세요.", "https://jp.mercari.com/item/m31367666588"],
  audioCassette: ["소니 워크맨 WM-EX511 카세트 플레이어", 10000, "audio-walkman-cassette.webp", "SONY カセットプレーヤー ウォークマン WM-EX511", "판매자 정보 확인 필요", "본체와 구성품 상태를 살펴보고 작동 여부는 판매자에게 확인하세요.", "https://jp.mercari.com/item/m38767424673"],
  audioCd: ["소니 CD 워크맨 D-NE241", 6680, "audio-walkman-cd.webp", "SONY CDウォークマン D-NE241 ポータブルCDプレーヤー", "판매자 정보 확인 필요", "본체 표면과 구성품을 확인하고 재생 상태는 판매자에게 문의하세요.", "https://jp.mercari.com/item/m99254693063"],
  audioMd: ["소니 MD 워크맨 MZ-E75", 15980, "audio-walkman-md.webp", "SONY MDウォークマン ポータブルプレーヤー MZ-E75", "판매자 정보 확인 필요", "본체와 상자, 구성품을 살펴보고 MD 재생 여부는 별도로 확인하세요.", "https://jp.mercari.com/item/m16670332656"],
  penPilot: ["파일럿 커스텀 LE 만년필 F", 7300, "pen-pilot-custom.webp", "PILOT CUSTOM LE 万年筆 14K-585 5 F", "판매자 정보 확인 필요", "펜촉과 배럴 표면의 상태를 사진에서 확인하세요.", "https://jp.mercari.com/item/m75533988598"],
  penSailor: ["세일러 프로핏 21 만년필 B", 35000, "pen-sailor-profit.webp", "プロフィット21 SAILOR セーラー万年筆 21K太字 ブラック", "판매자 정보 확인 필요", "펜촉과 캡의 상태를 확인하고 잉크 사용 여부를 문의하세요.", "https://jp.mercari.com/item/m98444232063"],
  penPlatinum: ["플래티넘 3776 센추리 샤르트르 블루 EF", 23500, "pen-platinum-century.webp", "プラチナ万年筆 3776センチュリー シャルトルブルーロジウムEF", "판매자 정보 확인 필요", "배럴과 펜촉 상태가 궁금하면 사진에서 위치를 선택하세요.", "https://jp.mercari.com/item/m56583953516"],
  mtWashi: ["mt 옐로 계열 마스킹테이프 4롤", 1250, "mt-washi.webp", "mt マスキングテープ 4巻セット イエロー系", "옐로 계열 4롤 세트", "각 롤의 남은 양과 테이프 가장자리의 상태를 확인하세요.", "https://jp.mercari.com/item/m94936050872"],
  washiFloral: ["mt 꽃무늬 마스킹테이프 4개 세트", 555, "washi-floral-four.webp", "mt カモ井 1cm幅マスキングテープ 花柄 4個まとめ売り", "판매자 정보 확인 필요", "각 테이프의 무늬와 남은 양을 사진에서 확인하세요.", "https://jp.mercari.com/item/m10001734138"],
  washiMarks: ["마크스·mt 마스킹테이프 2개 세트", 1111, "washi-marks-mt.webp", "MARK’S マステ＆mt ガチャ マスキングテープ 2点セット", "판매자 정보 확인 필요", "두 테이프의 구성과 포장 상태를 살펴보세요.", "https://jp.mercari.com/item/m33933062485"],
  midoriStickers: ["미도리 스티커 12종 세트", 2400, "midori-stickers.webp", "MIDORI ミドリ デザインフィル シール 12点 まとめ売り", "스티커 12종", "시트별 구성과 떼어 쓴 부분이 있는지 확인하세요.", "https://jp.mercari.com/item/m21752672678"],
  stickerFlower: ["꽃무늬 플레이크 스티커 18종 세트", 1666, "sticker-flower-flakes.webp", "コラージュ素材 フレークシール 他 まとめ売り 花柄 PET素材他 18点セット", "판매자 정보 확인 필요", "스티커와 콜라주 소재의 구성과 사용 여부를 사진에서 확인하세요.", "https://jp.mercari.com/item/m43749130214"],
  stickerRetro: ["레트로 플레이크 스티커 약 50장", 1650, "sticker-retro-flakes.webp", "平成レトロ 平成当時品 フレークシール 約50枚", "판매자 정보 확인 필요", "여러 그림과 시트의 상태를 사진에서 살펴보세요.", "https://jp.mercari.com/item/m21500662867"],
  rollbahnMemo: ["롤반 포켓 메모 L 페이브 · 라이트 퍼플", 1600, "rollbahn-memo.webp", "DELFONICS ロルバーン ポケット付メモL フェイブ ライトパープル", "포켓 메모 L", "표지 모서리와 링 상태를 살펴보세요. 내지 사용 여부는 판매자에게 확인하세요.", "https://jp.mercari.com/item/m16956254888"],
  memoLittleTwin: ["리틀트윈스타 메모패드·클립 3종 세트", 899, "memo-littletwin-set.webp", "サンリオ ミニアルバムキーホルダー、クリップ、メモパッドキキララ3点セット", "판매자 정보 확인 필요", "메모패드와 클립, 미니 앨범 키홀더가 함께 포함된 구성입니다.", "https://jp.mercari.com/item/m70664393340"],
  memoPrince: ["롤반 어린 왕자 포켓 메모 L", 3500, "memo-rollbahn-prince.webp", "Rollbahn ロルバーン 星の王子さま ポケット付メモL リングノート", "판매자 정보 확인 필요", "표지와 링의 상태를 확인하고 내지 사용 여부를 문의하세요.", "https://jp.mercari.com/item/m15419320979"],
  olympusFilm: ["올림푸스 뮤 줌 파노라마", 14200, "olympus-film.webp", "OLYMPUS μ[mju:] ZOOM PANORAMA 新品電池付", "필름 카메라 · 배터리 포함 표기", "렌즈와 본체 사용감을 살펴보세요. 셔터와 필름 감기 작동은 별도 확인이 필요해요.", "https://jp.mercari.com/item/m83585425500"],
  sonyCompact: ["소니 사이버샷 DSC-WX350 화이트", 26500, "sony-compact.webp", "SONY DSC-WX350 ホワイト デジカメ 20倍ズーム", "화이트 · 광학 20배 줌", "렌즈 테두리와 액정의 흠집을 확인하세요. 전원과 줌 작동은 별도 확인이 필요해요.", "https://jp.mercari.com/item/m75978790972"],
  canonMirrorless: ["캐논 EOS M100 화이트 · 더블 렌즈 키트", 54800, "canon-mirrorless.webp", "Canon EOS M100 ダブルレンズキット ホワイト 付属品あり", "화이트 · 렌즈 2종 구성", "렌즈와 부속품 구성을 사진과 대조하세요. 센서와 촬영 상태는 별도 확인이 필요해요.", "https://jp.mercari.com/item/m89680208007"],
  frierenSingle: ["장송의 프리렌 1권 초판", 1500, "frieren-single.webp", "【初版】葬送のフリーレン 1巻 チラシ2種付き", "낱권 · 초판 · 전단 2종", "표지 모서리와 책등을 살펴보고 전단 포함 여부를 확인하세요.", "https://jp.mercari.com/item/m39928941033"],
  frierenSet: ["장송의 프리렌 1–15권 세트", 8800, "frieren-set.webp", "葬送のフリーレン 1〜15巻 全巻セット", "1–15권 세트", "사진에서 빠진 권이 없는지, 책등마다 변색이 다른지 확인하세요.", "https://jp.mercari.com/item/m59418583815"],
  frierenSpecial: ["장송의 프리렌 14권 특장판", 2600, "frieren-special.webp", "葬送のフリーレン 14巻 特装版 シュリンク未開封", "낱권 · 특장판 · 미개봉 표기", "비닐 포장 상태를 확인하고 부록이 궁금하면 판매자에게 문의하세요.", "https://jp.mercari.com/item/m61703000394"],
};
Object.assign(products, featured, extraListings);

const recommendedIds = Object.keys(featured);
const catalogIds = catalog.flatMap(category => category.types.flatMap(type => type.ids));
const pouchIds = categoryById.get("pouch").types.flatMap(type => type.ids);
const referenceListingIds = new Set([
  ...pouchIds,
  ...["sanrio", "portable-audio", "fountain-pen", "stationery", "chiikawa"].flatMap(id =>
    categoryById.get(id).types.flatMap(type => type.ids)),
]);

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
  mangaEdition: "all",
  listingView: null,
  sort: "recommended",
  saved: new Set(),
  cart: new Set(),
  cartExcluded: new Set(),
  signedIn: false,
  account: null,
  afterLogin: null,
  authMode: "login",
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
  news: false,
  point: null,
  photo: 0,
  question: "",
  separate: new Set(),
};

function storedProductIds(value) {
  return Array.isArray(value)
    ? [...new Set(value.filter(id => typeof id === "string" && Object.hasOwn(products, id)))]
    : [];
}

// The cart belongs to the browser; orders belong to the signed-in account and are hidden without one.
const sessionKey = "buyee-session-v1";
const accountKey = () => orderStorageKey + ":" + state.account.email.toLowerCase();

function readStored(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function clearAccountOrders() {
  clearTimeout(orderTimer);
  orderTimer = 0;
  state.deliveries = [];
  state.warehouse = new Set();
  state.purchased = new Set();
  state.paymentIds = [];
  state.included = new Set();
  state.separate = new Set();
  state.previousConfig = null;
  state.firstPaymentIds = [];
  state.orderTab = null;
  state.news = false;
}

function restoreAccount() {
  if (!orderStorageKey) return;
  const stored = readStored(accountKey());
  if (!stored) return;
  if (Array.isArray(stored.deliveries)) {
    for (const entry of stored.deliveries) {
      const ids = storedProductIds(entry?.ids);
      const requestedAt = new Date(entry?.requestedAt);
      if (!ids.length || !Number.isFinite(+requestedAt)) continue;
      const plan = currentPlan(new Set(storedProductIds(entry.separate)), ids.map(shippingItem));
      if (Number.isSafeInteger(entry.shippingFee) && entry.shippingFee >= 0) plan.shippingFee = entry.shippingFee;
      const goal = entry.goal ?? planRoute(plan);
      state.deliveries.push({ ...plan, requestedAt, goal, reached: entry.reached ?? {} });
      ids.forEach(id => state.purchased.add(id));
    }
  }
  state.news = stored.news === true;
  state.warehouse = new Set(storedProductIds(stored.warehouse).filter(id => !state.purchased.has(id)));
  state.warehouse.forEach(id => state.purchased.add(id));
  state.purchased.forEach(id => { state.cart.delete(id); state.cartExcluded.delete(id); });

  if (stored.shipping && state.warehouse.size) {
    state.paymentIds = [...state.warehouse];
    state.included = new Set(state.paymentIds);
  }
}

function restoreOrders() {
  const stored = readStored(orderStorageKey);
  state.cart = new Set(storedProductIds(stored?.cart));
  state.cartExcluded = new Set(storedProductIds(stored?.cartExcluded).filter(id => state.cart.has(id)));
  const session = readStored(sessionKey);
  if (typeof session?.email !== "string" || typeof session.name !== "string") return;
  state.account = { name: session.name, email: session.email };
  state.signedIn = true;
  restoreAccount();
}

function saveOrders() {
  if (!orderStorageKey) return;
  try {
    localStorage.setItem(orderStorageKey, JSON.stringify({ cart: [...state.cart], cartExcluded: [...state.cartExcluded] }));
    if (!state.signedIn) return;
    localStorage.setItem(accountKey(), JSON.stringify({
      name: state.account.name,
      warehouse: [...state.warehouse],
      deliveries: state.deliveries.map(plan => ({
        ids: plan.items.map(item => item.id),
        separate: plan.separate.map(item => item.id),
        requestedAt: +plan.requestedAt,
        shippingFee: plan.shippingFee,
        goal: plan.goal,
        reached: plan.reached,
      })),
      news: state.news,
      shipping: state.paymentIds.length ? { included: [...state.included], separate: [...state.separate] } : null,
    }));
  } catch {
    // Continue with in-memory orders when browser storage is unavailable.
  }
}

// Signing in or out is remembered (name and email only, never the password).
function saveSession() {
  try {
    if (state.signedIn) localStorage.setItem(sessionKey, JSON.stringify(state.account));
    else localStorage.removeItem(sessionKey);
  } catch {
    // The session then lasts until the page is closed.
  }
}

const screen = document.querySelector("#screen");
// Fixed rate for the prototype. Price and shipping calculations use JPY.
const wonPerHundredYen = 950;
const numberFormat = new Intl.NumberFormat("ko-KR");
const money = yen => `${numberFormat.format(Math.round(yen * wonPerHundredYen / 100))}원`;
const originalPrice = yen => `${numberFormat.format(yen)}엔`;
const rateNote = `참고 환율 · 100엔 = ${numberFormat.format(wonPerHundredYen)}원`;
const escaped = value => String(value).replace(/[&<>"']/g, char =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]
);
const photo = (image, alt) => `<img src="./assets/${image}" alt="${escaped(alt)}">`;
// Photos the seller registered on the original listing: the card photo first, then assets/gallery.
const galleryCounts = { monogram: 2, pink: 3, cotton: 3, mustard: 2, character: 2, cat: 2, charcoal: 5, leather: 2, hachiwareAcrylic: 2, rakkoAcrylic: 2, chiikawaClinic: 2, gunplaRg: 5, gunplaMg: 5, gameBoyPocket: 5, gameBoySp: 5, mexicoSlipOn: 5, casioA158w: 3, casioDw5600: 5, sanrioCinnamoroll: 5, sanrioPompompurin: 2, audioCassette: 3, audioCd: 5, audioMd: 5, penPilot: 5, penSailor: 5, penPlatinum: 5, mtWashi: 2, washiFloral: 2, washiMarks: 5, midoriStickers: 5, stickerFlower: 5, rollbahnMemo: 2, memoPrince: 5, olympusFilm: 5, sonyCompact: 5, canonMirrorless: 5, frierenSingle: 5, frierenSet: 2, frierenSpecial: 2 };
const galleryOf = id => [products[id][2], ...Array.from({ length: (galleryCounts[id] ?? 1) - 1 },
  (_, index) => `gallery/${products[id][2].replace(".webp", "")}-${index + 2}.jpg`)];
const shownPhoto = () => galleryOf(state.productId)[state.photo] ?? products[state.productId][2];
const cartBagIcon = '<img class="home-icon cart-bag-icon" src="./assets/home-bag.svg" width="20" height="20" alt="">';
const cardPhoto = (image, alt) => `<span class="product-image listing-image">${photo(image, alt)}</span>`;
const mascot = (pose, style = "") => `<img class="${style ? `mascot ${style}` : "mascot"}" src="${mascotUrls[pose]}" width="1254" height="1254" alt="">`;
const action = (name, label, css = "", value = "") => `
  <button type="button" class="${css}" data-action="${name}" data-value="${value}">${label}</button>`;
// Every screen goes back with the same round button on its title line.
const backButton = (name, label) =>
  action(name, `<span aria-hidden="true">${icon("back")}</span><span class="sr-only">${label}</span>`, "title-back");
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
      <input type="search" name="query" autocomplete="off" aria-label="상품 검색어" value="${escaped(state.query)}"
             placeholder="찾고 싶은 상품을 검색해 보세요" required>
    </label>
    <button type="submit" class="primary">검색</button>
    <div class="suggest" hidden></div>
  </form>`;
}

function renderSearchArea(results = "") {
  return `<section class="shell search-stack">
    <div class="home-search">
      <h1 class="sr-only" tabindex="-1">일본 상품 검색</h1>
      ${mascot("search", "search-mascot")}
      ${renderLargeSearch()}
    </div>
    ${results}
  </section>`;
}

function renderCategoryCards(ids) {
  return `<div class="category-grid">${ids.map(id => {
    const { image, label } = categoryById.get(id);
    return action("browse-category", `<span class="category-image">${photo(image, "")}</span><span>${label}</span>`,
      "category-link", id);
  }).join("")}</div>`;
}

let slideIndex = recommendedIds.indexOf("gameBoyColor");
let sliderPaused = false;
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
    pause.innerHTML = icon(sliderPaused ? "play" : "pause");
    pause.setAttribute("aria-label", sliderPaused ? "자동 이동 시작" : "자동 이동 일시정지");
  }
  pause.onclick = () => { sliderPaused = !sliderPaused; updatePause(); };
  updatePause();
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
  function fadeSheet(leaving) {
    const shown = { opacity: 1, transform: "none", filter: "blur(0)" };
    const hidden = { opacity: 0, transform: "translateY(10px) scale(.98)", filter: "blur(6px)" };
    return modal.querySelector(".run-sheet").animate(leaving ? [shown, hidden] : [hidden, shown],
      { duration: reducedMotion.matches ? 0 : leaving ? 180 : 320, easing: "cubic-bezier(.16,1,.3,1)", fill: leaving ? "forwards" : "none" });
  }
  function closeModal() {
    if (closing) return;
    closing = true;
    modal.classList.add("is-closing");
    const leave = fadeSheet(true);
    leave.finished.then(() => {
      modal.close();
      leave.cancel();
      modal.classList.remove("is-closing");
      closing = false;
      sourceCard.focus({ preventScroll: true });
    });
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
      fadeSheet(false);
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
      <div class="momentum-controls" role="group" aria-label="추천 매물 이동"><button type="button" data-shift="-1" aria-label="이전 상품">${icon("back")}</button><output></output><button type="button" data-shift="1" aria-label="다음 상품">${icon("forward")}</button><button type="button" data-pause></button></div>
      <dialog class="run-modal" aria-labelledby="run-title"><div class="run-sheet">
        <div class="run-visual"><img alt=""><span class="run-type"></span></div>
        <div class="run-info"><small class="run-subtitle"></small><h2 id="run-title"></h2><p class="run-description"></p><strong class="run-price"></strong>
          ${action("product", "상품 상세 보기 →", "run-shop", recommendedIds[slideIndex])}
        </div>
        <button type="button" data-close-run aria-label="닫기" autofocus>${icon("close")}</button>
      </div><button data-run-step="-1" aria-label="이전 모델">${icon("prev")}</button><button data-run-step="1" aria-label="다음 모델">${icon("next")}</button></dialog>
    </section>
    <section class="popular-categories" aria-labelledby="categories-title">
      <div class="section-title">
        <h2 id="categories-title">인기 카테고리</h2>
        ${action("catalog-screen", '전체 카테고리 보기 <img class="home-icon" src="./assets/home-arrow.svg" width="16" height="16" alt="">', "text-button category-all")}
      </div>
      ${renderCategoryCards(popularCategoryIds)}
    </section>
    <section class="discovery-products" aria-labelledby="recommendations-title">
      <div class="section-title">
        <h2 id="recommendations-title">추천 매물</h2>
        ${action("browse-listings", '전체 매물 보기 <img class="home-icon" src="./assets/home-arrow.svg" width="16" height="16" alt="">', "text-button", "all")}
      </div>
      <div class="product-grid discovery-grid">${recommendedIds.map(id => renderProductCard(id, { featured: true })).join("")}</div>
    </section>
    ${state.recent.length ?`<section class="discovery-products recent-products" aria-labelledby="recent-title">
      <div class="section-title"><h2 id="recent-title">최근 본 상품</h2></div>
      <div class="product-grid discovery-grid">${state.recent.map(id => renderProductCard(id, { featured: true })).join("")}</div>
    </section>` : ""}
  </div>`;
}

function renderCatalog() {
  return `<div class="shell page catalog-page">
    ${heading("", "전체 카테고리", "관심 있는 카테고리에서 상품 유형을 비교해 보세요.")}
    <div class="catalog-groups">
      ${categoryGroups.map(({ id, label, ids }) => `<section class="catalog-group" aria-labelledby="catalog-${id}">
        <h2 id="catalog-${id}">${label}</h2>
        ${renderCategoryCards(ids)}
      </section>`).join("")}
    </div>
    <div class="actions catalog-actions">
      ${action("browse-listings", "전체 매물 보기", "outline", "all")}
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
  const isManga = state.category === "manga";
  const matches = selected?.ids ?? state.matches;
  const ids = isManga && state.mangaEdition === "special"
    ? matches.filter(id => specialEditionIds.has(id))
    : matches;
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
    ${isManga ? `<div class="edition-filter">
      <span id="edition-label">판본</span>
      <div class="segmented" role="group" aria-labelledby="edition-label">
        <button type="button" data-action="manga-edition" data-value="all" aria-pressed="${state.mangaEdition === "all"}">전체 판본</button>
        <button type="button" data-action="manga-edition" data-value="special" aria-pressed="${state.mangaEdition === "special"}">특장판</button>
      </div>
    </div>` : ""}
    ${sorted.length
      ? `<div class="product-grid">${sorted.map(id => renderProductCard(id)).join("")}</div>`
      : `<p class="secondary edition-empty">선택한 구성에 맞는 특장판이 없어요. 전체 판본을 확인해 보세요.</p>`}
  </section>`;
}

function renderGuide() {
  const steps = [
    ["search", "상품 찾기", "상품명으로 검색하고 사진과 상태를 확인하세요. 궁금한 부분은 사진에서 위치를 표시해 문의할 수 있어요."],
    ["parcel", "상품 구매하기", "바로 구매하거나 장바구니에서 상품을 골라 결제하세요. Buyee가 상품을 대신 구매해 일본 창고에서 받아요."],
    ["shipping", "창고에서 모아 받기", "내 주문에서 창고 도착을 확인하고 배송 구성을 열어요. 모아서 받으면 가장 저렴하고, 급한 상품은 먼저 받을 수 있어요. 국제 배송비는 이때 결제해요."],
  ];
  return `<section class="shell page guide-page">
    ${heading("", "구매 가이드")}
    <ol class="guide-steps" role="list">
      ${steps.map(([pose, title, description], index) => `<li>
        ${mascot(pose)}
        <div><h2>${index + 1}. ${title}</h2><p class="secondary">${description}</p></div>
        ${action(["catalog-screen", "cart-screen", "delivery-screen"][index], ["상품 찾기", "장바구니", "내 주문"][index], "outline small")}
      </li>`).join("")}
    </ol>
    ${renderLargeSearch()}
  </section>`;
}

// Demo accounts live only in memory. Passwords are checked on screen and never stored or sent.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRules = [
  ["length", "8자 이상", value => value.length >= 8],
  ["letter", "영문", value => /[a-z]/i.test(value)],
  ["number", "숫자", value => /\d/.test(value)],
];

// Returns what is wrong with a field, or an empty string.
function authProblem(input, form) {
  const signup = form.dataset.mode === "signup";
  const value = input.value.trim();
  if (input.name === "name") return value ? "" : "이름을 입력해 주세요.";
  if (input.name === "email") return emailPattern.test(value) ? "" : "이메일 형식을 확인해 주세요.";
  if (input.name === "password") {
    if (!signup) return input.value ? "" : "비밀번호를 입력해 주세요.";
    return passwordRules.every(([, , test]) => test(input.value)) ? "" : "아래 조건을 모두 채워 주세요.";
  }
  if (input.name === "confirm") return input.value && input.value === form.elements.password.value ? "" : "비밀번호가 서로 달라요.";
  return input.checked ? "" : "약관에 동의해 주세요.";
}

function showAuthProblem(input, message) {
  input.setAttribute("aria-invalid", String(Boolean(message)));
  input.closest(".field").querySelector(".field-error").textContent = message;
}

function authField(name, label, type, autocomplete) {
  const secret = type === "password";
  return `<div class="field">
    <label for="auth-${name}">${label}</label>
    <div class="field-box">
      <input id="auth-${name}" name="${name}" type="${type}" autocomplete="${autocomplete}" aria-describedby="auth-${name}-error">
      ${secret ? `<button type="button" class="field-peek" data-action="auth-peek" aria-pressed="false" aria-label="${label} 보기">보기</button>` : ""}
    </div>
    <p id="auth-${name}-error" class="field-error" role="alert"></p>
  </div>`;
}

function renderAccount() {
  const { name, email } = state.account;
  const row = (target, label, count) => `<li>${action(target, `<span>${label}</span><b>${count}</b>${icon("next")}`, "account-row")}</li>`;
  return `<section class="shell page account-page">
    ${heading("", `${escaped(name)}님`, escaped(email))}
    <ul class="account-menu">
      ${row("delivery-screen", "내 주문", state.warehouse.size + state.deliveries.length)}
      ${row("saved-screen", "찜한 상품", state.saved.size)}
      ${row("cart-screen", "장바구니", state.cart.size)}
    </ul>
    ${action("toggle-login", "로그아웃", "outline full")}
  </section>`;
}

function renderLogin() {
  if (state.signedIn) return renderAccount();
  const signup = state.authMode === "signup";
  const tab = (value, label) => `<button type="button" data-action="auth-mode" data-value="${value}" aria-pressed="${(value === "signup") === signup}">${label}</button>`;
  // Fields used only for signing up fold open, so what was already typed stays.
  const extra = content => `<div class="auth-extra" ${signup ? "" : "inert"}><div>${content}</div></div>`;
  return `<section class="shell page account-page">
    ${heading("", signup ? "회원가입" : "로그인", state.afterLogin?.ids ? "로그인하면 구매를 이어서 할 수 있어요." : "")}
    <div class="auth-tabs" role="group" aria-label="계정" data-mode="${state.authMode}">${tab("login", "로그인")}${tab("signup", "회원가입")}</div>
    <form id="auth" data-mode="${state.authMode}" novalidate>
      ${extra(authField("name", "이름", "text", "name"))}
      ${authField("email", "이메일", "email", "email")}
      ${authField("password", "비밀번호", "password", signup ? "new-password" : "current-password")}
      ${extra(`<ul class="auth-rules">${passwordRules.map(([id, label]) => `<li data-rule="${id}">${icon("check")}${label}</li>`).join("")}</ul>
        ${authField("confirm", "비밀번호 확인", "password", "new-password")}
        <div class="field"><label class="auth-agree"><input type="checkbox" name="agree" aria-describedby="auth-agree-error"> 이용약관과 개인정보 처리에 동의해요</label>
          <p id="auth-agree-error" class="field-error" role="alert"></p></div>`)}
      <button type="submit" class="primary full">${signup ? "가입하기" : "로그인"}</button>
      <p class="auth-note">비밀번호는 저장하거나 서버로 보내지 않아요.</p>
    </form>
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
            <div class="total-row"><dt>상품 결제 금액</dt><dd>${money(total + fees)}</dd></div>
          </dl>
          <p class="secondary exchange-note">${rateNote} · 국제 배송비는 창고 도착 후 결제</p>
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

const orderSteps = [
  ["신청 완료", "배송 신청을 받았어요."],
  ["일본 출고", "창고에서 포장해 내보내요."],
  ["국제 배송", "한국으로 이동해요."],
  ["도착", "문 앞에 도착했어요."],
];

// One box of a requested shipment: when it arrives, where it is, what is inside.
function renderOrderBox(plan, { type, items }, order) {
  const step = reachedStep(plan, type);
  const arrived = step === orderSteps.length - 1;
  const [first, last] = arrivalWindow(type, items);
  const from = deliveryDate(plan.requestedAt, first), to = deliveryDate(plan.requestedAt, last);
  const left = Math.round((from - deliveryDate(new Date(), 0)) / 86400000);
  const arrival = `${deliveryRange(plan.requestedAt, [first, last])} 도착 예정`;
  return `<section class="order-box ${type}${arrived ? " is-arrived" : ""}" data-box="${order}-${type}">
    <header>
      <b class="order-dday">${arrived ? icon("check") : left > 0 ? `D-${left}` : "도착"}</b>
      <div><h4>${arrived ? "상품이 도착했어요" : `${from.getMonth() + 1}월 ${from.getDate()}일–${to.getMonth() === from.getMonth() ? "" : `${to.getMonth() + 1}월 `}${to.getDate()}일 도착`}</h4>
        <span>${deliveryLabels[type]} · ${items.length}개</span></div>
      <ul class="order-thumbs">${items.map(item => `<li><button type="button" data-action="order-peek" data-value="${escaped(item.name)}"
      aria-pressed="false" aria-label="${escaped(item.name)}">${photo(item.image, "")}</button></li>`).join("")}</ul>
    </header>
    <p class="order-peek" role="status"></p>
    <ol class="order-track" style="--look:${step}">
      ${orderSteps.map(([label, note], index) => `<li><button type="button" data-action="order-step" data-value="${index}"
        class="${index < step ? "is-passed" : ""}" data-note="${index === 3 && !arrived ? arrival : note}" aria-pressed="${index === step}" ${index === step ? 'aria-current="step"' : ""}><i>${icon(orderIcons[index])}</i>${label}</button></li>`).join("")}
      <li class="order-runner" aria-hidden="true"><span>${icon(orderIcons[step])}</span></li>
    </ol>
    <p class="order-note" role="status">${orderSteps[step][1]}</p>
  </section>`;
}

function renderShipment(plan, index) {
  const boxes = [
    ...(plan.separate.length ? [{ type: "separate", items: plan.separate }] : []),
    ...(plan.together.length ? [{ type: "together", items: plan.together }] : []),
  ].sort((a, b) => arrivalWindow(a.type, a.items)[0] - arrivalWindow(b.type, b.items)[0]);
  const started = Object.values(plan.reached ?? {}).some(Boolean);
  return `<article class="shipment" style="--i:${index}">
    <header class="shipment-head">
      <div><h3>${orderDateFormat.format(plan.requestedAt)} 신청</h3>
        <span>상품 ${plan.items.length}개 · ${plan.boxes}상자 · ${money(plan.shippingFee)}</span></div>
      ${started ? "" : action("cancel-delivery", "신청 취소", "order-link", index)}
    </header>
    ${boxes.map(box => renderOrderBox(plan, box, index)).join("")}
    ${boxes.length === 1 && reachedStep(plan, boxes[0].type) === 3 ? "" : `<details class="shipment-calendar"><summary>달력으로 보기</summary>${renderBoxes(plan)}</details>`}
  </article>`;
}

// Parcels of a several-item order travel on their own, at an uneven pace, whatever screen is open.
let orderTimer = 0;
const reachedStep = (plan, type) => plan.reached?.[type] ?? 0;

// The early box always arrives; the other one stops somewhere along the way.
function planRoute(plan) {
  if (plan.items.length < 2) return {};
  if (plan.separate.length && plan.together.length) return { separate: 3, together: 1 + Math.floor(Math.random() * 2) };
  return { [plan.separate.length ? "separate" : "together"]: 3 };
}

function movingBoxes() {
  return state.deliveries.flatMap(plan => Object.entries(plan.goal ?? {})
    .filter(([type, goal]) => reachedStep(plan, type) < goal
      // The later box never overtakes the early one.
      && !(type === "together" && plan.goal.separate && reachedStep(plan, type) >= reachedStep(plan, "separate")))
    .map(([type]) => ({ plan, type })));
}

function playOrder() {
  if (orderTimer || !movingBoxes().length) return;
  orderTimer = setTimeout(moveParcel, 6000);
}

function moveParcel() {
  orderTimer = 0;
  if (document.hidden || orderCancelDialog.open) return playOrder();
  const boxes = movingBoxes();
  if (!boxes.length) return;
  const { plan, type } = boxes[Math.floor(Math.random() * boxes.length)];
  const step = reachedStep(plan, type) + 1;
  plan.reached = { ...plan.reached, [type]: step };
  flagNews();

  const box = state.screen === "delivery"
    ? screen.querySelector('.order-box[data-box="' + state.deliveries.indexOf(plan) + "-" + type + '"]') : null;
  if (box) {
    const buttons = box.querySelectorAll('[data-action="order-step"]');
    buttons.forEach(button => button.removeAttribute("aria-current"));
    buttons[step].setAttribute("aria-current", "step");
    if (step === 3) buttons[step].dataset.note = orderSteps[step][1];
    handlers["order-step"](null, buttons[step]);
    box.closest(".shipment").querySelector('[data-action="cancel-delivery"]')?.remove();
    if (step === 3) arriveOrder(box);
  }
  playOrder();
}

// Arrival: the date gives way to a check and the products pop.
function arriveOrder(box) {
  const land = () => {
    if (!box.isConnected) return;
    box.classList.add("is-arrived");
    box.querySelector(".order-dday").innerHTML = icon("check");
    box.querySelector("h4").textContent = "상품이 도착했어요";
    const shipment = box.closest(".shipment");
    if (shipment.querySelectorAll(".order-box").length === 1) shipment.querySelector(".shipment-calendar")?.remove();
    if (reducedMotion.matches) return;
    box.querySelectorAll(".order-thumbs li").forEach((item, index) => item.animate(
      [{ translate: "0 0" }, { translate: "0 -14px", scale: "1.08", offset: .45 }, { translate: "0 0", scale: "1" }],
      { duration: 520, delay: 160 + index * 90, easing: "ease-out" }));
    burst(box.querySelector(".order-dday"), { color: "#ff920d", dots: 10 });
  };
  if (reducedMotion.matches) land();
  else setTimeout(land, 560);
}

// The bell shows where everything is right now, one line each. A dot marks a change not yet seen.
const noticeMenu = document.querySelector("#notice-menu");

function parcelStatus() {
  const shipped = state.deliveries.flatMap(plan => ["separate", "together"].filter(type => plan[type].length).map(type => {
    const step = reachedStep(plan, type);
    return {
      items: plan[type], label: orderSteps[step][0], done: step === 3, tab: "shipping",
      note: step === 3 ? "" : arrivalWindow(type, plan[type]).map(days => etaShortDate(deliveryDate(plan.requestedAt, days))).join("–") + " 도착",
    };
  }));
  const stock = [...state.warehouse].map((id, index) => {
    const wait = warehouseWait(index, state.warehouse.size);
    return {
      items: [{ name: products[id][0], image: products[id][2] }], label: wait ? "창고 이동 중" : "창고 보관", tab: "warehouse",
      note: wait ? etaShortDate(deliveryDate(new Date(), wait)) + " 창고 도착 예정" : "배송 신청 전",
    };
  });
  return [...shipped, ...stock];
}

function renderNotices() {
  if (!state.signedIn) {
    noticeMenu.querySelector(".notice-list").innerHTML =
      '<p class="notice-empty">로그인하면 배송 현황이 보여요</p><button type="button" class="notice-login" data-action="login-screen">로그인</button>';
    return;
  }
  const rows = parcelStatus();
  noticeMenu.querySelector(".notice-list").innerHTML = rows.length
    ? rows.map(({ items, label, note, done, tab }) =>
      '<button type="button" data-action="notice" data-value="' + tab + '">' + photo(items[0].image, "")
      + '<span class="notice-copy"><span>' + escaped(items[0].name) + "</span>"
      + "<small>" + [items.length > 1 ? "외 " + (items.length - 1) + "개" : "", note].filter(Boolean).join(" · ") + "</small></span>"
      + "<b" + (done ? ' class="is-done"' : "") + ">" + label + "</b></button>").join("")
    : '<p class="notice-empty">주문한 상품이 없어요</p>';
}

function flagNews() {
  state.news = !noticeMenu.matches(":popover-open");
  saveOrders();
  updateNoticeCount(true);
  if (!state.news) renderNotices();
}

function updateNoticeCount(ring = false) {
  const dot = document.querySelector("#notice-count");
  dot.hidden = !state.news;
  const button = dot.closest("button");
  button.setAttribute("aria-label", state.news ? "배송 현황, 새 소식 있음" : "배송 현황");
  if (ring && state.news && !reducedMotion.matches) button.querySelector("svg").animate(
    [0, 14, -10, 6, 0].map(turn => ({ rotate: turn + "deg" })), { duration: 600, easing: "ease-in-out" });
}

noticeMenu.addEventListener("beforetoggle", event => {
  if (event.newState !== "open") return;
  renderNotices();
  state.news = false;
  saveOrders();
  updateNoticeCount();
});

function warehouseSummary(count) {
  const waits = Array.from({ length: count }, (_, index) => warehouseWait(index, count));
  const coming = waits.filter(Boolean);
  if (!coming.length) return "창고에 모두 도착했어요. 이제 배송을 신청할 수 있어요.";
  return `${count}개 중 ${count - coming.length}개가 창고에 도착했어요. 나머지는 ${etaShortDate(deliveryDate(new Date(), Math.max(...coming)))} 도착 예정이에요.`;
}

function renderDeliveryStatus({ orderNotice = "" } = {}) {
  if (!state.signedIn) return `<section class="shell page shopping-page delivery-page">
    ${heading("", "내 주문")}
    <div class="panel shopping-empty">
      <h2>로그인이 필요해요</h2>
      <p class="secondary">주문과 배송 현황은 로그인한 계정에서 볼 수 있어요.</p>
      ${action("login-screen", "로그인", "primary")}
    </div>
  </section>`;
  const waiting = [...state.warehouse];
  const shipped = state.deliveries.length;
  let tab = state.orderTab ?? (waiting.length ? "warehouse" : "shipping");
  if (tab === "warehouse" && !waiting.length) tab = "shipping";
  if (tab === "shipping" && !shipped) tab = "warehouse";
  const tabButton = (value, label, count) => `<button type="button" data-action="order-tab" data-value="${value}"
    aria-pressed="${tab === value}" ${count ? "" : "disabled"}>${label}<b>${count}</b></button>`;
  return `<section class="shell page shopping-page delivery-page">
    ${heading("", "내 주문")}
    ${orderNotice ? `<p id="order-notice" class="order-notice" role="status" tabindex="-1">${orderNotice}</p>` : ""}
    ${waiting.length || shipped ? `
      <div class="order-tabs" role="group" aria-label="주문 상태">
        ${tabButton("warehouse", "창고 보관", waiting.length)}${tabButton("shipping", "배송 신청", shipped)}
      </div>
      ${tab === "warehouse" ? `<div class="stock">
        <p class="stock-summary">${warehouseSummary(waiting.length)}</p>
        <ul class="stock-grid">${waiting.map((id, index) => {
          const [name, price, image] = products[id];
          return `<li style="--i:${index}">${photo(image, "")}<strong>${name}</strong><span>${money(price)}</span>${warehouseState(warehouseWait(index, waiting.length))}
            <button type="button" class="order-link" data-action="cancel-purchase" data-value="${id}" aria-label="${escaped(name)} 구매 취소">구매 취소</button></li>`;
        }).join("")}</ul>
        ${action("start-shipping", "배송 구성하기", "primary stock-next")}
      </div>` : state.deliveries.map(renderShipment).join("")}
    ` : renderShoppingEmpty({
      icon: '<span class="nav-icon nav-package"></span>',
      title: "아직 주문이 없어요",
      description: "상품을 구매하면 창고 도착과 배송 신청 내역을 여기서 확인할 수 있어요.",
    })}
  </section>`;
}

function searchChoices() {
  if (state.listingView) return [];
  const category = categoryById.get(state.category);
  const all = { id: "all", label: "전체 상품", ids: state.matches };
  let choices;
  if (category) {
    choices = [{ ...all, label: `${category.label} 전체` },
      ...category.types.map((type, index) => ({ ...type, id: String(index) }))];
  } else {
    choices = [all, ...catalog.flatMap(item => item.types.map((type, index) => ({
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
      return `<div class="meaning-choice${selected ? " is-selected" : ""}">
        <button type="button" class="meaning-pick" data-action="meaning" data-value="${id}" aria-pressed="${selected}">
          <strong>${label}</strong>${japanese ? `<small lang="ja">${japanese}</small>` : ""}</button>
        <span class="meaning-samples">${ids.slice(0, 3).map(id => `<button type="button" class="meaning-shot" data-action="product" data-value="${id}"
          aria-label="${products[id][0]} 상세 보기">${photo(products[id][2], "")}</button>`).join("")}</span>
        <span class="meaning-mark" aria-hidden="true">${icon(selected ? "check" : "forward")}</span>
      </div>`;
    }).join("")}
  </section>`;
}

// Demo numbers: a fixed count per product, plus one when this visitor saves it.
const savedCount = id => 3 + [...id].reduce((total, letter) => (total * 31 + letter.charCodeAt(0)) % 181, 7) + Number(state.saved.has(id));

function renderSave(id, css = "") {
  return `<button type="button" class="save${css}" data-action="save" data-value="${id}" aria-pressed="${state.saved.has(id)}" aria-label="${products[id][0]} 찜, 예시 ${savedCount(id)}명" title="표시된 찜 수는 예시입니다." ${!css && state.purchased.has(id) && !state.saved.has(id) ? "disabled" : ""}><span class="save-glyph" aria-hidden="true">
      <img class="home-icon" src="./assets/home-save.svg" width="17" height="17" alt="">
      <svg class="heart-icon"><use href="#heart-icon"/></svg></span><span class="save-count" aria-hidden="true">${savedCount(id)}</span>${css ? '<span aria-hidden="true">명이 찜 · 예시</span>' : ""}</button>`;
}

function renderProductCard(id, { featured = false } = {}) {
  const [name, price, image] = products[id];
  const inCart = state.cart.has(id);
  const purchased = state.purchased.has(id);
  const caption = purchased ? "메루카리" : "메루카리 · 즉시 구매";
  return `<article class="product-card${featured ? " discovery-card" : ""}${purchased ? " is-sold" : ""}">
    <button type="button" class="product-link" data-action="product" data-value="${id}" ${purchased ? "disabled" : ""}>
      ${cardPhoto(image, "")}${purchased ? `<span class="sold-badge"><b>구매 완료</b></span>` : ""}
      <span class="product-copy"><strong>${name}</strong><span class="price">약 ${money(price)}</span><small>${caption}</small></span>
    </button>
    ${renderSave(id)}
    ${purchased ? "" : `<button type="button" class="card-cart" data-action="card-cart" data-value="${id}" data-added="${inCart}" aria-label="${name} ${inCart ? "장바구니에서 빼기" : "담기"}">
      <span class="cart-glyph" aria-hidden="true">${cartBagIcon}</span><span class="cart-label">${inCart ? "담음" : "담기"}</span>
    </button>`}
  </article>`;
}

function marker() {
  return state.point
    ? `<span class="marker" style="left:${state.point.x}%;top:${state.point.y}%" role="img" aria-label="선택한 위치"></span>`
    : "";
}

const purchaseFee = 500;

// Comparison with earlier purchases, shown as two 3D game cartridges.
const compareHome = { rx: 8, ry: -28 };
let compareId = null;
let compareAngle = { ...compareHome };
let disposeCompare;

const categoryOf = id => catalog.find(item => item.types.some(type => type.ids.includes(id)));
const categoryLabel = id => categoryOf(id)?.label ?? "기타";
const typeLabel = id => categoryOf(id)?.types.find(type => type.ids.includes(id))?.label ?? "-";
const sameCategory = (a, b) => categoryLabel(a) === categoryLabel(b);

const sameType = (a, b) => catalog.some(item => item.types.some(type => type.ids.includes(a) && type.ids.includes(b)));

// Demo purchase history, so the comparison works before anything is bought in this browser.
const demoPurchases = ["gameBoySp", "gameBoyPocket", "casioDw5600", "casioA158w", "mexicoSlipOn", "mexico66",
  "hachiwareRubber", "hachiware", "pikachuPsa", "pikachu", "gunplaMg", "hguc", "monogram", "character",
  "sanrioCinnamoroll", "sanrioPompompurin", "audioCassette", "audioMd", "penPilot", "penPlatinum",
  "mtWashi", "washiFloral", "midoriStickers", "stickerRetro", "rollbahnMemo", "memoPrince", "olympusFilm", "canonMirrorless", "frierenSingle", "frierenSet"];

// How strongly two products differ: price ratio plus size difference.
function contrast(a, b) {
  const sizes = [a, b].map(sizeOf);
  const size = sizes.every(Boolean) ? sizes[0].reduce((sum, value, axis) => sum + Math.abs(value - sizes[1][axis]), 0) : 0;
  return Math.abs(Math.log(products[a][1] / products[b][1])) + size / 40;
}

// Prefer purchases and demo history, then offer other listings in the same category.
function compareHistory(currentId) {
  const bought = new Set([...state.warehouse, ...state.deliveries.flatMap(plan => plan.items.map(item => item.id))]);
  const demo = new Set(demoPurchases);
  const ids = [...new Set([...bought, ...demoPurchases, ...catalogIds])]
    .filter(id => products[id] && id !== currentId && sameCategory(id, currentId))
    .sort((a, b) => bought.has(b) - bought.has(a) || demo.has(b) - demo.has(a) || sameType(currentId, b) - sameType(currentId, a) || contrast(currentId, b) - contrast(currentId, a));
  return { ids: ids.slice(0, 3) };
}

function comparedId() {
  const { ids } = compareHistory(state.productId);
  return ids.includes(compareId) ? compareId : ids[0];
}

// 3D product models built from CSS layers. Lengths are millimetres, scaled by --mm.
// --l is how far a part lifts in the exploded view.
function part(cls, x, y, w, h, z, { layer = 0, press = "", inner = "", css = "" } = {}) {
  return `<i class="p ${cls}" style="--x:${x};--y:${y};--w:${w};--h:${h};--z:${z};--l:${layer};${css}"${press ? ` data-press="${press}"` : ""}>${inner}</i>`;
}

function slab(cls, x, y, w, h, back, front, layer = 0) {
  const count = Math.max(2, Math.ceil((front - back) / .7));
  return Array.from({ length: count + 1 }, (_, i) =>
    part(`${cls}${i === count ? " cap" : " side"}`, x, y, w, h, back + (front - back) * i / count, { layer })).join("");
}

function dpad(x, y, z) {
  return part("pad", x + 7, y, 7, 21, z + 1.2, { layer: 3 }) + part("pad", x, y + 7, 21, 7, z + 1.4, { layer: 3 })
    + part("hit", x + 7, y, 7, 7, z + 1.8, { layer: 3, press: "up" }) + part("hit", x + 7, y + 14, 7, 7, z + 1.8, { layer: 3, press: "down" })
    + part("hit", x, y + 7, 7, 7, z + 1.8, { layer: 3, press: "left" }) + part("hit", x + 14, y + 7, 7, 7, z + 1.8, { layer: 3, press: "right" });
}

const key = (cls, x, y, size, z, press, label) =>
  part(`round ${cls}`, x, y, size, size, z + 1.8, { layer: 3, press, inner: label });

const lcd = (x, y, w, h, z, tone) => part(`lcd ${tone}`, x, y, w, h, z, {
  layer: 2, press: "power", inner: '<span class="boot">BUYEE BOY</span><span class="sprite"></span><span class="ground"></span>',
});

function handheld(variant) {
  const color = variant === "color";
  const [w, h, d] = color ? [75, 133, 27] : [78, 128, 25];
  const z = d / 2;
  const html = slab(`body ${color ? "clear-purple" : "silver"}`, 0, 0, w, h, -z, z)
    + part("rear", 12, h * .45, w - 24, h * .48, -z - .3, { layer: -1, inner: "<span>Nintendo</span>" })
    + part("bezel", 7, 8, w - 14, color ? 56 : 58, z + .3, {
      layer: 1, inner: color ? '<span>GAME BOY <em>COLOR</em></span>' : "<span>GAME BOY pocket</span>",
    })
    + lcd(color ? 17 : 16, color ? 14 : 13, w - (color ? 34 : 32), color ? 39 : 42, z + .6, color ? "tone-color" : "tone-mono")
    + part("power-led", 10, 30, 3, 3, z + .8, { layer: 2 })
    + dpad(8, h * .59, z)
    + key("dark", w - 20, h * .58, 12, z, "a", "A") + key("dark", w - 35, h * .63, 12, z, "b", "B")
    + part("pill", w * .32, h * .81, 11, 4, z + 1, { layer: 3, press: "power" })
    + part("pill", w * .52, h * .81, 11, 4, z + 1, { layer: 3, press: "power" })
    + part("speaker", w - 25, h - 24, 18, 18, z + .3, { layer: 1 })
    + part("switch", 16, -3, 14, 3, 0, { press: "power" });
  return { kind: "game", w, h, d, box: [0, 0, w, h, d], real: color ? "75 × 133 × 27 mm" : "78 × 128 × 25 mm", html };
}

function clamshell() {
  const lid = slab("body silver", 0, 0, 82, 78, 0, 6)
    + part("rear", 20, 20, 42, 30, -.3, { layer: -1, inner: "<span>Nintendo</span>" })
    + part("bezel", 9, 9, 64, 60, 6.3, { layer: 1, inner: "<span>GAME BOY <em>ADVANCE</em> SP</span>" })
    + lcd(13, 13, 56, 42, 6.6, "tone-color")
    + [[3, 3], [38, 2], [74, 3], [3, 70], [74, 70]].map(([x, y]) => part("round bumper", x, y, 5, 5, 6.5, { layer: 2 })).join("");
  const html = part("lid", 0, 0, 82, 78, 0, { inner: lid })
    + part("hinge", 4, 75, 74, 10, 6.5, { press: "hinge" })
    + slab("body silver", 0, 80, 82, 80, -6, 6)
    + part("rear", 16, 100, 50, 40, -6.3, { layer: -1, inner: "<span>AGS-001</span>" })
    + part("well", 7, 101, 29, 29, 6.3, { layer: 1 }) + dpad(11, 105, 6)
    + key("grey", 63, 101, 11, 6, "a", "A") + key("grey", 50, 109, 11, 6, "b", "B")
    + part("speaker", 38, 122, 18, 14, 6.3, { layer: 1 })
    + key("grey", 46, 144, 8, 6, "power", "") + key("grey", 61, 139, 8, 6, "power", "");
  return { kind: "game", w: 82, h: 160, d: 24, box: [0, 80, 82, 80, 20], real: "접었을 때 82 × 85 × 24 mm", html };
}

// Strap segments bend away from the face, one after another.
function strap(cls, x, w, edge, direction, count) {
  let y = edge, z = 0, html = "";
  for (let i = 0; i < count; i++) {
    const angle = 8 + i * 12, length = 7, radians = angle * Math.PI / 180;
    html += part(`strap ${cls}`, x, direction < 0 ? y - length : y, w, length + .8, z, {
      css: `--rot:${direction < 0 ? angle : -angle}deg;--o:50% ${direction < 0 ? "100%" : "0%"};`,
    });
    y += direction * length * Math.cos(radians);
    z -= length * Math.sin(radians);
  }
  return html;
}

function wristwatch(variant) {
  const spec = {
    f91w: { w: 35, h: 38, d: 9, shell: "pewter", band: "rubber", real: "35 × 38 × 9 mm", name: "F-91W" },
    a158w: { w: 33, h: 37, d: 8, shell: "chrome", band: "metal", real: "33 × 37 × 8 mm", name: "A158W" },
    dw5600: { w: 43, h: 49, d: 13, shell: "black", band: "rubber black-band", real: "43 × 49 × 13 mm", name: "G-SHOCK" },
  }[variant];
  const { w, h, d } = spec, z = d / 2, top = 28, x = 0;
  const html = strap(spec.band, w * .17, w * .66, top + 3, -1, 6) + strap(spec.band, w * .17, w * .66, top + h - 3, 1, 6)
    + slab(`body watch ${spec.shell}`, x, top, w, h, -z, z)
    + part("rear steel", w * .12, top + h * .14, w * .76, h * .72, -z - .3, { layer: -1, inner: "<span>CASIO<br>STAINLESS BACK</span>" })
    + part("dial", w * .09, top + h * .17, w * .82, h * .66, z + .3, {
      layer: 1, inner: `<b>CASIO</b><small>${spec.name}</small><em>WATER RESIST</em>`,
    })
    + part(`time ${variant === "dw5600" ? "inverse" : ""}`, w * .17, top + h * .38, w * .66, h * .27, z + .8, {
      layer: 2, press: "mode", inner: "<span></span><strong></strong>",
    })
    + part("crown", -1.6, top + h * .27, 2.4, 4, 1, { press: "light" })
    + part("crown", -1.6, top + h * .65, 2.4, 4, 1, { press: "mode" })
    + part("crown", w - .8, top + h * .65, 2.4, 4, 1, { press: "mode" });
  return { kind: "watch", w, h: h + top * 2, d, box: [0, top, w, h, d], real: spec.real, html };
}

// Boxes, cards and packs are flat or boxy by nature, so the listing photo wraps the shape.
function flatItem(id, w, h, d, style) {
  const image = products[id][2];
  const inset = style === "carton" ? .5 : 2.5;
  const html = slab(`body ${style}`, 0, 0, w, h, -d / 2, d / 2)
    + part("print", inset, inset, w - inset * 2, h - inset * 2, d / 2 + .3, { layer: 2, inner: photo(image, "") + (style === "foil" ? '<span class="holo"></span>' : "") })
    // Turning it round shows the seller's second photo when there is one.
    + (galleryOf(id)[1]
      ? part("rear shot", 2.5, 2.5, w - 5, h - 5, -d / 2 - .3, { layer: -2, inner: photo(galleryOf(id)[1], "") })
      : style === "foil"
        ? part(id === "pokemon151Pack" ? "rear packback" : "rear cardback", 2.5, 2.5, w - 5, h - 5, -d / 2 - .3, { layer: -2, inner: "<span></span>" })
        : part("rear shot", .5, .5, w - 1, h - 1, -d / 2 - .3, { layer: -2, inner: photo(image, "") }));
  return { kind: "flat", w, h, d, real: "", html };
}

function productModel(id) {
  if (meshFor(id)) {
    return { kind: "mesh", w: 100, h: 100, d: 0, real: "", html: `<canvas class="ds-mesh" data-id="${id}"></canvas>` };
  }
  const shapes = {
    gameBoyColor: () => handheld("color"), gameBoyPocket: () => handheld("pocket"), gameBoySp: clamshell,
    f91w: () => wristwatch("f91w"), casioA158w: () => wristwatch("a158w"), casioDw5600: () => wristwatch("dw5600"),
    hguc: () => flatItem(id, 100, 76, 28, "carton"), gunplaRg: () => flatItem(id, 100, 76, 28, "carton"),
    gunplaMg: () => flatItem(id, 100, 82, 36, "carton"),
    pikachu: () => flatItem(id, 63, 88, 1.4, "foil"), pikachuPsa: () => flatItem(id, 80, 132, 7, "foil"),
    pokemon151Pack: () => flatItem(id, 65, 112, 5, "foil"),
  };
  if (shapes[id]) return shapes[id]();
  // Soft goods take their proportions from the example size.
  const [width, height, depth] = demoSizes[id] ?? [84, 96, 8];
  const scale = 100 / Math.max(width, height);
  return flatItem(id, width * scale, height * scale, Math.max(3, depth * scale), "soft");
}

// Rounded products (shoes, plush) are polygon meshes drawn on a canvas.
// Each face has a colour and a "lift": where it moves in the exploded view.
function surface(faces, nu, nv, point, color, lift = [0, 0, 0], soft = false) {
  for (let i = 0; i < nu; i++) {
    for (let j = 0; j < nv; j++) {
      const corner = (a, b) => point(a / nu, b / nv);
      const u = (i + .5) / nu, v = (j + .5) / nv;
      const samples = soft ? [-.4, 0, .4].flatMap(x => [-.4, 0, .4].map(y => color(u + x / nu, v + y / nv))) : [color(u, v)];
      faces.push({ points: [corner(i, j), corner(i + 1, j), corner(i + 1, j + 1), corner(i, j + 1)],
        color: samples[0].map((_, c) => samples.reduce((sum, sample) => sum + sample[c], 0) / samples.length), lift });
    }
  }
}

function ball(faces, [cx, cy, cz], [rx, ry, rz], color, lift, detail = 16, soft = false) {
  const normal = (u, v) => {
    const around = u * Math.PI * 2, up = (v - .5) * Math.PI;
    return [Math.cos(up) * Math.sin(around), Math.sin(up), Math.cos(up) * Math.cos(around)];
  };
  surface(faces, detail, Math.ceil(detail * .7), (u, v) => {
    const [x, y, z] = normal(u, v);
    return [cx + x * rx, cy + y * ry, cz + z * rz];
  }, typeof color === "function" ? (u, v) => color(...normal(u, v)) : () => color, lift, soft);
}

// Straight-line interpolation through [position, value] pairs.
function curve(table, x) {
  const next = table.findIndex(([at]) => at >= x);
  if (next <= 0) return table[next === 0 ? 0 : table.length - 1][1];
  const [a, from] = table[next - 1], [b, to] = table[next];
  return from + (to - from) * (x - a) / (b - a);
}

const sneakerColors = {
  mexico66: { upper: [244, 193, 34], suede: [224, 160, 22], curve: [30, 30, 34], front: [30, 30, 34], back: [30, 30, 34], lace: [250, 205, 50], sole: [222, 166, 40] },
  mexicoSlipOn: { upper: [238, 231, 213], suede: [224, 215, 194], curve: [40, 54, 98], front: [40, 54, 98], back: [40, 54, 98], lace: null, sole: [233, 224, 198] },
  mexico66Sd: { upper: [245, 241, 229], suede: [186, 186, 182], curve: [52, 112, 192], front: [52, 112, 192], back: [162, 32, 58], lace: [255, 255, 252], sole: [224, 211, 180] },
};

// x runs from heel (-1) to toe (1).
function sneakerMesh(colors) {
  const faces = [];
  const halfWidth = x => curve([[-1, .13], [-.9, .27], [-.6, .31], [-.1, .28], [.4, .35], [.72, .31], [.92, .21], [1, .05]], x);
  const height = x => curve([[-1, .4], [-.84, .55], [-.55, .43], [-.2, .46], [0, .52], [.22, .39], [.5, .25], [.75, .2], [.93, .14], [1, .04]], x);
  const spring = x => x > .55 ? (x - .55) ** 2 * .55 : 0;
  const along = u => u * 2 - 1;
  const top = (x, v, raise = 0) => {
    const angle = v * Math.PI, s = Math.sin(angle);
    const open = x > -.8 && x < -.14 && s > .86 ? .16 : 0;
    return [x, -.28 + spring(x) + height(x) * s ** .75 - open + raise, halfWidth(x) * Math.cos(angle) * (1 - .22 * s * s)];
  };
  const stripe = (x, h) => {
    const sweep = reach => .68 - .66 * ((x + .9) / reach) ** 2;
    if (h < .04 || h > .8) return null;
    if (x > -.93 && x < .12 && Math.abs(h - sweep(1.02)) < .075) return colors.curve;
    if (x > -.93 && x < .4 && Math.abs(h - sweep(1.33)) < .07) return colors.curve;
    if (Math.abs(x - (-.2 + .32 * h)) < .042) return colors.front;
    if (Math.abs(x - (-.44 + .32 * h)) < .042) return colors.back;
    return null;
  };
  const paint = (u, v) => {
    const x = along(u), h = Math.sin(v * Math.PI), crown = Math.abs(v - .5);
    if (x > -.8 && x < -.14 && h > .86) return [74, 66, 56];
    if (x > -.84 && x < -.1 && h > .74) return colors.suede;
    if (x > .72 - h * .1 || (x > .46 && h < .26) || x < -.83) return colors.suede;
    if (x > -.12 && x < .46 && crown > .1 && crown < .19) return colors.suede;
    if (!colors.lace && x > -.14 && x < .3 && crown <= .1) return [214, 203, 180];
    return stripe(x, h) ?? colors.upper;
  };
  surface(faces, 96, 44, (u, v) => top(along(u), v), paint, [0, 0, 0], true);
  // Closed heel and sole.
  surface(faces, 1, 18, (u, v) => u ? top(-1, v) : [-1, -.28, 0], () => colors.suede);
  const soleDrop = [0, -.32, 0];
  const edge = (u, side, y) => [along(u) * 1.02, y + spring(along(u)), side * (halfWidth(along(u)) + .025)];
  for (const side of [-1, 1]) {
    surface(faces, 48, 2, (u, v) => edge(u, side, -.4 + v * .14),
      (u, v) => v < .5 && Math.floor(u * 48) % 2 ? colors.sole.map(c => c * .8) : colors.sole, soleDrop);
  }
  surface(faces, 40, 4, (u, v) => edge(u, v * 2 - 1, -.4), () => colors.sole.map(c => c * .75), soleDrop);
  surface(faces, 40, 4, (u, v) => edge(u, v * 2 - 1, -.265), () => colors.sole, soleDrop);
  for (const side of [-1, 1]) {
    surface(faces, 1, 2, (u, v) => [-1.02, -.4 + v * .14, side * u * halfWidth(-1)], () => colors.sole, soleDrop);
  }
  if (colors.lace) {
    for (let row = 0; row < 5; row++) {
      for (const slant of [-1, 1]) {
        surface(faces, 1, 8, (u, v) => {
          const x = -.07 + row * .1 + slant * (v - .5) * .09 + u * .03;
          return top(x, .36 + v * .28, .028);
        }, () => colors.lace, [0, .38, 0]);
      }
    }
    for (const side of [-1, 1]) {
      ball(faces, [-.12, .27, side * .09], [.055, .022, .034], colors.lace, [0, .38, 0], 10);
    }
  }
  ball(faces, [-.97, .12, 0], [.07, .11, .09], colors.suede, [-.25, .1, 0], 10);
  return faces;
}

function hachiwareMesh() {
  const faces = [], white = [252, 250, 246], blue = [92, 160, 232], red = [233, 66, 62], ink = [52, 30, 24], pink = [244, 144, 142];
  ball(faces, [0, .12, 0], [.7, .57, .52], (x, y) => y > .4 && Math.abs(x) > (.88 - y) * .8 ? blue : white, [0, .14, 0], 68, true);
  ball(faces, [0, -.55, 0], [.38, .36, .3], white, [0, -.22, 0], 22);
  for (const side of [-1, 1]) {
    ball(faces, [side * .42, .58, 0], [.17, .2, .13], blue, [side * .12, .28, 0]);
    ball(faces, [side * .38, -.53, .08], [.12, .2, .12], white, [side * .3, -.22, 0]);
    ball(faces, [side * .18, -.9, .06], [.15, .11, .16], white, [side * .1, -.4, 0]);
    // Crab claws on top.
    ball(faces, [side * .42, .87, -.02], [.17, .21, .12], red, [side * .18, .52, 0]);
    ball(faces, [side * .59, .83, -.02], [.1, .18, .1], red, [side * .26, .52, 0]);
    // Face
    ball(faces, [side * .21, .14, .495], [.085, .105, .045], ink, [0, .14, .35], 12);
    ball(faces, [side * .235, .185, .545], [.028, .032, .012], white, [0, .14, .42], 8);
    ball(faces, [side * .43, -.02, .405], [.13, .08, .045], pink, [side * .08, .14, .32], 12);
    ball(faces, [side * .2, .31, .47], [.045, .016, .014], ink, [0, .14, .35], 8);
    ball(faces, [side * .038, -.055, .52], [.045, .022, .014], ink, [0, .14, .4], 8);
  }
  ball(faces, [.4, -.62, .16], [.1, .06, .09], [120, 205, 225], [.4, -.22, .2], 10);
  return faces;
}

// Solid models built from simple volumes, so each one reads as an object from any side.
// Coordinates: x right, y up, z towards the viewer, roughly -0.9..0.9.
const mix = (a, b, t) => a.map((value, axis) => value + (b[axis] - value) * t);
const turnZ = ([x, y, z], angle, [cx, cy] = [0, 0]) => {
  const c = Math.cos(angle), s = Math.sin(angle);
  return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c, z];
};
// Moves and tilts whatever was added to the list since "from".
function place(faces, from, angle, [dx, dy, dz] = [0, 0, 0]) {
  for (let i = from; i < faces.length; i++) {
    faces[i].points = faces[i].points.map(point => {
      const [x, y, z] = turnZ(point, angle);
      return [x + dx, y + dy, z + dz];
    });
  }
}

// A flat rectangle cut into small tiles. corners: top left, top right, bottom right, bottom left.
function panel(faces, corners, color, { uv, lift = [0, 0, 0], step = .13 } = {}) {
  const [a, b, c, d] = corners;
  const cells = (p, q) => Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) / step));
  const nu = cells(a, b), nv = cells(a, d);
  for (let i = 0; i < nu; i++) {
    for (let j = 0; j < nv; j++) {
      const at = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([u, v]) => [u / nu, v / nv]);
      const face = { points: at.map(([u, v]) => mix(mix(a, b, u), mix(d, c, u), v)), color: typeof color === "function" ? color((i + .5) / nu, (j + .5) / nv) : color, lift };
      if (uv) face.uv = at.map(([u, v]) => mix(mix(uv[0], uv[1], u), mix(uv[3], uv[2], u), v).map(value => value * 640));
      faces.push(face);
    }
  }
}

function raise(faces, from, bias) {
  for (let i = from; i < faces.length; i++) faces[i].bias = bias;
}

function block(faces, [x, y, z], [w, h, d], color, { front, back, top, side, uv, lift } = {}) {
  const [l, r, t, b, n, f] = [x - w / 2, x + w / 2, y + h / 2, y - h / 2, z + d / 2, z - d / 2];
  panel(faces, [[l, t, n], [r, t, n], [r, b, n], [l, b, n]], front ?? color, { uv, lift });
  panel(faces, [[r, t, f], [l, t, f], [l, b, f], [r, b, f]], back ?? color, { lift });
  panel(faces, [[l, t, f], [r, t, f], [r, t, n], [l, t, n]], top ?? color, { lift });
  panel(faces, [[l, b, n], [r, b, n], [r, b, f], [l, b, f]], top ?? color, { lift });
  panel(faces, [[l, t, f], [l, t, n], [l, b, n], [l, b, f]], side ?? color, { lift });
  panel(faces, [[r, t, n], [r, t, f], [r, b, f], [r, b, n]], side ?? color, { lift });
}

// A rounded box: the lower "square", the sharper its corners.
function pillow(faces, [cx, cy, cz], [rx, ry, rz], color, { square = .35, detail = 36, uv, lift = [0, 0, 0] } = {}) {
  const bend = (value, power) => Math.sign(value) * Math.abs(value) ** power;
  const point = (u, v) => {
    const around = u * Math.PI * 2, up = (v - .5) * Math.PI;
    const flat = bend(Math.cos(up), square);
    return [cx + rx * flat * bend(Math.sin(around), square), cy + ry * bend(Math.sin(up), square), cz + rz * flat * bend(Math.cos(around), square)];
  };
  const rows = Math.ceil(detail * .7);
  for (let i = 0; i < detail; i++) {
    for (let j = 0; j < rows; j++) {
      const points = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => point(a / detail, b / rows));
      const middle = point((i + .5) / detail, (j + .5) / rows);
      const nx = (middle[0] - cx) / rx, ny = (middle[1] - cy) / ry, nz = (middle[2] - cz) / rz;
      const face = { points, color: typeof color === "function" ? color(nx, ny, nz) : color, lift };
      // The listing photo is laid over the front.
      if (uv && nz > .12) face.uv = points.map(([x, y]) => mix(mix(uv[0], uv[1], (x - cx + rx) / (rx * 2)), mix(uv[3], uv[2], (x - cx + rx) / (rx * 2)), (cy + ry - y) / (ry * 2)).map(value => value * 640));
      faces.push(face);
    }
  }
}

// Spins a profile of [position, radius] pairs round an axis ("x" for pens and rolls, "z" for lenses).
function lathe(faces, axis, [cx, cy, cz], profile, color, { around = 28, lift = [0, 0, 0], print } = {}) {
  const point = (along, radius, angle) => axis === "x"
    ? [cx + along, cy + radius * Math.sin(angle), cz + radius * Math.cos(angle)]
    : axis === "y"
      ? [cx + radius * Math.sin(angle), cy + along, cz + radius * Math.cos(angle)]
      : [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle), cz + along];
  for (let k = 0; k < profile.length - 1; k++) {
    const [from, to] = [profile[k], profile[k + 1]];
    const slices = Math.max(1, Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) / .09));
    for (let s = 0; s < slices; s++) {
      const [p, q] = [mix(from, to, s / slices), mix(from, to, (s + 1) / slices)];
      for (let i = 0; i < around; i++) {
        const [a, b] = [i / around * Math.PI * 2, (i + 1) / around * Math.PI * 2];
        faces.push({
          points: [point(p[0], p[1], a), point(p[0], p[1], b), point(q[0], q[1], b), point(q[0], q[1], a)],
          color: typeof color === "function" ? color((p[0] + q[0]) / 2, i, k) : color, lift,
        });
        // "print" picks the spot of the listing photo that belongs on this part of the surface.
        if (print) Object.assign(faces.at(-1), { lit: true,
          uv: [[p[0], i], [p[0], i + 1], [q[0], i + 1], [q[0], i]].map(([along, step]) => print(along, step / around).map(value => value * 640)) });
      }
    }
  }
}

function torus(faces, [cx, cy, cz], radius, thick, color, { from = 0, to = 1, plane = "xy", lift = [0, 0, 0] } = {}) {
  surface(faces, Math.ceil(32 * (to - from)), 8, (u, v) => {
    const big = (from + (to - from) * u) * Math.PI * 2, small = v * Math.PI * 2;
    const reach = radius + thick * Math.cos(small), a = reach * Math.cos(big), b = reach * Math.sin(big), c = thick * Math.sin(small);
    return plane === "xz" ? [cx + a, cy + c, cz + b] : [cx + a, cy + b, cz + c];
  }, () => color, lift);
}

const quad = ([x1, y1], [x2, y2]) => [[x1, y1], [x2, y1], [x2, y2], [x1, y2]];
const noise = (a, b) => Math.abs(Math.sin(a * 91.7 + b * 47.3) * 437.5) % 1;

function penModel(body, photoId) {
  const faces = [], gold = [214, 176, 92], barrel = body;
  const print = photoId && ((along, turn) => {
    const t = (along + .93) / 1.86, off = Math.sin(turn * Math.PI * 2) * .035;
    return [.17 + t * .66 + off * .72, .87 - t * .7 + off * .69];
  });
  lathe(faces, "x", [0, 0, 0], [[-.92, .01], [-.9, .07], [-.84, .1], [-.2, .115], [.02, .115]], barrel, { around: 36, lift: [-.25, 0, 0], print });
  lathe(faces, "x", [0, 0, 0], [[.02, .125], [.07, .13]], gold);
  lathe(faces, "x", [0, 0, 0], [[.07, .128], [.8, .122], [.88, .1], [.92, .05], [.93, .01]], barrel, { around: 36, lift: [.25, 0, 0], print });
  lathe(faces, "x", [0, 0, 0], [[-.76, .103], [-.73, .107]], gold);
  block(faces, [.46, .152, 0], [.62, .03, .06], gold, { lift: [.25, .2, 0] });
  ball(faces, [.15, .155, 0], [.05, .045, .045], gold, [.25, .2, 0], 12);
  block(faces, [.76, .13, 0], [.05, .06, .07], gold, { lift: [.25, .2, 0] });
  place(faces, 0, .42);
  if (photoId) faces.texture = textureOf(photoId);
  return faces;
}

// Camera: body, lens barrel with glass, and the buttons on top.
function lens(faces, [x, y, z], radius, length, ring, lift = [0, 0, .45]) {
  lathe(faces, "z", [x, y, z], [[0, radius], [length * .55, radius], [length * .55, radius * .86], [length, radius * .86], [length, radius * .62]], (along, i, k) => k === 0 ? ring : [34, 35, 39], { lift });
  lathe(faces, "z", [x, y, z], [[length, radius * .62], [length - .03, radius * .55], [length - .005, radius * .28], [length + .02, .01]], (along, i, k) => k === 0 ? [20, 20, 24] : i > 17 && i < 22 ? [170, 200, 232] : [44, 56, 88], { lift });
}

// The screen on the back of a camera, with two buttons beside it.
function rearScreen(faces, [x, y, z], [w, h]) {
  const from = faces.length;
  block(faces, [x, y, z], [w, h, .02], [44, 46, 54], { lift: [0, 0, -.45] });
  for (const up of [.12, -.12]) ball(faces, [x - w / 2 - .13, y + up, z], [.055, .055, .03], [150, 154, 164], [0, 0, -.5], 10);
  raise(faces, from, -.25);
  const glass = faces.length;
  block(faces, [x, y, z - .016], [w - .09, h - .09, .004], [76, 92, 120], { lift: [0, 0, -.5] });
  raise(faces, glass, -.45);
}

// Back of a player: a lid with a clip and four screws.
function backPlate(faces, depth, w, h, lid, metal) {
  const from = faces.length;
  block(faces, [0, 0, -depth], [w, h, .02], lid, { lift: [0, 0, -.4] });
  block(faces, [0, .04, -depth - .025], [.26, h * .6, .03], metal, { lift: [0, 0, -.65] });
  for (const x of [-1, 1]) for (const y of [-1, 1]) ball(faces, [x * (w / 2 - .08), y * (h / 2 - .08), -depth - .012], [.032, .032, .016], metal, [0, 0, -.5], 8);
  raise(faces, from, -.24);
}

// A printed price label with a barcode, as on the back of books and sticker bags.
function barcode(faces, [x, y, z], w, h, lift = [0, 0, -.5]) {
  const from = faces.length;
  block(faces, [x, y, z], [w, h, .006], [250, 250, 248], { lift });
  raise(faces, from, -.3);
  const bars = faces.length;
  [-.38, -.3, -.2, -.14, -.04, .06, .12, .22, .3, .37].forEach((at, k) =>
    block(faces, [x + at * w, y + h * .08, z - .006], [w * (k % 3 ? .028 : .05), h * .66, .004], [40, 40, 44], { lift }));
  raise(faces, bars, -.4);
}

const solidModels = {
  penPilot: () => penModel([34, 40, 74], "penPilot"),
  penSailor: () => penModel([30, 30, 34]),
  penPlatinum: () => penModel([30, 38, 112]),

  canonMirrorless: () => {
    const faces = [], white = [232, 232, 230], silver = [190, 193, 198], black = [36, 36, 40];
    pillow(faces, [0, -.11, -.08], [.82, .4, .2], (x, y, z) => x < -.55 && z > 0 ? [206, 204, 200] : white, { square: .2, detail: 44 });
    pillow(faces, [0, .385, -.08], [.82, .09, .2], silver, { square: .2, detail: 32, lift: [0, .25, 0] });
    let from = faces.length;
    lens(faces, [.12, -.11, .13], .38, .33, silver);
    raise(faces, from, .2);
    rearScreen(faces, [.08, -.1, -.295], [1.02, .56]);
    lathe(faces, "y", [-.52, .47, -.06], [[0, .12], [.07, .12], [.07, .01]], silver, { lift: [0, .45, 0] });
    lathe(faces, "y", [-.18, .47, -.08], [[0, .075], [.05, .075], [.05, .01]], black, { lift: [0, .45, 0] });
    for (const side of [-1, 1]) torus(faces, [side * .86, .26, -.08], .07, .018, black);
    ball(faces, [.62, .22, .13], [.04, .04, .02], black, [0, 0, .3], 10);
    return faces;
  },
  olympusFilm: () => {
    const faces = [], black = [38, 38, 42];
    pillow(faces, [0, 0, 0], [.88, .47, .22], black, { square: .42, detail: 40 });
    lathe(faces, "z", [-.06, -.02, .18], [[0, .36], [.08, .35], [.11, .3], [.12, .01]], (along, i, k) => k === 2 ? [56, 56, 62] : [26, 26, 30], { lift: [0, 0, .4] });
    lathe(faces, "z", [-.06, -.02, .3], [[0, .13], [.02, .08], [.03, .01]], [58, 72, 104], { lift: [0, 0, .6] });
    block(faces, [.55, .22, .22], [.3, .14, .04], [200, 214, 226], { lift: [0, 0, .35] });
    block(faces, [.62, -.22, .225], [.2, .16, .02], [240, 206, 44], { lift: [0, 0, .35] });
    lathe(faces, "y", [-.5, .45, 0], [[0, .1], [.06, .1], [.06, .01]], [120, 122, 128], { lift: [0, .35, 0] });
    torus(faces, [1.02, -.04, 0], .17, .022, [28, 28, 30]);
    rearScreen(faces, [-.38, .16, -.235], [.32, .18]);
    return faces;
  },
  sonyCompact: () => {
    const faces = [], white = [238, 238, 240], silver = [196, 199, 206];
    pillow(faces, [0, 0, -.05], [.88, .52, .17], white, { square: .22, detail: 40 });
    const from = faces.length;
    lens(faces, [.14, -.04, .14], .39, .2, silver);
    torus(faces, [.14, -.04, .15], .43, .022, silver, { lift: [0, 0, .3] });
    raise(faces, from, .2);
    rearScreen(faces, [.12, -.02, -.235], [1.1, .72]);
    block(faces, [-.56, .32, .13], [.24, .11, .03], [60, 66, 80], { lift: [0, 0, .3] });
    lathe(faces, "y", [.55, .5, -.05], [[0, .09], [.07, .09], [.07, .01]], silver, { lift: [0, .4, 0] });
    torus(faces, [-.9, -.2, -.05], .08, .02, silver);
    return faces;
  },

  audioCd: () => {
    const faces = [], dark = [44, 46, 52], silver = [188, 192, 200];
    lathe(faces, "z", [0, 0, 0], [[-.13, .01], [-.13, .78], [-.09, .84], [.02, .84], [.02, .8]], (along, i, k) => k === 2 ? [42, 92, 190] : dark, { around: 48, lift: [0, 0, -.2] });
    lathe(faces, "z", [0, 0, .02], [[0, .8], [.07, .72], [.1, .46], [.11, .01]], (along, i, k) => k === 0 ? dark : [58, 60, 68], { around: 48, lift: [0, 0, .25] });
    block(faces, [0, -.3, .15], [1.28, .3, .05], silver, { lift: [0, 0, .45] });
    block(faces, [-.24, -.28, .19], [.42, .17, .02], [122, 148, 128], { lift: [0, 0, .6] });
    lathe(faces, "z", [.36, -.28, .17], [[0, .19], [.06, .18], [.07, .11], [.08, .01]], (along, i, k) => k === 1 ? [96, 98, 106] : silver, { lift: [0, 0, .65] });
    for (const x of [-.5, -.3, -.1, .1]) ball(faces, [x, -.55, .12], [.045, .045, .03], silver, [0, 0, .5], 10);
    const from = faces.length;
    block(faces, [0, -.3, -.15], [.7, .4, .02], [62, 64, 72], { lift: [0, 0, -.5] });
    torus(faces, [0, 0, -.14], .66, .012, [96, 100, 110], { lift: [0, 0, -.4] });
    for (const [x, y] of [[-.45, .3], [.45, .3]]) ball(faces, [x, y, -.14], [.04, .04, .02], silver, [0, 0, -.5], 10);
    raise(faces, from, -.2);
    return faces;
  },
  audioCassette: () => {
    const faces = [], body = [62, 64, 70], silver = [176, 180, 188];
    pillow(faces, [0, 0, 0], [.86, .6, .2], body, { square: .18, detail: 40 });
    let from = faces.length;
    block(faces, [0, -.02, .2], [1.36, .86, .03], [48, 50, 56], { lift: [0, 0, .3] });
    raise(faces, from, .2);
    from = faces.length;
    block(faces, [0, -.06, .222], [.98, .46, .012], [150, 156, 166], { lift: [0, 0, .45] });
    block(faces, [-.42, .31, .222], [.42, .07, .012], silver, { lift: [0, 0, .4] });
    raise(faces, from, .34);
    from = faces.length;
    block(faces, [0, -.06, .232], [.86, .34, .008], [32, 34, 40], { lift: [0, 0, .5] });
    raise(faces, from, .42);
    from = faces.length;
    for (const x of [-.23, .23]) {
      torus(faces, [x, -.06, .245], .1, .026, [236, 238, 242], { lift: [0, 0, .6] });
      for (let k = 0; k < 3; k++) {
        const spoke = faces.length;
        block(faces, [0, 0, 0], [.17, .022, .012], [236, 238, 242], { lift: [0, 0, .6] });
        place(faces, spoke, k * Math.PI / 3, [x, -.06, .245]);
      }
    }
    raise(faces, from, .52);
    block(faces, [.9, .12, 0], [.07, .34, .2], silver, { lift: [.35, 0, 0] });
    for (const x of [-.45, -.15, .15]) block(faces, [x, .63, 0], [.22, .07, .22], silver, { lift: [0, .35, 0] });
    backPlate(faces, .21, 1.1, .72, [48, 50, 56], silver);
    return faces;
  },
  audioMd: () => {
    const faces = [], shell = [204, 206, 210], line = [140, 144, 152];
    pillow(faces, [0, 0, 0], [.74, .78, .17], shell, { square: .16, detail: 40 });
    let from = faces.length;
    block(faces, [0, .08, .17], [1.26, 1.18, .025], [216, 218, 222], { lift: [0, 0, .35] });
    raise(faces, from, .2);
    from = faces.length;
    block(faces, [0, -.62, .18], [1.3, .025, .02], line, { lift: [0, 0, .3] });
    block(faces, [0, .2, .195], [.5, .09, .012], line, { lift: [0, 0, .55] });
    lathe(faces, "z", [0, -.3, .185], [[0, .14], [.025, .13], [.03, .01]], line, { lift: [0, 0, .55] });
    raise(faces, from, .34);
    for (const x of [-.34, 0, .34]) block(faces, [x, .8, 0], [.2, .06, .18], line, { lift: [0, .35, 0] });
    backPlate(faces, .18, 1.06, 1.06, [190, 192, 198], line);
    return faces;
  },

  // Books: a photographed cover over a block of pages with a spine.
  frierenSingle: () => bookModel("frierenSingle", { w: 1.12, h: 1.74, d: .2, cover: quad([.556, .181], [.969, .825]), spine: [206, 214, 208], back: [226, 222, 212] }),
  frierenSpecial: () => bookModel("frierenSpecial", { w: 1.12, h: 1.74, d: .22, cover: quad([.26, .142], [.752, .96]), spine: [62, 66, 98], back: [60, 62, 90] }),
  frierenSet: () => {
    const faces = [];
    for (let k = 0; k < 15; k++) {
      const at = k - 7, x1 = .063 + k * .0577;
      block(faces, [at * .118, 0, 0], [.11, 1.24, .78], [236, 234, 228],
        { back: (u, v) => v > .12 && v < .28 ? [96, 128, 118] : [232, 230, 222], front: [238, 236, 230], uv: quad([x1, .214], [x1 + .054, .846]), side: [214, 212, 206], top: (u, v) => v < .08 || v > .92 ? [230, 228, 222] : [244, 236, 214], lift: [at * .07, 0, 0] });
    }
    faces.texture = textureOf("frierenSet");
    return faces;
  },
  rollbahnMemo: () => bookModel("rollbahnMemo", { w: 1.36, h: 1.74, d: .22, cover: quad([.16, .04], [.87, .98]), spine: [190, 178, 208], back: [196, 188, 206], spiral: [208, 176, 96], band: [70, 66, 92] }),
  memoPrince: () => bookModel("memoPrince", { w: 1.36, h: 1.74, d: .22, cover: quad([.2, .05], [.82, .93]), spine: [236, 232, 224], back: [226, 222, 212], spiral: [208, 176, 96], band: [40, 56, 104] }),
  memoLittleTwin: () => bookModel("memoLittleTwin", { w: 1.4, h: 1.4, d: .34, cover: quad([.092, .146], [.492, .544]), spine: [222, 158, 180], back: [214, 150, 172] }),
  washiMarks: () => {
    const faces = [];
    block(faces, [-.32, 0, 0], [.86, 1.62, .09], [236, 240, 242], { uv: quad([.154, .219], [.535, .92]), lift: [-.25, 0, 0] });
    barcode(faces, [-.32, -.46, -.05], .5, .24, [-.25, 0, 0]);
    const from = faces.length;
    rollModel(faces, 0, .36, .16, .3, () => [244, 168, 40]);
    place(faces, from, 0, [.52, -.45, .12]);
    faces.texture = textureOf("washiMarks");
    return faces;
  },

  mtWashi: () => {
    const faces = [];
    [[.06, .14, .22, .56], [.27, .14, .47, .58], [.52, .17, .7, .68], [.76, .2, .98, .68]].forEach((region, k) =>
      rollModel(faces, -.66 + k * .44, .52 - k * .02, .27, .38, [236, 206, 130], region));
    faces.texture = textureOf("mtWashi");
    return faces;
  },
  washiFloral: () => {
    const faces = [];
    [[.2, .32, .31, .72], [.36, .3, .46, .72], [.5, .3, .59, .72], [.66, .32, .76, .72]].forEach((region, k) =>
      rollModel(faces, -.63 + k * .42, .55, .3, .36, [170, 176, 164], region));
    faces.texture = textureOf("washiFloral");
    return faces;
  },

  // Stickers: separate sheets and pieces, layered the way they come out of the bag.
  midoriStickers: () => {
    const faces = [];
    for (let k = 0; k < 7; k++) {
      const from = faces.length, x = .03 + k * .134;
      const lift = [(k - 3) * .08, 0, k * .08];
      block(faces, [0, .6, 0], [.46, 1.25, .015], [228, 214, 188], { uv: quad([x, .09], [x + .17, .9]), back: (u, v) => v < .1 ? [212, 96, 92] : [240, 232, 214], lift });
      barcode(faces, [0, .2, -.012], .26, .16, lift);
      place(faces, from, (3 - k) * .155, [(k - 3) * .07, -.68, k * .05 - .15]);
    }
    faces.texture = textureOf("midoriStickers");
    return faces;
  },
  stickerFlower: () => {
    const faces = [];
    [[.03, .22, -.62, .24, .26], [.2, .18, -.2, .4, .1], [.42, .2, .24, .38, -.06], [.64, .3, .66, .16, -.22], [.12, .55, -.55, -.38, .12],
      [.34, .56, -.1, -.34, .02], [.55, .57, .32, -.38, -.1], [.72, .66, .7, -.46, -.2]].forEach(([u, v, x, y, tilt], k) => {
      const from = faces.length;
      const lift = [x * .35, y * .35, k * .06];
      block(faces, [0, 0, 0], [.5, .68, .03], [214, 200, 196], { uv: quad([u, v], [u + .2, v + .3]), back: (a, b) => b < .14 ? [148, 112, 152] : [238, 232, 228], lift });
      barcode(faces, [0, -.18, -.02], .26, .14, lift);
      place(faces, from, tilt, [x, y, -.25 + k * .07]);
    });
    faces.texture = textureOf("stickerFlower");
    return faces;
  },
  stickerRetro: () => {
    const faces = [];
    [[.68, .31, .27], [.84, .45, .22], [.73, .52, .2], [.86, .63, .2], [.5, .6, .18], [.38, .8, .24], [.6, .74, .2], [.17, .72, .2], [.15, .45, .19],
      [.3, .55, .15], [.42, .38, .16], [.59, .44, .15], [.73, .78, .19], [.28, .3, .17]].forEach(([u, v, r], k) => {
      const at = [(u - .52) * 1.9, (.55 - v) * 2.1, (noise(k, 3) - .5) * .7];
      const point = (angle, z) => [at[0] + Math.cos(angle) * r, at[1] + Math.sin(angle) * r, at[2] + z];
      for (let i = 0; i < 20; i++) {
        const [a, b] = [i / 20 * Math.PI * 2, (i + 1) / 20 * Math.PI * 2];
        const photo = angle => [u + Math.cos(angle) * r / 2.1, v - Math.sin(angle) * r / 2.1].map(value => value * 640);
        faces.push({ points: [[at[0], at[1], at[2] + .02], point(a, .02), point(b, .02), [at[0], at[1], at[2] + .02]], uv: [[u * 640, v * 640], photo(a), photo(b), [u * 640, v * 640]], color: [250, 246, 238], lift: [at[0] * .3, at[1] * .3, at[2]] });
        faces.push({ points: [point(a, .02), point(b, .02), point(b, -.02), point(a, -.02)], color: [244, 240, 232], lift: [at[0] * .3, at[1] * .3, at[2]] });
      }
    });
    faces.texture = textureOf("stickerRetro");
    return faces;
  },

  sanrioCinnamoroll: () => {
    const faces = [], fur = [250, 244, 232], bow = [132, 152, 206], blue = [58, 128, 214], pink = [240, 128, 128];
    pillow(faces, [0, -.28, 0], [.78, .52, .38], fur, { square: .6, detail: 40 });
    for (const z of [-.16, .16]) torus(faces, [0, .2, z], .38, .085, fur, { from: 0, to: .5, lift: [0, .35, z] });
    for (const side of [-1, 1]) {
      ball(faces, [side * .72, -.06, .08], [.27, .19, .16], fur, [side * .35, 0, 0], 18);
      ball(faces, [side * .27, -.28, .37], [.075, .095, .035], blue, [0, 0, .35], 12);
      ball(faces, [side * .46, -.46, .33], [.085, .065, .03], pink, [0, 0, .35], 10);
      ball(faces, [side * .16, .22, .35], [.17, .13, .09], bow, [side * .15, .2, .4], 16);
      ball(faces, [side * .06, -.46, .385], [.065, .022, .016], blue, [0, 0, .4], 8);
    }
    ball(faces, [0, .21, .39], [.07, .08, .07], [112, 132, 190], [0, .2, .55], 12);
    return faces;
  },
  sanrioPompompurin: () => {
    const faces = [], yellow = [246, 222, 134], brown = [122, 74, 42], ink = [58, 36, 28];
    ball(faces, [0, .17, 0], [.6, .47, .42], yellow, [0, .16, 0], 32);
    ball(faces, [0, -.42, -.02], [.43, .4, .33], yellow, [0, -.18, 0], 26);
    ball(faces, [0, .62, .06], [.28, .1, .24], brown, [0, .45, 0], 20);
    ball(faces, [0, .73, .06], [.045, .05, .045], brown, [0, .55, 0], 8);
    for (const side of [-1, 1]) {
      ball(faces, [side * .58, .1, 0], [.17, .29, .14], yellow, [side * .35, 0, 0], 18);
      ball(faces, [side * .45, -.4, .06], [.2, .12, .12], yellow, [side * .3, -.1, 0], 14);
      ball(faces, [side * .22, -.8, .07], [.19, .13, .2], yellow, [side * .12, -.35, 0], 16);
      ball(faces, [side * .23, .23, .4], [.045, .055, .028], ink, [0, .16, .35], 10);
      ball(faces, [side * .055, .02, .42], [.065, .02, .016], ink, [0, .16, .4], 8);
    }
    ball(faces, [0, .11, .43], [.065, .04, .025], ink, [0, .16, .45], 10);
    torus(faces, [-.52, .58, 0], .14, .022, [168, 150, 112], { lift: [-.25, .4, 0] });
    return faces;
  },
  sanrioUsahana: () => {
    const faces = [], face = [248, 228, 140], blue = [38, 142, 222], pink = [240, 92, 160], ink = [54, 50, 120];
    ball(faces, [0, .08, 0], [.52, .44, .38], face, [0, .14, 0], 32);
    ball(faces, [0, -.46, 0], [.3, .3, .25], blue, [0, -.2, 0], 22);
    ball(faces, [-.28, .64, 0], [.16, .36, .13], blue, [-.2, .4, 0], 18);
    ball(faces, [.28, .62, 0], [.16, .34, .13], face, [.2, .4, 0], 18);
    for (let i = 0; i < 5; i++) {
      const turn = i / 5 * Math.PI * 2;
      ball(faces, [.46 + Math.cos(turn) * .1, .44 + Math.sin(turn) * .1, .2], [.085, .085, .05], pink, [.3, .3, .3], 10);
    }
    ball(faces, [.46, .44, .25], [.055, .055, .04], [250, 210, 60], [.35, .3, .45], 8);
    for (const side of [-1, 1]) {
      ball(faces, [side * .2, .14, .36], [.055, .07, .03], ink, [0, .14, .35], 10);
      ball(faces, [side * .17, -.76, .06], [.15, .11, .15], side < 0 ? [242, 140, 40] : [96, 190, 110], [side * .1, -.35, 0], 14);
      ball(faces, [side * .32, -.42, .05], [.1, .14, .1], face, [side * .28, -.15, 0], 12);
      ball(faces, [side * .045, -.02, .38], [.05, .02, .015], pink, [0, .14, .4], 8);
    }
    torus(faces, [0, 1.02, 0], .13, .025, [190, 194, 204], { lift: [0, .65, 0] });
    return faces;
  },

  gunplaMg: () => {
    const faces = [], white = [236, 236, 232], blue = [46, 80, 176], red = [196, 40, 44], yellow = [242, 188, 36], dark = [58, 60, 68];
    const add = (at, size, color, lift) => block(faces, at, size, color, { lift });
    add([0, .74, .02], [.17, .16, .17], white, [0, .4, 0]);
    add([0, .74, .115], [.11, .035, .02], [40, 44, 52], [0, .4, .2]);
    add([0, .68, .115], [.05, .05, .03], red, [0, .4, .2]);
    for (const side of [-1, 1]) {
      const from = faces.length;
      add([side * .09, 0, 0], [.17, .022, .02], yellow, [side * .1, .55, 0]);
      place(faces, from, side * .5, [0, .83, .11]);
    }
    add([0, .5, 0], [.36, .27, .24], blue, [0, .2, 0]);
    for (const side of [-1, 1]) add([side * .09, .54, .13], [.11, .07, .02], yellow, [0, .2, .35]);
    add([0, .3, 0], [.2, .12, .17], white, [0, .05, 0]);
    add([0, .17, 0], [.34, .13, .22], white, [0, -.05, 0]);
    add([0, .13, .125], [.11, .13, .03], red, [0, -.05, .35]);
    add([0, .5, -.2], [.24, .26, .13], dark, [0, .2, -.45]);
    for (const side of [-1, 1]) {
      add([side * .31, .55, 0], [.21, .2, .24], white, [side * .35, .2, 0]);
      add([side * .34, .34, 0], [.12, .22, .13], white, [side * .45, .1, 0]);
      add([side * .37, .1, .01], [.15, .24, .16], white, [side * .55, 0, 0]);
      add([side * .38, -.07, .02], [.1, .09, .11], dark, [side * .65, -.05, 0]);
      add([side * .13, -.1, 0], [.16, .33, .18], white, [side * .15, -.2, 0]);
      add([side * .15, -.31, .03], [.17, .11, .2], [150, 154, 164], [side * .18, -.3, 0]);
      add([side * .17, -.58, -.01], [.2, .42, .22], white, [side * .22, -.45, 0]);
      add([side * .19, -.84, .06], [.23, .11, .34], red, [side * .25, -.6, 0]);
      add([side * .19, -.76, .02], [.17, .06, .2], white, [side * .25, -.55, 0]);
    }
    // Shield on the left arm, beam rifle in the right hand.
    add([.54, .16, .16], [.27, .86, .06], white, [.75, 0, .25]);
    let from = faces.length;
    add([.54, .16, .2], [.21, .78, .03], red, [.8, 0, .3]);
    raise(faces, from, .14);
    from = faces.length;
    add([.54, .14, .22], [.045, .26, .015], yellow, [.85, 0, .4]);
    add([.54, .15, .22], [.15, .045, .015], yellow, [.85, 0, .4]);
    raise(faces, from, .24);
    add([-.43, -.02, .16], [.07, .52, .09], dark, [-.8, -.1, .2]);
    add([-.43, .3, .16], [.045, .16, .045], dark, [-.8, .05, .2]);
    add([-.43, .02, .24], [.05, .09, .12], dark, [-.8, -.1, .35]);
    return faces;
  },

  chiikawaClinic: () => plushModel({ skin: [250, 246, 240], ears: "round", coat: [236, 236, 232], cap: true, puff: [244, 184, 194] }),
  usagiClinic: () => plushModel({ skin: [248, 220, 172], ears: "long", coat: [238, 236, 230], cap: true, puff: [246, 220, 96] }),
  chiikawaWarm: () => plushModel({ skin: [250, 248, 244], ears: "round", scarf: [170, 56, 66], feet: [162, 44, 56] }),
};

function bookModel(id, { w, h, d, cover, spine, back, spiral, band }) {
  const faces = [];
  const pages = (u, v) => Math.floor((w > h ? u : v) * 40) % 2 ? [246, 240, 224] : [226, 218, 198];
  const leaves = (u, v) => Math.floor(u * 6) % 2 ? [246, 240, 224] : [228, 220, 200];
  let from = faces.length;
  block(faces, [0, 0, d / 2 + .012], [w, h, .024], back, { uv: cover, side: spine, lift: [0, 0, .4] });
  raise(faces, from, .22);
  block(faces, [.012, 0, 0], [w - .05, h - .06, d], pages, { side: leaves, top: leaves });
  from = faces.length;
  block(faces, [0, 0, -d / 2 - .012], [w, h, .024], back, { side: spine, lift: [0, 0, -.4] });
  raise(faces, from, -.22);
  block(faces, [-w / 2 + .012, 0, 0], [.03, h, d + .045], spine, { lift: [-.3, 0, 0] });
  from = faces.length;
  block(faces, [0, h * .24, -d / 2 - .03], [w * .7, h * .045, .006], spine.map(value => value * .72), { lift: [0, 0, -.45] });
  block(faces, [0, h * .14, -d / 2 - .03], [w * .5, h * .02, .006], spine.map(value => value * .72), { lift: [0, 0, -.45] });
  raise(faces, from, -.3);
  barcode(faces, [-w * .2, -h * .3, -d / 2 - .032], w * .36, h * .13);
  if (spiral) {
    for (let k = 0; k < 17; k++) torus(faces, [-w / 2 + .03, h / 2 - .09 - k * (h - .18) / 16, 0], d / 2 + .075, .016, spiral, { plane: "xz", lift: [-.55, 0, 0] });
  }
  if (band) {
    from = faces.length;
    block(faces, [w / 2 - .2, 0, d / 2 + .04], [.06, h + .01, .016], band, { lift: [0, 0, .75] });
    raise(faces, from, .34);
  }
  faces.texture = textureOf(id);
  return faces;
}

// A roll of tape standing on its side: outer band, two rims and the cardboard core.
function rollModel(faces, x, radius, inner, width, look, region) {
  const half = width / 2, core = [206, 170, 120], lift = [x * .45, 0, 0];
  const print = region && ((along, turn) => {
    const [x1, y1, x2, y2] = region, t = (turn + .25) % 1;
    return [x1 + (along + half) / width * (x2 - x1), y1 + (t < .5 ? t * 2 : 2 - t * 2) * (y2 - y1)];
  });
  lathe(faces, "x", [x, 0, 0], [[-half, radius], [half, radius]], look, { around: 40, lift, print });
  for (const side of [-1, 1]) lathe(faces, "x", [x, 0, 0], [[side * half, radius], [side * half, inner + .035], [side * half, inner]], (along, i, k) => k ? core : [244, 236, 214], { around: 36, lift });
  lathe(faces, "x", [x, 0, 0], [[-half, inner], [half, inner]], [168, 130, 86], { around: 36, lift });
}

function plushModel({ skin, ears, coat, cap, puff, scarf, feet }) {
  const faces = [], ink = [52, 30, 24], pink = [244, 144, 142];
  ball(faces, [0, .16, 0], [.6, .5, .46], skin, [0, .15, 0], 34);
  ball(faces, [0, -.42, 0], [.34, .34, .28], skin, [0, -.18, 0], 22);
  if (coat) lathe(faces, "y", [0, 0, 0], [[-.68, .46], [-.5, .4], [-.24, .29]], coat, { lift: [0, -.18, 0] });
  if (scarf) lathe(faces, "y", [0, 0, 0], [[-.38, .4], [-.3, .46], [-.2, .44], [-.14, .34]], scarf, { lift: [0, -.05, .25] });
  for (const side of [-1, 1]) {
    if (ears === "long") ball(faces, [side * .56, .44, -.04], [.3, .13, .11], skin, [side * .35, .3, 0], 18);
    else ball(faces, [side * .36, .6, -.02], [.15, .16, .12], skin, [side * .15, .35, 0], 16);
    ball(faces, [side * .38, -.4, .05], [.11, .17, .11], skin, [side * .32, -.18, 0], 14);
    ball(faces, [side * .16, -.8, .07], [.14, .12, .17], feet ?? skin, [side * .1, -.38, 0], 14);
    ball(faces, [side * .21, .18, .43], [.07, .085, .04], ink, [0, .15, .35], 12);
    ball(faces, [side * .23, .215, .47], [.022, .027, .012], [255, 255, 255], [0, .15, .45], 8);
    ball(faces, [side * .39, .02, .36], [.11, .07, .04], pink, [side * .08, .15, .32], 12);
    ball(faces, [side * .22, .35, .4], [.05, .015, .014], ink, [0, .15, .38], 8);
    ball(faces, [side * .036, .005, .46], [.042, .02, .014], ink, [0, .15, .42], 8);
  }
  if (cap) {
    lathe(faces, "y", [0, .6, .06], [[0, .27], [.13, .24], [.14, .01]], [248, 246, 242], { lift: [0, .5, 0] });
    ball(faces, [0, .67, .32], [.05, .045, .025], pink, [0, .5, .35], 10);
    torus(faces, [0, .87, .04], .12, .028, [236, 148, 164], { lift: [0, .75, 0] });
  }
  if (puff) ball(faces, [.5, -.3, .14], [.2, .2, .18], puff, [.45, -.1, .2], 18);
  return faces;
}

// Soft goods and keyrings: the product is cut out of its own listing photo and puffed into a solid.
// outline = [x, y] pairs around the product, as fractions of the photo's centre square.
const cutouts = {
  monogram: { depth: .2, back: [92, 68, 60], outline: [[0, .3], [.03, .265], [.12, .253], [.3, .253], [.5, .26], [.7, .27], [.88, .282], [.97, .296], [1, .34], [1, .57], [1, .8], [.97, .845], [.88, .853], [.7, .853], [.5, .852], [.3, .852], [.12, .852], [.03, .847], [0, .8], [0, .55]] },
  pink: { depth: .12, back: [196, 200, 190], outline: [[.11, .15], [.13, .122], [.3, .11], [.5, .105], [.75, .102], [.93, .102], [.955, .13], [.962, .3], [.972, .5], [.972, .65], [.95, .672], [.75, .675], [.5, .675], [.3, .675], [.11, .672], [.092, .65], [.095, .5], [.103, .3]] },
  cotton: { depth: .3, back: [38, 38, 41], outline: [[.2, .425], [.24, .375], [.35, .35], [.55, .35], [.75, .37], [.845, .415], [.87, .54], [.875, .64], [.855, .745], [.75, .765], [.5, .77], [.25, .757], [.205, .725], [.195, .6], [.17, .565]] },
  mustard: { depth: .3, back: [196, 214, 226], outline: [[0, .28], [.06, .225], [.2, .215], [.38, .235], [.48, .3], [.5, .5], [.45, .66], [.35, .69], [0, .685]] },
  character: { depth: .13, back: [222, 214, 196], outline: [[.125, .055], [.35, .065], [.65, .055], [.895, .05], [.905, .18], [.975, .96], [.5, .965], [.1, .96], [.12, .18]] },
  cat: { depth: .13, back: [222, 140, 154], outline: [[.175, .205], [.35, .215], [.55, .2], [.805, .195], [.8, .3], [.87, .88], [.5, .89], [.125, .885], [.155, .35]] },
  charcoal: { depth: .13, back: [182, 140, 52], outline: [[.062, .388], [.25, .335], [.437, .29], [.49, .52], [.537, .747], [.34, .795], [.145, .835], [.1, .61]] },
  leather: { depth: .12, back: [150, 152, 158], outline: [[.2, .045], [.45, .05], [.675, .045], [.75, .19], [.86, .34], [.935, .97], [.5, .975], [.115, .975], [.125, .45], [.2, .2]] },
  hachiwareAcrylic: { depth: .04, ring: true, back: [226, 228, 232], outline: [[.29, .34], [.34, .305], [.41, .35], [.5, .31], [.54, .375], [.59, .5], [.62, .65], [.6, .74], [.51, .75], [.475, .795], [.3, .805], [.25, .75], [.15, .71], [.14, .64], [.2, .575], [.225, .46], [.25, .375]] },
  kaniAcrylic: { depth: .04, ring: true, back: [170, 176, 190], outline: [[.375, .31], [.44, .28], [.5, .325], [.6, .37], [.69, .36], [.73, .41], [.705, .49], [.725, .59], [.67, .655], [.625, .7], [.57, .775], [.46, .79], [.41, .74], [.34, .625], [.325, .525], [.36, .45], [.36, .36]] },
  rakkoAcrylic: { depth: .04, ring: true, back: [172, 168, 76], outline: [[.44, .35], [.49, .36], [.54, .43], [.64, .425], [.74, .54], [.765, .6], [.69, .64], [.675, .68], [.5, .665], [.4, .69], [.29, .66], [.26, .56], [.31, .5], [.34, .425]] },
  hachiwareRubber: { depth: .08, ring: true, back: [236, 236, 238], outline: [[.34, .54], [.375, .495], [.44, .54], [.54, .54], [.59, .495], [.64, .54], [.71, .65], [.72, .8], [.675, .9], [.64, .995], [.35, .995], [.295, .9], [.265, .75], [.28, .64]] },
  usagiChristmas: { depth: .08, ring: true, back: [226, 208, 156], outline: [[.125, .42], [.25, .44], [.41, .42], [.46, .27], [.5, .42], [.625, .42], [.8, .405], [.75, .47], [.65, .52], [.76, .67], [.775, .82], [.71, .89], [.69, .94], [.25, .94], [.21, .88], [.16, .79], [.19, .67], [.275, .54], [.15, .48]] },
};

const textures = new Map();
function textureOf(id) {
  if (!textures.has(id)) {
    const texture = { sheet: document.createElement("canvas"), ready: false };
    texture.sheet.width = texture.sheet.height = 640;
    const image = new Image();
    image.onload = () => {
      const side = Math.min(image.naturalWidth, image.naturalHeight);
      texture.sheet.getContext("2d").drawImage(image, (image.naturalWidth - side) / 2, (image.naturalHeight - side) / 2, side, side, 0, 0, 640, 640);
      texture.ready = true;
    };
    image.src = `./assets/${products[id][2]}`;
    textures.set(id, texture);
  }
  return textures.get(id);
}

function cutoutMesh(id) {
  const { outline, depth: thin, back, ring } = cutouts[id];
  const zip = ["monogram", "pink", "cotton"].includes(id);
  const cord = ["mustard", "character", "cat", "charcoal", "leather"].includes(id);
  const depth = zip || cord ? thin * 1.8 : thin;
  const faces = [];
  // Round the traced points off with a curve through them.
  const smooth = outline.flatMap((from, index) => {
    const [before, to, after] = [-1, 1, 2].map(step => outline[(index + step + outline.length) % outline.length]);
    return [0, .25, .5, .75].map(t => from.map((value, axis) => .5 * (2 * value + (to[axis] - before[axis]) * t
      + (2 * before[axis] - 5 * value + 4 * to[axis] - after[axis]) * t * t + (3 * value - before[axis] - 3 * to[axis] + after[axis]) * t * t * t)));
  });
  // Walk the outline in even steps so every side gets the same detail.
  const sides = smooth.map((from, index) => {
    const to = smooth[(index + 1) % smooth.length];
    return { from, to, length: Math.hypot(to[0] - from[0], to[1] - from[1]) };
  });
  const around = sides.reduce((sum, side) => sum + side.length, 0);
  const at = t => {
    let left = (t % 1) * around;
    const side = sides.find(item => (left -= item.length) <= 0) ?? sides.at(-1);
    const share = 1 + left / side.length;
    return [side.from[0] + (side.to[0] - side.from[0]) * share, side.from[1] + (side.to[1] - side.from[1]) * share];
  };
  const xs = outline.map(point => point[0]), ys = outline.map(point => point[1]);
  const middle = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
  const scale = 1.7 / Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  // u goes round the outline, v from the middle to the edge; the surface swells in between.
  const spot = (u, v) => {
    const edge = at(u);
    return [middle[0] + (edge[0] - middle[0]) * v, middle[1] + (edge[1] - middle[1]) * v];
  };
  const point = (u, v, side) => {
    const [x, y] = spot(u, v);
    return [(x - middle[0]) * scale, (middle[1] - y) * scale, side * (depth * Math.sqrt(Math.max(0, 1 - v ** 4)) + .012)];
  };
  const around2 = 60, rings = 7;
  for (let i = 0; i < around2; i++) {
    for (let j = 0; j < rings; j++) {
      const corners = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => [a / around2, (b / rings) ** .7]);
      faces.push({ points: corners.map(([u, v]) => point(u, v, 1)), uv: corners.map(([u, v]) => spot(u, ring ? v : v * .92).map(value => value * 640)), color: back, lift: [0, 0, .3] });
      faces.push({ points: corners.map(([u, v]) => point(u, v, -1)), color: back, lift: [0, 0, -.3],
        uv: corners.map(([u, v]) => {
          const [x, y] = spot(u, ring ? v * .96 : v * .9);
          return [(middle[0] - (x - middle[0])) * 640, y * 640];
        }) });
    }
  }
  const width = (Math.max(...xs) - Math.min(...xs)) * scale, height = (Math.max(...ys) - Math.min(...ys)) * scale;
  if (zip) {
    const from = faces.length;
    block(faces, [0, height / 2 - .025, 0], [width * .72, .05, .09], [180, 182, 188], { lift: [0, .35, 0] });
    block(faces, [width * .3, height / 2 - .13, .1], [.05, .18, .03], [150, 152, 160], { lift: [0, .35, .2] });
    raise(faces, from, .25);
  }
  if (cord) {
    // The two ends of the drawstring hang from the gathered neck.
    const string = back.map(value => value * .55);
    for (const side of [-1, 1]) {
      const from = faces.length;
      block(faces, [0, -.17, 0], [.024, .36, .024], string, { lift: [side * .3, .2, 0] });
      ball(faces, [0, -.37, 0], [.045, .06, .045], string, [side * .3, .2, 0], 10);
      place(faces, from, side * .16, [side * width * .36, height * .31, depth * .75]);
      raise(faces, from, .3);
    }
  }
  if (ring) {
    const rim = [232, 238, 246];
    for (let i = 0; i < around2; i++) {
      const [a, b] = [i / around2, (i + 1) / around2];
      for (const side of [1, -1]) {
        const inner = [point(a, 1, side), point(b, 1, side)], outer = [point(a, 1.11, side), point(b, 1.11, side)];
        faces.push({ points: [inner[0], inner[1], [...outer[1].slice(0, 2), side * .045], [...outer[0].slice(0, 2), side * .045]], color: rim, lift: [0, 0, side * .3] });
      }
      faces.push({ points: [[...point(a, 1.11, 1).slice(0, 2), .045], [...point(b, 1.11, 1).slice(0, 2), .045], [...point(b, 1.11, 1).slice(0, 2), -.045], [...point(a, 1.11, 1).slice(0, 2), -.045]], color: [196, 206, 222], lift: [0, 0, 0] });
    }
    const top = (middle[1] - Math.min(...ys)) * scale;
    torus(faces, [0, top + .09, 0], .065, .018, [170, 176, 188], { lift: [0, .3, 0] });
    surface(faces, 28, 8, (u, v) => {
      const big = u * Math.PI * 2, small = v * Math.PI * 2, thick = .035;
      return [(.17 + thick * Math.cos(small)) * Math.cos(big), top + .14 + (.17 + thick * Math.cos(small)) * Math.sin(big), thick * Math.sin(small)];
    }, () => [196, 200, 208], [0, .4, 0]);
  }
  faces.texture = textureOf(id);
  return faces;
}

// Draws one triangle of the photo onto one triangle of the screen.
function paintPhoto(context, sheet, from, to) {
  const [[u0, v0], [u1, v1], [u2, v2]] = from, [[x0, y0], [x1, y1], [x2, y2]] = to;
  const area = (u1 - u0) * (v2 - v0) - (u2 - u0) * (v1 - v0);
  if (Math.abs(area) < 1e-3) return;
  const a = ((x1 - x0) * (v2 - v0) - (x2 - x0) * (v1 - v0)) / area, b = ((y1 - y0) * (v2 - v0) - (y2 - y0) * (v1 - v0)) / area;
  const c = ((x2 - x0) * (u1 - u0) - (x1 - x0) * (u2 - u0)) / area, d = ((y2 - y0) * (u1 - u0) - (y1 - y0) * (u2 - u0)) / area;
  const centre = [(x0 + x1 + x2) / 3, (y0 + y1 + y2) / 3];
  context.save();
  context.beginPath();
  // Grown by a hair so neighbouring triangles leave no seam.
  to.forEach(([x, y], index) => {
    const reach = Math.hypot(x - centre[0], y - centre[1]) || 1;
    context[index ? "lineTo" : "moveTo"](x + (x - centre[0]) / reach * 1.2, y + (y - centre[1]) / reach * 1.2);
  });
  context.closePath();
  context.clip();
  context.transform(a, b, c, d, x0 - a * u0 - c * v0, y0 - b * u0 - d * v0);
  context.drawImage(sheet, 0, 0);
  context.restore();
}

function meshFor(id) {
  if (solidModels[id]) return solidModels[id];
  if (cutouts[id]) return () => cutoutMesh(id);
  if (sneakerColors[id]) return () => sneakerMesh(sneakerColors[id]);
  if (id === "hachiware") return hachiwareMesh;
  return null;
}

const light = [-.4, .62, .68];

function paintMesh(canvas, yaw, pitch, explode, scatter) {
  const width = canvas.clientWidth, height = canvas.clientHeight, ratio = window.devicePixelRatio || 1;
  if (!width || !height) return;
  if (canvas.width !== Math.round(width * ratio)) {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }
  const context = canvas.getContext("2d");
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);
  const a = yaw * Math.PI / 180, b = pitch * Math.PI / 180;
  const [ca, sa, cb, sb] = [Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b)];
  canvas.reach ??= canvas.faces.flatMap(face => face.points).reduce(([across, up], [x, y, z]) =>
    [Math.max(across, Math.hypot(x, z)), Math.max(up, Math.abs(y))], [0, 0]);
  const [across, up] = canvas.reach;
  const size = Math.min(width * .44 / across, height * .42 / Math.max(up, across * .5)) / (1 + explode * .25);
  const drawn = canvas.faces.map((face, index) => {
    const burst = scatter ? [Math.sin(index * 12.9), Math.sin(index * 78.2), Math.sin(index * 37.7)] : [0, 0, 0];
    const points = face.points.map(point => {
      const [x, y, z] = point.map((value, axis) => value + face.lift[axis] * explode + burst[axis] * scatter);
      const turnedX = x * ca + z * sa, depth = z * ca - x * sa;
      return [turnedX, y * cb - depth * sb, y * sb + depth * cb];
    });
    return { points, face, depth: points.reduce((sum, point) => sum + point[2], 0) / 4 + (face.bias ?? 0) * ca * cb };
  }).sort((first, second) => first.depth - second.depth);
  context.globalAlpha = 1 - scatter * .85;
  for (const { points, face } of drawn) {
    const [p, q, r, s] = points;
    const first = [r[0] - p[0], r[1] - p[1], r[2] - p[2]], second = [s[0] - q[0], s[1] - q[1], s[2] - q[2]];
    let normal = [first[1] * second[2] - first[2] * second[1], first[2] * second[0] - first[0] * second[2], first[0] * second[1] - first[1] * second[0]];
    const length = Math.hypot(...normal) || 1;
    const facing = normal[2] < 0 ? -1 : 1;
    normal = normal.map(value => value * facing / length);
    const shade = .66 + .42 * Math.max(0, normal.reduce((sum, value, axis) => sum + value * light[axis], 0));
    const screenPoints = points.map(([x, y, z]) => {
      const near = size * 5 / (5 - z);
      return [width / 2 + x * near, height / 2 - y * near];
    });
    if (face.uv && canvas.faces.texture?.ready) {
      for (const corners of [[0, 1, 2], [0, 2, 3]]) {
        paintPhoto(context, canvas.faces.texture.sheet, corners.map(i => face.uv[i]), corners.map(i => screenPoints[i]));
      }
      if (face.lit && shade < 1.02) {
        context.fillStyle = `rgba(0,0,0,${Math.min(.5, (1.02 - shade) * .95)})`;
        context.beginPath();
        screenPoints.forEach(([x, y], index) => context[index ? "lineTo" : "moveTo"](x, y));
        context.closePath();
        context.fill();
      }
      continue;
    }
    context.fillStyle = context.strokeStyle = `rgb(${face.color.map(c => Math.min(255, Math.round(c * shade))).join(",")})`;
    context.beginPath();
    screenPoints.forEach(([x, y], index) => context[index ? "lineTo" : "moveTo"](x, y));
    context.closePath();
    context.fill();
    context.lineWidth = .8;
    context.stroke();
  }
  if (canvas.faces.texture?.ready) {
    // Light from the upper left that shifts as the product turns, so the swell reads as volume.
    const glow = context.createLinearGradient(width * (.2 - sa * .25), height * .12, width * (.82 - sa * .25), height * .9);
    glow.addColorStop(0, "rgba(255,255,255,.16)");
    glow.addColorStop(.45, "rgba(255,255,255,0)");
    glow.addColorStop(1, "rgba(0,0,0,.3)");
    context.globalCompositeOperation = "source-atop";
    context.fillStyle = glow;
    context.fillRect(0, 0, width, height);
    context.globalCompositeOperation = "source-over";
  }
}

// One loop per product page: eases the meshes toward the shared angle.
function animateMeshes() {
  let frame;
  const tick = () => {
    const stage = screen.querySelector(".ds-stage");
    const degrees = name => parseFloat(stage.style.getPropertyValue(name)) || 0;
    const ease = (from, to) => reducedMotion.matches || Math.abs(to - from) < .01 ? to : from + (to - from) * .18;
    stage.querySelectorAll("canvas.ds-mesh").forEach(canvas => {
      canvas.faces ??= meshFor(canvas.dataset.id)();
      const now = canvas.now ??= { yaw: compareAngle.ry, pitch: 24 - compareAngle.rx, explode: 0, scatter: canvas.dataset.arrive ? 1 : 0 };
      now.yaw = ease(now.yaw, compareAngle.ry + degrees("--tx"));
      now.pitch = ease(now.pitch, 24 - compareAngle.rx - degrees("--ty"));
      now.explode = ease(now.explode, stage.classList.contains("is-exploded") ? 1 : 0);
      now.scatter = ease(now.scatter, canvas.leaving ? 1 : 0);
      const key = [now.yaw, now.pitch, now.explode, now.scatter, canvas.clientWidth, canvas.faces.texture?.ready].join();
      if (key !== canvas.painted) {
        canvas.painted = key;
        paintMesh(canvas, now.yaw, now.pitch, now.explode, now.scatter);
      }
    });
    frame = requestAnimationFrame(tick);
  };
  tick();
  return () => cancelAnimationFrame(frame);
}

function dimensionLines([x, y, w, h, d]) {
  return part("dim dim-h", x - 7, y, 3, h, 0) + part("dim dim-w", x, y + h + 4, w, 3, d / 2)
    + part("dim dim-d", x + w - d / 2, y - 6, d, 3, 0);
}

function renderModel(id) {
  const model = productModel(id);
  const [x = 0, y = 0, w = 0, , d = 0] = model.box ?? [];
  return `<div class="ds-model" style="--mw:${model.w};--mh:${model.h};--bx:${x};--by:${y};--bw:${w};--bd:${d}" data-kind="${model.kind}" data-w="${model.w}" data-h="${model.h}" data-real="${model.real}">${model.html}${model.box ? dimensionLines(model.box) : ""}</div>`;
}

const numberText = {
  won: value => money(value),
  mm: value => `${value}mm`,
};
// Each digit is a strip that spins to its value, so numbers rattle into place.
function rolling(text) {
  let order = 0;
  const reels = [...text].map(char => /\d/.test(char)
    ? `<i class="reel" style="--d:${Number(char) + 10};--k:${order++}"><s>0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9</s></i>`
    : /[,.]/.test(char) ? char : `<u>${char}</u>`).join("");
  return `<span class="roll" aria-hidden="true">${reels}</span><span class="roll-text">${text}</span>`;
}
// Demo sizes in mm [길이, 높이, 두께] (shoes: [길이, 높이, 폭]) for listings without a model spec.
const demoSizes = {
  sanrioCinnamoroll: [260, 200, 90], sanrioUsahana: [60, 90, 40], sanrioPompompurin: [90, 110, 40],
  audioCassette: [110, 78, 22], audioCd: [140, 140, 25], audioMd: [72, 80, 18],
  penPilot: [150, 18, 18], penSailor: [141, 18, 18], penPlatinum: [140, 15, 15],
  mtWashi: [60, 50, 50], washiFloral: [62, 50, 50], washiMarks: [75, 140, 15],
  midoriStickers: [190, 170, 10], stickerFlower: [180, 130, 20], stickerRetro: [120, 120, 5],
  rollbahnMemo: [143, 182, 16], memoLittleTwin: [90, 100, 10], memoPrince: [147, 180, 19],
  olympusFilm: [117, 63, 37], sonyCompact: [96, 55, 26], canonMirrorless: [108, 67, 60],
  frierenSingle: [113, 176, 16], frierenSet: [240, 176, 113], frierenSpecial: [113, 176, 18],
  mexico66: [265, 105, 100], mexicoSlipOn: [240, 90, 92], mexico66Sd: [255, 100, 96],
  hachiware: [140, 190, 100], hachiwareAcrylic: [50, 60, 3], hachiwareRubber: [55, 65, 6],
  pikachu: [63, 88, 1], pikachuPsa: [80, 135, 7], pokemon151Pack: [65, 118, 5],
  hguc: [300, 190, 70], gunplaRg: [310, 200, 80], gunplaMg: [110, 180, 70],
  monogram: [190, 115, 45], pink: [175, 115, 25], cotton: [130, 80, 45], mustard: [150, 140, 60],
  character: [200, 210, 20], cat: [170, 160, 20], charcoal: [150, 170, 20], leather: [180, 205, 15],
  kaniAcrylic: [60, 70, 3], rakkoAcrylic: [55, 60, 3], usagiChristmas: [55, 70, 6],
  chiikawaClinic: [100, 130, 40], chiikawaWarm: [90, 120, 50], usagiClinic: [90, 140, 50],
};
const sizeOf = id => productModel(id).real.match(/\d+/g)?.map(Number) ?? demoSizes[id] ?? null;

function sizePair(currentId, previousId) {
  const sizes = [currentId, previousId].map(sizeOf);
  return sizes.every(Boolean) ? sizes : null;
}

// Both products' numbers side by side, worded from the side of the product being viewed.
function differences(currentId, previousId) {
  const row = (label, now, before, unit, more, less) => ({ label, now, before, unit, word: now > before ? more : less });
  const rows = [row("가격", products[currentId][1], products[previousId][1], "won", "비싸요", "저렴해요")];
  const sizes = sizePair(currentId, previousId);
  if (sizes) {
    const third = sneakerColors[currentId] ? "폭" : "두께";
    const words = [["길이", "길어요", "짧아요"], ["높이", "높아요", "낮아요"],
      [third, third === "폭" ? "넓어요" : "두꺼워요", third === "폭" ? "좁아요" : "얇아요"]];
    words.forEach(([label, more, less], axis) => rows.push(row(label, sizes[0][axis], sizes[1][axis], "mm", more, less)));
  }
  return rows;
}

const renderDifferences = (currentId, previousId) => differences(currentId, previousId).map(({ label, now, before, unit, word }, index) => {
  const side = (value, kind) => `<p class="value value-${kind}">${rolling(numberText[unit](value))}</p>
    <i class="bar bar-${kind}" style="--w:${value / Math.max(now, before)}"></i>`;
  const gap = Number(Math.abs(now - before).toFixed(1));
  return `<li class="diff diff-${index}" style="--i:${index}"><small>${label}</small>
    ${side(now, "now")}${side(before, "before")}
    <em>${gap ? `<b>${now > before ? "+" : "−"}${numberText[unit](gap)}</b>${word}` : "<b>같음</b>"}</em></li>`;
}).join("");

function renderSpec(id, other) {
  const model = productModel(id);
  const folded = model.real.startsWith("접었을 때") ? "접으면 " : "";
  const size = sizeOf(id) ? folded + sizeOf(id).join(" × ") + "mm" : "";
  return `<p class="spec-price${products[id][1] < products[other][1] ? " is-best" : ""}" style="--i:0">${rolling(money(products[id][1]))}</p>
    ${size ? `<p style="--i:1">${size}</p>` : ""}`;
}

function comparisonLabel(id) {
  const bought = state.warehouse.has(id) || state.deliveries.some(plan => plan.items.some(item => item.id === id));
  return bought ? "전에 산 상품" : "비교 상품";
}

// A non-breaking hyphen keeps names such as SLIP-ON on one line.
const legend = (id, label) => `<small>${label}</small><strong>${products[id][0].replaceAll("-", "\u2011")}</strong>`;

function renderCompare() {
  const currentId = state.productId;
  const { ids } = compareHistory(currentId);
  const previousId = comparedId();
  if (!previousId) return "";
  const slot = (id, other, kind) => `<div class="ds-slot ds-${kind}">
    <div class="ds-view">
      <div class="ds-float" aria-hidden="true"><div class="ds-card">${renderModel(id)}</div></div>
      <span class="ds-shadow" aria-hidden="true"></span>
    </div>
    <div class="spec">${renderSpec(id, other)}</div>
  </div>`;
  return `<section class="compare" aria-labelledby="compare-title">
    <h2 id="compare-title" tabindex="-1">비교하기</h2>
    <p class="secondary">3D 모형과 크기는 참고용이며 실제 상품과 다를 수 있어요.</p>
    <div class="ds-legend">
      <p class="legend-current">${legend(currentId, "지금 보는 상품")}</p>
      <p class="legend-previous">${legend(previousId, comparisonLabel(previousId))}</p>
    </div>
    <div class="ds-scene">
      <div class="ds-stage" tabindex="0" role="group" aria-label="3D 모형. 끌거나 방향키를 눌러 두 상품을 함께 돌려 볼 수 있어요.">
        ${slot(currentId, previousId, "current")}
        ${slot(previousId, currentId, "previous")}
      </div>
      <ul class="diffs">${renderDifferences(currentId, previousId)}</ul>
    </div>
    <div class="ds-mode" role="group" aria-label="보는 방법">
      <button type="button" data-action="compare-mode" data-value="merged" aria-pressed="false">겹쳐 비교</button>
      <button type="button" data-action="compare-mode" data-value="split" aria-pressed="true">따로 보기</button>
    </div>
    ${ids.length > 1 ? `<div class="ds-picker" role="group" aria-label="비교할 상품 선택">${ids.map(id =>
      `<button type="button" data-action="compare-pick" data-value="${id}" aria-pressed="${id === previousId}" aria-label="${products[id][0]}" title="${products[id][0]}">${photo(products[id][2], "")}</button>`).join("")}</div>` : ""}
  </section>`;
}

function turnCards() {
  const stage = screen.querySelector(".ds-stage");
  stage?.style.setProperty("--rx", `${compareAngle.rx}deg`);
  stage?.style.setProperty("--ry", `${compareAngle.ry}deg`);
}

// Same-category models with known sizes share one scale, so their size difference is real.
function fitModels() {
  const slots = [...screen.querySelectorAll(".ds-slot")];
  if (!slots.length) return;
  const models = slots.map(slot => slot.querySelector(".ds-model"));
  const fits = models.map((model, index) => {
    const space = slots[index].querySelector(".ds-float");
    return Math.min(space.offsetWidth * .68 / model.dataset.w, space.offsetHeight * .84 / model.dataset.h);
  });
  const trueScale = models.every(model => model.dataset.real) && models[0].dataset.kind === models[1].dataset.kind;
  const longest = models.map((_, index) => Math.max(...(sizeOf(index ? comparedId() : state.productId) ?? [1])));
  models.forEach((model, index) => {
    const ratio = trueScale ? 1 : Math.max(.66, longest[index] / Math.max(...longest));
    model.style.setProperty("--mm", `${trueScale ? Math.min(...fits) : fits[index] * ratio}px`);
    if (model.dataset.kind === "mesh") model.style.scale = ratio;
  });
}

let showTimers = [];

function stopShow() {
  showTimers.forEach(clearTimeout);
  showTimers = [];
}

// Merged: both models share one spot. Split: each stands beside its own numbers.
function setMode(merged) {
  const section = screen.querySelector(".compare");
  if (!section) return;
  section.classList.toggle("is-merged", merged);
  section.querySelector(".ds-stage").classList.toggle("is-overlay", merged);
  // The folding model closes so that it matches its listed size.
  section.querySelectorAll(".ds-model .lid").forEach(lid => lid.closest(".ds-model").classList.toggle("is-closed", merged));
  section.querySelectorAll("[data-action=compare-mode]").forEach(button =>
    button.setAttribute("aria-pressed", String((button.dataset.value === "merged") === merged)));
}

function turnTo(rx, ry) {
  compareAngle = { rx, ry };
  screen.querySelector(".ds-stage")?.classList.remove("dragging");
  turnCards();
}

// Meet in the middle, read the differences while turning, then part.
function playShow() {
  stopShow();
  if (!screen.querySelector(".compare")) return;
  if (reducedMotion.matches) return setMode(true);
  const later = (delay, task) => showTimers.push(setTimeout(task, delay));
  setMode(false);
  later(250, () => { turnTo(4, -16); setMode(true); });
  later(1500, () => turnTo(8, sizePair(state.productId, comparedId()) ? -68 : -34));
  later(3100, () => turnTo(4, sizePair(state.productId, comparedId()) ? 18 : 6));
  later(4300, () => turnTo(compareHome.rx, compareHome.ry));
  later(5600, () => setMode(false));
}

function watchReading(mode, since) {
  const now = new Date(), two = value => String(value).padStart(2, "0");
  if (mode === 1) return ["DATE", `${now.getMonth() + 1}-${two(now.getDate())}`];
  if (mode === 2) {
    const passed = Math.floor((Date.now() - since) / 1000);
    return ["STW", `${two(Math.floor(passed / 60))}:${two(passed % 60)}`];
  }
  return [["SU", "MO", "TU", "WE", "TH", "FR", "SA"][now.getDay()], `${now.getHours()}:${two(now.getMinutes())}:${two(now.getSeconds())}`];
}

function tickWatches() {
  screen.querySelectorAll(".ds-model[data-kind=watch]").forEach(model => {
    const [label, value] = watchReading(Number(model.dataset.mode ?? 0), Number(model.dataset.since));
    model.querySelector(".time span").textContent = label;
    model.querySelector(".time strong").textContent = value;
  });
}

// What happens when a part of a model (or its matching button) is pressed.
function pressModel(model, name) {
  const pressed = model.querySelector(`[data-press="${name}"]`);
  if (pressed && !reducedMotion.matches) pressed.animate([{ scale: "1" }, { scale: ".82" }, { scale: "1" }], 220);
  if (name === "hinge") return model.classList.toggle("is-closed");
  if (name === "light") {
    model.classList.add("is-lit");
    clearTimeout(model.lightTimer);
    model.lightTimer = setTimeout(() => model.classList.remove("is-lit"), 2200);
    return;
  }
  if (name === "mode") {
    model.dataset.mode = (Number(model.dataset.mode ?? 0) + 1) % 3;
    model.dataset.since = Date.now();
    return tickWatches();
  }
  if (name === "power") return model.classList.toggle("is-on");
  // Direction and A/B keys switch the screen on and drive the little character.
  model.classList.add("is-on");
  const sprite = model.querySelector(".sprite");
  if (!sprite) return;
  const step = { left: -14, right: 14 }[name] ?? 0;
  const position = Math.max(0, Math.min(80, Number(sprite.dataset.x ?? 40) + step));
  sprite.dataset.x = position;
  sprite.style.left = `${position}%`;
  if (!step) sprite.animate([{ translate: "0 0" }, { translate: "0 -190%" }, { translate: "0 0" }], { duration: 480, easing: "ease-in-out" });
}

function mountCompare() {
  const stage = screen.querySelector(".ds-stage");
  if (!stage) return;
  let drag = null, spin = 0;
  const rotate = (dx, dy) => {
    compareAngle.ry += dx;
    compareAngle.rx = Math.max(-40, Math.min(40, compareAngle.rx + dy));
    turnCards();
  };
  // Both models lean together, so the two are always seen from the same angle.
  const lean = event => {
    const box = stage.getBoundingClientRect();
    const x = event ? (event.clientX - box.left) / box.width - .5 : 0;
    const y = event ? (event.clientY - box.top) / box.height - .5 : 0;
    stage.style.setProperty("--tx", `${x * 44}deg`);
    stage.style.setProperty("--ty", `${-y * 24}deg`);
  };
  const stop = () => cancelAnimationFrame(spin);
  turnCards();
  fitModels();
  stage.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    stop();
    stopShow();
    drag = { x: event.clientX, y: event.clientY, speed: 0, moved: 0, press: event.target.closest("[data-press]") };
  });
  stage.addEventListener("pointermove", event => {
    if (!drag) {
      if (event.pointerType === "mouse" && !reducedMotion.matches) lean(event);
      return;
    }
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    drag.moved += Math.abs(dx) + Math.abs(dy);
    drag.x = event.clientX;
    drag.y = event.clientY;
    if (drag.moved < 6) return;
    if (!stage.classList.contains("dragging")) {
      stage.setPointerCapture(event.pointerId);
      stage.classList.add("dragging");
      lean();
    }
    drag.speed = dx * .7;
    rotate(drag.speed, -dy * .4);
  });
  const release = event => {
    if (!drag) return;
    const { moved, press, speed: start } = drag;
    drag = null;
    if (moved < 6) {
      stage.classList.remove("dragging");
      if (press && event.type === "pointerup") pressModel(press.closest(".ds-model"), press.dataset.press);
      return;
    }
    let speed = start;
    const coast = () => {
      speed *= .94;
      if (Math.abs(speed) < .2 || reducedMotion.matches) return stage.classList.remove("dragging");
      rotate(speed, 0);
      spin = requestAnimationFrame(coast);
    };
    coast();
  };
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);
  stage.addEventListener("pointerleave", () => { if (!drag) lean(); });
  stage.addEventListener("keydown", event => {
    const turn = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] }[event.key];
    if (!turn) return;
    event.preventDefault();
    stop();
    stage.classList.remove("dragging");
    rotate(...turn);
  });
  const resize = new ResizeObserver(fitModels);
  resize.observe(stage);
  tickWatches();
  const clock = setInterval(tickWatches, 1000);
  const stopMeshes = animateMeshes();
  const entrance = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    entrance.disconnect();
    playShow();
  }, { threshold: .55 });
  entrance.observe(screen.querySelector(".ds-scene"));
  return () => { stop(); stopShow(); entrance.disconnect(); stopMeshes(); resize.disconnect(); clearInterval(clock); clearTimeout(swapTimer); };
}

let swapTimer;

// Parts fly apart, the next product takes their place, and it assembles again.
function swapModel(slot, id) {
  const card = slot.querySelector(".ds-card");
  const finish = () => {
    card.innerHTML = renderModel(id);
    fitModels();
    tickWatches();
  };
  clearTimeout(swapTimer);
  if (reducedMotion.matches) return finish();
  const scatter = () => `${(Math.random() - .5) * 280}px ${(Math.random() - .5) * 240}px ${(Math.random() - .5) * 320}px`;
  const mesh = card.querySelector(".ds-mesh");
  if (mesh) mesh.leaving = true;
  card.querySelectorAll(".p").forEach(node => node.animate(
    [{ translate: "0 0 0", opacity: 1 }, { translate: scatter(), opacity: 0 }],
    { duration: 380, easing: "cubic-bezier(.5,0,.9,.4)", fill: "forwards" }));
  swapTimer = setTimeout(() => {
    finish();
    const next = card.querySelector(".ds-mesh");
    if (next) next.dataset.arrive = "true";
    card.querySelectorAll(".p").forEach(node => node.animate(
      [{ translate: scatter(), opacity: 0 }, { translate: "0 0 0", opacity: 1 }],
      { duration: 620, delay: Math.random() * 140, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
  }, 390);
}

function renderProduct() {
  const [name, price, image, japanese, condition, notes, source] = products[state.productId];
  const purchased = state.purchased.has(state.productId);
  const inCart = state.cart.has(state.productId);
  const point = state.point ?? { x: 50, y: 50 };
  const shots = galleryOf(state.productId);
  const shown = shownPhoto();
  const backLabel = { home: "발견으로 돌아가기", catalog: "전체 카테고리로 돌아가기", search: "검색 결과로 돌아가기", cart: "장바구니로 돌아가기", saved: "찜한 상품으로 돌아가기" };
  return `<section class="shell page product-page">
    <div class="title-row">
      ${backButton("back-to-products", backLabel[state.productSource])}
      <header class="page-heading">
        ${mercariLogo}
        <h1 tabindex="-1">${name}</h1>
        ${japanese ? `<p class="secondary" lang="ja">${japanese}</p>` : ""}
      </header>
    </div>
    <div class="detail-layout">
      <section>
        <div class="product-photo${shots.length > 1 ? " has-gallery" : ""}" data-pinned="${Boolean(state.point)}" data-side="${point.x > 55 ? "left" : "right"}"
             style="--point-x:${point.x}%;--point-y:${point.y}%">
          <div class="photo-frame">
            <button type="button" data-action="point" aria-label="사진에서 문의 위치 선택"
                    aria-describedby="photo-keys">${photo(shown, name)}</button>
            <span class="loupe" aria-hidden="true">${photo(shown, "")}<b>클릭해 문의</b></span>
            ${marker()}
            ${shots.length > 1 ? `<span class="gallery-nav">
              ${action("photo-step", `${icon("prev")}<span class="sr-only">이전 사진</span>`, "gallery-arrow", "-1")}
              <output aria-live="polite">${state.photo + 1} / ${shots.length}</output>
              ${action("photo-step", `${icon("next")}<span class="sr-only">다음 사진</span>`, "gallery-arrow", "1")}
            </span>` : ""}
          </div>
          <div class="ask-card" role="group" aria-label="선택한 부분 문의">
            <span class="ask-crop" aria-hidden="true">${photo(shown, "")}</span>
            <button type="button" class="ask-close" data-action="unpin" aria-label="선택 취소">${icon("close")}</button>
            ${["흠집인가요?", "얼룩인가요?", "더 가까이 볼 수 있나요?"].map((question, index) =>
              `<button type="button" data-action="ask" data-value="${question}" style="--i:${index}">${question}</button>`).join("")}
            <button type="button" class="ask-write" data-action="inquiry" style="--i:3">직접 쓰기</button>
          </div>
        </div>
        ${shots.length > 1 ? `<div class="gallery-strip" role="group" aria-label="상품 사진 고르기">${shots.map((file, index) =>
          `<button type="button" data-action="photo-pick" data-value="${index}" aria-pressed="${index === state.photo}" aria-label="사진 ${index + 1}">${photo(file, "")}</button>`).join("")}</div>` : ""}
        <p id="photo-keys" class="sr-only">Enter로 가운데 지점을 선택하고 방향키로 표시점을 옮길 수 있습니다.</p>
      </section>
      <aside class="panel purchase-panel">
        <p class="eyebrow">상품 가격</p>
        <strong class="large-price">약 ${money(price)}</strong>
        ${renderSave(state.productId, " save-inline")}
        <p class="secondary exchange-note"><span>${referenceListingIds.has(state.productId) ? "참고 매물가" : "원본 가격"} ${originalPrice(price)}</span><span>${rateNote}</span></p>
        ${referenceListingIds.has(state.productId) ? `<p class="secondary listing-note">참고 매물 가격과 판매 여부는 변동될 수 있어요.</p>` : ""}
        ${comparedId() ? `<button type="button" class="compare-teaser" data-action="show-compare">
3D로 비교하기 ↓</button>` : ""}
        <dl class="data-list">
          <div><dt>판매처</dt><dd>${mercariLogo}</dd></div>
          <div><dt>상품 상태</dt><dd>${condition ?? "상태 양호"}</dd></div>
        </dl>
        ${notes ? `<p class="secondary listing-note">${notes.split(/(?<=[.?!]) /).map(sentence => `<span>${sentence}</span>`).join("")}</p>` : ""}
        ${source ? `<a class="listing-source" href="${source}" target="_blank" rel="noopener noreferrer">메루카리 사진 출처 ↗</a>` : ""}
        <div class="payment-breakdown">
          <div><strong>상품 결제 금액</strong><span>${money(price + purchaseFee)}</span></div>
          <p class="secondary amounts"><span>상품가 ${money(price)}</span> <span>+ 구매 수수료 ${money(purchaseFee)}</span></p>
          <div><strong>국제 배송비</strong><span>창고 도착 후 결제</span></div>
          <p class="secondary split-lines"><span>금액은 배송을 구성할 때 알 수 있어요.</span><span>일본 내 배송비는 발생 시 붙어요.</span></p>
        </div>
        <div class="purchase-actions">
          ${purchased ? `<p class="secondary">이미 구매한 상품이에요.</p>${action("delivery-screen", "내 주문 보기", "primary")}` : `
            ${action("purchase-screen", "바로 구매", "primary")}
            ${action(inCart ? "cart-screen" : "add-cart",
              `${cartBagIcon}${inCart ? "장바구니 보기" : "장바구니 담기"}`, "outline purchase-secondary")}
          `}
        </div>
      </aside>
    </div>
    ${renderCompare()}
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
    <div class="title-row">
      ${backButton(fromCart ? "cart-screen" : "product-screen", fromCart ? "장바구니로 돌아가기" : "상품 상세로 돌아가기")}
      ${heading("", "상품 결제", "Buyee가 대신 사서 일본 창고에 보관해요. 국제 배송비는 도착한 뒤 결제해요.")}
    </div>
    <div class="detail-layout">
      <section class="panel"><h2>구매 상품</h2>${renderPurchaseItems(ids)}</section>
      <aside class="panel summary">
        <h2>상품 결제</h2>
        <dl class="data-list costs">
          <div><dt>상품 금액</dt><dd>${money(itemTotal)}</dd></div>
          <div><dt>구매 수수료</dt><dd>${money(fee)}</dd></div>
          <div class="total-row"><dt>상품 결제 금액</dt><dd>${money(itemTotal + fee)}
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
      <p class="secondary">${warehouseSummary(state.warehouse.size)}</p>
      <div class="actions">
        ${action("delivery-screen", "내 주문 보기", "outline")}
        ${action("start-shipping", "배송 구성하기", "primary")}
      </div>
    </div>
  </section>`;
}

function renderInquiry() {
  const [name] = products[state.productId];
  const image = shownPhoto();
  const reviewing = state.screen === "review";
  return `<section class="shell page inquiry-page ${reviewing ? "is-review" : ""}">
    <div class="title-row">
      ${backButton(reviewing ? "inquiry" : "product-screen", reviewing ? "문의 작성으로 돌아가기" : "상품 상세로 돌아가기")}
      ${heading(reviewing ? "전송 전 확인" : "상품 문의", reviewing ? "문의 내용을 확인해 주세요." : "문의 작성", name)}
    </div>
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

// Demo inventory: in an order of several products, the last one is still on its way to the warehouse.
const warehouseWait = (index, count) => count > 1 && index === count - 1 ? 4 : 0;
const warehouseState = wait => wait
  ? `<em class="tile-state">${etaShortDate(deliveryDate(new Date(), wait))} 창고 도착 예정</em>`
  : '<em class="tile-state is-here">창고 도착</em>';
function arrivalWindow(type, items) {
  const preparation = Math.max(0, ...items.map(item => item.wait ?? 0));
  const first = preparation + (type === "together" ? 10 : 4);
  return [first, first + 2];
}
const deliveryLabels = { together: "모아서 받는 상자", separate: "먼저 받는 상자" };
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

function shippingItem(id, index, ids) {
  const [name, price, image] = products[id];
  return { id, name, price, image, wait: warehouseWait(index, ids.length) };
}

function shippingItems() {
  return state.paymentIds.map(shippingItem);
}

function currentPlan(separateIds = state.separate, items = shippingItems().filter(item => state.included.has(item.id))) {
  let together = items.filter(item => !separateIds.has(item.id));
  let separate = items.filter(item => separateIds.has(item.id));
  if (!together.length) [together, separate] = [separate, together];
  // Sample rates based on the contents of each box.
  const sharedRates = [0, 2400, 3050, 3650];
  const sharedFee = sharedRates[together.length] ?? (3650 + (together.length - 3) * 600);
  const earlyFee = separate.length ? 2500 + (separate.length - 1) * 600 : 0;
  const shippingFee = sharedFee + earlyFee;
  return { items, together, separate, shippingFee, boxes: Number(separate.length > 0) + Number(together.length > 0) };
}

// A product in a box. Drag it, or use the button under it, to change boxes.
function renderTile(item, move, fixed) {
  return `<li class="tile-slot">
    <div class="tile${fixed ? " is-fixed" : ""}${item.wait ? " is-coming" : ""}" data-item="${item.id}" data-value="${item.id}">
      ${photo(item.image, "")}<span>${item.name}</span>${warehouseState(item.wait)}
    </div>
    ${move ? `<button type="button" class="tile-move" data-action="move-item" data-value="${item.id}"
      aria-label="${escaped(item.name)} ${move}">${move}</button>` : ""}
  </li>`;
}

function renderParcel(items, type, base, canMove) {
  const move = !canMove ? "" : type === "separate" ? "합치기" : items.length > 1 ? "먼저 받기" : "";
  const wait = Math.max(0, ...items.map(item => item.wait));
  const note = type === "separate" ? "창고에 온 상품만 먼저 출발해요"
    : wait ? `${etaShortDate(deliveryDate(base, wait))} 마지막 상품이 오면 출발해요` : "모두 창고에 있어 바로 출발해요";
  return `<section class="parcel" data-zone="${type}" data-box-items="${items.map(item => item.id).join(" ")}">
    <div class="parcel-head"><h3>${deliveryLabels[type]}</h3></div>
    <p class="parcel-note">${note}</p>
    <ul class="parcel-inside">${items.map(item => renderTile(item, item.wait ? "" : move, !canMove || item.wait > 0)).join("")}</ul>
  </section>`;
}

function renderPacking(plan, base) {
  const canSplit = plan.items.length > 1;
  const ready = plan.items.find(item => !item.wait);
  let trade = "";
  if (canSplit && ready) {
    const early = currentPlan(new Set([ready.id]), plan.items);
    const sooner = arrivalWindow("together", plan.items)[0] - arrivalWindow("separate", early.separate)[0];
    trade = `<em>+${money(early.shippingFee - currentPlan(new Set(), plan.items).shippingFee)}에 ${sooner}일 먼저</em>`;
  }
  const parcels = [
    ...(plan.together.length ? [renderParcel(plan.together, "together", base, canSplit)] : []),
    ...(plan.separate.length ? [renderParcel(plan.separate, "separate", base, canSplit)] : []),
    ...(canSplit && !plan.separate.length ? [`<div class="parcel-new" data-zone="separate"><span aria-hidden="true">${icon("plus")}</span><b>${deliveryLabels.separate}</b>창고에 온 상품을 끌어다 놓기${trade}</div>`] : []),
  ];
  return `<div class="parcels${state.splitting && !plan.separate.length ? " is-waiting" : ""}">${parcels.join("")}</div>`;
}

function renderBoxes(plan, base = plan.requestedAt ?? new Date(), monthOffset) {
  const boxes = plan.separate.length ? [{ items: plan.separate, type: "separate" }] : [];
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
      ${action("calendar-month", `<span aria-hidden="true">${icon("prev")}</span><span class="sr-only">이전 달</span>`, "calendar-arrow", "-1")}
      <strong class="calendar-month" aria-live="polite">${calendarMonthFormat.format(firstOfCalendarMonth(monthOffset))}</strong>
      ${action("calendar-month", `<span aria-hidden="true">${icon("next")}</span><span class="sr-only">다음 달</span>`, "calendar-arrow", "1")}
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
    <div class="total-row"><dt>예상 국제 배송비</dt><dd>
      <span data-shipping-fee-yen="${plan.shippingFee}">${money(plan.shippingFee)}</span>
      <small class="original-amount">${originalPrice(plan.shippingFee)}</small>
    </dd></div>
  </dl>
  <p class="secondary exchange-note">${rateNote}</p>
  ${extra > 0 ? `<p class="difference">모두 함께 받을 때보다 +${money(extra)}</p>` : ""}`;
}

// One progress bar per box, from today to its arrival, on a shared scale.
const etaScale = 16;
const etaShortDate = date => `${date.getMonth() + 1}/${date.getDate()}`;
const etaText = (base, first) => `${etaShortDate(deliveryDate(base, first))}–${etaShortDate(deliveryDate(base, first + 2))}`;

function renderEta(plan, base) {
  const allTogether = arrivalWindow("together", plan.items)[0];
  const boxes = [
    ...(plan.together.length ? [{ key: "together", type: "together", items: plan.together }] : []),
    ...(plan.separate.length ? [{ key: "separate", type: "separate", items: plan.separate }] : []),
  ];
  return `<ul class="eta" aria-label="상자별 도착 예정" data-base="${base.getTime()}">${boxes.map(({ key, type, items }) => {
    const first = arrivalWindow(type, items)[0];
    const sooner = allTogether - first;
    return `<li class="${type}" data-key="${key}" data-first="${first}" style="--first:${first / etaScale}">
      <span class="eta-items" aria-hidden="true">${items.slice(0, 3).map(item => photo(item.image, "")).join("")}${items.length > 3 ? `<b>+${items.length - 3}</b>` : ""}</span>
      <span class="sr-only">${items.map(item => item.name).join(", ")}</span>
      <span class="eta-track" aria-hidden="true"><i class="eta-fill"></i><i class="eta-window"></i></span>
      <strong>${etaText(base, first)}</strong>
      <small>${sooner > 0 ? `${sooner}일 빨라요` : ""}</small>
    </li>`;
  }).join("")}</ul>`;
}

const etaValues = () => new Map([...screen.querySelectorAll(".eta li")].map(row => [row.dataset.key, Number(row.dataset.first)]));

// Bars grow or shrink from where they were, and the dates count along.
function playEta(previous = new Map()) {
  if (reducedMotion.matches) return;
  const list = screen.querySelector(".eta");
  const base = new Date(Number(list?.dataset.base));
  list?.querySelectorAll("li").forEach((row, index) => {
    const to = Number(row.dataset.first);
    const from = previous.get(row.dataset.key) ?? previous.get("together") ?? 0;
    if (from === to) return;
    const label = row.querySelector("strong");
    const start = performance.now() + (previous.size ? 0 : 250 + index * 90);
    function frame(now) {
      if (!row.isConnected) return;
      const t = Math.max(0, Math.min(1, (now - start) / 800));
      const day = from + (to - from) * (1 - (1 - t) ** 3);
      row.style.setProperty("--first", day / etaScale);
      label.textContent = etaText(base, Math.round(day));
      if (t < 1) requestAnimationFrame(frame);
    }
    frame(performance.now());
  });
}

function renderShipping({ monthOffset } = {}) {
  const plan = currentPlan();
  const base = new Date();
  const canSplit = plan.items.length > 1;
  const isSplit = state.splitting || plan.separate.length > 0;
  const extra = plan.shippingFee - currentPlan(new Set()).shippingFee;
  const calendarOpen = screen.querySelector(".pack-calendar")?.open;
  const mode = (value, label, selected) =>
    `<button type="button" data-action="priority" data-value="${value}" aria-pressed="${selected}">${label}</button>`;
  return `<section class="shell page shipping-page">
    <div class="title-row">
      ${backButton("delivery-screen", "내 주문으로 돌아가기")}
      ${heading("", "배송 구성", canSplit ? "다 모아 받으면 가장 저렴해요. 급한 상품이 먼저 도착했다면 따로 보내세요." : "")}
    </div>
    <section class="pack" aria-labelledby="shipping-selection-title">
      <h2 id="shipping-selection-title" class="sr-only" tabindex="-1">상자 구성</h2>
      ${canSplit ? `<div class="pack-tools">
        <div class="pack-mode" role="group" aria-label="받는 방법">${mode("together", "모아서 받기", !isSplit)}${mode("split", "먼저 받기", isSplit)}</div>
        ${state.previousConfig ? '<button type="button" class="pack-undo" data-action="undo-shipping">↺ 되돌리기</button>' : ""}
      </div>` : ""}
      ${renderPacking(plan, base)}
    </section>
    <details class="pack-calendar" ${calendarOpen ? "open" : ""}>
      <summary>달력으로 보기</summary>
      ${renderBoxes(plan, base, monthOffset)}
    </details>
    <div class="pack-bar">
      ${renderEta(plan, base)}
      <dl>
        <div><dt>상자</dt><dd>${plan.boxes}개</dd></div>
        <div><dt>국제 배송비</dt><dd><span data-shipping-fee-yen="${plan.shippingFee}">${money(plan.shippingFee)}</span>${extra > 0 ? `<small>+${money(extra)}</small>` : ""}</dd></div>
      </dl>
      <button type="button" data-action="checkout" class="primary">결제하러 가기</button>
    </div>
    <p class="pack-note">${rateNote}<br>일본 내 배송비, 세금, 옵션 비용은 발생 시 별도입니다.</p>
    <p id="shipping-status" class="sr-only" role="status"></p>
  </section>`;
}

// Shows the drag once: a copy of the first product travels to the empty box.
let coaching = null;
function coachDrag() {
  coaching?.abort();
  if (reducedMotion.matches || state.separate.size) return;
  const stop = coaching = new AbortController();
  let coach = null;
  const timer = setTimeout(() => {
    const image = screen.querySelector(".pack .tile:not(.is-fixed) img");
    const zone = screen.querySelector(".parcel-new");
    if (!image || !zone) return stop.abort();
    const from = image.getBoundingClientRect(), to = zone.getBoundingClientRect();
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = Math.min(to.top + to.height / 2, innerHeight - 140) - (from.top + from.height / 2);
    coach = document.createElement("div");
    coach.className = "drag-coach";
    coach.setAttribute("aria-hidden", "true");
    coach.style.cssText = `left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px`;
    coach.innerHTML = `<img src="${image.src}" alt=""><svg viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.5L10 19z"/></svg>`;
    document.body.append(coach);
    const travel = coach.animate([
      { offset: 0, translate: "0 0", scale: "1", opacity: 0 },
      { offset: .15, translate: "0 0", scale: "1", opacity: .95 },
      { offset: .28, translate: "0 -10px", scale: "1.08", opacity: .95 },
      { offset: .75, translate: `${dx}px ${dy}px`, scale: "1.04", opacity: .95 },
      { offset: .88, translate: `${dx}px ${dy}px`, scale: ".9", opacity: .7 },
      { offset: 1, translate: `${dx}px ${dy}px`, scale: ".9", opacity: 0 },
    ], { duration: 1900, iterations: 2, easing: "cubic-bezier(.5,0,.2,1)", fill: "both" });
    travel.finished.then(() => stop.abort(), () => {});
  }, 900);
  stop.signal.addEventListener("abort", () => { clearTimeout(timer); coach?.remove(); });
  for (const type of ["pointerdown", "keydown", "wheel", "resize"]) {
    addEventListener(type, () => stop.abort(), { capture: true, signal: stop.signal });
  }
}

function renderCheckout() {
  const plan = currentPlan();
  return `<section class="shell page checkout-page">
    <div class="title-row">
      ${backButton("shipping-screen", "배송 구성 수정")}
      ${heading("", "배송비 결제")}
    </div>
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
        <p class="secondary">일본 내 배송비, 세금, 옵션 비용은 발생 시 별도입니다.</p>
        ${action("complete", "배송비 결제하고 신청", "primary full")}
      </aside>
    </div>
  </section>`;
}

function renderComplete(isInquiry) {
  return `<section class="complete-page">
    <div class="panel complete-card">
      ${mascot("complete", "complete-mascot")}
      <h1 tabindex="-1">${isInquiry ? "문의 완료" : "배송 신청 완료"}</h1>
      <p class="secondary">${isInquiry ? `${products[state.productId][0]} 문의를 접수했어요.` : "도착 예정일과 진행 상황은 내 주문에서 확인해요."}</p>
      <div class="actions">
        ${isInquiry ? action("product-screen", "상품 보기", "outline") : action("home-screen", "더 둘러보기", "outline")}
        ${action(isInquiry ? "back-to-products" : "delivery-screen", isInquiry ? "다른 상품 보기" : "내 주문 보기", "primary")}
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

const themeToggle = document.querySelector(".theme-toggle");
function setSiteTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute("aria-label", dark ? "라이트 모드 켜기" : "다크 모드 켜기");
}
let savedTheme;
try { savedTheme = localStorage.getItem("buyee-theme"); } catch (_) {}
setSiteTheme(savedTheme === "dark");
themeToggle.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  setSiteTheme(dark);
  try { localStorage.setItem("buyee-theme", dark ? "dark" : "light"); } catch (_) {}
});

const topbar = document.querySelector(".topbar");
const navTabs = document.querySelector(".nav-tabs");
const navPill = navTabs.querySelector(".nav-pill");

// The pill follows the pointer or keyboard focus, then returns to the open menu or the current page.
function movePill(target = navTabs.querySelector(document.querySelector("#category-menu:popover-open")
  ? "[popovertarget=category-menu]" : "[aria-current]")) {
  navTabs.querySelectorAll("button").forEach(button => button.classList.toggle("is-pilled", button === target));
  navPill.style.opacity = target ? "1" : "0";
  if (!target) return;
  navPill.style.width = `${target.offsetWidth}px`;
  navPill.style.height = `${target.offsetHeight}px`;
  navPill.style.translate = `${target.offsetLeft}px ${target.offsetTop}px`;
  requestAnimationFrame(() => navPill.classList.add("is-ready"));
}
for (const eventName of ["pointerover", "focusin"]) {
  navTabs.addEventListener(eventName, event => {
    const button = event.target.closest("button");
    if (button) movePill(button);
  });
}
navTabs.addEventListener("pointerleave", () => movePill());
navTabs.addEventListener("focusout", event => {
  if (!navTabs.contains(event.relatedTarget)) movePill();
});
new ResizeObserver(() => movePill()).observe(navTabs);

const scrollTopButton = document.querySelector(".scroll-top");
function updateScrollTopButton() {
  const scrollable = document.documentElement.scrollHeight - innerHeight;
  scrollTopButton.classList.toggle("is-visible", scrollable > 0 && scrollY >= scrollable / 2);
}
addEventListener("scroll", () => {
  topbar.classList.toggle("is-scrolled", scrollY > 8);
  updateScrollTopButton();
}, { passive: true });
addEventListener("resize", updateScrollTopButton);
scrollTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
});

// How far into the journey each screen is, so pages move the way the user does.
const depth = {
  home: 0, catalog: 1, search: 1, saved: 1, cart: 1, delivery: 1, guide: 1, login: 1,
  product: 2, inquiry: 3, review: 4, sent: 5, purchase: 3, purchased: 4, shipping: 5, checkout: 6, complete: 7,
};
const journey = { purchase: "상품 결제", purchased: "창고 보관", shipping: "배송 구성", checkout: "배송비 결제", complete: "신청 완료" };
let lastStep = 0;

function showJourney(changed) {
  const names = Object.keys(journey);
  const step = names.indexOf(state.screen);
  if (step < 0) { lastStep = 0; return; }
  const share = index => index / (names.length - 1);
  screen.insertAdjacentHTML("afterbegin", `<ol class="journey shell" aria-label="주문 단계">
    <li class="journey-line" aria-hidden="true"><i style="scale:${share(step)} 1"></i></li>
    ${names.map((name, index) => `<li class="${index < step ? "is-done" : ""}" ${index === step ? 'aria-current="step"' : ""}><i>${icon(journeyIcons[index])}</i>${journey[name]}</li>`).join("")}
    <li class="journey-runner" aria-hidden="true" style="--at:${step}"><span>${icon(journeyIcons[step])}</span></li>
  </ol>`);
  if (changed && !reducedMotion.matches) {
    const timing = { duration: 760, delay: 200, easing: "cubic-bezier(.45,0,.2,1)", fill: "backwards" };
    screen.querySelector(".journey-line i").animate([{ scale: `${share(lastStep)} 1` }, { scale: `${share(step)} 1` }], timing);
    // The marker hops from the last stop to this one and lands with a ring.
    const runner = screen.querySelector(".journey-runner");
    const marker = runner.firstElementChild;
    runner.animate([{ left: `calc(${10 + lastStep * 20}% - var(--half))` }, { left: `calc(${10 + step * 20}% - var(--half))` }], timing);
    marker.animate([{ translate: "0 0", scale: "1" }, { translate: "0 -22px", scale: "1.12", rotate: `${Math.sign(step - lastStep) * 14}deg`, offset: .45 },
      { translate: "0 0", scale: "1.15 .85", rotate: "0deg", offset: .84 }, { translate: "0 0", scale: "1" }], { ...timing, easing: "ease-in-out" })
      .finished.then(() => { if (marker.isConnected) burst(marker, { color: "#ff920d", dots: 6 }); }, () => {});
  }
  lastStep = step;
}

// A photo travels only when the next screen is plainly about that same product.
const flowImages = () => [...screen.querySelectorAll("img")].filter(image =>
  !image.matches(".mascot, .home-icon") && !image.closest(".loupe, .ask-card, .photo-prev, .compare, .category-image"));

function snapshotPhotos() {
  const photos = new Map();
  for (const image of flowImages()) {
    const rect = (image.closest(".product-image") ?? image).getBoundingClientRect();
    const visible = rect.width > 24 && rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth;
    const src = image.getAttribute("src");
    if (visible && !photos.has(src)) {
      photos.set(src, { rect, radius: getComputedStyle(image.closest(".photo-frame, .product-image") ?? image).borderRadius });
    }
  }
  return photos;
}

function flyPhotos(photos) {
  let flights = 0;
  for (const image of flowImages()) {
    const source = photos.get(image.getAttribute("src"));
    if (!source || flights >= 4) continue;
    photos.delete(image.getAttribute("src"));
    flights++;
    image.style.visibility = "hidden";
    image.decode().catch(() => {}).then(() => {
      const target = image.getBoundingClientRect();
      if (!image.isConnected || !target.width) { image.style.visibility = ""; return; }
      const flight = image.cloneNode();
      flight.className = "flow-flight";
      flight.alt = "";
      flight.style.visibility = "";
      // Crop the copy exactly like the photo it lands on, so nothing changes on arrival.
      const look = getComputedStyle(image);
      flight.style.objectViewBox = look.objectViewBox;
      document.body.append(flight);
      const frame = (rect, borderRadius) => ({ left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px`, borderRadius });
      const radius = getComputedStyle(image.closest(".photo-frame, .product-image") ?? image).borderRadius;
      // The shadow settles with the movement instead of switching off at the end.
      flight.animate([
        { ...frame(source.rect, source.radius), boxShadow: "0 18px 40px #0000002b" },
        { ...frame(target, radius), boxShadow: "0 0 0 #00000000" },
      ], { duration: 460, easing: "cubic-bezier(.45,0,.2,1)", fill: "forwards" })
        .finished.catch(() => {}).then(() => {
          image.style.visibility = "";
          requestAnimationFrame(() => requestAnimationFrame(() => flight.remove()));
        });
    });
  }
  return flights;
}

const photoSteps = ["cart>purchase", "delivery>shipping", "shipping>checkout", "checkout>shipping"];

function keepCarried(from, photos) {
  if (photoSteps.includes(`${from}>${state.screen}`)) return;
  // Opening a product carries just the photo that was chosen.
  const opening = state.screen === "product" && ["home", "search", "saved", "cart"].includes(from);
  const chosen = opening && screen.querySelector('.product-photo [data-action="point"] img')?.getAttribute("src");
  for (const src of photos.keys()) {
    if (src !== chosen) photos.delete(src);
  }
}

function enterScreen(from, photos) {
  if (!photos) return;
  keepCarried(from, photos);
  const direction = Math.sign(depth[state.screen] - depth[from]);
  // A page carrying photos only fades, so the landing spot does not move.
  const start = flyPhotos(photos) ? { opacity: 0 } : { opacity: 0, translate: direction ? `${direction * 36}px 0` : "0 10px" };
  screen.animate([start, { opacity: 1, translate: "0 0" }], { duration: 340, easing: "cubic-bezier(.16,1,.3,1)" });
}

let lastView = null;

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
  document.querySelector('#more-menu [data-action="guide-screen"]').toggleAttribute("aria-current", state.screen === "guide");
  document.querySelectorAll(".topbar nav [data-action]").forEach(button => {
    const { action: name, value, nav } = button.dataset;
    const active = (nav ?? name) === navActions[navView] ||
      (navView === "search" && (state.listingView === "new"
        ? name === "browse-listings" && value === "new"
        : nav === "catalog-screen"));
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  const changed = state.screen !== lastView;
  const photos = changed && lastView && !reducedMotion.matches ? snapshotPhotos() : null;
  disposeSlider?.();
  disposeSlider = null;
  disposeCompare?.();
  disposeCompare = null;
  screen.innerHTML = views[state.screen](update);
  if (state.screen === "home") disposeSlider = mountSlider(screen.querySelector(".momentum-hero"));
  const popular = screen.querySelector(".popular-categories");
  if (popular) {
    new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      popular.classList.add("is-seen");
      observer.disconnect();
    }, { threshold: .4 }).observe(popular);
  }
  if (state.screen === "product") disposeCompare = mountCompare();
  movePill();
  showJourney(changed);
  updateNoticeCount();
  playOrder();
  updateScrollTopButton();
  if (focusTitle) {
    window.scrollTo(0, 0);
    (screen.querySelector("h1") ?? screen).focus({ preventScroll: true });
  } else if (restore) {
    screen.querySelector(restore)?.focus({ preventScroll: true });
  }
  // Measured after scrolling, so photos land where they will stay.
  if (changed) {
    enterScreen(lastView, photos);
    lastView = state.screen;
  }
}

function show(next) {
  // Leaving the sign-in page drops whatever was waiting on it.
  if (next !== "login") state.afterLogin = null;
  state.screen = next;
  coaching?.abort();
  render({ focusTitle: true });
  if (next === "shipping") {
    playEta();
    coachDrag();
  }
}

function updateCartCount() {
  const badge = document.querySelector("#cart-count");
  const changed = badge.textContent !== "" && badge.textContent !== String(state.cart.size);
  badge.hidden = !state.cart.size;
  badge.textContent = state.cart.size;
  if (changed && !reducedMotion.matches) badge.animate([{ scale: "1" }, { scale: "1.2" }, { scale: "1" }], { duration: 240, easing: "ease-out" });
  return badge;
}

function photoPoint(event, button) {
  const rect = button.getBoundingClientRect();
  const clamp = offset => Math.max(0, Math.min(100, Math.round(offset * 100)));
  return { x: clamp((event.clientX - rect.left) / rect.width), y: clamp((event.clientY - rect.top) / rect.height) };
}

// Moves only the pin and its bubble, so the photo and the rest of the page stay still.
function placePoint(point, button) {
  const frame = button.parentElement;
  const card = frame.parentElement;
  state.point = point;
  card.dataset.pinned = "true";
  card.style.setProperty("--point-x", `${point.x}%`);
  card.style.setProperty("--point-y", `${point.y}%`);
  const pin = frame.querySelector(".marker");
  if (pin) Object.assign(pin.style, { left: `${point.x}%`, top: `${point.y}%` });
  else frame.insertAdjacentHTML("beforeend", marker());
  // Keep the card on the side of the pin that has room.
  const wrap = frame.parentElement;
  if (point.x > 62) wrap.dataset.side = "left";
  else if (point.x < 48) wrap.dataset.side = "right";
}

function setPoint(event, button) {
  showLoupe(button.parentElement, null);
  placePoint(event.detail ? photoPoint(event, button) : { x: 50, y: 50 }, button);
  if (reducedMotion.matches) return;
  const pin = button.parentElement.querySelector(".marker");
  pin.classList.remove("pin-placed");
  void pin.offsetWidth;
  pin.classList.add("pin-placed");
  button.parentElement.parentElement.querySelector(".ask-card").animate(
    [{ opacity: 0, scale: .92, translate: "0 10px" }, { opacity: 1, scale: 1, translate: "0 0" }],
    { duration: 320, easing: "cubic-bezier(.16,1,.3,1)" });
}

// Swaps the large photo in place; the new one slides in from the side you moved toward.
function showPhoto(next) {
  const card = screen.querySelector(".product-photo");
  const shots = galleryOf(state.productId);
  const index = (next + shots.length) % shots.length;
  if (!card || index === state.photo) return;
  const direction = next > state.photo ? 1 : -1;
  const previous = shots[state.photo];
  state.photo = index;
  // A pin belongs to one photo.
  state.point = null;
  card.dataset.pinned = "false";
  card.querySelector(".marker")?.remove();
  card.querySelectorAll('[data-action="point"] img, .loupe img, .ask-crop img').forEach(image => {
    image.src = `./assets/${shots[index]}`;
  });
  card.querySelector("output").textContent = `${index + 1} / ${shots.length}`;
  screen.querySelectorAll('[data-action="photo-pick"]').forEach((thumb, at) => thumb.setAttribute("aria-pressed", String(at === index)));
  if (reducedMotion.matches) return;
  // The new photo wipes across the old one, from the side you moved toward.
  const frame = card.querySelector(".photo-frame");
  frame.querySelector(".photo-prev")?.remove();
  const under = document.createElement("span");
  under.className = "photo-prev";
  under.setAttribute("aria-hidden", "true");
  under.innerHTML = photo(previous, "");
  frame.prepend(under);
  card.querySelector('[data-action="point"] img').animate([
    { clipPath: direction > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)", scale: "1.12" },
    { clipPath: "inset(0 0 0 0)", scale: "1" },
  ], { duration: 520, easing: "cubic-bezier(.6,0,.2,1)" }).finished.catch(() => {}).then(() => under.remove());
}

// Resting the mouse on a thumbnail is enough to see it large. A placed pin is left alone.
screen.addEventListener("pointerover", event => {
  const thumb = event.target.closest('[data-action="photo-pick"]');
  if (thumb && event.pointerType === "mouse" && !state.point) showPhoto(Number(thumb.dataset.value));
});

// A sideways swipe on the photo turns it; a tap still places a pin.
let swipeFrom = null;
screen.addEventListener("pointerdown", event => {
  swipeFrom = event.pointerType !== "mouse" && event.target.closest(".has-gallery .photo-frame") && !event.target.closest(".marker, .gallery-nav")
    ? { x: event.clientX, y: event.clientY } : null;
});
screen.addEventListener("pointerup", event => {
  if (!swipeFrom) return;
  const dx = event.clientX - swipeFrom.x, dy = event.clientY - swipeFrom.y;
  swipeFrom = null;
  if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
  swallowClick = true;
  setTimeout(() => { swallowClick = false; });
  showPhoto(state.photo + (dx < 0 ? 1 : -1));
});

// The loupe magnifies whatever is under the mouse before and between pins.
function showLoupe(frame, point) {
  const loupe = frame.querySelector(".loupe");
  loupe.classList.toggle("is-on", Boolean(point));
  if (!point) return;
  loupe.style.setProperty("--loupe-x", `${point.x}%`);
  loupe.style.setProperty("--loupe-y", `${point.y}%`);
  loupe.style.setProperty("--frame-w", `${frame.clientWidth}px`);
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
// Drawn icons sit exactly in the middle of a round button; text characters do not.
const iconPaths = {
  close: "M7 7l10 10M17 7L7 17", prev: "M14.5 6l-6 6 6 6", next: "M9.5 6l6 6-6 6",
  back: "M19 12H5M11 6l-6 6 6 6", forward: "M5 12h14M13 6l6 6-6 6", plus: "M12 5v14M5 12h14",
  pause: "M9 6v12M15 6v12", play: "M8 5.5l11 6.5-11 6.5z", check: "M5 12.5l4.5 4.5L19 7.5",
  box: "M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8", plane: "M3 11l18-7-7 17-3-7zM11 14l10-10",
  home: "M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-5h4v5",
  card: "M3 6h18v12H3zM3 10h18M7 14.5h4",
};
const journeyIcons = ["card", "home", "box", "card", "check"];
const orderIcons = ["check", "box", "plane", "home"];
const icon = name => `<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="${iconPaths[name]}"/></svg>`;

const cartFlights = new Map();

// A thin ring (and optional dots) spreading from a point.
function burst(element, { color = "#161616", dots = 0 } = {}) {
  if (!element || reducedMotion.matches) return;
  const rect = element.getBoundingClientRect();
  const layer = document.createElement("span");
  layer.className = "burst";
  layer.style.cssText = `left:${rect.left + rect.width / 2}px;top:${rect.top + rect.height / 2}px;color:${color}`;
  layer.innerHTML = "<b></b>" + "<i></i>".repeat(dots);
  document.body.append(layer);
  layer.querySelector("b").animate([{ scale: ".3", opacity: .9 }, { scale: "1.5", opacity: 0 }],
    { duration: 520, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" });
  layer.querySelectorAll("i").forEach((dot, index) => {
    const angle = index / dots * Math.PI * 2 - Math.PI / 2;
    const at = distance => `${Math.cos(angle) * distance}px ${Math.sin(angle) * distance}px`;
    dot.animate([{ translate: at(10), scale: "1", opacity: 1 }, { translate: at(index % 2 ? 24 : 31), scale: "0", opacity: .6 }],
      { duration: 560, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" });
  });
  setTimeout(() => layer.remove(), 650);
}

// The photo lifts, rounds into a bead and glides into the cart.
function flyToCart(button, id, image) {
  const target = document.querySelector('.topbar .utility-nav [data-action="cart-screen"] .cart-bag-icon');
  if (!image || !target || reducedMotion.matches) return;

  cartFlights.get(id)?.cancel();
  const from = image.getBoundingClientRect();
  const end = target.getBoundingClientRect();
  // A large photo is picked up from its visible middle.
  const size = Math.min(from.width, from.height, 150);
  const x = from.left + from.width / 2;
  const y = Math.max(size, Math.min(innerHeight - size, from.top + from.height / 2));
  const endX = end.left + end.width / 2, endY = end.top + end.height / 2;
  const bend = { x: x + (endX - x) * .15, y: Math.min(y, endY) - 70 };
  const bead = image.cloneNode();
  bead.className = "cart-flight";
  bead.alt = "";
  document.body.append(bead);

  const frame = (centerX, centerY, width, radius, offset, opacity = 1) => ({
    offset, opacity, borderRadius: radius, width: `${width}px`, height: `${width}px`,
    translate: `${centerX - width / 2}px ${centerY - width / 2}px`,
  });
  const frames = [frame(x, y, size, "16px", 0, 0), frame(x, y - 14, size * .82, "26px", .2)];
  for (let step = 1; step <= 24; step++) {
    const t = step / 24;
    const eased = t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
    const point = (a, b, c) => (1 - eased) ** 2 * a + 2 * (1 - eased) * eased * b + eased ** 2 * c;
    const width = size * .82 + (16 - size * .82) * eased;
    frames.push(frame(point(x, bend.x, endX), point(y - 14, bend.y, endY), width, "50%", .2 + t * .8, step === 24 ? 0 : 1));
  }
  const flight = bead.animate(frames, { duration: 880, easing: "linear", fill: "both" });
  cartFlights.set(id, flight);
  flight.finished.then(() => {
    if (!state.cart.has(id)) return;
    target.animate([{ translate: "0 0" }, { translate: "0 4px", scale: ".86" }, { translate: "0 -2px", scale: "1.12" }, { translate: "0 0", scale: "1" }],
      { duration: 420, easing: "ease-out" });
    burst(target);
  }, () => {}).finally(() => {
    bead.remove();
    if (cartFlights.get(id) === flight) cartFlights.delete(id);
  });
}
const settle = "cubic-bezier(.16,1,.3,1)";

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
  const cards = layoutPositions(".pack .tile", "item");
  const ranges = layoutPositions("[data-range]", "range");
  const arrivals = etaValues();
  const oldFee = Number(screen.querySelector("[data-shipping-fee-yen]")?.dataset.shippingFeeYen ?? 0);
  const calendar = screen.querySelector(".delivery-calendar");
  const plan = currentPlan();
  let monthOffset = calendar && !showEarliest ? Number(calendar.dataset.month) : undefined;
  if (monthOffset !== undefined && plan.items.length) {
    const base = new Date();
    const monthOf = day => {
      const date = deliveryDate(base, day);
      return (date.getFullYear() - base.getFullYear()) * 12 + date.getMonth() - base.getMonth();
    };
    const windows = plan.separate.length ? [arrivalWindow("separate", plan.separate)] : [];
    if (plan.together.length) windows.push(arrivalWindow("together", plan.together));
    if (!windows.some(([first, last]) => monthOffset >= monthOf(first) && monthOffset <= monthOf(last))) {
      monthOffset = undefined;
    }
  }
  saveOrders();
  render({ monthOffset });
  playEta(arrivals);
  (screen.querySelector(restore) ?? screen.querySelector("#shipping-selection-title"))?.focus({ preventScroll: true });
  if (!reducedMotion.matches) {
    const reveal = [{ opacity: .45, translate: "0 7px" }, { opacity: 1, translate: "0 0" }];
    screen.querySelectorAll(".pack .tile").forEach((node, index) => {
      const from = cards.get(node.dataset.item);
      if (from) glide(node, from);
      else node.animate([{ opacity: 0, translate: "0 -40px" }, { opacity: 1, translate: "0 0" }],
        { duration: 420, delay: Math.min(index, 6) * 40, easing: "cubic-bezier(.2,1.5,.4,1)", fill: "backwards" });
    });
    screen.querySelectorAll("[data-range]").forEach(node => {
      glide(node, ranges.get(node.dataset.range) ?? ranges.values().next().value);
    });
    screen.querySelectorAll(".pack-bar dd, .calendar-days, .box-list li").forEach((node, i) =>
      node.animate(reveal, { duration: 280, delay: Math.min(i, 6) * 30, fill: "backwards", easing: "ease-out" }));
    const feeNode = screen.querySelector("[data-shipping-fee-yen]");
    if (feeNode) countFee(feeNode, oldFee, plan.shippingFee);
  }
  document.querySelector("#shipping-status").textContent = `상품 ${plan.items.length}개, ${plan.boxes}상자, 예상 국제 배송비 ${money(plan.shippingFee)}`;
}

function rememberShipping() {
  state.previousConfig = { included: new Set(state.included), separate: new Set(state.separate) };
}

// Moving the last item out would only rename the box, so say so instead.
function refuseLastItem() {
  const box = screen.querySelector('.parcel[data-zone="together"]');
  const title = box?.querySelector("h3");
  if (!title) return;
  title.textContent = "한 개는 남겨 주세요";
  setTimeout(() => { if (title.isConnected) title.textContent = deliveryLabels.together; }, 1600);
  if (!reducedMotion.matches) box.animate([{ translate: "0" }, { translate: "-8px" }, { translate: "6px" }, { translate: "-3px" }, { translate: "0" }], { duration: 360 });
}

function moveItem(id, intoSeparate) {
  if (!state.included.has(id) || state.included.size < 2) return;
  if (state.separate.has(id) === intoSeparate) return;
  if (intoSeparate && currentPlan().items.find(item => item.id === id)?.wait) return;
  if (intoSeparate && state.separate.size + 1 >= state.included.size) return refuseLastItem();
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

function mixedNewListings() {
  const pinned = ["sanrioUsahana", "gunplaMg", "mexicoSlipOn"]
    .filter(id => Object.hasOwn(extraListings, id));
  const excluded = new Set([...pinned, "penPlatinum", "audioMd", "sanrioPompompurin"]);
  const categories = new Map();
  for (const id of Object.keys(extraListings).reverse()) {
    if (excluded.has(id)) continue;
    const category = categoryOf(id)?.id ?? "other";
    if (!categories.has(category)) categories.set(category, []);
    categories.get(category).push(id);
  }
  const mixed = [...pinned];
  for (let index = 0; mixed.length < 20; index++) {
    const row = [...categories.values()].map(items => items[index]).filter(Boolean);
    if (!row.length) break;
    mixed.push(...row.slice(0, 20 - mixed.length));
  }
  return mixed;
}

function setSearchResults({ query = "", ids, category = null, meaning = "all", listingView = null, mangaEdition = "all" }) {
  state.query = query;
  state.submittedQuery = query;
  state.matches = ids;
  state.category = category;
  state.meaning = meaning;
  state.listingView = listingView;
  state.mangaEdition = mangaEdition;
  state.sort = "recommended";
  show("search");
  const result = screen.querySelector(".meaning-panel, .results, .empty-search");
  result?.classList.add("is-opening");
  if (result) (result.querySelector("#results-title, .meaning-pick") ?? screen).focus({ preventScroll: true });
}

function browseCategory(category, query = category.label, meaning = "all") {
  setSearchResults({ query, ids: category.types.flatMap(type => type.ids), category: category.id, meaning });
}

function searchProducts(value) {
  const term = String(value).trim();
  if (term) saveSearches([term, ...recentSearches().filter(old => old !== term)]);
  const query = value.trim();
  if (!query) return;
  const key = normalizeQuery(query);
  if (!key) {
    setSearchResults({ query, ids: [] });
    return;
  }
  if (/^(특장판|特装版)$/.test(key)) {
    const manga = categoryById.get("manga");
    setSearchResults({ query, ids: manga.types.flatMap(type => type.ids), category: manga.id, mangaEdition: "special" });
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
    type: item.types.findIndex(type => exact([type.label, type.japanese, ...(type.aliases ?? [])])),
  }));
  const typeMatches = candidates.filter(candidate => candidate.type >= 0);
  if (typeMatches.length === 1) {
    const [{ item, type }] = typeMatches;
    browseCategory(item, query, String(type));
    return;
  }

  const ids = candidates.flatMap(({ item, scope }) => item.types.flatMap(type => type.ids.filter(id => {
    const [name, , , japanese, condition] = products[id];
    const terms = [...scope, ...[name, japanese, condition, type.label, type.japanese, ...(type.aliases ?? [])]
      .filter(Boolean).map(normalizeQuery)];
    return terms.some(term => term.includes(key)) || tokens.every(token => terms.some(term => term.includes(token)));
  })));
  setSearchResults({ query, ids });
}

function beginPurchase(ids, source) {
  if (!state.signedIn) {
    state.afterLogin = { ids, source };
    show("login");
    return;
  }
  state.firstPaymentIds = ids.filter(id => !state.purchased.has(id));
  if (!state.firstPaymentIds.length) return;
  state.firstPaymentSource = source;
  show("purchase");
}

function beginShipping() {
  if (!state.warehouse.size) return;
  state.paymentIds = [...state.warehouse];
  state.included = new Set(state.paymentIds);
  // Every visit starts as one box; only the user splits it.
  state.separate.clear();
  state.splitting = false;
  state.previousConfig = null;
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
    <details open><summary>상품의 특정 부분을 어떻게 문의하나요?</summary><p>상품 상세 사진에서 궁금한 부분을 누르면 그 위치가 표시된 문의 화면이 열려요.</p></details>
    <details><summary>상품을 나눠서 받을 수 있나요?</summary><p>내 주문에서 배송 구성을 열고 ‘먼저 받기’를 선택하세요. 상자별 예상 도착일과 배송비를 확인할 수 있어요.</p></details>
    <details><summary>신청한 배송은 어디에서 볼 수 있나요?</summary><p>상단의 ‘내 주문’에서 신청한 배송을 확인할 수 있어요.</p></details>`],
  notices: ["공지사항", `
    <article><h3>예상 도착일 표시 변경</h3><p>배송 예상 결과에서 상자별 도착 날짜 범위를 타임라인으로 확인할 수 있습니다.</p></article>
    <article><h3>고객센터 메뉴 추가</h3><p>자주 묻는 질문, 공지사항, 1:1 문의를 고객센터에서 확인할 수 있습니다.</p></article>`],
  privacy: ["개인정보처리방침", `<p>최근 본 상품, 장바구니와 주문 내역은 이 브라우저에 저장됩니다. 고객센터 입력 내용은 서버에 전송되지 않습니다. 최근 본 상품 목록은 브라우저의 사이트 데이터를 삭제하면 지울 수 있습니다.</p>`],
  terms: ["이용약관", `<p>상품 금액과 국제 배송비는 결제 단계에서 각각 확인할 수 있습니다. 배송 신청 전에 상자 구성과 예상 도착일을 확인해 주세요.</p>`],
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
    screen.querySelector(".large-search input")?.focus();
  },
  "guide-screen": () => show("guide"),
  "catalog-screen": () => { state.query = ""; show("catalog"); },
  "footer-dialog": (_, button) => openFooterDialog(button.dataset.value),
  "login-screen": () => {
    const fromOrders = state.screen === "delivery";
    show("login");
    if (fromOrders) state.afterLogin = "delivery";
  },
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
      control.setAttribute("aria-label", products[id][0] + (adding ? " 장바구니에서 빼기" : " 담기"));
      control.querySelector(".cart-label").textContent = adding ? "담음" : "담기";
    });
    updateCartCount();
    if (adding) flyToCart(button, id, button.closest(".product-card").querySelector(".product-image img"));
  },
  "toggle-login": () => {
    saveOrders();
    state.signedIn = false;
    clearAccountOrders();
    saveSession();
    state.account = null;
    state.authMode = "login";
    render({ focusTitle: true });
  },
  "auth-mode": (_, button) => setAuthMode(button.dataset.value),
  "auth-peek": (_, button) => {
    const input = button.previousElementSibling;
    const reveal = input.type === "password";
    input.type = reveal ? "text" : "password";
    button.setAttribute("aria-pressed", String(reveal));
    button.textContent = reveal ? "숨기기" : "보기";
  },
  "add-cart": (_, button) => {
    const id = state.productId;
    if (state.purchased.has(id) || state.cart.has(id)) return;
    state.cart.add(id);
    saveOrders();
    flyToCart(button, id, screen.querySelector('.product-photo [data-action="point"] img'));
    render({ restore: '.purchase-panel [data-action="cart-screen"]' });
    screen.querySelector('.purchase-panel [data-action="cart-screen"]').classList.add("cart-added");
  },
  "remove-cart": (_, button) => {
    const id = button.dataset.value;
    const row = button.closest(".cart-item");
    const remove = () => {
      cartFlights.get(id)?.cancel();
      state.cart.delete(id);
      state.cartExcluded.delete(id);
      saveOrders();
      render({ restore: state.cart.size ? '[data-action="remove-cart"]' : '[data-action="home-screen"]' });
    };
    if (!row || reducedMotion.matches) return remove();
    button.disabled = true;
    row.animate([{ opacity: 1, translate: "0 0" }, { opacity: 0, translate: "-48px 0" }],
      { duration: 220, easing: "ease-in", fill: "forwards" }).finished.then(remove);
  },
  "select-cart": (_, button) => {
    const id = button.dataset.value;
    const total = () => selectedCartIds().reduce((sum, item) => sum + products[item][1] + purchaseFee, 0);
    const before = total();
    if (state.cartExcluded.has(id)) state.cartExcluded.delete(id);
    else state.cartExcluded.add(id);
    saveOrders();
    render({ restore: `[data-action="select-cart"][data-value="${id}"]` });
    const node = screen.querySelector(".cart-payment .total-row dd");
    node.classList.add("cost-updated");
    if (!reducedMotion.matches) countFee(node, before, total());
  },
  "pay-cart": () => {
    if (state.screen === "cart") beginPurchase(selectedCartIds(), "cart");
  },
  "recent-search": (_, button) => searchProducts(button.dataset.value),
  "remove-search": (_, button) => {
    const form = button.closest("form");
    saveSearches(recentSearches().filter(term => term !== button.dataset.value));
    form.querySelector("input").focus();
    showSuggestions(form);
  },
  "clear-searches": (_, button) => {
    const form = button.closest("form");
    saveSearches([]);
    form.querySelector("input").focus();
    hideSuggestions(form);
  },
  "browse-category": (_, button) => {
    const category = categoryById.get(button.dataset.value);
    if (category) browseCategory(category);
  },
  "browse-listings": (_, button) => {
    const listingView = button.dataset.value;
    const ids = listingView === "new" ? mixedNewListings() : catalogIds;
    setSearchResults({ ids, listingView });
  },
  "delivery-screen": () => show("delivery"),
  "order-tab": (_, button) => {
    state.orderTab = button.dataset.value;
    render({ restore: `[data-action="order-tab"][data-value="${state.orderTab}"]` });
  },
  "order-step": (_, button) => {
    const box = button.closest(".order-box");
    box.querySelectorAll('[data-action="order-step"]').forEach(step => step.setAttribute("aria-pressed", String(step === button)));
    const track = box.querySelector(".order-track");
    const from = Number(track.style.getPropertyValue("--look"));
    const to = Number(button.dataset.value);
    track.style.setProperty("--look", to);
    track.querySelectorAll('[data-action="order-step"]').forEach((step, index) => step.classList.toggle("is-passed", index < to));
    const runner = track.querySelector(".order-runner span");
    runner.innerHTML = icon(orderIcons[to]);
    // The marker hops along the road, leaning the way it travels, and lands with a ring.
    if (!reducedMotion.matches && from !== to) {
      const lean = Math.sign(to - from) * 14;
      runner.getAnimations().forEach(animation => animation.cancel());
      runner.animate([{ translate: "0 0", rotate: "0deg", scale: "1" }, { translate: "0 -22px", rotate: `${lean}deg`, scale: "1.12", offset: .45 },
        { translate: "0 0", rotate: "0deg", scale: "1.15 .85", offset: .82 }, { translate: "0 0", scale: "1" }], { duration: 620, easing: "ease-in-out" })
        .finished.then(() => burst(runner, { color: getComputedStyle(box).getPropertyValue("--tone").trim(), dots: 6 }), () => {});
    }
    box.querySelector(".order-note").textContent = button.dataset.note;
  },
  "order-peek": (_, button) => {
    const box = button.closest(".order-box");
    const open = button.getAttribute("aria-pressed") !== "true";
    box.querySelectorAll('[data-action="order-peek"]').forEach(item => item.setAttribute("aria-pressed", String(open && item === button)));
    box.querySelector(".order-peek").textContent = open ? button.dataset.value : "";
  },
  notice: (_, button) => {
    state.orderTab = button.dataset.value;
    show("delivery");
  },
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
  "manga-edition": (_, button) => {
    state.mangaEdition = button.dataset.value;
    render({ restore: `[data-action="manga-edition"][data-value="${state.mangaEdition}"]` });
  },
  sort: (_, button) => {
    state.sort = button.dataset.value;
    // Cards slide from their old spot so the new order is easy to follow.
    const before = layoutPositions(".results .product-link", "value");
    render({ restore: `[data-action="sort"][data-value="${state.sort}"]` });
    if (reducedMotion.matches) return;
    screen.querySelectorAll(".results .product-link").forEach(link => {
      const from = before.get(link.dataset.value), to = link.getBoundingClientRect();
      if (from) link.parentElement.animate([{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)` }, { transform: "none" }],
        { duration: 500, easing: settle });
    });
  },
  save: (_, button) => {
    const id = button.dataset.value;
    if (state.saved.has(id)) state.saved.delete(id);
    else state.saved.add(id);
    if (state.screen === "saved") {
      render({ restore: state.saved.size ? '[data-action="save"]' : '[data-action="home-screen"]' });
    } else {
      screen.querySelectorAll(`[data-action="save"][data-value="${id}"]`).forEach(control => {
        control.setAttribute("aria-pressed", String(state.saved.has(id)));
        control.setAttribute("aria-label", `${products[id][0]} 찜, 예시 ${savedCount(id)}명`);
        const count = control.querySelector(".save-count");
        count.textContent = savedCount(id);
        // The number rolls the way it changed.
        if (!reducedMotion.matches) count.animate([{ translate: state.saved.has(id) ? "0 8px" : "0 -8px", opacity: 0 }, { translate: "0 0", opacity: 1 }], { duration: 260, easing: "ease-out" });
      });
      if (reducedMotion.matches) return;
      const glyph = button.querySelector(".save-glyph");
      if (!state.saved.has(id)) {
        glyph.animate([{ scale: "1" }, { scale: ".7" }, { scale: "1" }], { duration: 260, easing: "ease-out" });
        return;
      }
      // The heart fills with a pop, and the header heart answers.
      glyph.animate([{ scale: ".2", rotate: "-18deg" }, { scale: "1.35", rotate: "6deg" }, { scale: ".9", rotate: "-2deg" }, { scale: "1", rotate: "0deg" }],
        { duration: 520, easing: "cubic-bezier(.2,.8,.3,1)" });
      burst(button, { color: "#e8465a", dots: 8 });
      document.querySelector('.utility-nav [data-action="saved-screen"] img')
        ?.animate([{ scale: "1" }, { scale: "1.35" }, { scale: "1" }], { duration: 360, delay: 180, easing: "ease-out" });
    }
  },
  product: (_, button) => {
    state.productSource = depth[state.screen] < 2 ? state.screen : "home";
    state.productScroll = window.scrollY;
    state.productFromRecent = Boolean(button.closest(".recent-products"));
    state.productId = button.dataset.value;
    state.photo = 0;
    rememberProduct(state.productId);
    state.point = null;
    state.question = "";
    compareId = null;
    compareAngle = { ...compareHome };
    show("product");
  },
  "show-compare": () => {
    screen.querySelector(".compare").scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
    screen.querySelector("#compare-title").focus({ preventScroll: true });
  },
  "compare-mode": (_, button) => {
    stopShow();
    turnTo(compareHome.rx, compareHome.ry);
    setMode(button.dataset.value === "merged");
  },
  "compare-pick": (_, button) => {
    const id = button.dataset.value;
    if (id === comparedId()) return;
    compareId = id;
    const section = screen.querySelector(".compare");
    section.querySelectorAll("[data-action=compare-pick]").forEach(item =>
      item.setAttribute("aria-pressed", String(item === button)));
    stopShow();
    setMode(false);
    section.querySelector(".legend-previous").innerHTML = legend(id, comparisonLabel(id));
    section.querySelector(".diffs").innerHTML = renderDifferences(state.productId, id);
    section.querySelector(".ds-current .spec").innerHTML = renderSpec(state.productId, id);
    section.querySelector(".ds-previous .spec").innerHTML = renderSpec(id, state.productId);
    swapModel(section.querySelector(".ds-previous"), id);
    // Once the new model has assembled, compare again.
    showTimers.push(setTimeout(playShow, reducedMotion.matches ? 0 : 1100));
  },
  point: setPoint,
  "photo-pick": (_, button) => showPhoto(Number(button.dataset.value)),
  "photo-step": (_, button) => showPhoto(state.photo + Number(button.dataset.value)),
  unpin: (_, button) => {
    const card = button.closest(".product-photo");
    state.point = null;
    card.dataset.pinned = "false";
    card.querySelector(".marker")?.remove();
    card.querySelector('[data-action="point"]').focus({ preventScroll: true });
  },
  ask: (_, button) => {
    state.question = button.dataset.value;
    show("inquiry");
  },
  inquiry: (event) => {
    state.point ??= { x: 50, y: 50 };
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
      state.orderTab = "warehouse";
    }
    state.firstPaymentIds = [];
    saveOrders();
    flagNews();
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
    const { value } = button.dataset;
    state.splitting = value === "split";
    if (!state.splitting && state.separate.size) {
      rememberShipping();
      state.separate = new Set();
    }
    refreshShipping(`[data-action="priority"][data-value="${value}"]`, { showEarliest: true });
    if (state.splitting) coachDrag();
  },
  "move-item": (_, button) => moveItem(button.dataset.value, !state.separate.has(button.dataset.value)),
  "undo-shipping": () => {
    if (!state.previousConfig) return;
    Object.assign(state, state.previousConfig);
    state.previousConfig = null;
    refreshShipping('#shipping-selection-title');
  },
  checkout: () => {
    if (state.screen === "shipping" && state.included.size) show("checkout");
  },
  complete: () => {
    if (state.screen !== "checkout" || !state.included.size) return;
    const plan = { ...currentPlan(), requestedAt: new Date(), reached: {} };
    plan.goal = planRoute(plan);
    state.deliveries.unshift(plan);
    flagNews();
    state.orderTab = "shipping";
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

screen.addEventListener("pointermove", event => {
  const frame = event.target.closest(".product-photo .photo-frame");
  if (!frame) return;
  const button = frame.querySelector('[data-action="point"]');
  if (frame.parentElement.classList.contains("is-dragging")) {
    placePoint(photoPoint(event, button), button);
  } else if (event.pointerType === "mouse") {
    showLoupe(frame, event.target.closest(".marker, .gallery-nav") ? null : photoPoint(event, button));
  }
});
screen.addEventListener("pointerout", event => {
  const frame = event.target.closest(".product-photo .photo-frame");
  if (frame && !frame.contains(event.relatedTarget)) showLoupe(frame, null);
});
screen.addEventListener("pointerdown", event => {
  const pin = event.target.closest(".product-photo .marker");
  if (!pin || event.button !== 0) return;
  event.preventDefault();
  pin.setPointerCapture(event.pointerId);
  pin.classList.remove("pin-placed");
  pin.closest(".product-photo").classList.add("is-dragging");
});
for (const type of ["pointerup", "pointercancel"]) {
  screen.addEventListener(type, event => {
    const card = event.target.closest(".product-photo.is-dragging");
    if (!card) return;
    card.classList.remove("is-dragging");
    showLoupe(card.querySelector(".photo-frame"), null);
  });
}

screen.addEventListener("keydown", event => {
  if (event.key === "Escape" && event.target.closest(".ask-card")) {
    handlers.unpin(event, event.target);
    return;
  }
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
  placePoint({ x: clamp(state.point.x + x), y: clamp(state.point.y + y) }, event.target);
});

screen.addEventListener("focusout", event => {
  if (event.target.matches(".calendar-range")) event.target.removeAttribute("data-dismissed");
});

screen.addEventListener("input", event => {
  if (event.target.matches(".large-search input")) {
    state.query = event.target.value;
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
  if (event.target.id === "auth") submitAuth(event.target);
});

// Switching tabs updates the form in place; nothing typed is lost.
function setAuthMode(mode) {
  state.authMode = mode;
  const signup = mode === "signup";
  const form = screen.querySelector("#auth");
  form.dataset.mode = mode;
  screen.querySelector(".auth-tabs").dataset.mode = mode;
  screen.querySelectorAll('[data-action="auth-mode"]').forEach(button =>
    button.setAttribute("aria-pressed", String(button.dataset.value === mode)));
  screen.querySelectorAll(".auth-extra").forEach(node => node.toggleAttribute("inert", !signup));
  screen.querySelector(".account-page h1").textContent = signup ? "회원가입" : "로그인";
  form.querySelector('[type="submit"]').textContent = signup ? "가입하기" : "로그인";
  form.elements.password.autocomplete = signup ? "new-password" : "current-password";
  [...form.elements].filter(element => element.name).forEach(input => showAuthProblem(input, ""));
}

function submitAuth(form) {
  const signup = form.dataset.mode === "signup";
  const names = signup ? ["name", "email", "password", "confirm", "agree"] : ["email", "password"];
  let first = null;
  for (const name of names) {
    const input = form.elements[name];
    const message = authProblem(input, form);
    showAuthProblem(input, message);
    if (message) first ??= input;
  }
  if (first) {
    first.focus();
    if (!reducedMotion.matches) first.closest(".field").animate(
      [{ translate: "0" }, { translate: "-7px" }, { translate: "5px" }, { translate: "-3px" }, { translate: "0" }], { duration: 320 });
    return;
  }
  const email = form.elements.email.value.trim();
  const name = signup ? form.elements.name.value.trim() : state.account?.email === email ? state.account.name : email.split("@")[0];
  clearAccountOrders();
  state.account = { name, email };
  if (!signup) state.account.name = readStored(accountKey())?.name ?? name;
  state.signedIn = true;
  restoreAccount();
  saveSession();
  saveOrders();
  const next = state.afterLogin;
  state.afterLogin = null;
  if (next === "delivery") show("delivery");
  else if (next && next.ids.some(id => !state.purchased.has(id))) beginPurchase(next.ids, next.source);
  else render({ focusTitle: true });
}

screen.addEventListener("input", event => {
  const form = event.target.closest("#auth");
  if (!form) return;
  const input = event.target;
  if (input.name === "password") {
    for (const [id, , test] of passwordRules) form.querySelector(`[data-rule="${id}"]`).classList.toggle("is-met", test(input.value));
  }
  // An error clears as soon as it is fixed.
  if (input.getAttribute("aria-invalid") === "true" && !authProblem(input, form)) showAuthProblem(input, "");
});

// Pointing at a sample photo shows it large, beside the pointer's row.
function hidePeek() {
  document.querySelector(".photo-peek")?.remove();
}

screen.addEventListener("pointerover", event => {
  const shot = event.target.closest(".meaning-shot");
  if (!shot || event.pointerType !== "mouse" || document.querySelector(".photo-peek")?.shot === shot) return;
  hidePeek();
  const from = shot.getBoundingClientRect();
  const size = Math.min(360, innerHeight - 100, innerWidth - 32);
  const image = shot.querySelector("img");
  // The preview takes the photo's own shape, so there are no empty bands.
  const ratio = image.naturalWidth / image.naturalHeight || 1;
  const width = ratio < 1 ? size * ratio : size, height = ratio < 1 ? size : size / ratio;
  const peek = document.createElement("div");
  peek.className = "photo-peek";
  peek.setAttribute("aria-hidden", "true");
  peek.shot = shot;
  peek.append(image.cloneNode());
  const left = from.left - width - 14 >= 8 ? from.left - width - 14 : Math.min(from.right + 14, innerWidth - width - 8);
  const top = Math.max(84, Math.min(innerHeight - height - 8, from.top + from.height / 2 - height / 2));
  peek.style.cssText = `left:${left}px;top:${top}px;width:${width}px;height:${height}px;box-sizing:content-box`;
  document.body.append(peek);
});
screen.addEventListener("pointerout", event => {
  const shot = event.target.closest(".meaning-shot");
  if (shot && !shot.contains(event.relatedTarget)) hidePeek();
});
addEventListener("scroll", hidePeek, { passive: true });
addEventListener("click", hidePeek);

// Puts an item in the shared box or its own box.
function placeItem(id, zone) {
  moveItem(id, zone === "separate");
}

// Pointer dragging works with both mouse and touch.
let carried = null;
let swallowClick = false;
const zoneAt = event => document.elementFromPoint(event.clientX, event.clientY)?.closest(".pack [data-zone]");

screen.addEventListener("pointerdown", event => {
  const tile = event.target.closest(".pack .tile:not(.is-fixed)");
  if (tile && event.button === 0) carried = { tile, x: event.clientX, y: event.clientY, ghost: null };
});
addEventListener("pointermove", event => {
  if (!carried) return;
  const dx = event.clientX - carried.x, dy = event.clientY - carried.y;
  if (!carried.ghost) {
    if (Math.hypot(dx, dy) < 8) return;
    carried.ghost = carried.tile.querySelector("img").cloneNode();
    carried.ghost.className = "tile-ghost";
    document.body.append(carried.ghost);
    carried.tile.classList.add("is-lifted");
    screen.querySelector(".pack")?.classList.add("is-carrying");
    const held = carried;
    requestAnimationFrame(function follow() {
      if (carried !== held) return;
      const step = held.pointerY < 130 ? -9 : held.pointerY > innerHeight - 90 ? 9 : 0;
      if (step) scrollBy({ top: step, behavior: "instant" });
      requestAnimationFrame(follow);
    });
  }
  carried.ghost.style.translate = `${event.clientX}px ${event.clientY}px`;
  carried.pointerY = event.clientY;
  carried.ghost.style.rotate = `${Math.max(-12, Math.min(12, event.movementX))}deg`;
  const zone = zoneAt(event);
  screen.querySelectorAll(".pack [data-zone]").forEach(node => node.classList.toggle("drag-over", node === zone));
});
for (const type of ["pointerup", "pointercancel"]) {
  addEventListener(type, event => {
    if (!carried) return;
    const { tile, ghost } = carried;
    carried = null;
    if (!ghost) return;
    ghost.remove();
    tile.classList.remove("is-lifted");
    screen.querySelector(".pack")?.classList.remove("is-carrying");
    screen.querySelectorAll(".drag-over").forEach(node => node.classList.remove("drag-over"));
    // A drag must not also count as a click.
    swallowClick = true;
    setTimeout(() => { swallowClick = false; });
    const zone = type === "pointerup" && zoneAt(event);
    if (zone) placeItem(tile.dataset.value, zone.dataset.zone);
  });
}
addEventListener("click", event => {
  if (!swallowClick) return;
  event.stopPropagation();
  event.preventDefault();
}, true);
screen.addEventListener("dragstart", event => {
  if (event.target.closest(".pack")) event.preventDefault();
});

// The category menu opens with broad groups and previews their categories.
const categoryMenu = document.querySelector("#category-menu");

function previewCategoryGroup(id) {
  const group = categoryGroups.find(item => item.id === id);
  if (!group) return;
  categoryMenu.querySelectorAll(".menu-tabs button").forEach(button => {
    const active = button.dataset.group === id;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  categoryMenu.querySelector(".menu-preview").innerHTML = `
    <div class="menu-preview-heading"><strong>${group.label}</strong><span>${group.ids.length}개 카테고리</span></div>
    <div class="menu-categories">${group.ids.map((categoryId, index) => {
      const { image, label } = categoryById.get(categoryId);
      return `<button type="button" data-action="browse-category" data-value="${categoryId}" style="--i:${index}">
        <span class="menu-category-image">${photo(image, "")}</span><span>${label}</span></button>`;
    }).join("")}</div>`;
}

categoryMenu.addEventListener("toggle", () => movePill());

for (const type of ["pointerover", "focusin"]) {
  categoryMenu.addEventListener(type, event => {
    const tab = event.target.closest(".menu-tabs button");
    if (tab && !tab.classList.contains("is-active")) previewCategoryGroup(tab.dataset.group);
  });
}

categoryMenu.addEventListener("click", event => {
  const tab = event.target.closest(".menu-tabs button");
  if (tab) previewCategoryGroup(tab.dataset.group);
});

// Header dropdowns use the native popover, so Escape and outside clicks close them.
for (const menu of document.querySelectorAll(".dropdown")) {
  menu.addEventListener("beforetoggle", event => {
    if (event.newState !== "open") return;
    const anchor = document.querySelector(`[popovertarget="${menu.id}"]`).getBoundingClientRect();
    const width = document.body.clientWidth;
    if (menu === categoryMenu) {
      menu.querySelector(".menu-tabs").innerHTML = categoryGroups.map(({ id, label }, index) =>
        `<button type="button" data-group="${id}" aria-controls="category-subcategories" aria-pressed="false" style="--i:${index}">${label}</button>`
      ).join("");
      previewCategoryGroup(categoryGroups[0].id);
      // Drop straight down from the button that opened it, staying inside the window.
      const size = Math.min(width - 24, 624);
      menu.style.width = `${size}px`;
      menu.style.left = `${Math.max(12, Math.min(anchor.left, width - size - 12))}px`;
      const top = document.querySelector(".topbar").getBoundingClientRect().bottom + 8;
      menu.style.top = `${top}px`;
      menu.style.maxHeight = `${Math.max(120, window.innerHeight - top - 12)}px`;
    } else {
      const size = menu.id === "notice-menu" ? Math.min(340, width - 24) : 232;
      menu.style.top = `${anchor.bottom + 10}px`;
      menu.style.right = `${Math.max(12, Math.min(width - anchor.right, width - size - 12))}px`;
    }
  });
  menu.addEventListener("click", event => {
    if (event.target.closest("button[data-action]")) menu.hidePopover();
  });
  addEventListener("scroll", () => { if (menu.matches(":popover-open")) menu.hidePopover(); }, { passive: true });
}

// Recent searches, shown in a list exactly as wide as the search bar.
const searchStorageKey = "buyee-v3-recent-searches";

function recentSearches() {
  try {
    const stored = JSON.parse(localStorage.getItem(searchStorageKey));
    return Array.isArray(stored) ? stored.filter(term => typeof term === "string").slice(0, 6) : [];
  } catch {
    return [];
  }
}

function saveSearches(terms) {
  try {
    localStorage.setItem(searchStorageKey, JSON.stringify(terms.slice(0, 6)));
  } catch {
    // Searching still works when storage is unavailable.
  }
}

function showSuggestions(form, typed = "") {
  const list = form.querySelector(".suggest");
  const needle = typed.trim().toLowerCase();
  const terms = recentSearches().filter(term => term.toLowerCase().includes(needle));
  list.hidden = !terms.length;
  list.innerHTML = terms.length ? `<p><span>최근 검색어</span>
    <button type="button" class="suggest-clear" data-action="clear-searches">전체 삭제</button></p>
    <ul>${terms.map((term, index) => `<li style="--i:${index}">
      <button type="button" class="suggest-term" data-action="recent-search" data-value="${escaped(term)}">${escaped(term)}</button>
      <button type="button" class="suggest-remove" data-action="remove-search" data-value="${escaped(term)}" aria-label="${escaped(term)} 삭제">${icon("close")}</button>
    </li>`).join("")}</ul>` : "";
}

function hideSuggestions(form) {
  const list = form?.querySelector(".suggest");
  if (list) list.hidden = true;
}

screen.addEventListener("focusin", event => {
  if (event.target.matches(".large-search input")) showSuggestions(event.target.form);
});
screen.addEventListener("click", event => {
  if (event.target.matches(".large-search input")) showSuggestions(event.target.form);
});
screen.addEventListener("input", event => {
  if (event.target.matches(".large-search input")) showSuggestions(event.target.form, event.target.value);
});
screen.addEventListener("focusout", event => {
  const form = event.target.closest(".large-search");
  if (form && !form.contains(event.relatedTarget)) hideSuggestions(form);
});
// Pressing inside the list must not take focus from the input before the click lands.
screen.addEventListener("pointerdown", event => {
  if (event.target.closest(".suggest")) event.preventDefault();
});
screen.addEventListener("keydown", event => {
  const form = event.target.closest(".large-search");
  if (!form) return;
  const input = form.querySelector("input");
  if (event.key === "Escape") {
    event.preventDefault();
    input.focus();
    hideSuggestions(form);
    return;
  }
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  if (form.querySelector(".suggest").hidden) showSuggestions(form);
  const stops = [input, ...form.querySelectorAll(".suggest-term")];
  const at = stops.indexOf(event.target);
  if (at < 0) return;
  event.preventDefault();
  stops[(at + (event.key === "ArrowDown" ? 1 : -1) + stops.length) % stops.length].focus();
});

if (shippingDemo) {
  state.signedIn = true;
  state.account = { name: "데모", email: "demo@example.com" };
  state.warehouse = new Set(["monogram", "pink"]);
  state.purchased = new Set(state.warehouse);
  beginShipping();
} else {
  restoreOrders();
  render();
}
