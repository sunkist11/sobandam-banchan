import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {ChevronLeft, ChevronRight, CalendarClock, Info} from 'lucide-react';
import {MEAL_PLANS, PRODUCT_MAP, formatPrice} from '../../content';
import {SafeImage} from '../SafeImage';

export function WeeklyMealSection() {
  const [selectedPlanId, setSelectedPlanId] = useState(MEAL_PLANS[0].id);
  const [weekMode, setWeekMode] = useState<'current' | 'next'>('current');
  const [showCompositionInfo, setShowCompositionInfo] = useState(false);

  const selectedPlan =
    MEAL_PLANS.find((plan) => plan.id === selectedPlanId) || MEAL_PLANS[0];

  return (
    <section className="py-14 md:py-18 bg-[#FBF6EE]/65 border-y border-[#E8E1D7]/70">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7">
          <div>
            <h2 className="font-serif-kr font-bold text-[24px] md:text-[28px] text-[#2B2622]">
              이번주 정기식단
            </h2>
            <p className="text-[14px] text-[#6B625B] mt-1">
              반찬 고민될 때, 소반담이 대신 짜드리는 한 주 식단
            </p>
          </div>
          <Link
            to="/subscribe"
            className="text-[13.5px] font-medium text-[#6B625B] hover:text-[#A4472B] inline-flex items-center gap-0.5 self-start sm:self-auto whitespace-nowrap"
          >
            <span>전체보기</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Main White 2-Column Card */}
        <div className="bg-white rounded-[10px] border border-[#E8E1D7] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Sage Vertical Tabs (Horizontal scroll on mobile/tablet) */}
          <div className="lg:col-span-3 bg-[#EEF1E8] p-3 lg:p-4 border-b lg:border-b-0 lg:border-r border-[#E8E1D7]">
            <div className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible no-scrollbar">
              {MEAL_PLANS.map((plan) => {
                const active = plan.id === selectedPlan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => {
                      setSelectedPlanId(plan.id);
                      setShowCompositionInfo(false);
                    }}
                    className={`px-3.5 py-2.5 rounded-[8px] text-left text-[13.5px] transition-colors whitespace-nowrap lg:whitespace-normal shrink-0 flex items-center justify-between gap-2 ${
                      active
                        ? 'bg-[#A4472B] text-white font-bold'
                        : 'text-[#2B2622] hover:bg-white/70 font-medium'
                    }`}
                  >
                    <span>{plan.name}</span>
                    <span
                      className={`text-[11px] tabular-nums ${
                        active ? 'text-white/90' : 'text-[#A4472B]'
                      }`}
                    >
                      {plan.discountRate}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Schedule Area */}
          <div className="lg:col-span-9 p-5 md:p-7 flex flex-col justify-between">
            <div>
              {/* Top Plan Header + Composition Chip */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E8E1D7]">
                <div>
                  <h3 className="font-serif-kr font-bold text-[20px] md:text-[22px] text-[#2B2622]">
                    {selectedPlan.name}
                  </h3>
                  <p className="text-[13px] text-[#6B625B] mt-0.5">
                    {selectedPlan.composition} · {selectedPlan.targetNote}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCompositionInfo((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EEF1E8] hover:bg-[#E2E8D8] text-[#2B2622] text-[12.5px] font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <Info className="w-3.5 h-3.5 text-[#4E6B4A]" />
                  <span>구성 안내</span>
                </button>
              </div>

              {showCompositionInfo && (
                <div className="mt-4 p-3.5 rounded-[10px] bg-[#FBF6EE] border border-[#E8E1D7] text-[13px] text-[#6B625B] leading-relaxed">
                  <strong className="text-[#2B2622]">{selectedPlan.name}</strong>은 회차당{' '}
                  <strong className="text-[#A4472B]">{selectedPlan.composition}</strong>으로
                  구성되며, 전 회차 무료 새벽배송이 적용됩니다. 배송 전날 오후 3시까지
                  건너뛰기·요일 변경이 가능합니다.
                </div>
              )}

              {/* Weekly Rounds OR Next Week Empty State */}
              {weekMode === 'current' ? (
                <div className="mt-6 space-y-6">
                  {selectedPlan.weeklyRounds.map((round) => (
                    <div key={round.dateLabel} className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[14px] font-bold text-[#2B2622]">
                          {round.dateLabel}
                        </span>
                        <span className="text-[12px] text-[#6B625B]">
                          · 총 {round.productIds.length}종
                        </span>
                      </div>

                      <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-7 gap-3">
                        {round.productIds.map((pid, i) => {
                          const product = PRODUCT_MAP[pid];
                          if (!product) return null;
                          return (
                            <Link
                              key={`${round.dateLabel}-${pid}-${i}`}
                              to={`/product/${product.id}`}
                              className="group flex flex-col items-center text-center"
                            >
                              <div className="w-full aspect-square max-w-[88px] rounded-[10px] overflow-hidden border border-[#E8E1D7] bg-[#F3ECE1]">
                                <SafeImage
                                  filename={product.image}
                                  alt={product.name}
                                  iconSize="sm"
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                                />
                              </div>
                              <span className="mt-1.5 text-[11.5px] text-[#2B2622] group-hover:text-[#A4472B] leading-snug line-clamp-2">
                                {product.name.replace('[꼬마소반] ', '')}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="my-12 py-12 px-4 rounded-[10px] bg-[#FBF6EE] border border-[#E8E1D7] text-center space-y-2.5">
                  <CalendarClock className="w-9 h-9 text-[#A4472B] mx-auto" />
                  <p className="font-serif-kr font-bold text-[18px] text-[#2B2622]">
                    {selectedPlan.nextWeekNotice}
                  </p>
                  <p className="text-[13px] text-[#6B625B]">
                    매주 수요일 오전 10시에 다음 주 제철 식단표가 업데이트됩니다.
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Week Toggle + Savings Box + Primary CTA */}
            <div className="mt-8 pt-6 border-t border-[#E8E1D7] space-y-5">
              {/* Prev / Next Week Buttons */}
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setWeekMode('current')}
                  disabled={weekMode === 'current'}
                  className={`inline-flex items-center gap-1 px-4 py-2 rounded-full border text-[13px] font-medium transition-colors ${
                    weekMode === 'current'
                      ? 'border-[#E8E1D7] text-[#B5ABA0] bg-[#FAF8F5] cursor-not-allowed'
                      : 'border-[#2B2622] text-[#2B2622] hover:bg-[#FBF6EE]'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>이전주 식단</span>
                </button>
                <span className="text-[#D8CFC4]" aria-hidden="true">
                  |
                </span>
                <button
                  type="button"
                  onClick={() => setWeekMode('next')}
                  disabled={weekMode === 'next'}
                  className={`inline-flex items-center gap-1 px-4 py-2 rounded-full border text-[13px] font-medium transition-colors ${
                    weekMode === 'next'
                      ? 'border-[#E8E1D7] text-[#B5ABA0] bg-[#FAF8F5] cursor-not-allowed'
                      : 'border-[#2B2622] text-[#2B2622] hover:bg-[#FBF6EE]'
                  }`}
                >
                  <span>다음주 식단</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Savings Comparison Box + Subscribe Button */}
              <div className="flex flex-col items-center gap-3">
                <div className="relative w-full max-w-[520px] pt-3">
                  {/* Primary Speech Bubble */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
                    <div className="relative bg-[#A4472B] text-white text-[12px] font-bold px-3.5 py-1 rounded-full whitespace-nowrap">
                      최대 18% 절약!
                      <span
                        className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-2 h-2 bg-[#A4472B] rotate-45"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="bg-[#FBF6EE] border border-[#E8E1D7] rounded-[10px] px-5 py-4 text-center">
                    <p className="text-[13.5px] text-[#6B625B]">
                      개별 구매 대신 구독하면{' '}
                      <span className="line-through text-[#9A9086] tabular-nums">
                        {formatPrice(selectedPlan.originalPrice)}
                      </span>{' '}
                      <span className="text-[#2B2622] font-bold text-[16px] ml-1 tabular-nums">
                        {formatPrice(selectedPlan.salePrice)}
                      </span>
                      <span className="text-[#A4472B] font-bold text-[13.5px] ml-1.5 tabular-nums">
                        ({selectedPlan.discountRate}% 할인)
                      </span>
                    </p>
                  </div>
                </div>

                <Link
                  to={`/subscribe?plan=${selectedPlan.id}`}
                  className="w-full max-w-[520px] py-3.5 rounded-[10px] bg-[#A4472B] hover:bg-[#7A3320] text-white text-[15px] font-bold text-center transition-colors"
                >
                  정기식단 구독하기
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
