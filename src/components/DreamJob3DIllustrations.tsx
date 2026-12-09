import React from 'react';

const SUPPORTED_DREAM_JOB_3D_KEYS = new Set([
  // Q1 나머지 12개 직업 카드 (4종은 생성된 JPG 사용)
  'job_3d_designer',
  'job_3d_gamedev',
  'job_3d_creator',
  'job_3d_singer',
  'job_3d_athlete',
  'job_3d_animal',
  'job_3d_florist',
  'job_3d_photographer',
  'job_3d_mechanic',
  'job_3d_office',
  'job_3d_store',
  'job_3d_librarian',
  // Q2~Q6 내용 선택지 (따뜻한 3D 애니메이션 + 보라 포인트)
  't01_scene_tv',
  't01_scene_youtube',
  't01_scene_seen',
  't01_scene_tried',
  't01_scene_school',
  't01_scene_family',
  't01_scene_friend',
  't01_scene_book',
  't01_scene_fun',
  't01_scene_like',
  't01_scene_good',
  't01_scene_help',
  't01_scene_money',
  't01_scene_just',
  't01_scene_learn',
  't01_scene_practice',
  't01_scene_ask',
  't01_scene_finish',
  't01_scene_retry',
  't01_scene_myself',
  't01_scene_happy',
  't01_scene_proud',
  't01_scene_excited',
  't01_scene_confident',
  't01_scene_thankful',
  't01_scene_glad',
]);

export function hasDreamJob3DIllustration(imageKey: string): boolean {
  return SUPPORTED_DREAM_JOB_3D_KEYS.has(imageKey);
}

/**
 * 「나의 꿈과 미래 → 내가 꿈꾸는 직업」 경로 전용 따뜻한 3D 애니메이션풍 일러스트:
 * 부드러운 실내·스튜디오 조명, 둥근 3D 입체 명암, 보라색 포인트를 적용해
 * 기준 3D 이미지(대주제 1 / 소주제 '내가 꿈꾸는 직업')와 화풍을 맞췄습니다.
 */
