import React from 'react';
import {Link, useLocation} from 'react-router-dom';
import {Home, LayoutGrid, CalendarDays, ShoppingBag, User} from 'lucide-react';
import {useStore} from '../context/StoreContext';

export function MobileBottomNav() {
  const {pathname} = useLocation();
  const {cartCount} = useStore();

  const items = [
    {to: '/', label: '홈', icon: Home, match: (p: string) => p === '/'},
    {
      to: '/shop',
      label: '카테고리',
      icon: LayoutGrid,
      match: (p: string) => p.startsWith('/shop') || p.startsWith('/product'),
    },
    {
      to: '/subscribe',
      label: '정기식단',
      icon: CalendarDays,
      match: (p: string) => p.startsWith('/subscribe'),
    },
    {
      to: '/cart',
      label: '장바구니',
      icon: ShoppingBag,
      badge: cartCount,
      match: (p: string) => p.startsWith('/cart'),
    },
    {
      to: '/mypage',
      label: '마이',
      icon: User,
      match: (p: string) => p.startsWith('/mypage') || p.startsWith('/brand'),
    },
  ];

  return (
    <nav
      aria-label="모바일 하단 메뉴"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E8E1D7] h-[60px] grid grid-cols-5"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = item.match(pathname);
        return (
          <Link
            key={item.to}
            to={item.to}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
              active ? 'text-[#A4472B]' : 'text-[#6B625B]'
            }`}
          >
            <span className="relative inline-flex items-center justify-center">
              <Icon className="w-5 h-5" />
              {typeof item.badge === 'number' && item.badge > 0 && (
                <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#A4472B] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {item.badge}
                </span>
              )}
            </span>
            <span className="whitespace-nowrap">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
