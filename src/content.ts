export type BadgeType = '신제품' | '맵지않음' | '인기' | '냉동' | '무료배송';

export type CategoryKey =
  | '전체'
  | '국·찌개'
  | '무침'
  | '볶음'
  | '조림'
  | '메인요리'
  | '비빔밥'
  | '꼬마소반'
  | '냉동';

export interface Product {
  id: string;
  image: string;
  name: string;
  description: string;
  price: number;
  categories: CategoryKey[];
  badges: BadgeType[];
  weight: string;
  storage: string;
  shelfLife: string;
  ingredients: string;
  nutrition: {
    calories: string;
    sodium: string;
    carbs: string;
    protein: string;
    fat: string;
  };
  detailStory: string;
  isNew?: boolean;
}

export interface HeroSlide {
  id: string;
  image: string;
  eyebrow: string;
  title: string;
  ctaLabel: string;
  ctaTo: string;
  theme: 'light' | 'dark';
}

export interface QuickCategoryItem {
  id: string;
  name: string;
  image: string;
  recommended?: boolean;
  to: string;
}

export interface CustomerReviewTab {
  id: string;
  tabLabel: string;
  customerName: string;
  image: string;
  quote: string;
  productIds: string[];
}

export interface MealPlan {
  id: string;
  name: string;
  image: string;
  composition: string;
  discountRate: number;
  salePrice: number;
  originalPrice: number;
  badgeText: string;
  targetNote: string;
  weeklyRounds: {
    dateLabel: string;
    productIds: string[];
  }[];
  nextWeekNotice: string;
}

export const BRAND = {
  nameKo: '소반담',
  nameEn: 'SOBANDAM',
  meaning: '작은 소반 위에 정성을 담는다는 뜻',
  slogan: '오늘 저녁도, 소반담이 차릴게요',
  kidsLine: '꼬마소반',
  kidsSlogan: '만 3살부터, 우리 아이 첫 반찬',
  topBannerText: '신규회원 첫 주문 5,000원 즉시 할인 ›',
  searchPlaceholder: '오늘은 어떤 반찬이 필요하세요?',
  phone: '1600-0000',
  email: 'hello@sobandam.example',
  hoursMain: '평일 08:30~17:30 · 토요일 08:30~12:00',
  hoursShort: '평일 08:30~17:30 · 토 08:30~12:00',
  hoursLunch: '점심시간 12:00~13:00',
  hoursClosed: '일요일·공휴일 휴무',
  freeShippingThreshold: 40000,
  shippingFee: 3500,
  company: {
    name: '소반담(가상)',
    ceo: '홍길동',
    bizNo: '000-00-00000',
    mailOrderNo: '제0000-서울성동-0000호',
    address: '서울특별시 성동구 성수이로 00 (가상 주소)',
    privacyOfficer: '홍길동',
  },
  portfolioNotice:
    '본 사이트는 홈페이지 제작 포트폴리오용 가상 브랜드 샘플입니다. 상품·가격·후기·사업자 정보는 실제가 아니며, 이미지는 AI로 생성되었습니다.',
};

export const PHONE_ORDER_STEPS = [
  {
    step: '01',
    title: '전화 연결',
    desc: '1600-0000으로 전화해 주시면 전담 상담원이 친절히 연결됩니다.',
  },
  {
    step: '02',
    title: '반찬·식단 선택',
    desc: '가족 인원과 입맛에 맞는 반찬이나 정기식단을 함께 골라드립니다.',
  },
  {
    step: '03',
    title: '원하는 날 배송',
    desc: '지정하신 날짜 새벽, 정성껏 조리한 반찬을 문앞까지 안전하게 보내드려요.',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: 'h1-family.jpg',
    eyebrow: '소반담 밥상 이야기',
    title: '매일 차리는 정성을 대신 담았어요',
    ctaLabel: '브랜드 이야기 보기',
    ctaTo: '/brand',
    theme: 'light',
  },
  {
    id: 'slide-2',
    image: 'h2-delivery.jpg',
    eyebrow: '새벽 7시 전 문앞 도착',
    title: '오늘 만든 반찬, 내일 아침 문앞에',
    ctaLabel: '정기식단 알아보기',
    ctaTo: '/subscribe',
    theme: 'dark',
  },
  {
    id: 'slide-3',
    image: 'h3-newmenu.jpg',
    eyebrow: '12월 신메뉴 6종 출시',
    title: '겨울 제철 반찬이 새로 나왔어요',
    ctaLabel: '신메뉴 보러가기',
    ctaTo: '/shop?sort=new',
    theme: 'dark',
  },
  {
    id: 'slide-4',
    image: 'h4-kids.jpg',
    eyebrow: '꼬마소반 런칭',
    title: '맵지 않게, 짜지 않게, 아이 첫 반찬',
    ctaLabel: '꼬마소반 보기',
    ctaTo: '/shop?category=꼬마소반',
    theme: 'dark',
  },
];

