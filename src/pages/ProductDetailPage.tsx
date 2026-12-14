import React, {useState} from 'react';
import {Link, useNavigate, useParams} from 'react-router-dom';
import {
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import {
  BRAND,
  PRODUCT_MAP,
  PRODUCT_SAMPLE_REVIEWS,
  PRODUCTS,
  formatPrice,
} from '../content';
import {useStore} from '../context/StoreContext';
import {SafeImage} from '../components/SafeImage';
import {ProductBadge} from '../components/ProductBadge';
import {ProductSlider} from '../components/ProductSlider';

type DetailTab = 'detail' | 'nutrition' | 'delivery' | 'reviews';

export function ProductDetailPage() {
  const {id} = useParams<{id: string}>();
  const navigate = useNavigate();
  const {addToCart, toggleWishlist, isWishlisted} = useStore();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<DetailTab>('detail');

  const product = id ? PRODUCT_MAP[id] : undefined;

  if (!product) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-serif-kr font-bold text-[24px] text-[#2B2622]">
          요청하신 반찬을 찾을 수 없어요
        </h1>
        <Link
          to="/shop"
          className="inline-flex px-6 py-3 rounded-[10px] bg-[#A4472B] text-white text-[14px] font-semibold"
        >
          반찬 목록으로 돌아가기
        </Link>
      </div>
    );
  }

  const wished = isWishlisted(product.id);
  const totalPrice = product.price * quantity;
  const relatedProducts = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.categories.some((cat) => product.categories.includes(cat))
  ).slice(0, 6);

  const handleBuyNow = () => {
    addToCart(product.id, quantity, true);
    navigate('/cart');
  };

  return (
    <div className="bg-white py-8 md:py-12">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        {/* Breadcrumb */}
        <nav aria-label="경로" className="flex items-center gap-1.5 text-[12.5px] text-[#6B625B] mb-6">
          <Link to="/" className="hover:text-[#A4472B]">
            홈
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link
            to={`/shop?category=${encodeURIComponent(product.categories[0])}`}
            className="hover:text-[#A4472B]"
          >
            {product.categories[0]}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#2B2622] font-medium truncate">{product.name}</span>
        </nav>

        {/* Top 2-Column Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Large Image */}
          <div className="lg:col-span-6">
            <div className="aspect-square w-full rounded-[10px] overflow-hidden border border-[#E8E1D7] bg-[#F3ECE1]">
              <SafeImage
                filename={product.image}
                alt={product.name}
                iconSize="lg"
                showLabelOnFallback
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Contiguous Purchase Info */}
          <div className="lg:col-span-6 space-y-5">
            {product.badges.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {product.badges.map((badge) => (
                  <ProductBadge key={badge} type={badge} />
                ))}
              </div>
            )}

            <div>
              <h1 className="font-serif-kr font-bold text-[24px] md:text-[30px] text-[#2B2622] leading-snug">
                {product.name}
              </h1>
              <p className="text-[15px] text-[#6B625B] mt-2">{product.description}</p>
            </div>

            <div className="pb-5 border-b border-[#E8E1D7]">
              <p className="text-[26px] md:text-[30px] font-bold text-[#2B2622] tabular-nums">
                {formatPrice(product.price)}
              </p>
            </div>

            {/* Specs Table */}
            <dl className="space-y-3 text-[14px] pb-5 border-b border-[#E8E1D7]">
              <div className="grid grid-cols-[96px_1fr] gap-2">
                <dt className="text-[#6B625B]">중량</dt>
                <dd className="text-[#2B2622] font-medium">{product.weight}</dd>
              </div>
              <div className="grid grid-cols-[96px_1fr] gap-2">
                <dt className="text-[#6B625B]">보관방법</dt>
                <dd className="text-[#2B2622] font-medium">{product.storage}</dd>
              </div>
              <div className="grid grid-cols-[96px_1fr] gap-2">
                <dt className="text-[#6B625B]">소비기한</dt>
                <dd className="text-[#2B2622] font-medium">{product.shelfLife}</dd>
              </div>
              <div className="grid grid-cols-[96px_1fr] gap-2">
                <dt className="text-[#6B625B]">배송안내</dt>
                <dd className="text-[#2B2622]">
                  새벽배송 / 택배배송 ({formatPrice(BRAND.freeShippingThreshold)} 이상 무료배송)
                </dd>
              </div>
            </dl>

            {/* Quantity Stepper & Total */}
            <div className="bg-[#FBF6EE] rounded-[10px] border border-[#E8E1D7] p-4 flex items-center justify-between gap-4">
              <div className="inline-flex items-center bg-white border border-[#E8E1D7] rounded-[8px]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="수량 감소"
                  className="w-9 h-9 flex items-center justify-center text-[#6B625B] hover:text-[#2B2622]"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-[14.5px] font-bold text-[#2B2622] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="수량 증가"
                  className="w-9 h-9 flex items-center justify-center text-[#6B625B] hover:text-[#2B2622]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <div className="text-right">
                <span className="text-[12.5px] text-[#6B625B] block">총 상품금액</span>
                <span className="text-[20px] font-bold text-[#A4472B] tabular-nums">
                  {formatPrice(totalPrice)}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="찜하기"
                className="w-13 h-13 rounded-[10px] border border-[#E8E1D7] hover:border-[#A4472B] flex items-center justify-center shrink-0 transition-colors"
              >
                <Heart
                  className={`w-5 h-5 ${
                    wished ? 'fill-[#A4472B] text-[#A4472B]' : 'text-[#6B625B]'
                  }`}
                />
              </button>
              <button
                type="button"
                onClick={() => addToCart(product.id, quantity)}
                className="flex-1 h-13 rounded-[10px] border border-[#A4472B] text-[#A4472B] hover:bg-[#FBF6EE] font-bold text-[15px] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>장바구니</span>
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="flex-1 h-13 rounded-[10px] bg-[#A4472B] hover:bg-[#7A3320] text-white font-bold text-[15px] transition-colors"
              >
                바로구매
              </button>
            </div>
          </div>
        </div>

        {/* Below Tabs */}
        <div className="mt-14 md:mt-18">
          <div className="grid grid-cols-4 border-b border-[#E8E1D7]">
            {[
              {key: 'detail' as const, label: '상세정보'},
              {key: 'nutrition' as const, label: '영양·원재료'},
              {key: 'delivery' as const, label: '배송안내'},
              {key: 'reviews' as const, label: `후기 (${PRODUCT_SAMPLE_REVIEWS.length})`},
            ].map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`py-3.5 text-[13.5px] sm:text-[15px] font-bold transition-colors relative whitespace-nowrap ${
                    active ? 'text-[#A4472B]' : 'text-[#6B625B] hover:text-[#2B2622]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#A4472B]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="py-8 md:py-10">
            {activeTab === 'detail' && (
              <div className="max-w-[780px] mx-auto space-y-6">
                <div className="bg-[#FBF6EE] border border-[#E8E1D7] rounded-[10px] p-6 md:p-8 space-y-3 text-center">
                  <p className="text-[13px] font-semibold text-[#A4472B]">
                    소반담 셰프의 한마디
                  </p>
                  <h2 className="font-serif-kr font-bold text-[22px] md:text-[26px] text-[#2B2622]">
                    {product.name}
                  </h2>
                  <p className="text-[15px] text-[#2B2622] leading-[1.8] max-w-[600px] mx-auto">
                    {product.detailStory}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 rounded-[10px] border border-[#E8E1D7]">
                    <p className="text-[13px] font-bold text-[#A4472B]">01. 당일 새벽 조리</p>
                    <p className="text-[13.5px] text-[#6B625B] mt-1.5 leading-relaxed">
                      미리 만들어두지 않고 출고 당일 새벽에 조리해 신선함이 살아있습니다.
                    </p>
                  </div>
                  <div className="p-5 rounded-[10px] border border-[#E8E1D7]">
                    <p className="text-[13px] font-bold text-[#A4472B]">02. 자연 육수 레시피</p>
                    <p className="text-[13.5px] text-[#6B625B] mt-1.5 leading-relaxed">
                      인공 조미료 없이 멸치·다시마·채소 육수로 깊고 편안한 맛을 냅니다.
                    </p>
                  </div>
                  <div className="p-5 rounded-[10px] border border-[#E8E1D7]">
                    <p className="text-[13px] font-bold text-[#A4472B]">03. 안심 밀봉 포장</p>
                    <p className="text-[13.5px] text-[#6B625B] mt-1.5 leading-relaxed">
                      국물 누수 없는 전용 실링 용기와 친환경 보냉팩으로 안전하게 배송합니다.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'nutrition' && (
              <div className="max-w-[780px] mx-auto space-y-6">
                <div className="rounded-[10px] border border-[#E8E1D7] overflow-hidden">
                  <div className="bg-[#EEF1E8] px-5 py-3 text-[14px] font-bold text-[#2B2622]">
                    원재료 및 함량
                  </div>
                  <p className="p-5 text-[14px] text-[#2B2622] leading-relaxed">
                    {product.ingredients}
                  </p>
                </div>

                <div className="rounded-[10px] border border-[#E8E1D7] overflow-hidden">
                  <div className="bg-[#EEF1E8] px-5 py-3 text-[14px] font-bold text-[#2B2622]">
                    영양정보 (총 내용량 {product.weight} 기준)
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#E8E1D7] text-center">
                    {[
                      {label: '열량', value: product.nutrition.calories},
                      {label: '나트륨', value: product.nutrition.sodium},
                      {label: '탄수화물', value: product.nutrition.carbs},
                      {label: '단백질', value: product.nutrition.protein},
                      {label: '지방', value: product.nutrition.fat},
                    ].map((n) => (
                      <div key={n.label} className="p-4">
                        <p className="text-[12.5px] text-[#6B625B]">{n.label}</p>
                        <p className="text-[15px] font-bold text-[#2B2622] mt-1 tabular-nums">
                          {n.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'delivery' && (
              <div className="max-w-[780px] mx-auto bg-[#FBF6EE] rounded-[10px] border border-[#E8E1D7] p-6 space-y-4">
                <div className="flex items-center gap-2 text-[#4E6B4A] font-bold text-[15px]">
                  <Truck className="w-5 h-5" />
                  <span>소반담 콜드체인 새벽배송 안내</span>
                </div>
                <ul className="space-y-2 text-[14px] text-[#2B2622] leading-relaxed list-disc pl-5">
                  <li>평일 밤 10시 전 주문 시 다음 날 새벽 7시 전 문앞까지 배송됩니다.</li>
                  <li>
                    {formatPrice(BRAND.freeShippingThreshold)} 이상 주문 시 무료배송, 미만 시
                    배송비 {formatPrice(BRAND.shippingFee)}이 부과됩니다.
                  </li>
                  <li>
                    신선식품 특성상 수령 즉시 냉장(또는 냉동) 보관해 주시고, 가급적 소비기한
                    내에 드시기 바랍니다.
                  </li>
                </ul>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="max-w-[780px] mx-auto space-y-4">
                {PRODUCT_SAMPLE_REVIEWS.map((rev, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-[10px] border border-[#E8E1D7] bg-white space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center text-[#E3A72F]">
                          {Array.from({length: rev.rating}).map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                        <span className="text-[13.5px] font-bold text-[#2B2622]">
                          {rev.author}
                        </span>
                        <span className="text-[12px] text-[#4E6B4A] font-medium">
                          · {rev.tag}
                        </span>
                      </div>
                      <span className="text-[12px] text-[#8E847B] tabular-nums">
                        {rev.date}
                      </span>
                    </div>
                    <p className="text-[14px] text-[#2B2622] leading-relaxed">
                      {rev.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-10 pt-10 border-t border-[#E8E1D7]">
            <h2 className="font-serif-kr font-bold text-[22px] text-[#2B2622] mb-5">
              함께 담기 좋은 반찬
            </h2>
            <ProductSlider products={relatedProducts} sliderKey={`related-${product.id}`} />
          </div>
        )}
      </div>
    </div>
  );
}
