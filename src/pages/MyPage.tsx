import React from 'react';
import {Link} from 'react-router-dom';
import {CalendarDays, Gift, Heart, ShoppingBag} from 'lucide-react';
import {PRODUCT_MAP, WELCOME_COUPONS, formatPrice} from '../content';
import {useStore} from '../context/StoreContext';
import {ProductCard} from '../components/ProductCard';

export function MyPage() {
  const {wishlist, subscriptions, orders, openModal} = useStore();
  const wishedProducts = wishlist.map((id) => PRODUCT_MAP[id]).filter(Boolean);

  return (
    <div className="bg-white py-8 md:py-12 min-h-[60vh]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 space-y-10">
        {/* Top Profile Summary */}
        <div className="bg-[#FBF6EE] rounded-[10px] border border-[#E8E1D7] p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[12.5px] font-bold text-[#A4472B]">마이소반 (데모)</p>
            <h1 className="font-serif-kr font-bold text-[24px] md:text-[28px] text-[#2B2622] mt-1">
              오늘도 따뜻한 집밥 되세요
            </h1>
            <p className="text-[13.5px] text-[#6B625B] mt-1">
              찜한 반찬과 데모 주문·구독 내역은 현재 브라우저에 저장됩니다.
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => openModal('coupon')}
              className="px-4 py-2.5 rounded-[10px] bg-white border border-[#E8E1D7] hover:border-[#A4472B] text-[13.5px] font-semibold text-[#2B2622] inline-flex items-center gap-1.5 transition-colors"
            >
              <Gift className="w-4 h-4 text-[#A4472B]" />
              <span>쿠폰함 ({WELCOME_COUPONS.length})</span>
            </button>
            <button
              type="button"
              onClick={() => openModal('auth')}
              className="px-4 py-2.5 rounded-[10px] bg-[#A4472B] hover:bg-[#7A3320] text-white text-[13.5px] font-semibold transition-colors"
            >
              로그인 안내
            </button>
          </div>
        </div>

        {/* Wishlist Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#A4472B]" />
              <h2 className="font-serif-kr font-bold text-[21px] text-[#2B2622]">
                찜한 반찬 ({wishedProducts.length})
              </h2>
            </div>
            <Link to="/shop" className="text-[13px] text-[#6B625B] hover:text-[#A4472B]">
              반찬 더 보기 ›
            </Link>
          </div>

          {wishedProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {wishedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-[10px] border border-[#E8E1D7] text-center text-[14px] text-[#6B625B]">
              아직 찜한 반찬이 없어요. 상품 카드의 하트 버튼을 눌러 저장해 보세요.
            </div>
          )}
        </section>

        {/* Demo Subscriptions & Orders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="p-6 rounded-[10px] border border-[#E8E1D7] space-y-4">
            <div className="flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-[#4E6B4A]" />
              <h2 className="font-serif-kr font-bold text-[19px] text-[#2B2622]">
                정기식단 신청 내역 ({subscriptions.length})
              </h2>
            </div>
            {subscriptions.length > 0 ? (
              <div className="space-y-3">
                {subscriptions.map((sub) => (
                  <div
                    key={sub.id}
                    className="p-4 rounded-[8px] bg-[#EEF1E8]/60 border border-[#DFE5D5] text-[13.5px] space-y-1"
                  >
                    <div className="flex justify-between font-bold text-[#2B2622]">
                      <span>{sub.planName}</span>
                      <span className="text-[#A4472B] tabular-nums">
                        {formatPrice(sub.totalPrice)}
                      </span>
                    </div>
                    <p className="text-[#6B625B]">
                      {sub.deliveryDays} · {sub.rounds}회 배송 · 신청일 {sub.createdAt}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[13.5px] text-[#6B625B]">
                신청한 정기식단이 없습니다.{' '}
                <Link to="/subscribe" className="text-[#A4472B] underline">
                  정기식단 보러가기
                </Link>
              </p>
            )}
          </section>

          <section className="p-6 rounded-[10px] border border-[#E8E1D7] space-y-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#A4472B]" />
              <h2 className="font-serif-kr font-bold text-[19px] text-[#2B2622]">
                최근 주문 내역 ({orders.length})
              </h2>
            </div>
            {orders.length > 0 ? (
              <div className="space-y-3">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-4 rounded-[8px] bg-[#FBF6EE] border border-[#E8E1D7] text-[13.5px] space-y-1"
                  >
                    <div className="flex justify-between font-bold text-[#2B2622]">
                      <span className="truncate pr-2">{ord.summaryTitle}</span>
                      <span className="text-[#A4472B] tabular-nums shrink-0">
                        {formatPrice(ord.totalPrice)}
                      </span>
                    </div>
                    <p className="text-[#6B625B]">
                      주문번호 {ord.id} · 총 {ord.itemsCount}개 · {ord.createdAt}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[13.5px] text-[#6B625B]">
                최근 주문 내역이 없습니다. 장바구니에서 데모 주문을 체험해 보세요.
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