export const QUICK_CATEGORIES_PRIMARY: QuickCategoryItem[] = [
  {
    id: 'qc-1',
    name: '이달의 소반',
    image: 'm1-balanced.jpg',
    recommended: true,
    to: '/shop',
  },
  {
    id: 'qc-2',
    name: '한상 차림',
    image: 'm4-family.jpg',
    recommended: true,
    to: '/shop?category=메인요리',
  },
  {
    id: 'qc-3',
    name: '정기 식단',
    image: 'm2-value.jpg',
    recommended: true,
    to: '/subscribe',
  },
  {
    id: 'qc-4',
    name: '꼬마소반',
    image: 'k1-quail-potato.jpg',
    to: '/shop?category=꼬마소반',
  },
  {
    id: 'qc-5',
    name: '저염·저당',
    image: 'm3-senior.jpg',
    to: '/shop?mild=true',
  },
  {
    id: 'qc-6',
    name: '알뜰 반찬',
    image: 'p07-gamjachae.jpg',
    to: '/shop?sort=price-asc',
  },
  {
    id: 'qc-7',
    name: '국·탕',
    image: 'p11-mu-guk.jpg',
    to: '/shop?category=국·찌개',
  },
  {
    id: 'qc-8',
    name: '비빔밥',
    image: 'p14-bibimbap.jpg',
    to: '/shop?category=비빔밥',
  },
];

export const QUICK_CATEGORIES_EXTRA: {name: string; category: CategoryKey; desc: string}[] = [
  {name: '국·찌개', category: '국·찌개', desc: '따뜻한 집밥 국물'},
  {name: '무침', category: '무침', desc: '아삭한 제철 나물'},
  {name: '볶음', category: '볶음', desc: '고소한 데일리 반찬'},
  {name: '조림', category: '조림', desc: '윤기 도는 밥도둑'},
  {name: '메인요리', category: '메인요리', desc: '든든한 한 상 주인공'},
  {name: '냉동', category: '냉동', desc: '쟁여두는 한우 국·탕'},
];

export const SHOP_CATEGORIES: CategoryKey[] = [
  '전체',
  '국·찌개',
  '무침',
  '볶음',
  '조림',
  '메인요리',
  '비빔밥',
  '꼬마소반',
  '냉동',
];

