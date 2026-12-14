import React, {useState, useEffect} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {
  Search,
  Phone,
  BookOpen,
  UtensilsCrossed,
  ShoppingBag,
  X,
} from 'lucide-react';
import {BRAND} from '../content';
import {useStore} from '../context/StoreContext';
import {SobanLogo} from './Illustrations';

const BANNER_DISMISS_KEY = 'sobandam_top_banner_hidden_until';

export function Header() {
  const {cartCount, openModal} = useStore();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [showTopBanner, setShowTopBanner] = useState(() => {
    try {
      const hiddenUntil = Number(localStorage.getItem(BANNER_DISMISS_KEY) || '0');
      return Date.now() > hiddenUntil;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 96);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const dismissBanner = () => {
    setShowTopBanner(false);
    try {
      const oneDayMs = 24 * 60 * 60 * 1000;
      localStorage.setItem(BANNER_DISMISS_KEY, String(Date.now() + oneDayMs));
    } catch {
      // ignore storage errors
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/shop');
    }
  };

  return (
    <>
      {/* 1. Top Strip Banner */}
      {showTopBanner && (
        <div className="bg-[#A4472B] text-white text-[13px] relative z-40">
          <div className="max-w-[1200px] mx-auto px-4 h-9 flex items-center justify-center relative">
            <button
              type="button"
              onClick={() => openModal('coupon')}
              className="font-medium hover:underline underline-offset-4 truncate pr-7"
            >
              {BRAND.topBannerText}
            </button>
            <button
              type="button"
              onClick={dismissBanner}
              aria-label="상단 배너 하루 동안 닫기"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/80 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 2. Main 3-Column Header (Desktop & Mobile initial) */}
      <header className="bg-white border-b border-[#E8E1D7] relative z-30">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          {/* Desktop 3-Column Layout */}
          <div className="hidden lg:grid grid-cols-[1fr_auto_1fr] items-center gap-6 py-4">
            {/* Left: Rounded Search Bar + Circular Primary Search Button */}
            <form
              onSubmit={handleSearch}
              className="flex items-center max-w-[330px] w-full bg-[#FBF6EE] border border-[#E8E1D7] rounded-full pl-4 pr-1.5 py-1.5 focus-within:border-[#A4472B] transition-colors"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={BRAND.searchPlaceholder}
                aria-label="반찬 검색"
                className="w-full bg-transparent text-[13px] text-[#2B2622] placeholder:text-[#8E847B] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="검색"
                className="w-8 h-8 rounded-full bg-[#A4472B] hover:bg-[#7A3320] text-white flex items-center justify-center shrink-0 transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {/* Center: Sobandam Logo */}
            <Link to="/" aria-label="소반담 홈으로 이동" className="justify-self-center">
              <SobanLogo />
            </Link>

            {/* Right: Top small links + Bottom icon+text menu */}
            <div className="flex flex-col items-end justify-self-end gap-2">
              <div className="flex items-center gap-2 text-[12px] text-[#6B625B]">
                <button
                  type="button"
                  onClick={() => openModal('auth')}
                  className="hover:text-[#2B2622] transition-colors whitespace-nowrap"
                >
                  로그인
                </button>
                <span className="text-[#D8CFC4]" aria-hidden="true">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => openModal('auth')}
                  className="hover:text-[#2B2622] transition-colors whitespace-nowrap"
                >
                  회원가입
                </button>
                <span className="text-[#D8CFC4]" aria-hidden="true">
                  ·
                </span>
                <Link
                  to="/mypage"
                  className="hover:text-[#2B2622] transition-colors whitespace-nowrap"
                >
                  마이페이지
                </Link>
              </div>

              <nav
                aria-label="주요 메뉴"
                className="flex items-center gap-5 text-[13px] font-medium text-[#2B2622]"
              >
                <button
                  type="button"
                  onClick={() => openModal('phone')}
                  className="inline-flex items-center gap-1.5 hover:text-[#A4472B] transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 text-[#6B625B]" />
                  <span>전화주문</span>
                </button>
                <Link
                  to="/brand"
                  className="inline-flex items-center gap-1.5 hover:text-[#A4472B] transition-colors whitespace-nowrap shrink-0"
                >
                  <BookOpen className="w-4 h-4 text-[#6B625B]" />
                  <span>브랜드</span>
                </Link>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-1.5 hover:text-[#A4472B] transition-colors whitespace-nowrap shrink-0"
                >
                  <UtensilsCrossed className="w-4 h-4 text-[#6B625B]" />
                  <span>반찬보기</span>
                </Link>
                <Link
                  to="/cart"
                  className="inline-flex items-center gap-1.5 hover:text-[#A4472B] transition-colors whitespace-nowrap shrink-0"
                >
                  <span className="relative inline-flex items-center">
                    <ShoppingBag className="w-4 h-4 text-[#2B2622]" />
                    {cartCount > 0 && (
                      <span className="ml-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#A4472B] text-white text-[11px] font-bold inline-flex items-center justify-center tabular-nums">
                        {cartCount}
                      </span>
                    )}
                  </span>
                  <span>장바구니</span>
                </Link>
              </nav>
            </div>
          </div>

          {/* Tablet & Mobile Header */}
          <div className="lg:hidden py-3 space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <Link to="/" aria-label="소반담 홈으로 이동">
                <SobanLogo compact />
              </Link>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => openModal('phone')}
                  aria-label="전화주문 안내"
                  className="inline-flex items-center gap-1 text-[12px] font-medium text-[#6B625B] hover:text-[#A4472B] px-2 py-1.5"
                >
                  <Phone className="w-4 h-4" />
                  <span className="hidden sm:inline">전화주문</span>
                </button>
                <Link
                  to="/brand"
                  className="hidden sm:inline-flex items-center text-[13px] font-medium text-[#2B2622] hover:text-[#A4472B]"
                >
                  브랜드
                </Link>
                <Link
                  to="/shop"
                  className="hidden sm:inline-flex items-center text-[13px] font-medium text-[#2B2622] hover:text-[#A4472B]"
                >
                  반찬보기
                </Link>
                <Link
                  to="/cart"
                  aria-label="장바구니"
                  className="relative inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-[#FBF6EE] transition-colors"
                >
                  <ShoppingBag className="w-5 h-5 text-[#2B2622]" />
                  {cartCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#A4472B] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </div>
            </div>

            <form
              onSubmit={handleSearch}
              className="flex items-center w-full bg-[#FBF6EE] border border-[#E8E1D7] rounded-full pl-3.5 pr-1 py-1 focus-within:border-[#A4472B] transition-colors"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={BRAND.searchPlaceholder}
                aria-label="반찬 검색"
                className="w-full bg-transparent text-[13px] text-[#2B2622] placeholder:text-[#8E847B] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="검색"
                className="w-8 h-8 rounded-full bg-[#A4472B] hover:bg-[#7A3320] text-white flex items-center justify-center shrink-0 transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* 3. Slim Sticky Header on Scroll (Logo + Search + Cart only) */}
      <div
        className={`fixed top-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E8E1D7] transition-transform duration-200 ${
          isScrolled ? 'translate-y-0' : '-translate-y-full pointer-events-none'
        }`}
        aria-hidden={!isScrolled}
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-14 flex items-center justify-between gap-3 md:gap-6">
          <Link to="/" aria-label="소반담 홈" className="shrink-0">
            <SobanLogo compact />
          </Link>

          <form
            onSubmit={handleSearch}
            className="flex items-center flex-1 max-w-[440px] bg-[#FBF6EE] border border-[#E8E1D7] rounded-full pl-3.5 pr-1 py-1 focus-within:border-[#A4472B] transition-colors"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={BRAND.searchPlaceholder}
              aria-label="반찬 검색"
              className="w-full bg-transparent text-[13px] text-[#2B2622] placeholder:text-[#8E847B] focus:outline-none min-w-0"
            />
            <button
              type="submit"
              aria-label="검색"
              className="w-7 h-7 rounded-full bg-[#A4472B] hover:bg-[#7A3320] text-white flex items-center justify-center shrink-0 transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </form>

          <Link
            to="/cart"
            aria-label="장바구니"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#2B2622] hover:text-[#A4472B] transition-colors shrink-0"
          >
            <span className="relative inline-flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 min-w-[17px] h-[17px] px-1 rounded-full bg-[#A4472B] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </span>
            <span className="hidden sm:inline ml-1">장바구니</span>
          </Link>
        </div>
      </div>
    </>
  );
}
