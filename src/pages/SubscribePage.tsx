import React, {useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {Check, CheckCircle2, CalendarDays, Truck} from 'lucide-react';
import {MEAL_PLANS, formatPrice} from '../content';
import {useStore} from '../context/StoreContext';
import {SafeImage} from '../components/SafeImage';
import {ProductBadge} from '../components/ProductBadge';

const DELIVERY_DAY_OPTIONS = [
  {id: 'tue-wed-thu', label: '화 / 수 / 목', desc: '주중 저녁 밥상 추천'},
  {id: 'fri-sat-mon', label: '금 / 토 / 월', desc: '주말~월요일 든든하게'},
];

const ROUND_OPTIONS = [
  {rounds: 4, extraDiscount: 0, label: '4회 (2주 체험)'},
  {rounds: 8, extraDiscount: 3, label: '8회 (4주 추천)'},
  {rounds: 12, extraDiscount: 5, label: '12회 (6주 최대혜택)'},
];

export function SubscribePage() {
  const [searchParams] = useSearchParams();
  const {addDemoSubscription, showToast} = useStore();
  const initialPlanId = searchParams.get('plan') || MEAL_PLANS[0].id;

  const [selectedPlanId, setSelectedPlanId] = useState(
    MEAL_PLANS.some((p) => p.id === initialPlanId) ? initialPlanId : MEAL_PLANS[0].id
  );
  const [deliveryDays, setDeliveryDays] = useState(DELIVERY_DAY_OPTIONS[0].label);
  const [rounds, setRounds] = useState<number>(8);
  const [submittedSummary, setSubmittedSummary] = useState<{
    planName: string;
    deliveryDays: string;
    rounds: number;
    finalTotal: number;
  } | null>(null);

  const selectedPlan =
    MEAL_PLANS.find((p) => p.id === selectedPlanId) || MEAL_PLANS[0];
  const roundMeta = ROUND_OPTIONS.find((r) => r.rounds === rounds) || ROUND_OPTIONS[1];

  const originalTotal = selectedPlan.originalPrice * rounds;
  const baseSaleTotal = selectedPlan.salePrice * rounds;
  const extraDiscountAmount = Math.round((baseSaleTotal * roundMeta.extraDiscount) / 100);
  const finalTotal = baseSaleTotal - extraDiscountAmount;
  const totalSavings = originalTotal - finalTotal;

  const handleSubscribe = () => {
    addDemoSubscription({
      planId: selectedPlan.id,
      planName: selectedPlan.name,
      deliveryDays,
      rounds,
      totalPrice: finalTotal,
    });
    setSubmittedSummary({
      planName: selectedPlan.name,
      deliveryDays,
      rounds,
      finalTotal,
    });
    showToast('정기식단 구독 신청(데모)이 접수되었어요');
  };

  return (
    <div className="bg-white py-8 md:py-12">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        {/* Page Header */}
        <div className="bg-[#EEF1E8] rounded-[10px] border border-[#DFE5D5] px-6 md:px-10 py-8 mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-[13px] font-bold text-[#4E6B4A]">
              전 회차 무료 새벽배송 · 언제든 건너뛰기 가능
            </p>
            <h1 className="font-serif-kr font-bold text-[26px] md:text-[34px] text-[#2B2622]">
              소반담 정기식단
            </h1>
            <p className="text-[14.5px] text-[#6B625B]">
              우리 집 식구 수와 입맛에 꼭 맞는 식단을 고르면, 매주 제철 반찬으로 채워 보내드려요.
            </p>
          </div>
          <div className="bg-white rounded-[10px] border border-[#DFE5D5] px-5 py-3.5 text-center shrink-0">
            <p className="text-[12px] text-[#6B625B]">첫 구독 특별 혜택</p>
            <p className="text-[18px] font-bold text-[#A4472B] mt-0.5">최대 18% + 추가 5%</p>
          </div>
        </div>

        {/* Step 1: 8 Meal Plan Cards */}
        <div className="mb-12">
          <h2 className="font-serif-kr font-bold text-[21px] md:text-[24px] text-[#2B2622] mb-5">
            1. 식단 선택 (8종)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MEAL_PLANS.map((plan) => {
              const selected = plan.id === selectedPlan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => {
                    setSelectedPlanId(plan.id);
                    setSubmittedSummary(null);
                  }}
                  className={`text-left rounded-[10px] border p-3.5 transition-colors flex flex-col ${
                    selected
                      ? 'border-[#A4472B] bg-[#FBF6EE]'
                      : 'border-[#E8E1D7] bg-white hover:border-[#A4472B]/50'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full rounded-[8px] overflow-hidden bg-[#F3ECE1]">
                    <SafeImage
                      filename={plan.image}
                      alt={plan.name}
                      iconSize="md"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#A4472B] text-white text-[11.5px] font-bold tabular-nums">
                      {plan.discountRate}% OFF
                    </span>
                    {selected && (
                      <span className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-[#2B2622] text-white flex items-center justify-center">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>

                  <div className="pt-3 flex-1 flex flex-col">
                    <div className="mb-1.5">
                      <ProductBadge type="무료배송" />
                    </div>
                    <h3 className="text-[15.5px] font-bold text-[#2B2622]">{plan.name}</h3>
                    <p className="text-[12.5px] text-[#6B625B] mt-1 leading-snug flex-1">
                      {plan.composition}
                    </p>
                    <div className="mt-3 pt-2.5 border-t border-[#E8E1D7]/70 flex items-baseline gap-1.5 tabular-nums">
                      <span className="text-[14px] font-bold text-[#A4472B]">
                        {plan.discountRate}%
                      </span>
                      <span className="text-[16px] font-bold text-[#2B2622]">
                        {formatPrice(plan.salePrice)}
                      </span>
                      <span className="text-[12px] text-[#9A9086] line-through">
                        {formatPrice(plan.originalPrice)}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2 & 3 + Price Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-8">
            {/* Step 2: Delivery Day Selection */}
            <div className="p-6 rounded-[10px] border border-[#E8E1D7] bg-white space-y-4">
              <div className="flex items-center gap-2">
                <CalendarDays className="w-5 h-5 text-[#A4472B]" />
                <h2 className="font-serif-kr font-bold text-[19px] text-[#2B2622]">
                  2. 희망 배송 요일 선택
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DELIVERY_DAY_OPTIONS.map((opt) => {
                  const active = deliveryDays === opt.label;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setDeliveryDays(opt.label);
                        setSubmittedSummary(null);
                      }}
                      className={`p-4 rounded-[10px] border text-left transition-colors ${
                        active
                          ? 'border-[#A4472B] bg-[#FBF6EE]'
                          : 'border-[#E8E1D7] hover:border-[#A4472B]/50'
                      }`}
                    >
                      <p className="text-[15px] font-bold text-[#2B2622]">{opt.label}</p>
                      <p className="text-[12.5px] text-[#6B625B] mt-0.5">{opt.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Rounds Selection */}
            <div className="p-6 rounded-[10px] border border-[#E8E1D7] bg-white space-y-4">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#A4472B]" />
                <h2 className="font-serif-kr font-bold text-[19px] text-[#2B2622]">
                  3. 구독 회차 선택
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ROUND_OPTIONS.map((opt) => {
                  const active = rounds === opt.rounds;
                  return (
                    <button
                      key={opt.rounds}
                      type="button"
                      onClick={() => {
                        setRounds(opt.rounds);
                        setSubmittedSummary(null);
                      }}
                      className={`p-4 rounded-[10px] border text-left transition-colors ${
                        active
                          ? 'border-[#A4472B] bg-[#FBF6EE]'
                          : 'border-[#E8E1D7] hover:border-[#A4472B]/50'
                      }`}
                    >
                      <p className="text-[16px] font-bold text-[#2B2622] tabular-nums">
                        {opt.rounds}회 배송
                      </p>
                      <p className="text-[12.5px] text-[#6B625B] mt-0.5">{opt.label}</p>
                      {opt.extraDiscount > 0 && (
                        <p className="text-[12px] font-bold text-[#A4472B] mt-1.5">
                          추가 {opt.extraDiscount}% 할인
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Summary Calculator */}
          <div className="lg:col-span-5 bg-[#FBF6EE] rounded-[10px] border border-[#E8E1D7] p-6 space-y-5 lg:sticky lg:top-20">
            <h2 className="font-serif-kr font-bold text-[20px] text-[#2B2622] pb-3 border-b border-[#E8E1D7]">
              예상 구독 금액
            </h2>

            <dl className="space-y-2.5 text-[14px]">
              <div className="flex justify-between gap-2">
                <dt className="text-[#6B625B]">선택 식단</dt>
                <dd className="font-bold text-[#2B2622]">{selectedPlan.name}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#6B625B]">식단 구성</dt>
                <dd className="text-[#2B2622] text-right">{selectedPlan.composition}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#6B625B]">배송 요일 / 회차</dt>
                <dd className="text-[#2B2622] tabular-nums">
                  {deliveryDays} · {rounds}회
                </dd>
              </div>
              <div className="flex justify-between gap-2 pt-2 border-t border-[#E8E1D7]">
                <dt className="text-[#6B625B]">정가 합계</dt>
                <dd className="text-[#8E847B] line-through tabular-nums">
                  {formatPrice(originalTotal)}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#6B625B]">총 할인 혜택</dt>
                <dd className="font-bold text-[#A4472B] tabular-nums">
                  -{formatPrice(totalSavings)}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#6B625B]">배송비</dt>
                <dd className="font-semibold text-[#4E6B4A]">전 회차 무료배송</dd>
              </div>
            </dl>

            <div className="pt-4 border-t border-[#E8E1D7] flex items-baseline justify-between">
              <span className="text-[14.5px] font-bold text-[#2B2622]">최종 예상 금액</span>
              <div className="text-right tabular-nums">
                <p className="text-[24px] font-bold text-[#A4472B]">
                  {formatPrice(finalTotal)}
                </p>
                <p className="text-[12px] text-[#6B625B]">
                  1회당 약 {formatPrice(Math.round(finalTotal / rounds))}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSubscribe}
              className="w-full py-3.5 rounded-[10px] bg-[#A4472B] hover:bg-[#7A3320] text-white text-[15px] font-bold transition-colors"
            >
              구독 신청(데모)
            </button>

            {submittedSummary && (
              <div className="p-4 rounded-[10px] bg-white border border-[#4E6B4A]/40 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[#4E6B4A] font-bold text-[14px]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>데모 구독 신청이 완료되었습니다</span>
                </div>
                <p className="text-[12.5px] text-[#6B625B] leading-relaxed">
                  {submittedSummary.planName} ({submittedSummary.deliveryDays} /{' '}
                  {submittedSummary.rounds}회 · {formatPrice(submittedSummary.finalTotal)}) 내역이
                  마이페이지에 저장되었습니다.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