export const PRODUCTS: Product[] = [
  {
    id: 'p01',
    image: 'p01-doenjang.jpg',
    name: '두부애호박 된장국',
    description: '매일 먹어도 물리지 않는 구수함',
    price: 3500,
    categories: ['국·찌개'],
    badges: ['신제품', '맵지않음'],
    weight: '380g (1~2인분)',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 4일',
    ingredients: '멸치다시마육수, 국산콩 된장, 두부(국산), 애호박(국산), 양파, 대파, 다진마늘',
    nutrition: {calories: '145kcal', sodium: '580mg', carbs: '12g', protein: '9g', fat: '6g'},
    detailStory:
      '매일 아침 멸치와 다시마로 우린 맑은 육수에 국산 콩 재래된장을 풀어 깊고 구수한 맛을 냈습니다. 부드러운 두부와 달큰한 애호박이 넉넉히 들어가 데우기만 해도 든든한 아침 국이 완성됩니다.',
    isNew: true,
  },
  {
    id: 'p02',
    image: 'p02-sundubu.jpg',
    name: '[꼬마소반] 새우 맑은 순두부',
    description: '맵지 않아 아이도 후루룩',
    price: 4500,
    categories: ['국·찌개', '꼬마소반'],
    badges: ['신제품', '맵지않음'],
    weight: '320g (아이 2회분)',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 4일',
    ingredients: '채소육수, 국산콩 순두부, 껍질벗긴 새우살, 애호박, 당근, 유기농 국간장',
    nutrition: {calories: '130kcal', sodium: '320mg', carbs: '9g', protein: '11g', fat: '5g'},
    detailStory:
      '고춧가루 없이 채소육수와 새우살의 자연스러운 감칠맛으로 끓여낸 꼬마소반 전용 순두부국입니다. 염도를 낮추어 만 3세 아이도 부담 없이 밥에 말아 먹을 수 있습니다.',
    isNew: true,
  },
  {
    id: 'p03',
    image: 'p03-bulgogi-don.jpg',
    name: '[꼬마소반] 한돈 간장불고기 덮밥',
    description: '부드럽게 다진 아이 첫 불고기',
    price: 4800,
    categories: ['메인요리', '꼬마소반', '비빔밥'],
    badges: ['신제품', '맵지않음'],
    weight: '220g (소스·고기)',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 4일',
    ingredients: '무항생제 한돈 앞다리살, 양파, 표고버섯, 배즙, 사과즙, 저염 양조간장',
    nutrition: {calories: '240kcal', sodium: '390mg', carbs: '16g', protein: '18g', fat: '11g'},
    detailStory:
      '무항생제 한돈을 아이가 씹기 편한 크기로 곱게 다져 배와 사과를 갈아 넣은 순한 간장 양념에 재웠습니다. 따뜻한 밥 위에 얹어 비벼주면 한 그릇 뚝딱 비우는 인기 메뉴입니다.',
    isNew: true,
  },
  {
    id: 'p04',
    image: 'p04-kongnamul.jpg',
    name: '고소한 콩나물무침',
    description: '참기름 한 방울로 고소하게',
    price: 2900,
    categories: ['무침'],
    badges: ['인기', '맵지않음'],
    weight: '150g',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 3일',
    ingredients: '무농약 국산 콩나물, 국산 참기름, 볶은 참깨, 천일염, 대파, 마늘',
    nutrition: {calories: '85kcal', sodium: '340mg', carbs: '5g', protein: '6g', fat: '4.5g'},
    detailStory:
      '아삭한 식감이 살아있도록 짧은 시간 스팀으로 쪄낸 뒤, 방앗간에서 갓 짠 참기름과 천일염만으로 깔끔하게 무쳤습니다.',
  },
  {
    id: 'p05',
    image: 'p05-broccoli-tofu.jpg',
    name: '브로콜리 두부무침',
    description: '으깬 두부로 담백하게 버무린',
    price: 3900,
    categories: ['무침'],
    badges: ['맵지않음'],
    weight: '160g',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 3일',
    ingredients: '국산 브로콜리, 국산콩 두부, 참깨, 참기름, 천일염, 들깨가루',
    nutrition: {calories: '115kcal', sodium: '290mg', carbs: '7g', protein: '9g', fat: '6g'},
    detailStory:
      '물기를 꼭 짠 고소한 국산 두부를 곱게 으깨어 데친 브로콜리와 부드럽게 버무렸습니다. 자극적이지 않아 시니어 식단과 아이 반찬 모두에 잘 어울립니다.',
  },
  {
    id: 'p06',
    image: 'p06-doraji.jpg',
    name: '새콤달콤 도라지오이무침',
    description: '아삭한 도라지에 새콤한 양념',
    price: 5500,
    categories: ['무침'],
    badges: ['인기'],
    weight: '150g',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 4일',
    ingredients: '국산 깐도라지, 백오이, 태양초 고춧가루, 발효식초, 매실청, 통깨',
    nutrition: {calories: '110kcal', sodium: '460mg', carbs: '21g', protein: '2g', fat: '1.5g'},
    detailStory:
      '쓴맛을 정성껏 제거한 국산 도라지와 아삭한 오이를 매실청을 더한 새콤달콤한 양념에 버무려 입맛을 산뜻하게 돋워줍니다.',
  },
  {
    id: 'p07',
    image: 'p07-gamjachae.jpg',
    name: '포슬포슬 감자채볶음',
    description: '남녀노소 실패 없는 기본 반찬',
    price: 2800,
    categories: ['볶음'],
    badges: ['인기', '맵지않음'],
    weight: '160g',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 4일',
    ingredients: '수미감자(국산), 양파, 당근, 현미유, 천일염, 통깨',
    nutrition: {calories: '165kcal', sodium: '310mg', carbs: '26g', protein: '3g', fat: '5g'},
    detailStory:
      '전분기를 깔끔하게 헹군 수미감자를 부서지지 않게 볶아내어 겉은 투명하고 속은 포슬포슬한 집밥 감자채볶음입니다.',
  },
  {
    id: 'p08',
    image: 'p08-myeolchi.jpg',
    name: '호두 잔멸치볶음',
    description: '짭조름한 멸치에 고소한 호두',
    price: 4900,
    categories: ['볶음'],
    badges: ['인기', '맵지않음'],
    weight: '100g',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 7일',
    ingredients: '남해안 지리멸치, 구운 호두, 쌀조청, 현미유, 참기름, 통깨',
    nutrition: {calories: '260kcal', sodium: '510mg', carbs: '14g', protein: '17g', fat: '15g'},
    detailStory:
      '비린내 없이 바삭하게 덖은 남해안 잔멸치에 고소한 호두를 듬뿍 넣고 쌀조청으로 윤기만 살짝 입혀 딱딱하지 않고 바삭합니다.',
  },
  {
    id: 'p09',
    image: 'p09-black-bean.jpg',
    name: '윤기 흐르는 검은콩조림',
    description: '국산 서리태를 달큰하게',
    price: 3800,
    categories: ['조림'],
    badges: ['맵지않음'],
    weight: '140g',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 7일',
    ingredients: '국산 서리태, 양조간장, 비정제 원당, 쌀조청, 참기름, 통깨',
    nutrition: {calories: '230kcal', sodium: '440mg', carbs: '28g', protein: '14g', fat: '6g'},
    detailStory:
      '충분히 불린 국산 서리태를 약불에서 천천히 졸여 속까지 촉촉하고 부드럽습니다. 단맛과 짠맛의 균형이 좋아 매일 곁들이기 좋습니다.',
  },
  {
    id: 'p10',
    image: 'p10-quail-egg.jpg',
    name: '꽈리 메추리알 장조림',
    description: '밥 한 공기 뚝딱 밥도둑',
    price: 4300,
    categories: ['조림'],
    badges: ['인기'],
    weight: '220g',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 6일',
    ingredients: '무항생제 메추리알, 꽈리고추, 다시마, 양조간장, 마늘, 비정제 원당',
    nutrition: {calories: '215kcal', sodium: '590mg', carbs: '11g', protein: '15g', fat: '12g'},
    detailStory:
      '탱글탱글한 메추리알과 향긋한 꽈리고추를 다시마 간장 육수에 은은하게 졸였습니다. 짭조름한 국물에 밥을 비벼 먹어도 일품입니다.',
  },
  {
    id: 'p11',
    image: 'p11-mu-guk.jpg',
    name: '한우 소고기무국 (냉동)',
    description: '무를 푹 끓여 시원하고 깊은',
    price: 9900,
    categories: ['국·찌개', '냉동'],
    badges: ['냉동', '맵지않음'],
    weight: '600g (2인분)',
    storage: '냉동 보관 (-18℃ 이하)',
    shelfLife: '제조일로부터 90일',
    ingredients: '한우 양지(국내산), 나박썬 무(국산), 대파, 국간장, 참기름, 다진마늘',
    nutrition: {calories: '240kcal', sodium: '760mg', carbs: '13g', protein: '21g', fat: '11g'},
    detailStory:
      '1등급 한우 양지를 참기름에 달달 볶아 겨울 무와 함께 뭉근하게 끓였습니다. 급속 냉동으로 갓 끓인 듯한 시원한 국물 맛을 그대로 담았습니다.',
  },
  {
    id: 'p12',
    image: 'p12-bulgogi.jpg',
    name: '한우 소불고기 (반조리)',
    description: '볶기만 하면 완성되는 메인',
    price: 14800,
    categories: ['메인요리'],
    badges: ['인기', '맵지않음'],
    weight: '350g (2인분)',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 4일',
    ingredients: '한우 불고기감(국내산), 양파, 대파, 표고버섯, 국산 배즙, 양조간장, 참기름',
    nutrition: {calories: '480kcal', sodium: '820mg', carbs: '24g', protein: '36g', fat: '25g'},
    detailStory:
      '부드러운 한우 슬라이스에 국산 배와 양파를 갈아 넣은 특제 간장 양념으로 저온 숙성했습니다. 팬에 5분만 볶으면 온 가족이 좋아하는 메인 요리가 완성됩니다.',
  },
  {
    id: 'p13',
    image: 'p13-japchae.jpg',
    name: '오색 잡채',
    description: '탱글한 당면에 고명 가득',
    price: 9800,
    categories: ['메인요리'],
    badges: ['인기'],
    weight: '320g (2인분)',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 3일',
    ingredients: '국산 고구마당면, 한돈 채살, 시금치, 당근, 표고버섯, 목이버섯, 양파, 참기름',
    nutrition: {calories: '420kcal', sodium: '690mg', carbs: '64g', protein: '13g', fat: '12g'},
    detailStory:
      '다섯 가지 채소와 고기를 따로따로 볶아 색감과 식감을 살렸습니다. 100% 고구마 당면을 사용해 데워도 불지 않고 탱글탱글합니다.',
  },
  {
    id: 'p14',
    image: 'p14-bibimbap.jpg',
    name: '다섯 나물 비빔밥',
    description: '나물 다섯 가지와 반숙 노른자',
    price: 10800,
    categories: ['비빔밥'],
    badges: ['맵지않음'],
    weight: '340g (나물 5종 + 비빔장)',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 3일',
    ingredients: '콩나물, 시금치, 도라지, 무생채, 고사리나물, 약고추장, 참기름',
    nutrition: {calories: '310kcal', sodium: '640mg', carbs: '41g', protein: '11g', fat: '10g'},
    detailStory:
      '매일 아침 손질해 무친 다섯 가지 제철 나물과 감칠맛 나는 약고추장을 한 세트로 담았습니다. 따뜻한 밥과 달걀 프라이 하나만 올리면 근사한 한 끼가 됩니다.',
  },
  {
    id: 'p15',
    image: 'p15-squid-kongnamul.jpg',
    name: '오징어 콩나물찜 (반조리)',
    description: '매콤한 오징어에 아삭한 콩나물',
    price: 13800,
    categories: ['메인요리'],
    badges: ['신제품'],
    weight: '480g (2인분)',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 3일',
    ingredients: '국내산 오징어, 찜용 굵은 콩나물, 미나리, 양파, 태양초 고춧가루, 다진마늘',
    nutrition: {calories: '360kcal', sodium: '890mg', carbs: '27g', protein: '32g', fat: '11g'},
    detailStory:
      '탱탱하게 손질한 국내산 오징어와 아삭한 찜용 콩나물, 칼칼한 특제 양념을 함께 구성했습니다. 팬에 넣고 7분만 볶아내면 밥과 술안주 모두에 어울리는 별미가 됩니다.',
    isNew: true,
  },
  {
    id: 'p16',
    image: 'p16-yukgaejang.jpg',
    name: '한우 얼큰 육개장 (냉동)',
    description: '고사리 듬뿍 칼칼한 국물',
    price: 11800,
    categories: ['국·찌개', '냉동'],
    badges: ['신제품', '냉동'],
    weight: '600g (2인분)',
    storage: '냉동 보관 (-18℃ 이하)',
    shelfLife: '제조일로부터 90일',
    ingredients: '한우 양지(국내산), 삶은 고사리, 숙주, 대파, 고추기름, 국간장, 다진마늘',
    nutrition: {calories: '290kcal', sodium: '940mg', carbs: '15g', protein: '24g', fat: '14g'},
    detailStory:
      '결대로 찢은 한우 양지와 넉넉한 고사리, 대파를 푹 끓여 깊고 칼칼한 국물 맛을 완성했습니다. 추운 겨울 저녁 든든하게 꺼내 끓여보세요.',
    isNew: true,
  },
  {
    id: 'p17',
    image: 'p17-ueong.jpg',
    name: '바삭 우엉강정',
    description: '바삭한 우엉에 달콤한 소스',
    price: 3500,
    categories: ['볶음'],
    badges: ['신제품', '맵지않음'],
    weight: '110g',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 5일',
    ingredients: '국산 우엉, 찹쌀가루, 쌀조청, 양조간장, 아몬드 슬라이스, 통깨',
    nutrition: {calories: '225kcal', sodium: '330mg', carbs: '34g', protein: '4g', fat: '8g'},
    detailStory:
      '얇게 썬 국산 우엉에 찹쌀옷을 입혀 바삭하게 튀긴 뒤 달콤 짭짤한 간장 조청 소스에 버무렸습니다. 반찬으로도, 아이 간식으로도 인기 만점입니다.',
    isNew: true,
  },
  {
    id: 'p18',
    image: 'p18-musaengchae.jpg',
    name: '새콤 무생채',
    description: '비빔밥에 꼭 필요한 그 맛',
    price: 2900,
    categories: ['무침'],
    badges: ['인기'],
    weight: '180g',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 5일',
    ingredients: '겨울 무(국산), 태양초 고춧가루, 발효식초, 새우젓, 다진마늘, 대파, 통깨',
    nutrition: {calories: '75kcal', sodium: '420mg', carbs: '15g', protein: '2g', fat: '1g'},
    detailStory:
      '달큰한 겨울 무를 곱게 채 썰어 물기가 생기지 않게 고춧가루로 먼저 색을 입힌 뒤 새콤달콤하게 무쳐냈습니다.',
  },
  {
    id: 'p19',
    image: 'p19-sigeumchi.jpg',
    name: '시금치 나물',
    description: '데친 시금치를 깨소금으로',
    price: 3300,
    categories: ['무침'],
    badges: ['맵지않음'],
    weight: '140g',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 3일',
    ingredients: '포항초 시금치(국산), 국산 참기름, 볶은 참깨, 국간장, 천일염',
    nutrition: {calories: '80kcal', sodium: '310mg', carbs: '6g', protein: '5g', fat: '4g'},
    detailStory:
      '겨울 해풍 맞고 자란 달큰한 국산 시금치를 살짝 데쳐 찬물에 헹군 뒤 깨소금과 참기름으로 담백하게 무쳤습니다.',
  },
  {
    id: 'k1',
    image: 'k1-quail-potato.jpg',
    name: '[꼬마소반] 메추리알 감자샐러드',
    description: '포슬한 감자와 메추리알',
    price: 4300,
    categories: ['꼬마소반'],
    badges: ['신제품', '맵지않음'],
    weight: '150g',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 3일',
    ingredients: '수미감자(국산), 무항생제 메추리알, 오이, 당근, 저지방 요거트 마요네즈',
    nutrition: {calories: '185kcal', sodium: '260mg', carbs: '21g', protein: '8g', fat: '7g'},
    detailStory:
      '포슬하게 삶은 감자에 잘게 다진 오이와 당근, 메추리알을 넣고 요거트를 더해 부드럽고 산뜻하게 버무린 아이 최애 반찬입니다.',
    isNew: true,
  },
  {
    id: 'k2',
    image: 'k2-beef-mushroom.jpg',
    name: '[꼬마소반] 한우 버섯볶음',
    description: '한우와 버섯의 부드러운 한 입',
    price: 4500,
    categories: ['꼬마소반', '볶음'],
    badges: ['신제품', '맵지않음'],
    weight: '130g',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 4일',
    ingredients: '무항생제 한우 우둔살, 새송이버섯, 표고버섯, 양파, 유기농 아기간장, 참기름',
    nutrition: {calories: '165kcal', sodium: '280mg', carbs: '7g', protein: '17g', fat: '7g'},
    detailStory:
      '기름기가 적은 한우 우둔살과 쫄깃한 버섯을 한 입 크기로 썰어 유기농 아기간장으로 순하게 볶아냈습니다.',
    isNew: true,
  },
  {
    id: 'k3',
    image: 'k3-root-veg-beef.jpg',
    name: '[꼬마소반] 뿌리채소 한우찜',
    description: '연근·감자·당근을 간장에 자박하게',
    price: 4500,
    categories: ['꼬마소반', '조림'],
    badges: ['맵지않음'],
    weight: '150g',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 4일',
    ingredients: '한우 사태, 연근, 감자, 당근, 배즙, 유기농 간장, 쌀조청',
    nutrition: {calories: '190kcal', sodium: '310mg', carbs: '19g', protein: '14g', fat: '6g'},
    detailStory:
      '아이가 먹기 어려워하는 뿌리채소를 부드럽게 익히고 한우와 함께 달큰한 간장 소스로 자박하게 졸여 편식 걱정을 덜어드립니다.',
  },
  {
    id: 'k4',
    image: 'k4-chicken-soup.jpg',
    name: '[꼬마소반] 맑은 닭곰탕',
    description: '아이 속까지 편안한 맑은 국물',
    price: 5300,
    categories: ['꼬마소반', '국·찌개'],
    badges: ['맵지않음'],
    weight: '340g (아이 2회분)',
    storage: '냉장 보관 (0~10℃)',
    shelfLife: '제조일로부터 4일',
    ingredients: '무항생제 닭안심(국내산), 무, 양파, 대파, 마늘, 천일염',
    nutrition: {calories: '150kcal', sodium: '290mg', carbs: '5g', protein: '22g', fat: '4g'},
    detailStory:
      '기름기를 말끔히 걷어낸 담백한 닭육수에 결대로 찢은 닭안심을 넉넉히 담았습니다. 감기 기운 있거나 입맛 없는 날 밥 말아 주기 좋습니다.',
  },
];

