import React from 'react';
import {Link} from 'react-router-dom';
import {BRAND, BRAND_PROMISES, DAILY_TIMELINE} from '../content';
import {SafeImage} from '../components/SafeImage';

export function BrandPage() {
  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <section className="relative bg-[#FBF6EE] border-b border-[#E8E1D7]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[13px] font-bold text-[#A4472B] tracking-wide">
              {BRAND.nameEn} STORY
            </p>
            <h1 className="font-serif-kr font-bold text-[30px] md:text-[42px] text-[#2B2622] leading-[1.3] text-balance">
              {BRAND.slogan}
            </h1>
            <p className="text-[15.5px] text-[#6B625B] leading-[1.8]">
              소반담(SOBANDAM)은 &lsquo;작은 소반 위에 정성을 담는다&rsquo;는 마음에서
              시작했습니다. 바쁜 하루를 마치고 돌아온 저녁, 냄비에 데우고 접시에 덜기만 해도
              따뜻한 집밥 한 상이 차려질 수 있도록 매일 새벽 반찬을 짓습니다.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="px-6 py-3 rounded-[10px] bg-[#A4472B] hover:bg-[#7A3320] text-white text-[14px] font-bold transition-colors"
              >
                반찬 둘러보기
              </Link>
              <Link
                to="/subscribe"
                className="px-6 py-3 rounded-[10px] border border-[#2B2622] text-[#2B2622] hover:bg-white text-[14px] font-bold transition-colors"
              >
                정기식단 보기
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full rounded-[10px] overflow-hidden border border-[#E8E1D7] bg-[#F3ECE1]">
              <SafeImage
                filename="h1-family.jpg"
                alt="소반담 가족 밥상 이야기"
                iconSize="lg"
                showLabelOnFallback
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3 Promises */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="text-center max-w-[560px] mx-auto mb-12">
            <p className="text-[13px] font-bold text-[#A4472B]">OUR PROMISE</p>
            <h2 className="font-serif-kr font-bold text-[26px] md:text-[32px] text-[#2B2622] mt-1.5">
              소반담이 지키는 3가지 약속
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BRAND_PROMISES.map((item) => (
              <div
                key={item.num}
                className="p-7 rounded-[10px] bg-[#FBF6EE] border border-[#E8E1D7] space-y-3"
              >
                <span className="text-[13px] font-bold text-[#A4472B] tabular-nums">
                  {item.num}
                </span>
                <h3 className="font-serif-kr font-bold text-[21px] text-[#2B2622]">
                  {item.title}
                </h3>
                <p className="text-[13.5px] font-semibold text-[#4E6B4A]">
                  {item.subtitle}
                </p>
                <p className="text-[14px] text-[#6B625B] leading-[1.75]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Craft Timeline */}
      <section className="py-16 md:py-20 bg-[#EEF1E8]/75 border-y border-[#E8E1D7]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full rounded-[10px] overflow-hidden border border-[#DFE5D5] bg-[#F3ECE1]">
              <SafeImage
                filename="h3-newmenu.jpg"
                alt="매일 새벽 조리하는 소반담 반찬 공방"
                iconSize="lg"
                showLabelOnFallback
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-[13px] font-bold text-[#4E6B4A]">DAILY CRAFT TIMELINE</p>
              <h2 className="font-serif-kr font-bold text-[24px] md:text-[30px] text-[#2B2622] mt-1">
                새벽 3시부터 우리 집 문앞까지
              </h2>
            </div>

            <div className="space-y-4">
              {DAILY_TIMELINE.map((step, index) => (
                <div
                  key={step.time}
                  className="bg-white rounded-[10px] border border-[#E8E1D7] p-5 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-5"
                >
                  <div className="sm:w-36 shrink-0">
                    <span className="text-[12px] font-bold text-[#A4472B] tabular-nums">
                      STEP 0{index + 1}
                    </span>
                    <p className="text-[15px] font-bold text-[#2B2622] mt-0.5 tabular-nums">
                      {step.time}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-[15.5px] font-bold text-[#2B2622]">{step.title}</h3>
                    <p className="text-[13.5px] text-[#6B625B] leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
