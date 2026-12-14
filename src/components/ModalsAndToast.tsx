import React, {useState} from 'react';
import {X, Phone, CheckCircle2, Truck, Gift, MessageCircle} from 'lucide-react';
import {BRAND, PHONE_ORDER_STEPS, WELCOME_COUPONS} from '../content';
import {useStore} from '../context/StoreContext';

export function ModalsAndToast() {
  const {activeModal, closeModal, toastMessage, showToast} = useStore();
  const [zipcodeInput, setZipcodeInput] = useState('');
  const [zipcodeChecked, setZipcodeChecked] = useState(false);
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login');
  const [authEmail, setAuthEmail] = useState('');

  const handleClose = () => {
    setZipcodeChecked(false);
    setZipcodeInput('');
    closeModal();
  };

  return (
    <>
      {/* Global Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#2B2622] text-white text-[13.5px] font-medium px-5 py-3 rounded-full shadow-md flex items-center gap-2 whitespace-nowrap"
        >
          <CheckCircle2 className="w-4 h-4 text-[#E3A72F] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Modal Backdrop */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <div
            className="bg-white rounded-[10px] border border-[#E8E1D7] w-full max-w-[440px] max-h-[88vh] overflow-y-auto p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="닫기"
              className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-[#FBF6EE] text-[#6B625B] flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* 1. Phone Order Modal */}
            {activeModal === 'phone' && (
              <div className="space-y-5">
                <div className="space-y-1.5 pr-6">
                  <p className="text-[12px] font-semibold text-[#A4472B]">전화주문 안내</p>
                  <h2 className="font-serif-kr font-bold text-[22px] text-[#2B2622]">
                    전화 한 통이면 주문 끝!
                  </h2>
                </div>

                <div className="bg-[#FBF6EE] border border-[#E8E1D7] rounded-[10px] p-4 text-center space-y-1">
                  <div className="inline-flex items-center gap-2 text-[26px] font-bold text-[#A4472B] tabular-nums">
                    <Phone className="w-5 h-5" />
                    <span>{BRAND.phone}</span>
                  </div>
                  <p className="text-[13px] text-[#6B625B]">{BRAND.hoursShort}</p>
                </div>

                <div className="space-y-3">
                  {PHONE_ORDER_STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="flex items-start gap-3 p-3 rounded-[10px] border border-[#E8E1D7]"
                    >
                      <span className="w-7 h-7 rounded-full bg-[#EEF1E8] text-[#A4472B] text-[12px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-[14px] font-bold text-[#2B2622]">{item.title}</p>
                        <p className="text-[12.5px] text-[#6B625B] mt-0.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full py-3 rounded-[10px] bg-[#A4472B] hover:bg-[#7A3320] text-white text-[14px] font-semibold transition-colors"
                >
                  확인했어요
                </button>
              </div>
            )}

            {/* 2. Zipcode Dawn Delivery Modal */}
            {activeModal === 'zipcode' && (
              <div className="space-y-5">
                <div className="space-y-1.5 pr-6">
                  <p className="text-[12px] font-semibold text-[#4E6B4A]">새벽배송 지역 확인</p>
                  <h2 className="font-serif-kr font-bold text-[21px] text-[#2B2622]">
                    우리 집도 새벽배송 될까요?
                  </h2>
                  <p className="text-[13px] text-[#6B625B]">
                    우편번호 또는 도로명 주소를 입력해 확인해 보세요.
                  </p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!zipcodeInput.trim()) return;
                    setZipcodeChecked(true);
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={zipcodeInput}
                    onChange={(e) => {
                      setZipcodeInput(e.target.value);
                      setZipcodeChecked(false);
                    }}
                    placeholder="예: 04782 또는 성동구 성수이로"
                    className="flex-1 px-3.5 py-2.5 rounded-[10px] border border-[#E8E1D7] text-[14px] focus:outline-none focus:border-[#4E6B4A]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-[10px] bg-[#4E6B4A] hover:bg-[#3E583B] text-white text-[13.5px] font-semibold whitespace-nowrap shrink-0 transition-colors"
                  >
                    조회하기
                  </button>
                </form>

                {zipcodeChecked && (
                  <div className="bg-[#EEF1E8] border border-[#4E6B4A]/25 rounded-[10px] p-4 flex items-start gap-3">
                    <Truck className="w-5 h-5 text-[#4E6B4A] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[14.5px] font-bold text-[#2B2622]">
                        새벽배송 가능 지역이에요!
                      </p>
                      <p className="text-[12.5px] text-[#6B625B] mt-1 leading-relaxed">
                        입력하신 &ldquo;{zipcodeInput}&rdquo; 지역은 밤 10시 전 주문 시 다음 날
                        새벽 7시 전 문앞에 도착합니다. (데모 응답)
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 3. Welcome Coupon Pack Modal */}
            {activeModal === 'coupon' && (
              <div className="space-y-5">
                <div className="space-y-1.5 pr-6">
                  <p className="text-[12px] font-semibold text-[#A4472B]">신규 회원 혜택</p>
                  <h2 className="font-serif-kr font-bold text-[21px] text-[#2B2622]">
                    25,000원 웰컴 쿠폰팩
                  </h2>
                  <p className="text-[13px] text-[#6B625B]">
                    소반담 첫 방문을 환영합니다. 첫 주문부터 바로 사용해 보세요.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {WELCOME_COUPONS.map((c) => (
                    <div
                      key={c.title}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-[10px] bg-[#FBF6EE] border border-[#E8E1D7]"
                    >
                      <div>
                        <p className="text-[13.5px] font-bold text-[#2B2622]">{c.title}</p>
                        <p className="text-[12px] text-[#6B625B] mt-0.5">{c.condition}</p>
                      </div>
                      <span className="text-[16px] font-bold text-[#A4472B] whitespace-nowrap tabular-nums">
                        {c.amount}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    showToast('웰컴 쿠폰팩이 발급되었어요 (데모)');
                    handleClose();
                  }}
                  className="w-full py-3 rounded-[10px] bg-[#A4472B] hover:bg-[#7A3320] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Gift className="w-4 h-4" />
                  <span>쿠폰팩 한번에 받기 (데모)</span>
                </button>
              </div>
            )}

            {/* 4. Demo Login / Signup Modal */}
            {activeModal === 'auth' && (
              <div className="space-y-5">
                <div className="pr-6">
                  <h2 className="font-serif-kr font-bold text-[21px] text-[#2B2622]">
                    소반담 회원 {authTab === 'login' ? '로그인' : '회원가입'}
                  </h2>
                  <p className="text-[12.5px] text-[#6B625B] mt-1">
                    포트폴리오 샘플 화면으로 별도 가입 없이 모든 기능을 체험하실 수 있습니다.
                  </p>
                </div>

                <div className="grid grid-cols-2 bg-[#FBF6EE] p-1 rounded-[10px] border border-[#E8E1D7]">
                  <button
                    type="button"
                    onClick={() => setAuthTab('login')}
                    className={`py-2 text-[13px] font-semibold rounded-[8px] transition-colors ${
                      authTab === 'login' ? 'bg-white text-[#A4472B]' : 'text-[#6B625B]'
                    }`}
                  >
                    로그인
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthTab('signup')}
                    className={`py-2 text-[13px] font-semibold rounded-[8px] transition-colors ${
                      authTab === 'signup' ? 'bg-white text-[#A4472B]' : 'text-[#6B625B]'
                    }`}
                  >
                    회원가입
                  </button>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    showToast(
                      authTab === 'login'
                        ? '데모 계정으로 로그인되었어요'
                        : '신규 가입 및 웰컴 쿠폰이 발급되었어요 (데모)'
                    );
                    handleClose();
                  }}
                  className="space-y-3"
                >
                  <input
                    type="email"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="이메일 주소 입력 (데모)"
                    className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#E8E1D7] text-[14px] focus:outline-none focus:border-[#A4472B]"
                  />
                  <input
                    type="password"
                    placeholder="비밀번호 입력 (데모)"
                    className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#E8E1D7] text-[14px] focus:outline-none focus:border-[#A4472B]"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-[10px] bg-[#A4472B] hover:bg-[#7A3320] text-white text-[14px] font-semibold transition-colors"
                  >
                    {authTab === 'login' ? '로그인하기 (데모)' : '가입하고 5,000원 받기 (데모)'}
                  </button>
                </form>
              </div>
            )}

            {/* 5. KakaoTalk Consultation Modal */}
            {activeModal === 'kakao' && (
              <div className="space-y-4">
                <div className="pr-6">
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#6B4E00] bg-[#FEE500]/50 px-2.5 py-1 rounded-full">
                    <MessageCircle className="w-3.5 h-3.5" />
                    카카오톡 상담 (데모)
                  </span>
                  <h2 className="font-serif-kr font-bold text-[21px] text-[#2B2622] mt-2">
                    무엇이든 편하게 물어보세요
                  </h2>
                </div>
                <p className="text-[13.5px] text-[#6B625B] leading-relaxed">
                  정기식단 구성 변경, 아이 반찬 알레르기 문의, 배송 일정 조율까지 소반담
                  상담원이 빠르게 도와드립니다.
                </p>
                <div className="bg-[#FBF6EE] border border-[#E8E1D7] rounded-[10px] p-3.5 text-[13px] text-[#6B625B] space-y-1">
                  <p className="font-semibold text-[#2B2622]">상담 운영 시간</p>
                  <p>{BRAND.hoursMain}</p>
                  <p>{BRAND.hoursLunch}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    showToast('카카오톡 상담 연결 데모입니다');
                    handleClose();
                  }}
                  className="w-full py-3 rounded-[10px] bg-[#FEE500] hover:bg-[#F5DC00] text-[#3B1E1E] text-[14px] font-bold transition-colors"
                >
                  카카오톡 채널로 문의하기 (데모)
                </button>
              </div>
            )}

            {/* 6. Terms & Privacy */}
            {(activeModal === 'terms' || activeModal === 'privacy') && (
              <div className="space-y-4">
                <h2 className="font-serif-kr font-bold text-[20px] text-[#2B2622] pr-6">
                  {activeModal === 'terms' ? '이용약관 (포트폴리오 샘플)' : '개인정보처리방침 (포트폴리오 샘플)'}
                </h2>
                <div className="text-[13px] text-[#6B625B] leading-relaxed space-y-2.5 bg-[#FBF6EE] p-4 rounded-[10px] border border-[#E8E1D7]">
                  <p>{BRAND.portfolioNotice}</p>
                  <p>
                    본 페이지는 반찬 쇼핑몰 및 정기구독 서비스 제작 포트폴리오 데모용으로,
                    실제 결제·회원가입·개인정보 수집이 이루어지지 않습니다. 장바구니와 찜
                    데이터는 사용자의 브라우저(localStorage)에만 임시 저장됩니다.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full py-2.5 rounded-[10px] bg-[#2B2622] text-white text-[13.5px] font-semibold"
                >
                  닫기
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