export const PRODUCT_MAP: Record<string, Product> = Object.fromEntries(
  PRODUCTS.map((p) => [p.id, p])
);

export const MD_RECOMMEND_TABS: {label: string; productIds: string[]}[] = [
  {label: '꼬마소반', productIds: ['k1', 'k2', 'p02', 'p03', 'k4']},
  {label: '무침', productIds: ['p04', 'p05', 'p06', 'p18', 'p19']},
  {label: '볶음', productIds: ['p07', 'p08', 'p17', 'k2']},
  {label: '조림', productIds: ['p09', 'p10', 'k3', 'p08']},
  {label: '국·찌개', productIds: ['p01', 'p11', 'p16', 'k4']},
  {label: '메인요리', productIds: ['p12', 'p13', 'p15', 'p03']},
  {label: '비빔밥', productIds: ['p14', 'p03', 'p18', 'p04']},
];

export const MONTHLY_SOBAN_IDS = ['p09', 'p05', 'p06', 'p16', 'p15'];
export const NEW_ARRIVAL_IDS = ['p15', 'p17', 'p16', 'p01', 'k1', 'k2', 'p02', 'p03'];
export const KIDS_SECTION_IDS = ['k1', 'k2', 'k3', 'k4', 'p02', 'p03'];

export const CUSTOMER_REVIEW_TABS: CustomerReviewTab[] = [
  {
    id: 'rev-1',
    tabLabel: '김*연님 추천',
    customerName: '김*연',
    image: 'r1-review.jpg',
    quote:
      '아침마다 뭘 차리나 고민이었는데, 데우기만 하면 한 상이 돼서 출근 전이 여유로워졌어요.',
    productIds: ['p07', 'p04', 'p19', 'p10', 'p01'],
  },
  {
    id: 'rev-2',
    tabLabel: '박*수님 추천',
    customerName: '박*수',
    image: 'r1-review.jpg',
    quote:
      '부모님 댁으로 시니어식단 보내드리는데 간이 세지 않다고 제일 좋아하세요.',
    productIds: ['p09', 'p05', 'p11', 'p19', 'p14'],
  },
  {
    id: 'rev-3',
    tabLabel: '이*희님 추천',
    customerName: '이*희',
    image: 'r1-review.jpg',
    quote:
      '꼬마소반 메추리알 감자샐러드는 아이가 먼저 찾아요. 재주문 다섯 번째예요.',
    productIds: ['k1', 'k2', 'k3', 'k4', 'p02'],
  },
  {
    id: 'rev-4',
    tabLabel: '최*민님 추천',
    customerName: '최*민',
    image: 'r1-review.jpg',
    quote:
      '혼자 살아서 반찬 남기기 일쑤였는데 소용량이라 버리는 게 없어요.',
    productIds: ['p12', 'p18', 'p08', 'p06', 'p13'],
  },
];

