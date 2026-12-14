import React from 'react';

export function SobanLogo({compact = false}: {compact?: boolean}) {
  return (
    <span className="inline-flex items-center gap-2 select-none whitespace-nowrap shrink-0">
      <svg
        width={compact ? 30 : 38}
        height={compact ? 24 : 30}
        viewBox="0 0 42 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Steam / warmth line above dish */}
        <path
          d="M17.5 6.5C17.5 4.8 18.8 4.4 18.8 2.8M21 5.5C21 3.7 22.3 3.3 22.3 1.8M24.5 6.5C24.5 4.8 25.8 4.4 25.8 2.8"
          stroke="#A4472B"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Small ceramic bowl resting on the soban */}
        <path
          d="M14.5 11.5H27.5C27.2 14.2 24.6 15.8 21 15.8C17.4 15.8 14.8 14.2 14.5 11.5Z"
          stroke="#A4472B"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Soban top tray (traditional curved lip) */}
        <path
          d="M4.5 15.5C4.5 17 5.8 18 7.5 18H34.5C36.2 18 37.5 17 37.5 15.5"
          stroke="#2B2622"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M7.5 18H34.5" stroke="#2B2622" strokeWidth="1.8" strokeLinecap="round" />
        {/* Soban apron */}
        <path
          d="M9.5 18V20.5C9.5 21.3 10.2 22 11 22H31C31.8 22 32.5 21.3 32.5 20.5V18"
          stroke="#2B2622"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Traditional curved soban legs (호족반) */}
        <path
          d="M11.5 22C11.5 25.5 9.8 27.5 8.5 29.5M30.5 22C30.5 25.5 32.2 27.5 33.5 29.5"
          stroke="#2B2622"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Horizontal leg bar */}
        <path
          d="M10.4 26.8H31.6"
          stroke="#2B2622"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif-kr font-bold tracking-tight text-[#2B2622] ${
            compact ? 'text-[19px]' : 'text-[24px]'
          }`}
        >
          소반담
        </span>
        {!compact && (
          <span className="text-[9px] tracking-[0.22em] text-[#A4472B] font-semibold mt-0.5">
            SOBANDAM
          </span>
        )}
      </span>
    </span>
  );
}

export function DishPlaceholderIcon({className = 'w-10 h-10'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="34" r="20" stroke="#B7A99A" strokeWidth="2" />
      <circle cx="32" cy="34" r="13" stroke="#CBBFAE" strokeWidth="1.5" strokeDasharray="3 3" />
      <path
        d="M25 14C25 11.5 27 10.8 27 8.5M32 13C32 10.5 34 9.8 34 7.5M39 14C39 11.5 41 10.8 41 8.5"
        stroke="#C5B6A6"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M19 52H45"
        stroke="#C5B6A6"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ReviewPersonIllustration() {
  return (
    <svg
      width="68"
      height="68"
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      <circle cx="36" cy="36" r="34" fill="#F4EBE0" />
      {/* Hair & head */}
      <path
        d="M25 27C25 20.5 30 16 36 16C42 16 47 20.5 47 27C47 32.5 42.5 37 36 37C29.5 37 25 32.5 25 27Z"
        stroke="#2B2622"
        strokeWidth="1.6"
        fill="#FBF6EE"
      />
      <path
        d="M24.5 26C26 22 30 20 35.5 20.5C40.5 21 44.5 22.5 47.5 26.5"
        stroke="#2B2622"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Smile & eyes */}
      <circle cx="32" cy="27.5" r="1.2" fill="#2B2622" />
      <circle cx="40" cy="27.5" r="1.2" fill="#2B2622" />
      <path
        d="M33.2 31.5C34.4 33 37.6 33 38.8 31.5"
        stroke="#A4472B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Shoulders & small bowl in hand */}
      <path
        d="M21 56C22.5 46 28 42 36 42C44 42 49.5 46 51 56"
        stroke="#2B2622"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M28 49H44C43.5 53 40.5 55.5 36 55.5C31.5 55.5 28.5 53 28 49Z"
        fill="#A4472B"
        fillOpacity="0.16"
        stroke="#A4472B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function KidsApronIllustration() {
  return (
    <svg
      width="176"
      height="112"
      viewBox="0 0 180 116"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Left child with apron & spoon */}
      <g>
        {/* Pigtails */}
        <circle cx="38" cy="30" r="6" stroke="#7A3320" strokeWidth="1.8" fill="#FFF7F0" />
        <circle cx="72" cy="30" r="6" stroke="#7A3320" strokeWidth="1.8" fill="#FFF7F0" />
        {/* Head */}
        <circle cx="55" cy="36" r="16" stroke="#7A3320" strokeWidth="1.8" fill="#FFF7F0" />
        {/* Bangs */}
        <path
          d="M41 31C45 27 50 26 55 27C60 26 65 27 69 31"
          stroke="#7A3320"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Eyes & cheeks */}
        <circle cx="49.5" cy="36.5" r="1.5" fill="#7A3320" />
        <circle cx="60.5" cy="36.5" r="1.5" fill="#7A3320" />
        <circle cx="45.5" cy="39.5" r="2.2" fill="#E89A7B" fillOpacity="0.45" />
        <circle cx="64.5" cy="39.5" r="2.2" fill="#E89A7B" fillOpacity="0.45" />
        <path
          d="M52 41C53.5 43 56.5 43 58 41"
          stroke="#A4472B"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Body & Apron */}
        <path
          d="M36 96L41 58C42 54 46 52 55 52C64 52 68 54 69 58L74 96"
          stroke="#7A3320"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="#FFF7F0"
        />
        {/* Apron bib & pocket */}
        <path
          d="M46 55V66H64V55"
          stroke="#A4472B"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M43 66H67L70 94H40L43 66Z"
          fill="#A4472B"
          fillOpacity="0.14"
          stroke="#A4472B"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <rect
          x="49"
          y="74"
          width="12"
          height="9"
          rx="3"
          stroke="#A4472B"
          strokeWidth="1.5"
          fill="#FFF7F0"
        />
        {/* Spoon held up */}
        <path d="M31 66L37 78" stroke="#7A3320" strokeWidth="1.8" strokeLinecap="round" />
        <ellipse
          cx="29.5"
          cy="61.5"
          rx="4"
          ry="5.5"
          transform="rotate(-22 29.5 61.5)"
          stroke="#7A3320"
          strokeWidth="1.7"
          fill="#FFF7F0"
        />
      </g>

      {/* Right child with apron & bowl */}
      <g>
        {/* Head */}
        <circle cx="126" cy="39" r="15.5" stroke="#7A3320" strokeWidth="1.8" fill="#FFF7F0" />
        {/* Hair */}
        <path
          d="M112 34C114 24 122 21 128 22C134 22 140 26 141 34"
          stroke="#7A3320"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M123 22C124 18 128 18 129 21" stroke="#7A3320" strokeWidth="1.6" strokeLinecap="round" />
        {/* Face */}
        <circle cx="121" cy="39.5" r="1.5" fill="#7A3320" />
        <circle cx="131" cy="39.5" r="1.5" fill="#7A3320" />
        <circle cx="117" cy="42.5" r="2.2" fill="#E89A7B" fillOpacity="0.45" />
        <circle cx="135" cy="42.5" r="2.2" fill="#E89A7B" fillOpacity="0.45" />
        <path
          d="M123.5 44C125 45.8 127.5 45.8 129 44"
          stroke="#A4472B"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Body & Apron */}
        <path
          d="M108 96L113 60C114 56 118 54 126 54C134 54 138 56 139 60L144 96"
          stroke="#7A3320"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="#FFF7F0"
        />
        <path
          d="M118 57V68H134V57"
          stroke="#A4472B"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M115 68H137L140 94H112L115 68Z"
          fill="#E3A72F"
          fillOpacity="0.22"
          stroke="#A4472B"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Little bowl */}
        <path
          d="M144 74H162C161.2 80 157.5 83 153 83C148.5 83 144.8 80 144 74Z"
          fill="#FFF7F0"
          stroke="#7A3320"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </g>

      {/* Small heart / sparkle accent */}
      <path
        d="M91 34C91 31.8 93.8 31 94.8 33C95.8 31 98.6 31.8 98.6 34C98.6 36.8 94.8 39 94.8 39C94.8 39 91 36.8 91 34Z"
        fill="#A4472B"
        fillOpacity="0.35"
      />
    </svg>
  );
}

export function CouponGraphic() {
  return (
    <svg
      width="68"
      height="46"
      viewBox="0 0 72 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      <path
        d="M6 10C6 7.8 7.8 6 10 6H62C64.2 6 66 7.8 66 10V18C62.7 18 60 20.7 60 24C60 27.3 62.7 30 66 30V38C66 40.2 64.2 42 62 42H10C7.8 42 6 40.2 6 38V30C9.3 30 12 27.3 12 24C12 20.7 9.3 18 6 18V10Z"
        fill="#FFFFFF"
        stroke="#A4472B"
        strokeWidth="1.6"
      />
      <path d="M47 10V38" stroke="#E8E1D7" strokeWidth="1.5" strokeDasharray="3 3" />
      <text
        x="27"
        y="22"
        textAnchor="middle"
        fill="#A4472B"
        fontSize="10"
        fontWeight="700"
        fontFamily="Pretendard, sans-serif"
      >
        25,000
      </text>
      <text
        x="27"
        y="33"
        textAnchor="middle"
        fill="#6B625B"
        fontSize="7.5"
        fontWeight="600"
        fontFamily="Pretendard, sans-serif"
      >
        WELCOME
      </text>
      <circle cx="54" cy="24" r="3" fill="#E3A72F" />
    </svg>
  );
}
