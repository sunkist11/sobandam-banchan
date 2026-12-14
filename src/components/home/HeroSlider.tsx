import React, {useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {Swiper, SwiperSlide} from 'swiper/react';
import {Autoplay, EffectFade} from 'swiper/modules';
import type {Swiper as SwiperType} from 'swiper';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import {HERO_SLIDES} from '../../content';
import {SafeImage} from '../SafeImage';

export function HeroSlider() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section aria-label="메인 프로모션 배너" className="relative w-full overflow-hidden bg-[#F3ECE1]">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{crossFade: true}}
        loop
        autoplay={{
          delay: 6000,
          disableOnInteraction: false,
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
        }}
        className="w-full h-[380px] sm:h-[430px] lg:h-[480px]"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isLight = slide.theme === 'light';
          return (
            <SwiperSlide key={slide.id} className="relative w-full h-full">
              <div className="absolute inset-0">
                <SafeImage
                  filename={slide.image}
                  alt={slide.title}
                  iconSize="lg"
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Subtle bottom-to-top gradient overlay */}
              {isLight ? (
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#FBF6EE]/95 via-[#FBF6EE]/70 to-[#FBF6EE]/30"
                  aria-hidden="true"
                />
              ) : (
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#211C18]/80 via-[#211C18]/45 to-[#211C18]/20"
                  aria-hidden="true"
                />
              )}

              {/* Centered Editorial Copy */}
              <div className="relative z-10 h-full max-w-[1200px] mx-auto px-6 flex flex-col items-center justify-center text-center">
                <p
                  className={`text-[14px] md:text-[15px] font-semibold tracking-wide mb-2.5 ${
                    isLight ? 'text-[#A4472B]' : 'text-[#F6DFC2]'
                  }`}
                >
                  {slide.eyebrow}
                </p>
                <h1
                  className={`font-serif-kr font-bold text-[26px] sm:text-[34px] lg:text-[42px] leading-[1.3] max-w-[680px] text-balance ${
                    isLight ? 'text-[#2B2622]' : 'text-white'
                  }`}
                >
                  {slide.title}
                </h1>
                <Link
                  to={slide.ctaTo}
                  className={`mt-6 inline-flex items-center justify-center px-6 py-3 rounded-full text-[14px] font-semibold transition-colors whitespace-nowrap ${
                    isLight
                      ? 'bg-[#A4472B] hover:bg-[#7A3320] text-white'
                      : 'bg-white hover:bg-[#FBF6EE] text-[#2B2622]'
                  }`}
                >
                  {slide.ctaLabel}
                </Link>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Bottom Controls Container */}
      <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* Bottom-left circular prev/next */}
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="이전 슬라이드"
              className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/85 hover:bg-white text-[#2B2622] border border-[#E8E1D7]/80 flex items-center justify-center transition-colors backdrop-blur-xs"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="다음 슬라이드"
              className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/85 hover:bg-white text-[#2B2622] border border-[#E8E1D7]/80 flex items-center justify-center transition-colors backdrop-blur-xs"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom-right page counter "1 | 4" */}
          <div className="pointer-events-auto bg-[#2B2622]/70 text-white text-[12.5px] font-medium px-3.5 py-1.5 rounded-full backdrop-blur-xs tabular-nums">
            <span className="font-bold">{activeIndex + 1}</span>
            <span className="mx-1.5 opacity-60">|</span>
            <span className="opacity-80">{HERO_SLIDES.length}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