export const MEAL_PLANS: MealPlan[] = [
  {
    id: 'balanced',
    name: '골고루 식단',
    image: 'm1-balanced.jpg',
    composition: '메인요리 1 + 반찬 5',
    discountRate: 8,
    salePrice: 33900,
    originalPrice: 36800,
    badgeText: '첫 구독 3회 즉시 할인!',
    targetNote: '2~3인 가구 기본 추천',
    weeklyRounds: [
      {
        dateLabel: '12월 15~17일 (화/수/목)',
        productIds: ['p12', 'p04', 'p17', 'p10', 'p19', 'p18'],
      },
      {
        dateLabel: '12월 18~21일 (금/토/월)',
        productIds: ['p15', 'p05', 'p07', 'p09', 'p08', 'p06'],
      },
      {
        dateLabel: '12월 22~24일 (화/수/목)',
        productIds: ['p13', 'p19', 'p10', 'p04', 'p17', 'p18'],
      },
    ],
    nextWeekNotice: '식단이 곧 등록될 예정이에요.',
  },
  {
    id: 'value',
    name: '알뜰 식단',
    image: 'm2-value.jpg',
    composition: '국 1 + 메인요리 1 + 반찬 4',
    discountRate: 11,
    salePrice: 34500,
    originalPrice: 38800,
    badgeText: '첫 구독 3회 즉시 할인!',
    targetNote: '국과 반찬을 알차게',
    weeklyRounds: [
      {
        dateLabel: '12월 15~17일 (화/수/목)',
        productIds: ['p01', 'p12', 'p04', 'p07', 'p10', 'p18'],
      },
      {
        dateLabel: '12월 18~21일 (금/토/월)',
        productIds: ['p11', 'p13', 'p05', 'p08', 'p09', 'p19'],
      },
      {
        dateLabel: '12월 22~24일 (화/수/목)',
        productIds: ['p16', 'p15', 'p04', 'p17', 'p06', 'p07'],
      },
    ],
    nextWeekNotice: '식단이 곧 등록될 예정이에요.',
  },
  {
    id: 'senior',
    name: '시니어 식단',
    image: 'm3-senior.jpg',
    composition: '국 1 + 부드러운 메인 1 + 저염 반찬 4',
    discountRate: 14,
    salePrice: 35900,
    originalPrice: 41800,
    badgeText: '첫 구독 3회 즉시 할인!',
    targetNote: '부모님 댁 효도 배송 인기',
    weeklyRounds: [
      {
        dateLabel: '12월 15~17일 (화/수/목)',
        productIds: ['p01', 'p12', 'p05', 'p19', 'p09', 'p07'],
      },
      {
        dateLabel: '12월 18~21일 (금/토/월)',
        productIds: ['p11', 'p13', 'p04', 'p08', 'p10', 'p05'],
      },
      {
        dateLabel: '12월 22~24일 (화/수/목)',
        productIds: ['k4', 'p12', 'p19', 'p09', 'p07', 'p04'],
      },
    ],
    nextWeekNotice: '식단이 곧 등록될 예정이에요.',
  },
  {
    id: 'senior-health',
    name: '건강한 시니어 식단',
    image: 'm3-senior.jpg',
    composition: '시니어 식단 + 단백질 음료 4 + 곡물 선식 2',
    discountRate: 18,
    salePrice: 39900,
    originalPrice: 48600,
    badgeText: '첫 구독 3회 즉시 할인!',
    targetNote: '단백질·영양 균형 강화',
    weeklyRounds: [
      {
        dateLabel: '12월 15~17일 (화/수/목)',
        productIds: ['p11', 'p12', 'p05', 'p09', 'p19', 'p04', 'p08'],
      },
      {
        dateLabel: '12월 18~21일 (금/토/월)',
        productIds: ['p01', 'p13', 'p07', 'p10', 'p05', 'p19', 'p09'],
      },
      {
        dateLabel: '12월 22~24일 (화/수/목)',
        productIds: ['k4', 'p12', 'p04', 'p08', 'p17', 'p05', 'p19'],
      },
    ],
    nextWeekNotice: '식단이 곧 등록될 예정이에요.',
  },
  {
    id: 'family',
    name: '가족 식단',
    image: 'm4-family.jpg',
    composition: '국 2 + 메인요리 2 + 반찬 2',
    discountRate: 15,
    salePrice: 43900,
    originalPrice: 51800,
    badgeText: '첫 구독 3회 즉시 할인!',
    targetNote: '3~4인 가족 넉넉한 한 상',
    weeklyRounds: [
      {
        dateLabel: '12월 15~17일 (화/수/목)',
        productIds: ['p01', 'p11', 'p12', 'p13', 'p04', 'p10'],
      },
      {
        dateLabel: '12월 18~21일 (금/토/월)',
        productIds: ['p16', 'p01', 'p15', 'p12', 'p07', 'p06'],
      },
      {
        dateLabel: '12월 22~24일 (화/수/목)',
        productIds: ['p11', 'p16', 'p13', 'p15', 'p19', 'p08'],
      },
    ],
    nextWeekNotice: '식단이 곧 등록될 예정이에요.',
  },
  {
    id: 'family-plus',
    name: '든든한 가족 식단',
    image: 'm4-family.jpg',
    composition: '국 2 + 메인요리 2 + 반찬 4',
    discountRate: 18,
    salePrice: 49900,
    originalPrice: 60800,
    badgeText: '첫 구독 3회 즉시 할인!',
    targetNote: '4인 이상 대가족·집밥 집중',
    weeklyRounds: [
      {
        dateLabel: '12월 15~17일 (화/수/목)',
        productIds: ['p01', 'p11', 'p12', 'p13', 'p04', 'p07', 'p10'],
      },
      {
        dateLabel: '12월 18~21일 (금/토/월)',
        productIds: ['p16', 'p01', 'p15', 'p12', 'p05', 'p08', 'p09'],
      },
      {
        dateLabel: '12월 22~24일 (화/수/목)',
        productIds: ['p11', 'p16', 'p13', 'p15', 'p19', 'p17', 'p18'],
      },
    ],
    nextWeekNotice: '식단이 곧 등록될 예정이에요.',
  },
  {
    id: 'kids',
    name: '꼬마소반 식단',
    image: 'm5-kids.jpg',
    composition: '국 1 + 메인 1 + 밥류 1 + 반찬 2',
    discountRate: 10,
    salePrice: 29900,
    originalPrice: 33200,
    badgeText: '첫 구독 3회 즉시 할인!',
    targetNote: '만 3~7세 아이 맞춤 저염',
    weeklyRounds: [
      {
        dateLabel: '12월 15~17일 (화/수/목)',
        productIds: ['p02', 'k3', 'p03', 'k1', 'k2', 'p07'],
      },
      {
        dateLabel: '12월 18~21일 (금/토/월)',
        productIds: ['k4', 'k2', 'p03', 'p05', 'p09', 'k1'],
      },
      {
        dateLabel: '12월 22~24일 (화/수/목)',
        productIds: ['p02', 'k3', 'p03', 'p04', 'p17', 'k2'],
      },
    ],
    nextWeekNotice: '식단이 곧 등록될 예정이에요.',
  },
  {
    id: 'kids-plus',
    name: '든든한 꼬마소반 식단',
    image: 'm5-kids.jpg',
    composition: '국 1 + 메인 1 + 밥류 1 + 반찬 5',
    discountRate: 14,
    salePrice: 37900,
    originalPrice: 44100,
    badgeText: '첫 구독 3회 즉시 할인!',
    targetNote: '형제·자매가 있는 가정 추천',
    weeklyRounds: [
      {
        dateLabel: '12월 15~17일 (화/수/목)',
        productIds: ['p02', 'k3', 'p03', 'k1', 'k2', 'p07', 'p04'],
      },
      {
        dateLabel: '12월 18~21일 (금/토/월)',
        productIds: ['k4', 'k2', 'p03', 'p05', 'p09', 'p19', 'k1'],
      },
      {
        dateLabel: '12월 22~24일 (화/수/목)',
        productIds: ['p02', 'k3', 'p03', 'p17', 'p08', 'p07', 'k2'],
      },
    ],
    nextWeekNotice: '식단이 곧 등록될 예정이에요.',
  },
];

