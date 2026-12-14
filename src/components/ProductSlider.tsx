import React, {useRef, useState} from 'react';
import {Swiper, SwiperSlide} from 'swiper/react';
import type {Swiper as SwiperType} from 'swiper';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import {Product} from '../content';
import {ProductCard} from './ProductCard';

interface ProductSliderProps {
  products: Product[];
  sliderKey?: string;
}

export function ProductSlider({products, sliderKey}: ProductSliderProps) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const syncEdgeState = (swiper: SwiperType) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  return (
    <div className="relative group/slider">
      <Swiper
        key={sliderKey}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          syncEdgeState(swiper);
        }}
        onSlideChange={syncEdgeState}
        onResize={syncEdgeState}
        spaceBetween={14}
        slidesPerView={2.2}
        breakpoints={{
          768: {
            slidesPerView: 3,
            spaceBetween: 18,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 20,
          },
        }}
        className="!overflow-hidden"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id} className="!h-auto">
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>

      {!isBeginning && (
        <button
          type="button"
          onClick={() => swiperRef.current?.slidePrev()}
          aria-label="이전 반찬 보기"
          className="hidden md:flex absolute -left-4 top-[36%] z-10 w-10 h-10 rounded-full bg-white border border-[#E8E1D7] text-[#2B2622] hover:border-[#A4472B] hover:text-[#A4472B] items-center justify-center transition-colors shadow-xs"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}

      <button
        type="button"
        onClick={() => {
          if (isEnd) {
            swiperRef.current?.slideTo(0);
          } else {
            swiperRef.current?.slideNext();
          }
        }}
        aria-label="다음 반찬 보기"
        className="flex absolute right-1 md:-right-4 top-[34%] md:top-[36%] z-10 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/95 border border-[#E8E1D7] text-[#2B2622] hover:border-[#A4472B] hover:text-[#A4472B] items-center justify-center transition-colors shadow-xs"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
