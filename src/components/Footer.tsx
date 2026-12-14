import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowUp} from 'lucide-react';
import {BRAND} from '../content';
import {useStore} from '../context/StoreContext';
import {SobanLogo} from './Illustrations';

export function Footer() {
  const {openModal} = useStore();

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <>
      <footer className="bg-white border-t border-[#E8E1D7] pt-12 pb-24 md:pb-12">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 pb-10 border-b border-[#E8E1D7]">
            {/* Left: Customer Center */}
            <div className="md:col-span-5 space-y-2.5">
              <p className="text-[13px] font-semibold text-[#6B625B]">고객센터</p>
              <a
                href={`tel:${BRAND.phone}`}
                onClick={(e) => {
                  e.preventDefault();
                  openModal('phone');
                }}
                className="block text-[30px] md:text-[34px] font-bold tracking-tight text-[#2B2622] hover:text-[#A4472B] transition-colors leading-none tabular-nums"
              >
                {BRAND.phone}
              </a>
              <p className="text-[13px] text-[#6B625B] pt-1">{BRAND.email}</p>
              <div className="text-[13px] text-[#6B625B] space-y-1 leading-relaxed pt-1">
                <p>{BRAND.hoursMain}</p>
                <p>{BRAND.hoursLunch}</p>
                <p>{BRAND.hoursClosed}</p>
              </div>
            </div>

            {/* Right: Company Details & Links */}
            <div className="md:col-span-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <SobanLogo compact />
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-medium text-[#2B2622]">
                  <Link to="/brand" className="hover:text-[#A4472B] transition-colors">
                    소반담 소개
                  </Link>
                  <span className="text-[#D8CFC4]" aria-hidden="true">
                    |
                  </span>
                  <button
                    type="button"
                    onClick={() => openModal('terms')}
                    className="hover:text-[#A4472B] transition-colors"
                  >
                    이용약관
                  </button>
                  <span className="text-[#D8CFC4]" aria-hidden="true">
                    |
                  </span>
                  <button
                    type="button"
                    onClick={() => openModal('privacy')}
                    className="font-semibold hover:text-[#A4472B] transition-colors"
                  >
                    개인정보처리방침
                  </button>
                </div>
                <p className="text-[12.5px] text-[#6B625B] leading-[1.85]">
                  상호 {BRAND.company.name} · 대표 {BRAND.company.ceo} · 사업자등록번호{' '}
                  {BRAND.company.bizNo} · 통신판매업 신고 {BRAND.company.mailOrderNo}
                  <br className="hidden sm:inline" /> 주소 {BRAND.company.address} ·
                  개인정보보호책임자 {BRAND.company.privacyOfficer}
                </p>
              </div>

              <p className="text-[12px] text-[#8E847B]">
                © {new Date().getFullYear()} {BRAND.nameEn}. All rights reserved.
              </p>
            </div>
          </div>

          {/* Required Portfolio Notice */}
          <div className="pt-6">
            <p className="text-[12.5px] text-[#6B625B] bg-[#FBF6EE] border border-[#E8E1D7] rounded-[10px] px-4 py-3 leading-relaxed text-center md:text-left">
              {BRAND.portfolioNotice}
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Buttons: KakaoTalk Consultation + Scroll to Top */}
      <div className="fixed right-4 md:right-6 bottom-20 md:bottom-6 z-30 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={() => openModal('kakao')}
          aria-label="카카오톡 상담"
          className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#FEE500] hover:bg-[#F5DC00] text-[#3B1E1E] flex items-center justify-center shadow-sm border border-[#EBD200] transition-transform hover:scale-105"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 3C6.48 3 2 6.58 2 11c0 2.86 1.88 5.36 4.71 6.78l-.96 3.55c-.08.3.26.54.52.36l4.18-2.81c.5.07 1.02.12 1.55.12 5.52 0 10-3.58 10-8s-4.48-8-10-8z" />
          </svg>
        </button>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="맨 위로 이동"
          className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-white hover:bg-[#FBF6EE] text-[#2B2622] flex items-center justify-center shadow-sm border border-[#E8E1D7] transition-transform hover:scale-105"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>
    </>
  );
}