export const RANKING_TABS: {key: 'sales' | 'review' | 'reorder'; label: string; productIds: string[]}[] = [
  {key: 'sales', label: '판매량', productIds: ['p10', 'p18', 'p04', 'p08', 'p07', 'p12']},
  {key: 'review', label: '후기', productIds: ['p12', 'k1', 'p13', 'p09', 'p06', 'p14']},
  {key: 'reorder', label: '재구매', productIds: ['p04', 'p07', 'p10', 'k2', 'p19', 'p01']},
];

export const PRODUCT_SAMPLE_REVIEWS = [
  {
    author: '정*은',
    date: '2026.12.10',
    rating: 5,
    tag: '재구매 4회',
    content:
      '간이 자극적이지 않고 집에서 막 무친 것처럼 신선해요. 소용량이라 남기지 않고 딱 한두 끼에 깔끔하게 비울 수 있어 좋습니다.',
  },
  {
    author: '한*호',
    date: '2026.12.06',
    rating: 5,
    tag: '새벽배송',
    content:
      '출근 전에 문앞에 차갑게 잘 도착해 있었어요. 아이스팩 포장도 깔끔하고 국물 흐른 곳 하나 없이 정갈했습니다.',
  },
  {
    author: '서*영',
    date: '2026.12.02',
    rating: 5,
    tag: '정기구독 중',
    content:
      '아이랑 같이 먹으려고 주문했는데 맵지 않고 재료 본연의 맛이 살아있어 온 가족이 만족했어요. 다음 주 식단도 기대됩니다.',
  },
];

