import React, {useMemo} from 'react';
import {useSearchParams} from 'react-router-dom';
import {X, SlidersHorizontal} from 'lucide-react';
import {CategoryKey, PRODUCTS, SHOP_CATEGORIES} from '../content';
import {ProductCard} from '../components/ProductCard';

type SortKey = 'recommended' | 'new' | 'price-asc' | 'price-desc';

const SORT_OPTIONS: {key: SortKey; label: string}[] = [
  {key: 'recommended', label: '추천순'},
  {key: 'new', label: '신상품순'},
  {key: 'price-asc', label: '낮은가격순'},
  {key: 'price-desc', label: '높은가격순'},
];

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = (searchParams.get('category') as CategoryKey) || '전체';
  const activeSort = (searchParams.get('sort') as SortKey) || 'recommended';
  const mildOnly = searchParams.get('mild') === 'true';
  const frozenOnly = searchParams.get('frozen') === 'true';
  const searchQuery = searchParams.get('q') || '';

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === '전체' || value === 'false' || value === 'recommended') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, {replace: true});
  };

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (activeCategory !== '전체') {
      list = list.filter((p) => p.categories.includes(activeCategory));
    }

    if (mildOnly) {
      list = list.filter((p) => p.badges.includes('맵지않음'));
    }

    if (frozenOnly) {
      list = list.filter(
        (p) => p.badges.includes('냉동') || p.categories.includes('냉동')
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.categories.some((c) => c.toLowerCase().includes(q))
      );
    }

    if (activeSort === 'new') {
      list.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    } else if (activeSort === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (activeSort === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else {
      list.sort(
        (a, b) =>
          Number(b.badges.includes('인기')) - Number(a.badges.includes('인기'))
      );
    }

    return list;
  }, [activeCategory, mildOnly, frozenOnly, searchQuery, activeSort]);

  return (
    <div className="bg-white py-8 md:py-12">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        {/* Page Header */}
        <div className="mb-7">
          <h1 className="font-serif-kr font-bold text-[26px] md:text-[32px] text-[#2B2622]">
            반찬보기
          </h1>
          <p className="text-[14px] text-[#6B625B] mt-1">
            매일 새벽 정성껏 만든 소반담 반찬을 카테고리별로 만나보세요.
          </p>
        </div>

        {/* Active Search Query Notice */}
        {searchQuery && (
          <div className="mb-5 flex items-center justify-between gap-3 px-4 py-3 rounded-[10px] bg-[#FBF6EE] border border-[#E8E1D7]">
            <p className="text-[13.5px] text-[#2B2622]">
              <strong className="text-[#A4472B]">&ldquo;{searchQuery}&rdquo;</strong> 검색
              결과 <span className="font-bold tabular-nums">{filteredProducts.length}</span>개
            </p>
            <button
              type="button"
              onClick={() => updateParam('q', null)}
              className="inline-flex items-center gap-1 text-[12.5px] text-[#6B625B] hover:text-[#2B2622] whitespace-nowrap"
            >
              <X className="w-3.5 h-3.5" />
              <span>검색 초기화</span>
            </button>
          </div>
        )}

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-5">
          {SHOP_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => updateParam('category', category)}
                className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                  active
                    ? 'bg-[#A4472B] text-white border-[#A4472B]'
                    : 'bg-white text-[#6B625B] border-[#E8E1D7] hover:border-[#A4472B] hover:text-[#A4472B]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Filter & Sort Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3.5 mb-7 border-y border-[#E8E1D7]">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-[13.5px] text-[#6B625B] tabular-nums">
              총 <strong className="text-[#2B2622]">{filteredProducts.length}</strong>개
            </span>
            <span className="text-[#E8E1D7] hidden sm:inline" aria-hidden="true">
              |
            </span>
            <label className="inline-flex items-center gap-1.5 text-[13.5px] text-[#2B2622] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={mildOnly}
                onChange={(e) => updateParam('mild', e.target.checked ? 'true' : null)}
                className="w-4 h-4 accent-[#A4472B] rounded"
              />
              <span>맵지않음</span>
            </label>
            <label className="inline-flex items-center gap-1.5 text-[13.5px] text-[#2B2622] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={frozenOnly}
                onChange={(e) => updateParam('frozen', e.target.checked ? 'true' : null)}
                className="w-4 h-4 accent-[#A4472B] rounded"
              />
              <span>냉동</span>
            </label>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
            <SlidersHorizontal className="w-4 h-4 text-[#8E847B] shrink-0 hidden sm:block" />
            {SORT_OPTIONS.map((opt) => {
              const active = activeSort === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => updateParam('sort', opt.key)}
                  className={`text-[13px] whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'font-bold text-[#A4472B]'
                      : 'font-medium text-[#6B625B] hover:text-[#2B2622]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Column Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center bg-[#FBF6EE] rounded-[10px] border border-[#E8E1D7] space-y-3">
            <p className="font-serif-kr font-bold text-[19px] text-[#2B2622]">
              조건에 맞는 반찬이 없어요
            </p>
            <p className="text-[13.5px] text-[#6B625B]">
              다른 카테고리를 선택하거나 필터 조건을 초기화해 보세요.
            </p>
            <button
              type="button"
              onClick={() => setSearchParams({}, {replace: true})}
              className="mt-2 px-5 py-2.5 rounded-[10px] bg-[#A4472B] text-white text-[13.5px] font-semibold hover:bg-[#7A3320] transition-colors"
            >
              전체 반찬 보기
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
