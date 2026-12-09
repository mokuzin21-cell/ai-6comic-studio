import React from 'react';

const SUPPORTED_CLAY_JOB_KEYS = new Set([
  'job_clay_chef',
  'job_clay_barista',
  'job_clay_baker',
  'job_clay_designer',
  'job_clay_webtoon',
  'job_clay_gamedev',
  'job_clay_creator',
  'job_clay_singer',
  'job_clay_athlete',
  'job_clay_animal',
  'job_clay_florist',
  'job_clay_photographer',
  'job_clay_mechanic',
  'job_clay_office',
  'job_clay_store',
  'job_clay_librarian',
]);

export function hasClayJobIllustration(imageKey: string): boolean {
  return SUPPORTED_CLAY_JOB_KEYS.has(imageKey);
}

/**
 * '내가 꿈꾸는 직업' Q1 직업 선택 카드 16종 전용 클레이 애니메이션풍 SVG 일러스트:
 * 손으로 빚은 듯한 둥근 입체 형태와 따뜻한 미니어처 세트 조명·그림자를 적용하고,
 * 각 직업의 핵심 행동과 대표 도구를 카드 중앙에 크게 배치했습니다. (그림 내 텍스트 없음)
 */
export const ClayJobIllustrationSvg: React.FC<{
  imageKey: string;
  altText: string;
}> = ({ imageKey, altText }) => {
  const uid = `clay-${imageKey}`;

  const renderClayPerson = (
    cx: number,
    cy: number,
    shirtColor: string,
    hairColor = '#3E2E2B',
    extraHat?: React.ReactNode
  ) => (
    <g>
      {/* 미니어처 바닥 그림자 */}
      <ellipse cx={cx} cy={cy + 62} rx="32" ry="8" fill="#000000" opacity="0.12" />
      {/* 몸통 */}
      <rect x={cx - 24} y={cy + 8} width="48" height="52" rx="20" fill={shirtColor} />
      <rect x={cx - 24} y={cy + 8} width="48" height="52" rx="20" fill={`url(#${uid}-clay)`} />
      {/* 머리 */}
      <circle cx={cx} cy={cy - 18} r="25" fill="#FFD3B6" />
      <circle cx={cx} cy={cy - 18} r="25" fill={`url(#${uid}-clay)`} />
      {/* 머리카락 */}
      <path
        d={`M${cx - 25} ${cy - 20} C${cx - 25} ${cy - 47} ${cx + 25} ${cy - 47} ${cx + 25} ${cy - 20} C${cx + 15} ${cy - 32} ${cx - 15} ${cy - 32} ${cx - 25} ${cy - 20} Z`}
        fill={hairColor}
      />
      {extraHat}
      {/* 클레이 인형 눈/볼/미소 */}
      <circle cx={cx - 9} cy={cy - 17} r="3.1" fill="#231D1E" />
      <circle cx={cx + 9} cy={cy - 17} r="3.1" fill="#231D1E" />
      <ellipse cx={cx - 14} cy={cy - 11} rx="4" ry="2.2" fill="#F2958D" opacity="0.55" />
      <ellipse cx={cx + 14} cy={cy - 11} rx="4" ry="2.2" fill="#F2958D" opacity="0.55" />
      <path
        d={`M${cx - 6} ${cy - 8} Q${cx} ${cy - 3} ${cx + 6} ${cy - 8}`}
        fill="none"
        stroke="#4A2E2B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </g>
  );

  const renderJobScene = () => {
    switch (imageKey) {
      case 'job_clay_chef':
        return (
          <>
            <rect width="320" height="240" fill="#FFF3E4" />
            <rect x="0" y="166" width="320" height="74" fill="#F2DFC8" />
            {/* 주방 조리대 */}
            <rect x="34" y="150" width="252" height="32" rx="12" fill="#E6C9A8" />
            <rect x="192" y="142" width="66" height="12" rx="6" fill="#5D6472" />
            {/* 요리사 인형 + 요리사 모자 */}
            {renderClayPerson(
              118,
              112,
              '#FFFFFF',
              '#3C2D2B',
              <g>
                <ellipse cx="118" cy="64" rx="22" ry="12" fill="#FFFFFF" />
                <rect x="102" y="66" width="32" height="12" rx="4" fill="#F2EFE9" />
              </g>
            )}
            {/* 프라이팬으로 음식 볶기 */}
            <path d="M138 134 L172 132" stroke="#FFD3B6" strokeWidth="11" strokeLinecap="round" />
            <ellipse cx="216" cy="134" rx="34" ry="10" fill="#3B4252" />
            <rect x="170" y="130" width="22" height="7" rx="3.5" fill="#2A303C" />
            <circle cx="206" cy="122" r="7" fill="#EA6B4F" />
            <circle cx="222" cy="117" r="6" fill="#70BD68" />
            <circle cx="216" cy="127" r="6" fill="#F4C44E" />
            <circle cx="228" cy="125" r="5" fill="#F08A3C" />
          </>
        );

      case 'job_clay_barista':
        return (
          <>
            <rect width="320" height="240" fill="#F5EDE4" />
            <rect x="0" y="168" width="320" height="72" fill="#E2CFC0" />
            {/* 카페 바 카운터 */}
            <rect x="30" y="148" width="260" height="36" rx="12" fill="#B8835B" />
            {/* 바리스타 (초록 앞치마) */}
            {renderClayPerson(106, 110, '#448E6D')}
            {/* 에스프레소 머신 (미니어처 입체) */}
            <rect x="174" y="76" width="92" height="74" rx="16" fill="#D4574A" />
            <rect x="174" y="76" width="92" height="74" rx="16" fill={`url(#${uid}-clay)`} />
            <rect x="188" y="102" width="64" height="36" rx="8" fill="#525A66" />
            <rect x="210" y="96" width="20" height="12" rx="4" fill="#CBD2DC" />
            <line x1="220" y1="108" x2="220" y2="122" stroke="#6B3E26" strokeWidth="4" strokeLinecap="round" />
            {/* 커피잔 */}
            <rect x="208" y="122" width="24" height="18" rx="6" fill="#FFFFFF" />
            <path d="M232 126 C240 126 240 136 232 136" fill="none" stroke="#FFFFFF" strokeWidth="3.5" />
          </>
        );

      case 'job_clay_baker':
        return (
          <>
            <rect width="320" height="240" fill="#FFF2E0" />
            <rect x="0" y="170" width="320" height="70" fill="#ECD6BC" />
            {/* 오븐 */}
            <rect x="172" y="72" width="106" height="102" rx="16" fill="#DF965A" />
            <rect x="172" y="72" width="106" height="102" rx="16" fill={`url(#${uid}-clay)`} />
            <rect x="188" y="96" width="74" height="52" rx="10" fill="#FFB85C" />
            {/* 오븐 쟁반과 구운 빵 */}
            <rect x="148" y="132" width="84" height="10" rx="5" fill="#7D8694" />
            <ellipse cx="176" cy="124" rx="14" ry="10" fill="#E39B46" />
            <ellipse cx="204" cy="124" rx="14" ry="10" fill="#D98834" />
            {/* 제과제빵사 인형 */}
            {renderClayPerson(
              104,
              114,
              '#F7E3C6',
              '#4C342C',
              <ellipse cx="104" cy="64" rx="20" ry="10" fill="#FFFFFF" />
            )}
            <path d="M126 134 L154 134" stroke="#E07C64" strokeWidth="13" strokeLinecap="round" />
          </>
        );

      case 'job_clay_designer':
        return (
          <>
            <rect width="320" height="240" fill="#F2ECFA" />
            <rect x="0" y="166" width="320" height="74" fill="#DED3F0" />
            {/* 작업 책상 */}
            <rect x="34" y="148" width="252" height="30" rx="12" fill="#D5A678" />
            {renderClayPerson(102, 108, '#8263BD')}
            {/* 제품 스케치/모형 & 색상 견본 카드 */}
            <rect x="164" y="106" width="44" height="44" rx="12" fill="#FFFFFF" />
            <circle cx="186" cy="128" r="14" fill="#63B8E8" />
            {/* 색상 견본 팬 */}
            <rect x="220" y="96" width="22" height="50" rx="8" fill="#F06A6A" transform="rotate(-14 231 121)" />
            <rect x="234" y="96" width="22" height="50" rx="8" fill="#F5C94B" />
            <rect x="248" y="98" width="22" height="50" rx="8" fill="#54B883" transform="rotate(14 259 123)" />
          </>
        );

      case 'job_clay_webtoon':
        return (
          <>
            <rect width="320" height="240" fill="#EAF5FC" />
            <rect x="0" y="168" width="320" height="72" fill="#D3E7F5" />
            <rect x="36" y="150" width="248" height="28" rx="12" fill="#CFA178" />
            {renderClayPerson(98, 110, '#4F89C9')}
            {/* 큰 태블릿 위 여러 컷 만화 화면 */}
            <rect x="152" y="82" width="122" height="78" rx="14" fill="#323947" />
            <rect x="162" y="92" width="102" height="58" rx="8" fill="#FFFFFF" />
            <rect x="168" y="98" width="42" height="22" rx="4" fill="#DDF0FF" />
            <rect x="214" y="98" width="44" height="22" rx="4" fill="#FFE8D2" />
            <rect x="168" y="124" width="42" height="20" rx="4" fill="#E3F5E8" />
            <rect x="214" y="124" width="44" height="20" rx="4" fill="#F2E9FA" />
            {/* 스타일러스 펜 */}
            <line x1="126" y1="130" x2="188" y2="112" stroke="#F08A3C" strokeWidth="7" strokeLinecap="round" />
          </>
        );

      case 'job_clay_gamedev':
        return (
          <>
            <rect width="320" height="240" fill="#ECECFA" />
            <rect x="0" y="168" width="320" height="72" fill="#D8D8F0" />
            <rect x="36" y="150" width="248" height="28" rx="12" fill="#BA9370" />
            {renderClayPerson(94, 110, '#5E68C7')}
            {/* 모니터 속 점프하는 게임 캐릭터 */}
            <rect x="150" y="70" width="126" height="82" rx="14" fill="#2F374A" />
            <rect x="160" y="80" width="106" height="62" rx="8" fill="#82D4FF" />
            <rect x="160" y="126" width="106" height="16" fill="#63BE74" />
            <circle cx="212" cy="108" r="13" fill="#FF7369" />
            <circle cx="208" cy="106" r="2.5" fill="#1E2430" />
            <circle cx="217" cy="106" r="2.5" fill="#1E2430" />
            <rect x="242" y="102" width="12" height="12" rx="3" fill="#FFD94D" />
            {/* 게임패드 */}
            <rect x="128" y="142" width="38" height="18" rx="9" fill="#E65A5A" />
          </>
        );

      case 'job_clay_creator':
        return (
          <>
            <rect width="320" height="240" fill="#FFF0F4" />
            <rect x="0" y="168" width="320" height="72" fill="#F2DCE2" />
            <rect x="36" y="152" width="248" height="26" rx="12" fill="#D9AB82" />
            {renderClayPerson(108, 112, '#E66888')}
            {/* 삼각대 카메라 & 링라이트 */}
            <circle cx="232" cy="86" r="26" fill="none" stroke="#FFFFFF" strokeWidth="8" />
            <rect x="210" y="88" width="44" height="32" rx="8" fill="#3B4354" />
            <circle cx="232" cy="104" r="10" fill="#6AC4F0" />
            <circle cx="246" cy="96" r="3" fill="#F05252" />
            <line x1="232" y1="120" x2="218" y2="156" stroke="#4D5566" strokeWidth="6" strokeLinecap="round" />
            <line x1="232" y1="120" x2="246" y2="156" stroke="#4D5566" strokeWidth="6" strokeLinecap="round" />
          </>
        );

      case 'job_clay_singer':
        return (
          <>
            <rect width="320" height="240" fill="#F4ECFA" />
            {/* 무대 스포트라이트 */}
            <polygon points="160,10 86,200 234,200" fill="#FFF5C4" opacity="0.55" />
            <ellipse cx="160" cy="186" rx="120" ry="26" fill="#6B52A3" />
            {renderClayPerson(146, 116, '#EC7FA8')}
            {/* 마이크 스탠드 & 음표 */}
            <line x1="194" y1="108" x2="194" y2="180" stroke="#474E5E" strokeWidth="6" strokeLinecap="round" />
            <circle cx="190" cy="102" r="10" fill="#C7CEDB" />
            <circle cx="94" cy="70" r="8" fill="#8263BD" />
            <rect x="100" y="44" width="5" height="26" rx="2" fill="#8263BD" />
            <circle cx="232" cy="64" r="8" fill="#F08A3C" />
            <rect x="238" y="38" width="5" height="26" rx="2" fill="#F08A3C" />
          </>
        );

      case 'job_clay_athlete':
        return (
          <>
            <rect width="320" height="240" fill="#EAF6FC" />
            <rect x="0" y="148" width="320" height="92" fill="#68BE78" />
            {/* 골대 */}
            <rect x="210" y="84" width="84" height="72" rx="6" fill="none" stroke="#FFFFFF" strokeWidth="7" />
            {renderClayPerson(112, 114, '#E85A4F')}
            {/* 축구공 크게 배치 */}
            <circle cx="182" cy="166" r="20" fill="#FFFFFF" />
            <circle cx="182" cy="166" r="20" fill={`url(#${uid}-clay)`} />
            <polygon points="182,154 190,160 187,170 177,170 174,160" fill="#2A2F3A" />
          </>
        );

      case 'job_clay_animal':
        return (
          <>
            <rect width="320" height="240" fill="#FFF4E8" />
            <rect x="0" y="168" width="320" height="72" fill="#F2DEC6" />
            {renderClayPerson(108, 114, '#56A97C')}
            {/* 귀여운 강아지 & 밥그릇 */}
            <ellipse cx="216" cy="172" rx="34" ry="8" fill="#000000" opacity="0.1" />
            <rect x="196" y="128" width="44" height="36" rx="16" fill="#F3C47D" />
            <circle cx="204" cy="116" r="20" fill="#F3C47D" />
            <ellipse cx="188" cy="118" rx="7" ry="12" fill="#C98946" />
            <ellipse cx="220" cy="118" rx="7" ry="12" fill="#C98946" />
            <circle cx="198" cy="114" r="3" fill="#261D1A" />
            <circle cx="211" cy="114" r="3" fill="#261D1A" />
            <circle cx="204" cy="121" r="4" fill="#3B2924" />
            {/* 먹이 그릇 */}
            <path d="M150 160 L184 160 L190 176 L144 176 Z" fill="#E66A5A" />
            <circle cx="167" cy="156" r="6" fill="#A66B43" />
          </>
        );

      case 'job_clay_florist':
        return (
          <>
            <rect width="320" height="240" fill="#EEF8F2" />
            <rect x="0" y="168" width="320" height="72" fill="#D4EBDD" />
            <rect x="34" y="150" width="252" height="28" rx="12" fill="#CFA178" />
            {renderClayPerson(104, 110, '#E3889F')}
            {/* 꽃다발 만들기 */}
            <polygon points="186,120 246,120 228,162 204,162" fill="#F0C79A" />
            <circle cx="198" cy="102" r="14" fill="#F2728F" />
            <circle cx="226" cy="96" r="15" fill="#F6C84C" />
            <circle cx="242" cy="112" r="13" fill="#9E7AD6" />
            <circle cx="216" cy="114" r="13" fill="#FF9466" />
            <circle cx="216" cy="114" r="5" fill="#FFF3B0" />
          </>
        );

      case 'job_clay_photographer':
        return (
          <>
            <rect width="320" height="240" fill="#EAF4FA" />
            <rect x="0" y="168" width="320" height="72" fill="#CCE5D4" />
            {renderClayPerson(138, 114, '#5089B8')}
            {/* 큰 클레이 카메라 + 렌즈 */}
            <rect x="134" y="90" width="84" height="52" rx="14" fill="#373F4F" />
            <rect x="158" y="80" width="36" height="14" rx="5" fill="#4D576B" />
            <circle cx="176" cy="116" r="22" fill="#708096" />
            <circle cx="176" cy="116" r="14" fill="#5BC4F0" />
            <circle cx="170" cy="110" r="4" fill="#FFFFFF" opacity="0.8" />
          </>
        );

      case 'job_clay_mechanic':
        return (
          <>
            <rect width="320" height="240" fill="#EEF3F8" />
            <rect x="0" y="168" width="320" height="72" fill="#D5DEE8" />
            {renderClayPerson(98, 116, '#3B6FD8')}
            {/* 열린 보닛 자동차 */}
            <rect x="166" y="122" width="116" height="46" rx="14" fill="#E86554" />
            <path d="M166 122 L212 84 L236 92 L182 126 Z" fill="#F07B6B" />
            <circle cx="192" cy="168" r="16" fill="#2E3440" />
            <circle cx="192" cy="168" r="7" fill="#CFD6E0" />
            <circle cx="256" cy="168" r="16" fill="#2E3440" />
            <circle cx="256" cy="168" r="7" fill="#CFD6E0" />
            {/* 큰 스패너 공구 */}
            <line x1="126" y1="130" x2="178" y2="108" stroke="#9AA5B4" strokeWidth="9" strokeLinecap="round" />
            <circle cx="180" cy="108" r="10" fill="#9AA5B4" />
          </>
        );

      case 'job_clay_office':
        return (
          <>
            <rect width="320" height="240" fill="#EEF4FA" />
            <rect x="0" y="168" width="320" height="72" fill="#D8E3EE" />
            <rect x="34" y="150" width="252" height="28" rx="12" fill="#CFA178" />
            {renderClayPerson(102, 110, '#4F72A8')}
            {/* 사무실 모니터 & 서류 */}
            <rect x="158" y="80" width="84" height="60" rx="10" fill="#3B4659" />
            <rect x="166" y="88" width="68" height="44" rx="6" fill="#DDF0FF" />
            <rect x="192" y="140" width="16" height="12" fill="#5D687D" />
            {/* 서류 뭉치 */}
            <rect x="250" y="124" width="34" height="26" rx="5" fill="#FFFFFF" />
            <rect x="252" y="114" width="34" height="12" rx="4" fill="#F5C75B" />
          </>
        );

      case 'job_clay_store':
        return (
          <>
            <rect width="320" height="240" fill="#FFF3E8" />
            <rect x="0" y="168" width="320" height="72" fill="#EEDCC8" />
            {/* 매장 진열 선반 */}
            <rect x="170" y="56" width="114" height="118" rx="12" fill="#D8A774" />
            <rect x="180" y="98" width="94" height="8" rx="4" fill="#9C6F44" />
            <rect x="180" y="138" width="94" height="8" rx="4" fill="#9C6F44" />
            {/* 상품 상자들 */}
            <rect x="188" y="70" width="22" height="28" rx="6" fill="#E86554" />
            <rect x="216" y="74" width="22" height="24" rx="6" fill="#F4C44E" />
            <rect x="244" y="68" width="22" height="30" rx="6" fill="#4BA87A" />
            <rect x="188" y="110" width="26" height="28" rx="6" fill="#5CA4DC" />
            <rect x="220" y="114" width="26" height="24" rx="6" fill="#8C6EC9" />
            {renderClayPerson(102, 114, '#389B78')}
            {/* 들고 있는 상품 */}
            <rect x="128" y="118" width="28" height="28" rx="7" fill="#F4C44E" />
          </>
        );

      case 'job_clay_librarian':
      default:
        return (
          <>
            <rect width="320" height="240" fill="#F6EFE6" />
            <rect x="0" y="168" width="320" height="72" fill="#E3D3C1" />
            {/* 도서관 책장 */}
            <rect x="172" y="52" width="114" height="122" rx="12" fill="#A67449" />
            <rect x="182" y="98" width="94" height="8" rx="4" fill="#784F2D" />
            <rect x="182" y="140" width="94" height="8" rx="4" fill="#784F2D" />
            {/* 알록달록 클레이 책들 */}
            <rect x="188" y="64" width="14" height="34" rx="4" fill="#E86A5A" />
            <rect x="204" y="68" width="14" height="30" rx="4" fill="#5DA8DC" />
            <rect x="220" y="62" width="16" height="36" rx="4" fill="#64B878" />
            <rect x="242" y="66" width="14" height="32" rx="4" fill="#F4C44E" />
            <rect x="188" y="108" width="16" height="32" rx="4" fill="#8C6EC9" />
            <rect x="206" y="112" width="14" height="28" rx="4" fill="#F08A3C" />
            {renderClayPerson(102, 114, '#7E64B8')}
            {/* 들고 있는 반납 책 */}
            <rect x="130" y="118" width="34" height="22" rx="5" fill="#5DA8DC" />
            <rect x="132" y="104" width="34" height="16" rx="4" fill="#E86A5A" />
          </>
        );
    }
  };

  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5E1D8] bg-[#FAF8F4]">
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={altText}>
        <defs>
          <radialGradient id={`${uid}-clay`} cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#2B1C14" stopOpacity="0.16" />
          </radialGradient>
        </defs>
        {renderJobScene()}
      </svg>
    </div>
  );
};
