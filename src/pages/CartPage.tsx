import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react';
import {BRAND, PRODUCT_MAP, formatPrice} from '../content';
import {useStore} from '../context/StoreContext';
import {SafeImage} from '../components/SafeImage';

export function CartPage() {
  const {
    cart,
    updateCartQty,
    removeFromCart,
    clearCart,
    addDemoOrder,
    showToast,
  } = useStore();
  const [completedOrder, setCompletedOrder] = useState<{
    count: number;
    total: number;
  } | null>(null);

  const detailedItems = cart
    .map((item) => {
      const product = PRODUCT_MAP[item.productId];
      return product ? {...item, product} : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const subtotal = detailedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const remainingForFreeShipping = Math.max(0, BRAND.freeShippingThreshold - subtotal);
  const progressPercent = Math.min(
    100,
    Math.round((subtotal / BRAND.freeShippingThreshold) * 100)
  );
  const shippingFee =
    subtotal === 0 || remainingForFreeShipping === 0 ? 0 : BRAND.shippingFee;
  const finalTotal = subtotal + shippingFee;

  const handleCheckout = () => {
    if (detailedItems.length === 0) return;
    const totalCount = detailedItems.reduce((sum, i) => sum + i.quantity, 0);
    const firstName = detailedItems[0].product.name;
    const summaryTitle =
      detailedItems.length > 1
        ? `${firstName} 외 ${detailedItems.length - 1}종`
        : firstName;

    addDemoOrder({
      itemsCount: totalCount,
      summaryTitle,
      totalPrice: finalTotal,
    });
    setCompletedOrder({count: totalCount, total: finalTotal});
    clearCart();
    showToast('주문이 접수되었어요 (데모)');
  };

  return (
    <div className="bg-white py-8 md:py-12 min-h-[60vh]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="mb-7">
          <h1 className="font-serif-kr font-bold text-[26px] md:text-[32px] text-[#2B2622]">
            장바구니
          </h1>
          <p className="text-[14px] text-[#6B625B] mt-1">
            {formatPrice(BRAND.freeShippingThreshold)} 이상 주문 시 무료 새벽배송 혜택을 드려요.
          </p>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="mb-8 p-5 rounded-[10px] bg-[#FBF6EE] border border-[#E8E1D7] space-y-3">
          <div className="flex items-center justify-between gap-2 text-[14px]">
            <div className="flex items-center gap-2 font-semibold text-[#2B2622]">
              <Truck className="w-4 h-4 text-[#A4472B] shrink-0" />
              {remainingForFreeShipping === 0 && subtotal > 0 ? (
                <span className="text-[#4E6B4A]">무료배송 조건을 달성했어요!</span>
              ) : (
                <span>
                  <strong className="text-[#A4472B] tabular-nums">
                    {formatPrice(remainingForFreeShipping)}
                  </strong>{' '}
                  더 담으면 무료배송!
                </span>
              )}
            </div>
            <span className="text-[12.5px] text-[#6B625B] tabular-nums shrink-0">
              {progressPercent}%
            </span>
          </div>
          <div className="w-full h-2.5 bg-[#EAE2D6] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#A4472B] rounded-full transition-all duration-300"
              style={{width: `${progressPercent}%`}}
            />
          </div>
        </div>

        {/* Demo Order Complete Banner */}
        {completedOrder && detailedItems.length === 0 && (
          <div className="mb-8 p-8 rounded-[10px] bg-[#EEF1E8] border border-[#4E6B4A]/30 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#4E6B4A] mx-auto" />
            <h2 className="font-serif-kr font-bold text-[22px] text-[#2B2622]">
              주문이 완료되었습니다 (데모)
            </h2>
            <p className="text-[14px] text-[#6B625B]">
              총 {completedOrder.count}개 반찬 · 결제 금액{' '}
              <strong className="text-[#2B2622] tabular-nums">
                {formatPrice(completedOrder.total)}
              </strong>{' '}
              주문 내역이 마이페이지에 기록되었습니다.
            </p>
            <div className="pt-2 flex items-center justify-center gap-3">
              <Link
                to="/shop"
                className="px-5 py-2.5 rounded-[10px] bg-[#A4472B] text-white text-[14px] font-semibold"
              >
                반찬 더 보기
              </Link>
              <Link
                to="/mypage"
                className="px-5 py-2.5 rounded-[10px] bg-white border border-[#E8E1D7] text-[#2B2622] text-[14px] font-semibold"
              >
                마이페이지 확인
              </Link>
            </div>
          </div>
        )}

        {detailedItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-3.5">
              {detailedItems.map(({product, quantity}) => (
                <div
                  key={product.id}
                  className="p-4 rounded-[10px] border border-[#E8E1D7] bg-white flex items-center gap-4"
                >
                  <Link
                    to={`/product/${product.id}`}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-[8px] overflow-hidden border border-[#E8E1D7] bg-[#F3ECE1] shrink-0"
                  >
                    <SafeImage
                      filename={product.image}
                      alt={product.name}
                      iconSize="sm"
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${product.id}`}
                        className="text-[15px] font-bold text-[#2B2622] hover:text-[#A4472B] line-clamp-1"
                      >
                        {product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`${product.name} 삭제`}
                        className="p-1 text-[#9A9086] hover:text-[#A4472B] transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-[12.5px] text-[#6B625B] line-clamp-1">
                      {product.description}
                    </p>

                    <div className="pt-2 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-[#E8E1D7] rounded-[8px]">
                        <button
                          type="button"
                          onClick={() => updateCartQty(product.id, quantity - 1)}
                          aria-label="수량 줄이기"
                          className="w-8 h-8 flex items-center justify-center text-[#6B625B] hover:text-[#2B2622]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-[13.5px] font-bold text-[#2B2622] tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(product.id, quantity + 1)}
                          aria-label="수량 늘리기"
                          className="w-8 h-8 flex items-center justify-center text-[#6B625B] hover:text-[#2B2622]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-[16px] font-bold text-[#2B2622] tabular-nums">
                        {formatPrice(product.price * quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4 bg-[#FBF6EE] rounded-[10px] border border-[#E8E1D7] p-6 space-y-5 lg:sticky lg:top-20">
              <h2 className="font-serif-kr font-bold text-[19px] text-[#2B2622] pb-3 border-b border-[#E8E1D7]">
                결제 예정 금액
              </h2>

              <dl className="space-y-2.5 text-[14px]">
                <div className="flex justify-between">
                  <dt className="text-[#6B625B]">상품 금액</dt>
                  <dd className="font-semibold text-[#2B2622] tabular-nums">
                    {formatPrice(subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#6B625B]">배송비</dt>
                  <dd className="font-semibold text-[#2B2622] tabular-nums">
                    {shippingFee === 0 ? (
                      <span className="text-[#4E6B4A]">무료</span>
                    ) : (
                      formatPrice(shippingFee)
                    )}
                  </dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-[#E8E1D7] flex items-baseline justify-between">
                <span className="text-[15px] font-bold text-[#2B2622]">총 결제금액</span>
                <span className="text-[22px] font-bold text-[#A4472B] tabular-nums">
                  {formatPrice(finalTotal)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                className="w-full py-3.5 rounded-[10px] bg-[#A4472B] hover:bg-[#7A3320] text-white text-[15px] font-bold transition-colors"
              >
                주문하기(데모)
              </button>

              <Link
                to="/shop"
                className="block w-full py-3 rounded-[10px] bg-white border border-[#E8E1D7] hover:border-[#A4472B] text-center text-[13.5px] font-semibold text-[#2B2622] transition-colors"
              >
                반찬 계속 담기
              </Link>
            </div>
          </div>
        ) : (
          !completedOrder && (
            <div className="py-20 text-center bg-[#FBF6EE] rounded-[10px] border border-[#E8E1D7] space-y-3">
              <ShoppingBag className="w-10 h-10 text-[#B7A99A] mx-auto" />
              <p className="font-serif-kr font-bold text-[20px] text-[#2B2622]">
                장바구니가 비어 있어요
              </p>
              <p className="text-[14px] text-[#6B625B]">
                오늘 저녁 밥상에 올릴 신선한 반찬을 담아보세요.
              </p>
              <div className="pt-2">
                <Link
                  to="/shop"
                  className="inline-flex px-6 py-3 rounded-[10px] bg-[#A4472B] hover:bg-[#7A3320] text-white text-[14px] font-bold transition-colors"
                >
                  반찬 보러가기
                </Link>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
