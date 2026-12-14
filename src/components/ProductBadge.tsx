import React from 'react';
import {BadgeType} from '../content';

const BADGE_STYLES: Record<BadgeType, string> = {
  신제품: 'bg-[#A4472B]/15 text-[#A4472B]',
  맵지않음: 'bg-[#E3A72F]/15 text-[#9E6E0E]',
  인기: 'bg-[#4E6B4A]/15 text-[#4E6B4A]',
  냉동: 'bg-[#2B7BB9]/15 text-[#2B7BB9]',
  무료배송: 'bg-[#A4472B] text-white',
};

export function ProductBadge({type}: {type: BadgeType}) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-[4px] text-[11px] font-semibold leading-tight whitespace-nowrap shrink-0 ${BADGE_STYLES[type]}`}
    >
      {type}
    </span>
  );
}