export const BRAND_PROMISES = [
  {
    num: '01',
    title: '오늘 만든 반찬만',
    subtitle: '당일 새벽 조리 · 당일 출고 원칙',
    desc: '미리 만들어 쌓아두지 않습니다. 매일 새벽 들어온 제철 식재료로 그날 주문된 분량만큼만 정성껏 조리해 신선함을 그대로 전합니다.',
  },
  {
    num: '02',
    title: '덜 짜고 덜 달게',
    subtitle: '재료 본연의 감칠맛을 살린 저염 레시피',
    desc: '강한 양념 대신 다시마·멸치·표고버섯 등 자연 육수와 국산 배즙으로 깊은 맛을 냅니다. 아이부터 어르신까지 매일 먹어도 속이 편안합니다.',
  },
  {
    num: '03',
    title: '소용량으로 버림 없이',
    subtitle: '딱 한두 끼에 비우는 정갈한 소분 포장',
    desc: '냉장고 구석에 남아 버려지는 반찬이 없도록 1~2끼 분량으로 알맞게 담았습니다. 매일 새로운 반찬으로 가볍고 알뜰한 밥상을 차려보세요.',
  },
];

export const DAILY_TIMELINE = [
  {
    time: '새벽 03:00',
    title: '산지 직송 식재료 검수·장보기',
    desc: '국산 무농약 채소와 한우·한돈 원재료의 신선도와 온도를 꼼꼼히 확인합니다.',
  },
  {
    time: '새벽 05:00',
    title: 'HACCP 공방 당일 조리 시작',
    desc: '한식 조리 전문가들이 나물 데치기부터 육수 우리기, 메인 요리까지 소량씩 정성껏 만듭니다.',
  },
  {
    time: '오전 07:00',
    title: '급속 냉각 및 위생 밀봉 포장',
    desc: '갓 조리한 반찬의 식감을 지키기 위해 빠르게 식힌 뒤 1회분씩 위생 용기에 밀봉합니다.',
  },
  {
    time: '다음날 새벽 07:00 전',
    title: '콜드체인 새벽배송 문앞 도착',
    desc: '친환경 보냉 패키지에 담아 출근·등원 전 우리 집 문앞까지 신선하게 전달합니다.',
  },
];

export const WELCOME_COUPONS = [
  {title: '첫 주문 즉시 할인 쿠폰', amount: '5,000원', condition: '20,000원 이상 구매 시'},
  {title: '정기식단 첫 구독 응원 쿠폰', amount: '10,000원', condition: '정기식단 4회 이상 신청 시'},
  {title: '꼬마소반 체험 할인 쿠폰', amount: '5,000원', condition: '꼬마소반 15,000원 이상 구매 시'},
  {title: '두 번째 주문 감사 쿠폰', amount: '5,000원', condition: '30,000원 이상 구매 시'},
];

export function formatPrice(price: number): string {
  return `${price.toLocaleString('ko-KR')}원`;
}

export function getImageUrl(filename: string): string {
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}images/${filename}`;
}