export const DreamJob3DIllustrationSvg: React.FC<{
  imageKey: string;
  altText: string;
}> = ({ imageKey, altText }) => {
  const uid = `d3d-${imageKey}`;

  const renderWarmRoomBackdrop = (wallColor = '#DFD2F6', floorColor = '#F4E5D2') => (
    <>
      <rect width="320" height="240" fill={`url(#${uid}-wall)`} />
      <rect x="0" y="0" width="320" height="170" fill={wallColor} opacity="0.55" />
      <rect x="0" y="168" width="320" height="72" fill={floorColor} />
      {/* 상단 따뜻한 전구 가랜드 */}
      <path d="M12 18 Q160 40 308 18" fill="none" stroke="#C5B2E6" strokeWidth="1.5" />
      {[42, 92, 142, 192, 242, 286].map((lx, idx) => (
        <circle
          key={lx}
          cx={lx}
          cy={idx === 2 || idx === 3 ? 28 : idx === 1 || idx === 4 ? 25 : 21}
          r="4.2"
          fill="#FFE8A3"
          opacity="0.9"
        />
      ))}
    </>
  );

  const render3DStudent = (
    cx: number,
    cy: number,
    outfitColor = '#9B7EE0',
    hairColor = '#3E2E2B',
    options?: {
      smile?: 'big' | 'gentle';
      glasses?: boolean;
      extraHat?: React.ReactNode;
      armPose?: 'neutral' | 'cheer' | 'wave';
    }
  ) => (
    <g filter={`url(#${uid}-shadow)`}>
      <ellipse cx={cx} cy={cy + 62} rx="32" ry="7" fill="#3E2E58" opacity="0.14" />
      {/* 팔 */}
      {options?.armPose === 'cheer' ? (
        <>
          <path d={`M${cx - 22} ${cy + 20} L${cx - 42} ${cy - 2}`} stroke={outfitColor} strokeWidth="13" strokeLinecap="round" />
          <circle cx={cx - 43} cy={cy - 4} r="6.5" fill="#FFD9BE" />
          <path d={`M${cx + 22} ${cy + 20} L${cx + 42} ${cy - 2}`} stroke={outfitColor} strokeWidth="13" strokeLinecap="round" />
          <circle cx={cx + 43} cy={cy - 4} r="6.5" fill="#FFD9BE" />
        </>
      ) : options?.armPose === 'wave' ? (
        <>
          <path d={`M${cx - 22} ${cy + 22} L${cx - 38} ${cy + 4}`} stroke={outfitColor} strokeWidth="13" strokeLinecap="round" />
          <circle cx={cx - 39} cy={cy + 2} r="6.5" fill="#FFD9BE" />
          <path d={`M${cx + 22} ${cy + 22} L${cx + 32} ${cy + 42}`} stroke={outfitColor} strokeWidth="13" strokeLinecap="round" />
        </>
      ) : null}

      {/* 상체 */}
      <rect x={cx - 25} y={cy + 8} width="50" height="54" rx="20" fill={outfitColor} />
      <rect x={cx - 25} y={cy + 8} width="50" height="54" rx="20" fill={`url(#${uid}-3d)`} />
      {/* 후드 칼라 */}
      <path d={`M${cx - 16} ${cy + 10} Q${cx} ${cy + 20} ${cx + 16} ${cy + 10}`} fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeOpacity="0.45" />

      {/* 귀 */}
      <circle cx={cx - 25} cy={cy - 17} r="6" fill="#FFD9BE" />
      <circle cx={cx + 25} cy={cy - 17} r="6" fill="#FFD9BE" />

      {/* 얼굴 */}
      <circle cx={cx} cy={cy - 18} r="26" fill="#FFD9BE" />
      <circle cx={cx} cy={cy - 18} r="26" fill={`url(#${uid}-3d)`} />

      {/* 머리카락 */}
      <path
        d={`M${cx - 26} ${cy - 20} C${cx - 27} ${cy - 48} ${cx + 27} ${cy - 48} ${cx + 26} ${cy - 20} C${cx + 17} ${cy - 34} ${cx + 4} ${cy - 33} ${cx} ${cy - 27} C${cx - 5} ${cy - 33} ${cx - 17} ${cy - 34} ${cx - 26} ${cy - 20} Z`}
        fill={hairColor}
      />
      <path
        d={`M${cx - 15} ${cy - 38} Q${cx} ${cy - 42} ${cx + 15} ${cy - 38}`}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeOpacity="0.22"
        strokeLinecap="round"
      />
      {options?.extraHat}

      {/* 눈, 볼터치, 미소 */}
      <ellipse cx={cx - 9} cy={cy - 17} rx="3.4" ry="4" fill="#231D29" />
      <circle cx={cx - 10} cy={cy - 18.5} r="1.2" fill="#FFFFFF" />
      <ellipse cx={cx + 9} cy={cy - 17} rx="3.4" ry="4" fill="#231D29" />
      <circle cx={cx + 8} cy={cy - 18.5} r="1.2" fill="#FFFFFF" />

      {options?.glasses && (
        <g stroke="#5A457E" strokeWidth="2" fill="none">
          <circle cx={cx - 9} cy={cy - 17} r="7" />
          <circle cx={cx + 9} cy={cy - 17} r="7" />
          <line x1={cx - 2} y1={cy - 17} x2={cx + 2} y2={cy - 17} />
        </g>
      )}

      <ellipse cx={cx - 15} cy={cy - 11} rx="4.2" ry="2.2" fill="#F59B95" opacity="0.55" />
      <ellipse cx={cx + 15} cy={cy - 11} rx="4.2" ry="2.2" fill="#F59B95" opacity="0.55" />

      {options?.smile === 'big' ? (
        <path
          d={`M${cx - 8} ${cy - 8} Q${cx} ${cy - 1} ${cx + 8} ${cy - 8} Z`}
          fill="#E57373"
          stroke="#6A3333"
          strokeWidth="1.4"
        />
      ) : (
        <path
          d={`M${cx - 7} ${cy - 8} Q${cx} ${cy - 3} ${cx + 7} ${cy - 8}`}
          fill="none"
          stroke="#6A3B32"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}
    </g>
  );

  const renderScene = () => {
    switch (imageKey) {
      // === Q1 나머지 12개 직업 ===
      case 'job_3d_designer':
        return (
          <>
            {renderWarmRoomBackdrop('#E6DCF7', '#F2E2CE')}
            <rect x="34" y="148" width="252" height="36" rx="12" fill="#DFBE9B" />
            {render3DStudent(102, 112, '#8F70D6', '#46312E', { glasses: true })}
            {/* 제품 스케치 보드 & 보라/파스텔 색상 견본 */}
            <rect x="156" y="78" width="76" height="72" rx="10" fill="#FFFFFF" filter={`url(#${uid}-shadow)`} />
            <circle cx="194" cy="108" r="18" fill="none" stroke="#8263BD" strokeWidth="2.6" strokeDasharray="4 3" />
            <rect x="174" y="130" width="40" height="8" rx="4" fill="#DDD2F4" />
            <g transform="rotate(-14 256 116)">
              <rect x="242" y="86" width="28" height="60" rx="6" fill="#9B7EDB" />
              <rect x="242" y="106" width="28" height="20" fill="#F294A5" />
              <rect x="242" y="126" width="28" height="20" rx="4" fill="#FFD97D" />
            </g>
          </>
        );

      case 'job_3d_gamedev':
        return (
          <>
            {renderWarmRoomBackdrop('#DED4F6', '#ECE3F8')}
            <rect x="32" y="150" width="256" height="34" rx="12" fill="#CBB6E8" />
            {render3DStudent(100, 112, '#6E5BB8', '#2F273B')}
            {/* 모니터 속 게임 캐릭터 테스트 */}
            <rect x="152" y="68" width="124" height="80" rx="14" fill="#2A2742" filter={`url(#${uid}-shadow)`} />
            <rect x="162" y="76" width="104" height="62" rx="8" fill="#463E7A" />
            <rect x="168" y="122" width="92" height="12" rx="4" fill="#63C794" />
            <circle cx="204" cy="106" r="11" fill="#FFD166" />
            <circle cx="236" cy="96" r="8" fill="#A68CF2" />
            <rect x="200" y="148" width="28" height="10" rx="4" fill="#5D5978" />
          </>
        );

      case 'job_3d_creator':
        return (
          <>
            {renderWarmRoomBackdrop('#EADFF9', '#F5E7D8')}
            <rect x="34" y="150" width="252" height="34" rx="12" fill="#DEC19E" />
            {render3DStudent(112, 112, '#A07CE6', '#46302E', { smile: 'big', armPose: 'wave' })}
            {/* 삼각대 카메라 + 링 라이트 */}
            <circle cx="236" cy="88" r="28" fill="none" stroke="#FFFFFF" strokeWidth="7" filter={`url(#${uid}-shadow)`} />
            <circle cx="236" cy="88" r="28" fill="none" stroke="#D3BDF6" strokeWidth="2" />
            <rect x="220" y="76" width="32" height="24" rx="6" fill="#4B4861" />
            <circle cx="236" cy="88" r="7" fill="#9BB5F0" />
            <line x1="236" y1="116" x2="216" y2="178" stroke="#6E6A85" strokeWidth="5" strokeLinecap="round" />
            <line x1="236" y1="116" x2="256" y2="178" stroke="#6E6A85" strokeWidth="5" strokeLinecap="round" />
          </>
        );

      case 'job_3d_singer':
        return (
          <>
            {renderWarmRoomBackdrop('#D5C4F3', '#493B72')}
            {/* 무대 스포트라이트 */}
            <polygon points="160,10 64,210 256,210" fill="#B596F2" opacity="0.28" />
            <ellipse cx="160" cy="196" rx="108" ry="20" fill="#7056AD" />
            {render3DStudent(150, 112, '#A77DE8', '#33263F', { smile: 'big' })}
            {/* 스탠드 마이크 */}
            <line x1="204" y1="98" x2="204" y2="190" stroke="#D8D4EB" strokeWidth="5" strokeLinecap="round" />
            <ellipse cx="204" cy="192" rx="16" ry="5" fill="#9D96BA" />
            <circle cx="204" cy="94" r="10" fill="#E9E6F7" />
            {/* 음표 */}
            <circle cx="88" cy="70" r="7" fill="#FFE082" />
            <path d="M95 70 L95 44 L112 40 L112 64" fill="none" stroke="#FFE082" strokeWidth="4" strokeLinecap="round" />
            <circle cx="106" cy="64" r="6" fill="#FFE082" />
          </>
        );

      case 'job_3d_athlete':
        return (
          <>
            <rect width="320" height="240" fill="#DFEEFF" />
            <circle cx="268" cy="46" r="24" fill="#FFE282" opacity="0.85" />
            <path d="M0 148 Q160 130 320 148 L320 240 L0 240 Z" fill="#8CD49B" />
            <ellipse cx="232" cy="184" rx="46" ry="12" fill="#5DB071" opacity="0.45" />
            {render3DStudent(118, 112, '#8263BD', '#352826', { smile: 'big' })}
            {/* 보라색 포인트 운동화와 축구공 */}
            <path d="M138 164 L164 176" stroke="#8263BD" strokeWidth="13" strokeLinecap="round" />
            <ellipse cx="168" cy="179" rx="12" ry="7" fill="#FFFFFF" />
            <circle cx="222" cy="172" r="24" fill="#FFFFFF" filter={`url(#${uid}-shadow)`} />
            <circle cx="222" cy="172" r="24" fill={`url(#${uid}-3d)`} />
            <polygon points="222,160 231,167 228,177 216,177 213,167" fill="#4A4166" />
          </>
        );

      case 'job_3d_animal':
        return (
          <>
            {renderWarmRoomBackdrop('#E9E0F7', '#DDF0E0')}
            {render3DStudent(106, 114, '#8A70D0', '#4A342F', { smile: 'gentle' })}
            {/* 사료 그릇과 귀여운 강아지 */}
            <path d="M130 144 L166 154" stroke="#FFD9BE" strokeWidth="12" strokeLinecap="round" />
            <path d="M158 176 L198 176 L192 192 L164 192 Z" fill="#9B7EE0" />
            <g filter={`url(#${uid}-shadow)`}>
              <ellipse cx="234" cy="186" rx="28" ry="20" fill="#F8E7D2" />
              <circle cx="224" cy="150" r="22" fill="#FFF4E6" />
              <circle cx="224" cy="150" r="22" fill={`url(#${uid}-3d)`} />
              <polygon points="205,138 212,118 222,134" fill="#E3C39D" />
              <polygon points="243,138 236,118 226,134" fill="#E3C39D" />
              <circle cx="216" cy="148" r="2.8" fill="#231D1E" />
              <circle cx="232" cy="148" r="2.8" fill="#231D1E" />
              <circle cx="224" cy="155" r="3.2" fill="#3D2B27" />
            </g>
          </>
        );

      case 'job_3d_florist':
        return (
          <>
            {renderWarmRoomBackdrop('#EDE4FA', '#F4E5D2')}
            <rect x="30" y="148" width="260" height="36" rx="12" fill="#DEC19E" />
            {render3DStudent(108, 112, '#8F73D4', '#3F2D2B')}
            {/* 보라 리본 꽃다발 */}
            <g filter={`url(#${uid}-shadow)`}>
              <polygon points="184,132 248,132 224,180 208,180" fill="#F6E6D0" />
              <rect x="206" y="144" width="20" height="10" rx="5" fill="#9B7EDB" />
              <circle cx="198" cy="112" r="14" fill="#F27FA2" />
              <circle cx="218" cy="100" r="15" fill="#B794F4" />
              <circle cx="236" cy="116" r="14" fill="#FFD166" />
              <circle cx="216" cy="122" r="12" fill="#70BD7A" />
            </g>
          </>
        );

      case 'job_3d_photographer':
        return (
          <>
            <rect width="320" height="240" fill="#E6EEFF" />
            <path d="M0 154 Q160 132 320 156 L320 240 L0 240 Z" fill="#9AD4A6" />
            <circle cx="54" cy="96" r="34" fill="#5CB678" />
            <rect x="48" y="122" width="12" height="44" fill="#8C6447" />
            {render3DStudent(156, 112, '#8263BD', '#2E2528')}
            {/* 양손에 든 보라색 포인트 카메라 */}
            <g filter={`url(#${uid}-shadow)`}>
              <rect x="134" y="96" width="66" height="44" rx="10" fill="#46435C" />
              <rect x="148" y="88" width="22" height="10" rx="4" fill="#8263BD" />
              <circle cx="168" cy="118" r="15" fill="#2A2738" />
              <circle cx="168" cy="118" r="10" fill="#7FB5F2" />
              <circle cx="164" cy="114" r="3" fill="#FFFFFF" opacity="0.8" />
            </g>
          </>
        );

      case 'job_3d_mechanic':
        return (
          <>
            {renderWarmRoomBackdrop('#E5E2F5', '#D6D4E4')}
            {render3DStudent(98, 114, '#7963BE', '#342A2A', {
              extraHat: <path d="M72 78 L124 78 L118 60 L78 60 Z" fill="#8263BD" />,
            })}
            {/* 보라색 자동차 보닛 열고 스패너 점검 */}
            <g filter={`url(#${uid}-shadow)`}>
              <rect x="148" y="124" width="136" height="62" rx="16" fill="#9B7EDB" />
              <rect x="148" y="124" width="136" height="62" rx="16" fill={`url(#${uid}-3d)`} />
              <path d="M150 124 L212 80 L224 88 L166 130 Z" fill="#7D5EC4" />
              <circle cx="182" cy="186" r="16" fill="#3B3A4A" />
              <circle cx="182" cy="186" r="7" fill="#D5D2E4" />
              <circle cx="256" cy="186" r="16" fill="#3B3A4A" />
              <circle cx="256" cy="186" r="7" fill="#D5D2E4" />
              <line x1="126" y1="138" x2="162" y2="112" stroke="#CBD2DC" strokeWidth="7" strokeLinecap="round" />
            </g>
          </>
        );

      case 'job_3d_office':
        return (
          <>
            {renderWarmRoomBackdrop('#EAE2FA', '#EEDEC9')}
            <rect x="30" y="148" width="260" height="36" rx="12" fill="#DEC09C" />
            {render3DStudent(102, 112, '#8263BD', '#3A2E30', { glasses: true })}
            {/* 모니터와 보라색 서류 파일 */}
            <rect x="160" y="82" width="94" height="62" rx="10" fill="#464362" filter={`url(#${uid}-shadow)`} />
            <rect x="168" y="90" width="78" height="46" rx="6" fill="#EAF4FF" />
            <rect x="176" y="100" width="46" height="7" rx="3.5" fill="#9B7EDB" />
            <rect x="176" y="114" width="60" height="7" rx="3.5" fill="#C7B6EB" />
            <rect x="256" y="120" width="30" height="28" rx="5" fill="#9B7EDB" />
            <rect x="262" y="112" width="22" height="28" rx="4" fill="#FFFFFF" />
          </>
        );

      case 'job_3d_store':
        return (
          <>
            {renderWarmRoomBackdrop('#EDE3FA', '#F2E4D1')}
            {/* 매장 진열 선반 */}
            <rect x="162" y="54" width="124" height="122" rx="12" fill="#FFFFFF" filter={`url(#${uid}-shadow)`} />
            <rect x="170" y="94" width="108" height="8" rx="4" fill="#C7B6E8" />
            <rect x="170" y="138" width="108" height="8" rx="4" fill="#C7B6E8" />
            <rect x="180" y="70" width="22" height="24" rx="5" fill="#FF9AA2" />
            <rect x="210" y="68" width="22" height="26" rx="5" fill="#A58AE8" />
            <circle cx="254" cy="82" r="11" fill="#FFD166" />
            <rect x="182" y="114" width="24" height="24" rx="5" fill="#8CD4A0" />
            <rect x="216" y="114" width="24" height="24" rx="5" fill="#82B6F2" />
            {render3DStudent(98, 114, '#8A6AD0', '#3C2D2B')}
            <path d="M122 134 L164 118" stroke="#FFD9BE" strokeWidth="11" strokeLinecap="round" />
            <rect x="158" y="104" width="24" height="24" rx="6" fill="#9B7EDB" />
          </>
        );

      case 'job_3d_librarian':
        return (
          <>
            {renderWarmRoomBackdrop('#EAE2FA', '#EBDAC6')}
            {/* 도서관 책장 */}
            <rect x="164" y="48" width="122" height="130" rx="12" fill="#B8875E" filter={`url(#${uid}-shadow)`} />
            <rect x="174" y="94" width="102" height="7" rx="3" fill="#8E6340" />
            <rect x="174" y="140" width="102" height="7" rx="3" fill="#8E6340" />
            <rect x="182" y="64" width="14" height="30" rx="3" fill="#9B7EDB" />
            <rect x="199" y="68" width="14" height="26" rx="3" fill="#F294A5" />
            <rect x="216" y="62" width="14" height="32" rx="3" fill="#70BD84" />
            <rect x="184" y="110" width="14" height="30" rx="3" fill="#78AEE8" />
            <rect x="202" y="114" width="14" height="26" rx="3" fill="#FFD166" />
            {render3DStudent(98, 114, '#8263BD', '#3A2C2A', { glasses: true })}
            <rect x="128" y="118" width="24" height="30" rx="4" fill="#9B7EDB" />
          </>
        );

      // === Q2~Q6 전용 따뜻한 3D 애니메이션 + 보라 포인트 장면 ===
      case 't01_scene_tv':
        return (
          <>
            {renderWarmRoomBackdrop('#E6DCF7', '#F2E2CE')}
            <rect x="166" y="68" width="112" height="74" rx="12" fill="#3D3856" filter={`url(#${uid}-shadow)`} />
            <rect x="176" y="76" width="92" height="54" rx="8" fill="#B8A3EC" />
            <circle cx="222" cy="103" r="14" fill="#FFE082" />
            <rect x="204" y="142" width="36" height="12" rx="4" fill="#8C84A8" />
            {render3DStudent(98, 114, '#9B7EE0', '#3E2E2B', { smile: 'big' })}
          </>
        );

      case 't01_scene_youtube':
        return (
          <>
            {renderWarmRoomBackdrop('#E7DDF8', '#F2E2CE')}
            <rect x="150" y="70" width="128" height="78" rx="14" fill="#FFFFFF" filter={`url(#${uid}-shadow)`} />
            <rect x="160" y="80" width="108" height="58" rx="8" fill="#EFE8FC" />
            <circle cx="214" cy="109" r="18" fill="#8263BD" />
            <polygon points="209,101 224,109 209,117" fill="#FFFFFF" />
            {render3DStudent(96, 114, '#9B7EE0', '#3E2E2B', { smile: 'big' })}
          </>
        );

      case 't01_scene_seen':
        return (
          <>
            <rect width="320" height="240" fill="#E8EEFF" />
            <path d="M0 162 Q160 144 320 162 L320 240 L0 240 Z" fill="#BCE0C2" />
            <rect x="176" y="64" width="104" height="104" rx="14" fill="#FFFFFF" filter={`url(#${uid}-shadow)`} />
            <rect x="192" y="82" width="72" height="44" rx="8" fill="#DCD0F5" />
            {render3DStudent(104, 116, '#9B7EE0', '#3E2E2B', { smile: 'big' })}
          </>
        );

      case 't01_scene_tried':
        return (
          <>
            {renderWarmRoomBackdrop('#EAE0FA', '#F2E2CE')}
            <rect x="38" y="152" width="244" height="26" rx="10" fill="#DEC19E" />
            {render3DStudent(118, 112, '#9B7EE0', '#3E2E2B', { smile: 'big', armPose: 'cheer' })}
            <rect x="184" y="114" width="72" height="40" rx="10" fill="#B79BF0" filter={`url(#${uid}-shadow)`} />
            <circle cx="220" cy="134" r="11" fill="#FFE082" />
          </>
        );

      case 't01_scene_school':
      case 't01_scene_learn':
        return (
          <>
            {renderWarmRoomBackdrop('#EBE2FA', '#F2E2CE')}
            <rect x="150" y="48" width="132" height="78" rx="10" fill="#5D8C72" filter={`url(#${uid}-shadow)`} />
            <rect x="160" y="58" width="112" height="58" rx="6" fill="#6EA084" />
            <circle cx="192" cy="86" r="10" fill="#FFE082" />
            <rect x="212" y="80" width="44" height="10" rx="5" fill="#FFFFFF" opacity="0.7" />
            {render3DStudent(98, 114, '#9B7EE0', '#3E2E2B', { smile: 'gentle' })}
            <rect x="132" y="148" width="76" height="22" rx="7" fill="#DEC19E" />
          </>
        );

      case 't01_scene_family':
        return (
          <>
            {renderWarmRoomBackdrop('#EDE4FA', '#F4E5D2')}
            {render3DStudent(102, 114, '#7E65B8', '#4A3834', { smile: 'gentle' })}
            {render3DStudent(208, 118, '#B197EB', '#3E2E2B', { smile: 'big' })}
            <path d="M155 62 C150 54 139 57 139 66 C139 75 155 85 155 85 C155 85 171 75 171 66 C171 57 160 54 155 62 Z" fill="#F2859C" filter={`url(#${uid}-shadow)`} />
          </>
        );

      case 't01_scene_friend':
        return (
          <>
            {renderWarmRoomBackdrop('#EAE0FA', '#F2E2CE')}
            {render3DStudent(104, 114, '#8A6FD1', '#3E2E2B', { smile: 'big' })}
            {render3DStudent(214, 114, '#B39AEF', '#523B34', { smile: 'big' })}
            <ellipse cx="159" cy="64" rx="28" ry="18" fill="#FFFFFF" filter={`url(#${uid}-shadow)`} />
            <circle cx="151" cy="64" r="3" fill="#8263BD" />
            <circle cx="159" cy="64" r="3" fill="#8263BD" />
            <circle cx="167" cy="64" r="3" fill="#8263BD" />
          </>
        );

      case 't01_scene_book':
        return (
          <>
            {renderWarmRoomBackdrop('#EDE4FA', '#F3E4D2')}
            {render3DStudent(124, 112, '#9B7EE0', '#3E2E2B', { smile: 'gentle' })}
            <g filter={`url(#${uid}-shadow)`}>
              <rect x="172" y="114" width="44" height="54" rx="6" fill="#FFFFFF" />
              <rect x="216" y="114" width="44" height="54" rx="6" fill="#F7F3FD" />
              <rect x="170" y="114" width="92" height="54" rx="6" fill="none" stroke="#8263BD" strokeWidth="4" />
              <circle cx="194" cy="138" r="9" fill="#B79BF0" />
              <rect x="226" y="132" width="24" height="6" rx="3" fill="#C7B6E8" />
              <rect x="226" y="144" width="18" height="6" rx="3" fill="#C7B6E8" />
            </g>
          </>
        );

      case 't01_scene_fun':
      case 't01_scene_happy':
      case 't01_scene_excited':
      case 't01_scene_glad':
        return (
          <>
            {renderWarmRoomBackdrop('#ECE2FA', '#F4E5D2')}
            {render3DStudent(160, 114, '#9B7EE0', '#3E2E2B', { smile: 'big', armPose: 'cheer' })}
            <path d="M74 64 L78 73 L87 77 L78 81 L74 90 L70 81 L61 77 L70 73 Z" fill="#FFD166" />
            <path d="M244 56 L248 65 L257 69 L248 73 L244 82 L240 73 L231 69 L240 65 Z" fill="#9B7EDB" />
            <circle cx="242" cy="116" r="8" fill="#F2859C" opacity="0.8" />
          </>
        );

      case 't01_scene_like':
      case 't01_scene_just':
      case 't01_scene_thankful':
        return (
          <>
            {renderWarmRoomBackdrop('#EDE3FA', '#F4E6D6')}
            {render3DStudent(132, 114, '#9B7EE0', '#3E2E2B', { smile: 'big' })}
            <path d="M226 84 C218 72 200 76 200 92 C200 107 226 122 226 122 C226 122 252 107 252 92 C252 76 234 72 226 84 Z" fill="#F2859C" filter={`url(#${uid}-shadow)`} />
            <circle cx="216" cy="86" r="5" fill="#FFFFFF" opacity="0.35" />
          </>
        );

      case 't01_scene_good':
      case 't01_scene_proud':
      case 't01_scene_confident':
      case 't01_scene_myself':
        return (
          <>
            {renderWarmRoomBackdrop('#EAE0FA', '#F3E5D4')}
            {render3DStudent(136, 114, '#8263BD', '#3E2E2B', { smile: 'big', armPose: 'wave' })}
            <g filter={`url(#${uid}-shadow)`}>
              <path d="M208 86 H248 L242 122 C239 132 217 132 214 122 Z" fill="#FFD166" />
              <rect x="223" y="130" width="10" height="18" fill="#F2B84B" />
              <rect x="212" y="148" width="32" height="10" rx="4" fill="#8263BD" />
            </g>
          </>
        );

      case 't01_scene_help':
        return (
          <>
            {renderWarmRoomBackdrop('#EBE2FA', '#F3E5D4')}
            {render3DStudent(104, 114, '#9B7EE0', '#3E2E2B', { smile: 'big' })}
            {render3DStudent(214, 116, '#B9A3EE', '#4D3832', { smile: 'gentle' })}
            <ellipse cx="159" cy="136" rx="18" ry="8" fill="#FFD9BE" />
          </>
        );

      case 't01_scene_money':
        return (
          <>
            {renderWarmRoomBackdrop('#ECE3FA', '#F4E5D2')}
            {render3DStudent(112, 114, '#9B7EE0', '#3E2E2B', { smile: 'big' })}
            <g filter={`url(#${uid}-shadow)`}>
              <ellipse cx="222" cy="144" rx="34" ry="26" fill="#C8AEF4" />
              <ellipse cx="222" cy="144" rx="34" ry="26" fill={`url(#${uid}-3d)`} />
              <circle cx="222" cy="96" r="14" fill="#FFD166" />
              <circle cx="222" cy="96" r="9" fill="#FFE699" />
            </g>
          </>
        );

      case 't01_scene_practice':
      case 't01_scene_finish':
      case 't01_scene_retry':
        return (
          <>
            {renderWarmRoomBackdrop('#EAE0FA', '#F3E5D4')}
            {render3DStudent(114, 114, '#8A6FD1', '#3E2E2B', { smile: 'big', armPose: 'cheer' })}
            <rect x="184" y="84" width="84" height="80" rx="14" fill="#FFFFFF" filter={`url(#${uid}-shadow)`} />
            <circle cx="208" cy="108" r="9" fill="#9B7EDB" />
            <path d="M204 108 L207 111 L213 105" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="224" y="104" width="32" height="8" rx="4" fill="#DDD2F5" />
            <circle cx="208" cy="136" r="9" fill="#9B7EDB" />
            <path d="M204 136 L207 139 L213 133" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="224" y="132" width="28" height="8" rx="4" fill="#DDD2F5" />
          </>
        );

      case 't01_scene_ask':
      default:
        return (
          <>
            {renderWarmRoomBackdrop('#EBE2FA', '#F3E5D4')}
            {render3DStudent(102, 116, '#9B7EE0', '#3E2E2B', { smile: 'gentle', armPose: 'wave' })}
            {render3DStudent(216, 110, '#7862B8', '#44322E', { smile: 'big', glasses: true })}
          </>
        );
    }
  };

  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#DFD6EE] bg-[#F7F3FC]">
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={altText}>
        <defs>
          <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EFE8FA" />
            <stop offset="100%" stopColor="#FAF3EB" />
          </linearGradient>
          <radialGradient id={`${uid}-3d`} cx="32%" cy="26%" r="74%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
            <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="100%" stopColor="#261E3B" stopOpacity="0.18" />
          </radialGradient>
          <filter id={`${uid}-shadow`} x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="1.5" dy="3.5" stdDeviation="2.5" floodColor="#342654" floodOpacity="0.18" />
          </filter>
        </defs>
        {renderScene()}
      </svg>
    </div>
  );
};
