import React, {useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {Swiper, SwiperSlide} from 'swiper/react';
import type {Swiper as SwiperType} from 'swiper';
import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react';
import {
  CUSTOMER_REVIEW_TABS,
  KIDS_SECTION_IDS,
  MD_RECOMMEND_TABS,
  MEAL_PLANS,
  MONTHLY_SOBAN_IDS,
  NEW_ARRIVAL_IDS,
  PRODUCT_MAP,
  QUICK_CATEGORIES_EXTRA,
  QUICK_CATEGORIES_PRIMARY,
  RANKING_TABS,
  formatPrice,
} from '../content';
import {useStore} from '../context/StoreContext';
import {HeroSlider} from '../components/home/HeroSlider';
import {WeeklyMealSection} from '../components/home/WeeklyMealSection';
import {ProductSlider} from '../components/ProductSlider';
import {ProductBadge} from '../components/ProductBadge';
import {SafeImage} from '../components/SafeImage';
import {
  CouponGraphic,
  KidsApronIllustration,
  ReviewPersonIllustration,
} from '../components/Illustrations';

function getProductsByIds(ids: string[]) {
  return ids.map((id) => PRODUCT_MAP[id]).filter(Boolean);
}

export function HomePage() {
  const {addToCart, addManyToCart, openModal} = useStore();
  const [showMoreCategories, setShowMoreCategories] = useState(false);
  const [activeMdTab, setActiveMdTab] = useState(MD_RECOMMEND_TABS[0].label);
  const [activeReviewId, setActiveReviewId] = useState(CUSTOMER_REVIEW_TABS[0].id);
  const [activeRankKey, setActiveRankKey] = useState<'sales' | 'review' | 'reorder'>('sales');
  const mealSwiperRef = useRef<SwiperType | null>(null);

  const mdCurrentProducts = getProductsByIds(
    MD_RECOMMEND_TABS.find((t) => t.label === activeMdTab)?.productIds || []
  );
  const monthlyProducts = getProductsByIds(MONTHLY_SOBAN_IDS);
  const newArrivalProducts = getProductsByIds(NEW_ARRIVAL_IDS);
  const kidsProducts = getProductsByIds(KIDS_SECTION_IDS);
  const activeReview =
    CUSTOMER_REVIEW_TABS.find((r) => r.id === activeReviewId) || CUSTOMER_REVIEW_TABS[0];
  const reviewProducts = getProductsByIds(activeReview.productIds);
  const activeRankProducts = getProductsByIds(
    RANKING_TABS.find((r) => r.key === activeRankKey)?.productIds || []
  );
  const featuredMealPlans = MEAL_PLANS.slice(0, 6);

  return (
    <div className="bg-white">
      {/* ① 메인 비주얼 슬라이더 */}
      <HeroSlider />

      {/* ② 원형 퀵카테고리 8개 + 더보기 */}
      <section className="py-10 md:py-12">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 gap-x-3 gap-y-5">
            {QUICK_CATEGORIES_PRIMARY.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                className="group flex flex-col items-center text-center"
              >
                <div className="relative w-[72px] h-[72px] sm:w-[86px] sm:h-[86px] lg:w-[100px] lg:h-[100px]">
                  <div className="w-full h-full rounded-full overflow-hidden border border-[#E8E1D7] bg-[#F3ECE1]">
                    <SafeImage
                      filename={item.image}
                      alt={item.name}
                      iconSize="sm"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>
                  {item.recommended && (
                    <span className="absolute -top-1 -right-1 px-2 py-0.5 rounded-full bg-[#A4472B] text-white text-[10px] font-bold leading-tight">
                      추천
                    </span>
                  )}
                </div>
                <span className="mt-2.5 text-[12.5px] sm:text-[13.5px] font-medium text-[#2B2622] group-hover:text-[#A4472B] transition-colors whitespace-nowrap">
                  {item.name}
                </span>
              </Link>
            ))}
          </div>

          {showMoreCategories && (
            <div className="mt-6 pt-6 border-t border-[#E8E1D7] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {QUICK_CATEGORIES_EXTRA.map((cat) => (
                <Link
                  key={cat.name}
                  to={`/shop?category=${encodeURIComponent(cat.category)}`}
                  className="px-4 py-3.5 rounded-[10px] bg-[#FBF6EE] hover:bg-[#EEF1E8] border border-[#E8E1D7] transition-colors text-center"
                >
                  <p className="text-[14px] font-bold text-[#2B2622]">{cat.name}</p>
                  <p className="text-[12px] text-[#6B625B] mt-0.5">{cat.desc}</p>
                </Link>
              ))}
            </div>
          )}

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setShowMoreCategories((prev) => !prev)}
              className="inline-flex items-center gap-1 px-5 py-2 rounded-full border border-[#E8E1D7] hover:border-[#A4472B] text-[13px] font-medium text-[#6B625B] hover:text-[#A4472B] transition-colors"
            >
              <span>{showMoreCategories ? '접기' : '더보기'}</span>
              {showMoreCategories ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* ③ 가로형 띠배너 1 (세이지 배경) */}
      <section className="pb-12 md:pb-16">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <Link
            to="/subscribe"
            className="group relative flex items-center justify-between bg-[#EEF1E8] rounded-[10px] overflow-hidden min-h-[112px] md:min-h-[132px] border border-[#DFE5D5]"
          >
            <div className="relative z-10 px-6 md:px-10 py-6 space-y-1.5">
              <p className="font-serif-kr font-bold text-[19px] sm:text-[22px] md:text-[25px] text-[#2B2622] leading-snug">
                문앞까지 오는 프리미엄 정기식단
              </p>
              <span className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#4E6B4A] group-hover:text-[#A4472B] transition-colors">
                <span>정기식단 바로가기</span>
                <ChevronRight className="w-4 h-4" />
              </span>
            </div>

            <div className="w-[38%] sm:w-[34%] md:w-[360px] self-stretch shrink-0 overflow-hidden">
              <SafeImage
                filename="b1-tray.jpg"
                alt="문앞까지 오는 프리미엄 정기식단"
                iconSize="md"
                className="w-full h-full object-cover object-right group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
          </Link>
        </div>
      </section>

      {/* ④ MD 추천반찬 */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="text-center md:text-left mb-6">
            <h2 className="font-serif-kr font-bold text-[24px] md:text-[28px] text-[#2B2622]">
              MD 추천반찬
            </h2>
            <p className="text-[14px] text-[#6B625B] mt-1">
              이번 주 소반담 MD가 직접 맛보고 골랐어요.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">
            {MD_RECOMMEND_TABS.map((tab) => {
              const active = tab.label === activeMdTab;
              return (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => setActiveMdTab(tab.label)}
                  className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                    active
                      ? 'bg-[#A4472B] text-white border-[#A4472B]'
                      : 'bg-white text-[#6B625B] border-[#E8E1D7] hover:border-[#A4472B] hover:text-[#A4472B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <ProductSlider products={mdCurrentProducts} sliderKey={`md-${activeMdTab}`} />
        </div>
      </section>

      {/* ⑤ 프로모션 카드 3개 (데스크톱 3열, 모바일 Swiper) */}
      <section className="py-6 md:py-10">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          {/* Desktop / Tablet 3-column grid */}
          <div className="hidden md:grid grid-cols-3 gap-4">
            <Link
              to="/subscribe"
              className="h-[100px] rounded-[10px] bg-[#E3A72F] hover:bg-[#D59A23] px-6 flex items-center justify-between transition-colors"
            >
              <div>
                <p className="text-[12.5px] font-semibold text-[#4A3406]/85">
                  정기식단이 처음이라면
                </p>
                <p className="text-[16px] font-bold text-[#2B2622] mt-1">
                  첫 3회 최대 15% 할인 ›
                </p>
              </div>
              <Sparkles className="w-7 h-7 text-[#2B2622]/75 shrink-0" />
            </Link>

            <button
              type="button"
              onClick={() => openModal('coupon')}
              className="h-[100px] rounded-[10px] bg-[#FBF6EE] hover:bg-[#F5ECDE] border border-[#E8E1D7] px-6 flex items-center justify-between text-left transition-colors"
            >
              <div>
                <p className="text-[12.5px] font-semibold text-[#A4472B]">신규 회원만!</p>
                <p className="text-[16px] font-bold text-[#2B2622] mt-1">
                  25,000원 웰컴 쿠폰팩 ›
                </p>
              </div>
              <CouponGraphic />
            </button>

            <button
              type="button"
              onClick={() => openModal('zipcode')}
              className="h-[100px] rounded-[10px] bg-[#4E6B4A] hover:bg-[#415B3D] px-6 flex items-center justify-between text-left text-white transition-colors"
            >
              <div>
                <p className="text-[12.5px] font-medium text-white/85">
                  더 빠르고 신선하게
                </p>
                <p className="text-[16px] font-bold text-white mt-1">
                  새벽배송 지역 확인 ›
                </p>
              </div>
              <Truck className="w-7 h-7 text-white/90 shrink-0" />
            </button>
          </div>

          {/* Mobile Swiper */}
          <div className="md:hidden">
            <Swiper spaceBetween={12} slidesPerView={1.15} className="!overflow-hidden">
              <SwiperSlide>
                <Link
                  to="/subscribe"
                  className="h-[100px] rounded-[10px] bg-[#E3A72F] px-5 flex items-center justify-between"
                >
                  <div>
                    <p className="text-[12px] font-semibold text-[#4A3406]/85">
                      정기식단이 처음이라면
                    </p>
                    <p className="text-[15.5px] font-bold text-[#2B2622] mt-1">
                      첫 3회 최대 15% 할인 ›
                    </p>
                  </div>
                  <Sparkles className="w-6 h-6 text-[#2B2622]/75 shrink-0" />
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <button
                  type="button"
                  onClick={() => openModal('coupon')}
                  className="w-full h-[100px] rounded-[10px] bg-[#FBF6EE] border border-[#E8E1D7] px-5 flex items-center justify-between text-left"
                >
                  <div>
                    <p className="text-[12px] font-semibold text-[#A4472B]">신규 회원만!</p>
                    <p className="text-[15.5px] font-bold text-[#2B2622] mt-1">
                      25,000원 웰컴 쿠폰팩 ›
                    </p>
                  </div>
                  <CouponGraphic />
                </button>
              </SwiperSlide>
              <SwiperSlide>
                <button
                  type="button"
                  onClick={() => openModal('zipcode')}
                  className="w-full h-[100px] rounded-[10px] bg-[#4E6B4A] px-5 flex items-center justify-between text-left text-white"
                >
                  <div>
                    <p className="text-[12px] font-medium text-white/85">
                      더 빠르고 신선하게
                    </p>
                    <p className="text-[15.5px] font-bold text-white mt-1">
                      새벽배송 지역 확인 ›
                    </p>
                  </div>
                  <Truck className="w-6 h-6 text-white/90 shrink-0" />
                </button>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </section>

      {/* ⑥ 이달의 소반 */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-serif-kr font-bold text-[24px] md:text-[28px] text-[#2B2622]">
                이달의 소반
              </h2>
              <p className="text-[14px] text-[#6B625B] mt-1">
                이번 달 인기반찬 &amp; MD 추천
              </p>
            </div>
            <Link
              to="/shop"
              className="text-[13.5px] font-medium text-[#6B625B] hover:text-[#A4472B] inline-flex items-center gap-0.5 whitespace-nowrap shrink-0"
            >
              <span>전체보기</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <ProductSlider products={monthlyProducts} sliderKey="monthly-soban" />
        </div>
      </section>

      {/* ⑦ 새로 나온 반찬 */}
      <section className="py-12 md:py-16 border-t border-[#E8E1D7]/70">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-serif-kr font-bold text-[24px] md:text-[28px] text-[#2B2622]">
                새로 나온 반찬
              </h2>
              <p className="text-[14px] text-[#6B625B] mt-1">갓 나온 겨울 신메뉴</p>
            </div>
            <Link
              to="/shop?sort=new"
              className="text-[13.5px] font-medium text-[#6B625B] hover:text-[#A4472B] inline-flex items-center gap-0.5 whitespace-nowrap shrink-0"
            >
              <span>전체보기</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <ProductSlider products={newArrivalProducts} sliderKey="new-arrivals" />
        </div>
      </section>

      {/* ⑧ 고객이 추천하는 진짜 추천 반찬 */}
      <section className="py-14 md:py-18 bg-[#FAF7F2] border-y border-[#E8E1D7]/70">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="mb-6">
            <h2 className="font-serif-kr font-bold text-[24px] md:text-[28px] text-[#2B2622]">
              고객이 추천하는 진짜 추천 반찬
            </h2>
            <p className="text-[14px] text-[#6B625B] mt-1">
              실제 단골 고객님들이 자주 담는 장바구니를 그대로 만나보세요.
            </p>
          </div>

          {/* 4 Customer Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">
            {CUSTOMER_REVIEW_TABS.map((tab) => {
              const active = tab.id === activeReview.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveReviewId(tab.id)}
                  className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                    active
                      ? 'bg-[#A4472B] text-white border-[#A4472B]'
                      : 'bg-white text-[#6B625B] border-[#E8E1D7] hover:border-[#A4472B] hover:text-[#A4472B]'
                  }`}
                >
                  {tab.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Large Square Review Photo */}
            <div className="lg:col-span-5">
              <div className="aspect-square w-full h-full rounded-[10px] overflow-hidden border border-[#E8E1D7] bg-[#F3ECE1]">
                <SafeImage
                  filename={activeReview.image}
                  alt={`${activeReview.customerName}님의 소반담 밥상 후기`}
                  iconSize="lg"
                  showLabelOnFallback
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Cream Box + 5 Mini Products + Bulk Add Button */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-5">
              <div className="bg-[#FBF6EE] border border-[#E8E1D7] rounded-[10px] p-5 md:p-6 flex items-center justify-between gap-4">
                <div className="space-y-2 min-w-0">
                  <p className="text-[14px] font-bold text-[#A4472B]">
                    {activeReview.customerName}님의 장바구니
                  </p>
                  <p className="text-[15px] md:text-[16px] text-[#2B2622] leading-[1.65] font-medium line-clamp-3">
                    &ldquo;{activeReview.quote}&rdquo;
                  </p>
                </div>
                <ReviewPersonIllustration />
              </div>

              {/* 5 Mini Product Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {reviewProducts.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    className="group bg-white rounded-[10px] border border-[#E8E1D7] p-2.5 flex flex-col"
                  >
                    <div className="aspect-square w-full rounded-[8px] overflow-hidden bg-[#F3ECE1]">
                      <SafeImage
                        filename={product.image}
                        alt={product.name}
                        iconSize="sm"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                    <p className="mt-2 text-[12px] font-semibold text-[#2B2622] group-hover:text-[#A4472B] line-clamp-2 leading-snug flex-1">
                      {product.name}
                    </p>
                    <p className="mt-1 text-[12.5px] font-bold text-[#2B2622] tabular-nums">
                      {formatPrice(product.price)}
                    </p>
                  </Link>
                ))}
              </div>

              <button
                type="button"
                onClick={() => addManyToCart(activeReview.productIds)}
                className="w-full py-3.5 rounded-[10px] border border-[#A4472B] text-[#A4472B] hover:bg-[#A4472B] hover:text-white font-bold text-[14.5px] transition-colors inline-flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>장바구니에 한번에 담기</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ⑨ 가로형 띠배너 2 (크림 배경 + 원형 크롭) */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <Link
            to="/brand"
            className="group flex items-center justify-between gap-4 bg-[#FBF6EE] hover:bg-[#F6EFE2] border border-[#E8E1D7] rounded-[10px] px-6 md:px-10 py-6 md:py-7 transition-colors"
          >
            <div className="space-y-1.5">
              <p className="font-serif-kr font-bold text-[19px] sm:text-[22px] md:text-[24px] text-[#2B2622]">
                HACCP 기준으로 관리하는 반찬 공방
              </p>
              <span className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#A4472B]">
                <span>매일 새벽 만드는 과정 보기</span>
                <ChevronRight className="w-4 h-4" />
              </span>
            </div>
            <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-2 border-white shrink-0 bg-[#F3ECE1]">
              <SafeImage
                filename="p19-sigeumchi.jpg"
                alt="시금치 나물 반찬 공방"
                iconSize="sm"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </Link>
        </div>
      </section>

      {/* ⑩ 꼬마소반 섹션 (상단 60% 피치 띠 + 우측 상단 아이 일러스트 SVG) */}
      <section className="relative py-12 md:py-16">
        <div
          className="absolute inset-x-0 top-0 h-[60%] bg-[#FFE6D3] pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div className="space-y-1">
              <h2 className="font-serif-kr font-bold text-[25px] md:text-[30px] text-[#2B2622]">
                꼬마소반
              </h2>
              <p className="text-[14px] text-[#5B4538]">
                만 3살부터 시작하는 우리 아이 반찬
              </p>
              <Link
                to="/shop?category=꼬마소반"
                className="inline-flex items-center gap-0.5 text-[13.5px] font-semibold text-[#A4472B] hover:underline pt-1"
              >
                <span>전체보기</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="hidden sm:block shrink-0 -mb-2">
              <KidsApronIllustration />
            </div>
          </div>

          <ProductSlider products={kidsProducts} sliderKey="kids-soban" />
        </div>
      </section>

      {/* ⑪ 정기식단 카드 6개 Swiper */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-serif-kr font-bold text-[24px] md:text-[28px] text-[#2B2622]">
                정기식단
              </h2>
              <p className="text-[14px] text-[#6B625B] mt-1">
                매주 달라지는 제철 메뉴를 할인된 가격으로 받아보세요.
              </p>
            </div>
            <Link
              to="/subscribe"
              className="text-[13.5px] font-medium text-[#6B625B] hover:text-[#A4472B] inline-flex items-center gap-0.5 whitespace-nowrap shrink-0"
            >
              <span>전체보기</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative">
            <Swiper
              onSwiper={(swiper) => {
                mealSwiperRef.current = swiper;
              }}
              spaceBetween={14}
              slidesPerView={2.2}
              breakpoints={{
                768: {slidesPerView: 3, spaceBetween: 18},
                1024: {slidesPerView: 4, spaceBetween: 20},
              }}
              className="!overflow-hidden"
            >
              {featuredMealPlans.map((plan) => (
                <SwiperSlide key={plan.id} className="!h-auto">
                  <Link
                    to={`/subscribe?plan=${plan.id}`}
                    className="group flex flex-col h-full"
                  >
                    <div className="relative aspect-[4/3] w-full rounded-[10px] overflow-hidden border border-[#E8E1D7] bg-[#F3ECE1]">
                      <SafeImage
                        filename={plan.image}
                        alt={plan.name}
                        iconSize="md"
                        showLabelOnFallback
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      {/* Top-left Primary Circular Discount Rate Badge */}
                      <div className="absolute top-3 left-3 w-11 h-11 rounded-full bg-[#A4472B] text-white flex flex-col items-center justify-center leading-none tabular-nums">
                        <span className="text-[13px] font-bold">{plan.discountRate}%</span>
                        <span className="text-[9px] opacity-90 mt-0.5">OFF</span>
                      </div>
                    </div>

                    <div className="pt-3 flex flex-col flex-1">
                      <div className="mb-1.5">
                        <ProductBadge type="무료배송" />
                      </div>
                      <h3 className="text-[15.5px] font-bold text-[#2B2622] group-hover:text-[#A4472B] transition-colors">
                        {plan.name}
                      </h3>
                      <p className="text-[12.5px] text-[#6B625B] mt-0.5">
                        {plan.badgeText}
                      </p>
                      <div className="mt-2 flex items-baseline gap-1.5 flex-wrap tabular-nums">
                        <span className="text-[15px] font-bold text-[#A4472B]">
                          {plan.discountRate}%
                        </span>
                        <span className="text-[16px] font-bold text-[#2B2622]">
                          {formatPrice(plan.salePrice)}
                        </span>
                        <span className="text-[12.5px] text-[#9A9086] line-through">
                          {formatPrice(plan.originalPrice)}
                        </span>
                      </div>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>

            <button
              type="button"
              onClick={() => {
                if (mealSwiperRef.current?.isEnd) {
                  mealSwiperRef.current?.slideTo(0);
                } else {
                  mealSwiperRef.current?.slideNext();
                }
              }}
              aria-label="다음 정기식단 보기"
              className="flex absolute right-1 md:-right-4 top-[32%] z-10 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/95 border border-[#E8E1D7] text-[#2B2622] hover:border-[#A4472B] hover:text-[#A4472B] items-center justify-center transition-colors shadow-xs"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* ⑫ 이번주 정기식단 */}
      <WeeklyMealSection />

      {/* ⑬ 반찬 순위 (연회색 배경) */}
      <section className="py-14 md:py-18 bg-[#F5F4F1]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-serif-kr font-bold text-[24px] md:text-[28px] text-[#2B2622]">
                반찬 순위
              </h2>
              <p className="text-[14px] text-[#6B625B] mt-1">
                최근 2주간 가장 많이 담긴 반찬이에요!
              </p>
            </div>

            {/* 3 Underline Tabs */}
            <div className="flex items-center gap-6 border-b border-[#E0DAD0]">
              {RANKING_TABS.map((tab) => {
                const active = tab.key === activeRankKey;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveRankKey(tab.key)}
                    className={`pb-2.5 text-[14.5px] font-bold transition-colors relative whitespace-nowrap ${
                      active ? 'text-[#A4472B]' : 'text-[#6B625B] hover:text-[#2B2622]'
                    }`}
                  >
                    {tab.label}
                    {active && (
                      <span className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#A4472B]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column List of 6 Ranked Products */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {activeRankProducts.map((product, index) => {
              const rank = index + 1;
              const isTopThree = rank <= 3;
              return (
                <div
                  key={`${activeRankKey}-${product.id}`}
                  className="bg-white rounded-[10px] border border-[#E8E1D7] p-3.5 sm:p-4 flex items-center gap-3.5 sm:gap-4"
                >
                  {/* Rank Box */}
                  <div
                    className={`w-8 h-8 rounded-[8px] flex items-center justify-center text-[15px] font-bold shrink-0 tabular-nums ${
                      isTopThree
                        ? 'bg-[#A4472B] text-white'
                        : 'bg-[#ECEAE5] text-[#6B625B]'
                    }`}
                  >
                    {rank}
                  </div>

                  {/* Small Thumbnail */}
                  <Link
                    to={`/product/${product.id}`}
                    className="w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-[8px] overflow-hidden border border-[#E8E1D7] bg-[#F3ECE1] shrink-0"
                  >
                    <SafeImage
                      filename={product.image}
                      alt={product.name}
                      iconSize="sm"
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  {/* Product Info */}
                  <Link
                    to={`/product/${product.id}`}
                    className="flex-1 min-w-0 group"
                  >
                    {product.badges.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-1">
                        {product.badges.map((badge) => (
                          <ProductBadge key={badge} type={badge} />
                        ))}
                      </div>
                    )}
                    <h3 className="text-[14.5px] font-bold text-[#2B2622] group-hover:text-[#A4472B] truncate">
                      {product.name}
                    </h3>
                    <p className="text-[12.5px] text-[#6B625B] truncate mt-0.5">
                      {product.description}
                    </p>
                    <p className="text-[15px] font-bold text-[#2B2622] mt-1 tabular-nums">
                      {formatPrice(product.price)}
                    </p>
                  </Link>

                  {/* Circular Cart Button */}
                  <button
                    type="button"
                    onClick={() => addToCart(product.id, 1)}
                    aria-label={`${product.name} 장바구니 담기`}
                    className="w-10 h-10 rounded-full border border-[#E8E1D7] hover:border-[#A4472B] hover:bg-[#A4472B] text-[#6B625B] hover:text-white flex items-center justify-center shrink-0 transition-colors"
                  >
                    <ShoppingBag className="w-[18px] h-[18px]" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
