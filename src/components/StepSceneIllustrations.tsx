import React from 'react';
import { HairstyleOptionId } from '../types/comic';

/**
 * Q5 머리 모양 비교 일러스트:
 * 동일한 얼굴 크기·위치·표정·상반신 구도와 여백을 유지하여
 * 5가지 머리 모양과 'AI에게 맡기기'의 차이를 한눈에 구별할 수 있도록 구성했습니다.
 */
export const HairstylePreviewSvg: React.FC<{
  hairstyleId: HairstyleOptionId;
  accentColor: string;
}> = ({ hairstyleId, accentColor }) => {
  const hairColor = '#2F2726';
  const hairHighlight = '#4C403E';
  const skinColor = '#FFE1C9';
  const skinShadow = '#F3C7A9';
  const shirtColor = hairstyleId === 'ai_choice' ? '#ECE8F8' : '#7B9BD1';
  const strokeColor = '#2A2426';

  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5E1D8] bg-[#FAF8F4]">
      <svg
        viewBox="0 0 240 180"
        className="h-full w-full"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`hs-bg-${hairstyleId}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F9F7F2" />
            <stop offset="100%" stopColor="#EFECE3" />
          </linearGradient>
        </defs>

        <rect width="240" height="180" fill={`url(#hs-bg-${hairstyleId})`} />

        {/* 배경 은은한 원형 프레임 (충분한 상하좌우 여백 유지) */}
        <circle
          cx="120"
          cy="94"
          r="66"
          fill="#FFFFFF"
          stroke="#E5E0D5"
          strokeWidth="1.5"
        />

        {/* 뒤쪽 머리 실루엣 (단발 / 긴 머리 / 묶은 머리) */}
        {hairstyleId === 'bob' && (
          <path
            d="M84 74 C76 92 75 118 82 128 C92 132 102 128 104 122 L136 122 C138 128 148 132 158 128 C165 118 164 92 156 74 Z"
            fill={hairColor}
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}

        {hairstyleId === 'long' && (
          <path
            d="M82 72 C72 95 70 135 76 168 L164 168 C170 135 168 95 158 72 Z"
            fill={hairColor}
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}

        {hairstyleId === 'tied' && (
          <g>
            {/* 묶은 머리 포니테일 */}
            <path
              d="M148 64 C172 60 184 82 178 112 C173 128 160 134 156 122 C158 106 156 84 146 74 Z"
              fill={hairColor}
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* 머리끈 */}
            <ellipse
              cx="151"
              cy="67"
              rx="6"
              ry="7"
              fill={accentColor}
              stroke={strokeColor}
              strokeWidth="1.6"
            />
          </g>
        )}

        {/* 상반신 어깨 & 셔츠 (동일 위치) */}
        <path
          d="M74 168 C78 140 96 130 120 130 C144 130 162 140 166 168 Z"
          fill={shirtColor}
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* 셔츠 카라 */}
        <path
          d="M104 130 L120 144 L136 130"
          fill="#FFFFFF"
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* 목 */}
        <rect
          x="110"
          y="112"
          width="20"
          height="22"
          rx="8"
          fill={skinShadow}
        />

        {/* 양쪽 귀 */}
        <circle cx="88" cy="89" r="7.5" fill={skinColor} stroke={strokeColor} strokeWidth="1.8" />
        <circle cx="152" cy="89" r="7.5" fill={skinColor} stroke={strokeColor} strokeWidth="1.8" />

        {/* 얼굴 (모든 옵션 동일 위치·크기) */}
        <ellipse
          cx="120"
          cy="86"
          rx="31"
          ry="34"
          fill={skinColor}
          stroke={strokeColor}
          strokeWidth="2"
        />

        {/* 앞머리 / 윗머리 스타일별 차별화 */}
        {hairstyleId === 'buzz_short' && (
          <g>
            {/* 두피에 바짝 붙은 매우 짧은 스포츠형 머리 — 앞머리/볼륨 없음 */}
            <path
              d="M89 82 C89 56 103 48 120 48 C137 48 151 56 151 82 C148 67 137 60 120 60 C103 60 92 67 89 82 Z"
              fill={hairColor}
              stroke={strokeColor}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* 스포츠 컷의 짧게 깎은 결 표현 */}
            <line x1="106" y1="53" x2="108" y2="57" stroke={hairHighlight} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="115" y1="51" x2="116" y2="56" stroke={hairHighlight} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="125" y1="51" x2="124" y2="56" stroke={hairHighlight} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="134" y1="53" x2="132" y2="57" stroke={hairHighlight} strokeWidth="1.5" strokeLinecap="round" />
          </g>
        )}

        {hairstyleId === 'short_bangs' && (
          <g>
            {/* 볼륨감 있는 윗머리와 자연스러운 앞머리 */}
            <path
              d="M87 83 C84 52 100 41 120 41 C141 41 156 53 153 83 C149 72 142 68 136 69 L131 76 L124 68 L116 77 L109 68 L100 75 C95 71 91 74 87 83 Z"
              fill={hairColor}
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M103 50 Q120 45 137 51"
              fill="none"
              stroke={hairHighlight}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )}

        {hairstyleId === 'bob' && (
          <g>
            {/* 단발머리 윗선 + 이마를 덮는 단정한 앞머리 + 턱선까지 내려오는 옆머리 */}
            <path
              d="M84 88 C82 54 98 42 120 42 C142 42 158 54 156 88 L156 122 C149 124 144 120 144 112 L144 76 L133 73 L123 76 L112 73 L96 76 L96 112 C96 120 91 124 84 122 Z"
              fill={hairColor}
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M102 52 Q120 47 138 52"
              fill="none"
              stroke={hairHighlight}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )}

        {hairstyleId === 'long' && (
          <g>
            {/* 긴 머리 윗머리와 자연스러운 가르마 + 양옆으로 흐르는 긴 머리카락 */}
            <path
              d="M85 90 C84 54 100 42 120 42 C140 42 156 54 155 90 L160 158 C153 160 147 156 146 146 L146 76 C135 66 126 62 120 65 C114 62 105 66 94 76 L94 146 C93 156 87 160 80 158 Z"
              fill={hairColor}
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M104 51 Q114 47 120 50 Q126 47 136 51"
              fill="none"
              stroke={hairHighlight}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )}

        {hairstyleId === 'tied' && (
          <g>
            {/* 뒤로 깔끔히 넘겨 묶은 앞머리 라인 */}
            <path
              d="M88 82 C88 53 102 44 120 44 C138 44 152 53 152 82 C144 65 133 60 120 60 C107 60 96 65 88 82 Z"
              fill={hairColor}
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M104 53 Q120 49 136 54"
              fill="none"
              stroke={hairHighlight}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        )}

        {hairstyleId === 'ai_choice' && (
          <g>
            {/* 부드러운 점선 실루엣 + 별 반짝임 */}
            <path
              d="M86 84 C85 52 100 42 120 42 C140 42 155 52 154 84 C146 68 134 62 120 62 C106 62 94 68 86 84 Z"
              fill={`${accentColor}2A`}
              stroke={accentColor}
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            {/* 반짝이 별 아이콘 2개 */}
            <path
              d="M174 44 L177 52 L185 55 L177 58 L174 66 L171 58 L163 55 L171 52 Z"
              fill={accentColor}
            />
            <path
              d="M66 56 L68 61 L73 63 L68 65 L66 70 L64 65 L59 63 L64 61 Z"
              fill={accentColor}
              opacity="0.75"
            />
          </g>
        )}

        {/* 눈썹, 눈, 볼터치, 미소 (모든 옵션 동일 좌표) */}
        <path d="M101 76 Q107 73 113 76" fill="none" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M127 76 Q133 73 139 76" fill="none" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="107" cy="86" r="3" fill={strokeColor} />
        <circle cx="133" cy="86" r="3" fill={strokeColor} />
        <ellipse cx="99" cy="94" rx="4.5" ry="2.5" fill="#F4A59A" opacity="0.55" />
        <ellipse cx="141" cy="94" rx="4.5" ry="2.5" fill="#F4A59A" opacity="0.55" />
        <path
          d="M113 99 Q120 105 127 99"
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

const SUPPORTED_SCENE_ILLUSTRATION_KEYS = new Set([
  'sub_daily_management',
  'topic_self_care',
  'sub_daily_manners',
  'topic_considerate_manners',
  'sub_safety_action',
  'topic_safety_response',
  'topic_digital_time',
  'topic_smartphone_situation',
  'topic_kind_words',
  'topic_digital_manners',
  'char_existing',
  'char_new',
]);

export function hasSceneIllustrationSvg(imageKey: string): boolean {
  return SUPPORTED_SCENE_ILLUSTRATION_KEYS.has(imageKey);
}

/**
 * AI 생성 이미지 상한(6장) 외의 STEP 1 카드와 STEP 2 카드를 위한
 * 주제별 화풍·색감 맞춤형 SVG 일러스트 (카드 내부 텍스트/로고 없음, 충분한 여백 확보)
 */
export const StepSceneIllustrationSvg: React.FC<{
  imageKey: string;
  altText: string;
}> = ({ imageKey, altText }) => {
  // 테마별 공통 팔레트
  const renderScene = () => {
    switch (imageKey) {
      case 'sub_daily_management':
      case 'topic_self_care':
        // 대주제 3 (초록 웹툰 스타일): 책상 위 그림 일정표와 가방을 스스로 챙기는 고등학생
        return (
          <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={altText}>
            <rect width="320" height="240" fill="#E9F7EE" />
            <rect x="0" y="168" width="320" height="72" fill="#D4EBDC" />
            {/* 햇살 창문 */}
            <rect x="28" y="24" width="66" height="78" rx="8" fill="#FFFFFF" stroke="#389B78" strokeWidth="2.2" />
            <line x1="61" y1="24" x2="61" y2="102" stroke="#A9DCC3" strokeWidth="2" />
            <line x1="28" y1="63" x2="94" y2="63" stroke="#A9DCC3" strokeWidth="2" />
            {/* 벽면 그림 일정표 보드 */}
            <rect x="196" y="28" width="96" height="82" rx="10" fill="#FFFFFF" stroke="#389B78" strokeWidth="2.2" />
            <circle cx="218" cy="52" r="9" fill="#EAF7EF" stroke="#389B78" strokeWidth="2" />
            <path d="M214 52 L217 55 L223 48" fill="none" stroke="#389B78" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="234" y="48" width="44" height="8" rx="4" fill="#BCE3CE" />
            <circle cx="218" cy="80" r="9" fill="#EAF7EF" stroke="#389B78" strokeWidth="2" />
            <path d="M214 80 L217 83 L223 76" fill="none" stroke="#389B78" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="234" y="76" width="38" height="8" rx="4" fill="#BCE3CE" />
            {/* 책상 */}
            <rect x="34" y="152" width="252" height="18" rx="6" fill="#C99A6B" stroke="#1E2430" strokeWidth="2" />
            {/* 책상 위 열린 가방 */}
            <rect x="206" y="114" width="54" height="44" rx="10" fill="#4FA886" stroke="#1E2430" strokeWidth="2" />
            <path d="M220 114 C220 102 246 102 246 114" fill="none" stroke="#1E2430" strokeWidth="2.2" />
            <rect x="218" y="128" width="30" height="18" rx="4" fill="#FFFFFF" stroke="#1E2430" strokeWidth="1.6" />
            {/* 중앙 학생 */}
            <rect x="114" y="122" width="56" height="58" rx="16" fill="#389B78" stroke="#1E2430" strokeWidth="2" />
            <circle cx="142" cy="88" r="26" fill="#FFE2CC" stroke="#1E2430" strokeWidth="2" />
            <path d="M116 86 C116 56 168 56 168 86 C158 72 126 72 116 86 Z" fill="#2A2E39" stroke="#1E2430" strokeWidth="1.8" />
            <circle cx="133" cy="90" r="2.8" fill="#1E2430" />
            <circle cx="151" cy="90" r="2.8" fill="#1E2430" />
            <path d="M135 100 Q142 106 149 100" fill="none" stroke="#1E2430" strokeWidth="2" strokeLinecap="round" />
            {/* 체크리스트 노트 들고 있음 */}
            <rect x="86" y="128" width="28" height="34" rx="4" fill="#FFFFFF" stroke="#1E2430" strokeWidth="2" />
            <path d="M93 139 L97 143 L105 135" fill="none" stroke="#389B78" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="93" y1="151" x2="107" y2="151" stroke="#A9DCC3" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );

      case 'sub_daily_manners':
      case 'topic_considerate_manners':
        // 대주제 3 (초록 웹툰 스타일): 질서 있게 줄을 서서 서로 웃으며 인사하는 학생들
        return (
          <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={altText}>
            <rect width="320" height="240" fill="#E9F7EE" />
            <circle cx="272" cy="46" r="20" fill="#FFE282" />
            <rect x="0" y="176" width="320" height="64" fill="#CBE7D5" />
            {/* 정류장 표지판 (텍스트 없음, 버스 픽토그램만) */}
            <rect x="44" y="54" width="8" height="122" fill="#5D7268" />
            <circle cx="48" cy="56" r="22" fill="#FFFFFF" stroke="#389B78" strokeWidth="3" />
            <rect x="37" y="47" width="22" height="17" rx="4" fill="#389B78" />
            <circle cx="42" cy="66" r="2.5" fill="#1E2430" />
            <circle cx="54" cy="66" r="2.5" fill="#1E2430" />
            {/* 앞쪽 학생 */}
            <rect x="108" y="124" width="44" height="58" rx="14" fill="#389B78" stroke="#1E2430" strokeWidth="2" />
            <circle cx="130" cy="92" r="23" fill="#FFE2CC" stroke="#1E2430" strokeWidth="2" />
            <path d="M107 90 C107 64 153 64 153 90 C144 77 116 77 107 90 Z" fill="#2A2E39" stroke="#1E2430" strokeWidth="1.8" />
            <circle cx="123" cy="93" r="2.5" fill="#1E2430" />
            <circle cx="138" cy="93" r="2.5" fill="#1E2430" />
            <path d="M124 102 Q130 107 136 102" fill="none" stroke="#1E2430" strokeWidth="1.9" strokeLinecap="round" />
            {/* 뒤쪽 학생 (여유 거리 두고 웃으며 인사) */}
            <rect x="194" y="124" width="44" height="58" rx="14" fill="#5DB692" stroke="#1E2430" strokeWidth="2" />
            <circle cx="216" cy="92" r="23" fill="#FFE2CC" stroke="#1E2430" strokeWidth="2" />
            <path d="M193 90 C193 64 239 64 239 90 L241 112 L233 112 L233 84 C224 76 208 76 199 84 L199 112 L191 112 Z" fill="#3C2D2B" stroke="#1E2430" strokeWidth="1.8" />
            <circle cx="209" cy="93" r="2.5" fill="#1E2430" />
            <circle cx="224" cy="93" r="2.5" fill="#1E2430" />
            <path d="M210 102 Q216 107 222 102" fill="none" stroke="#1E2430" strokeWidth="1.9" strokeLinecap="round" />
            {/* 배려 반짝임 / 하트 아이콘 */}
            <path d="M168 62 C164 56 155 58 155 65 C155 72 168 80 168 80 C168 80 181 72 181 65 C181 58 172 56 168 62 Z" fill="#F29B7B" stroke="#1E2430" strokeWidth="1.5" />
          </svg>
        );

      case 'sub_safety_action':
      case 'topic_safety_response':
        // 대주제 4 (주황 색연필 그림책 스타일): 밝고 안전한 곳으로 이동해 어른에게 도움을 요청하는 용기
        return (
          <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={altText}>
            <rect width="320" height="240" fill="#FFF3E6" />
            {/* 따뜻한 보호 빛 */}
            <circle cx="235" cy="115" r="78" fill="#FFE4BF" opacity="0.7" />
            <rect x="0" y="176" width="320" height="64" fill="#F4D7B6" />
            {/* 안전 지킴이 집/안내소 (방패 픽토그램) */}
            <rect x="206" y="72" width="76" height="104" rx="12" fill="#FFFFFF" stroke="#C07434" strokeWidth="2.2" />
            <path d="M198 76 L244 44 L290 76 Z" fill="#E39752" stroke="#C07434" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M244 88 L260 94 V108 C260 119 244 127 244 127 C244 127 228 119 228 108 V94 Z" fill="#D28A48" opacity="0.25" stroke="#D28A48" strokeWidth="2" />
            {/* 믿을 수 있는 어른/선생님 */}
            <rect x="190" y="122" width="42" height="58" rx="14" fill="#6F9A7E" stroke="#6B472B" strokeWidth="1.8" />
            <circle cx="211" cy="92" r="21" fill="#FFE0C6" stroke="#6B472B" strokeWidth="1.8" />
            <path d="M190 90 C190 68 232 68 232 90 C223 79 199 79 190 90 Z" fill="#493933" />
            <circle cx="204" cy="93" r="2.3" fill="#4A3322" />
            <circle cx="218" cy="93" r="2.3" fill="#4A3322" />
            <path d="M206 101 Q211 105 216 101" fill="none" stroke="#4A3322" strokeWidth="1.8" strokeLinecap="round" />
            {/* 당당히 걸어와 도움을 요청하는 학생 */}
            <rect x="86" y="128" width="42" height="54" rx="14" fill="#D28A48" stroke="#6B472B" strokeWidth="1.8" />
            <circle cx="107" cy="98" r="22" fill="#FFE0C6" stroke="#6B472B" strokeWidth="1.8" />
            <path d="M85 96 C85 71 129 71 129 96 C121 83 93 83 85 96 Z" fill="#3C2E2B" />
            <circle cx="100" cy="99" r="2.5" fill="#4A3322" />
            <circle cx="114" cy="99" r="2.5" fill="#4A3322" />
            <path d="M102 108 Q107 112 112 108" fill="none" stroke="#4A3322" strokeWidth="1.8" strokeLinecap="round" />
            {/* 손 들어 도움 요청하는 팔 */}
            <path d="M126 138 L152 124" stroke="#D28A48" strokeWidth="11" strokeLinecap="round" />
            <circle cx="155" cy="122" r="6" fill="#FFE0C6" stroke="#6B472B" strokeWidth="1.5" />
          </svg>
        );

      case 'topic_digital_time':
        // 대주제 2 (파랑 수채화 만화 스타일): 시계를 보며 기기를 내려놓고 기지개 켜는 학생
        return (
          <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={altText}>
            <rect width="320" height="240" fill="#EAF6FC" />
            <circle cx="84" cy="70" r="48" fill="#D8EEFA" opacity="0.7" />
            <rect x="0" y="168" width="320" height="72" fill="#D3E8F5" />
            {/* 책상 */}
            <rect x="38" y="152" width="244" height="16" rx="6" fill="#C99E76" stroke="#5A4B42" strokeWidth="1.6" />
            {/* 탁상시계 */}
            <circle cx="84" cy="126" r="22" fill="#FFFFFF" stroke="#398AC4" strokeWidth="2.5" />
            <line x1="84" y1="126" x2="84" y2="112" stroke="#398AC4" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="84" y1="126" x2="95" y2="126" stroke="#398AC4" strokeWidth="2.4" strokeLinecap="round" />
            {/* 내려놓은 스마트폰 (화면 꺼짐) */}
            <rect x="218" y="138" width="40" height="12" rx="4" fill="#4A5A70" stroke="#2D3B4E" strokeWidth="1.6" />
            {/* 학생 */}
            <rect x="132" y="114" width="56" height="54" rx="16" fill="#398AC4" stroke="#38495E" strokeWidth="1.8" />
            <path d="M132 126 L108 104" stroke="#398AC4" strokeWidth="12" strokeLinecap="round" />
            <path d="M188 126 L212 104" stroke="#398AC4" strokeWidth="12" strokeLinecap="round" />
            <circle cx="160" cy="82" r="26" fill="#FFE4D2" stroke="#38495E" strokeWidth="1.8" />
            <path d="M134 80 C134 52 186 52 186 80 C176 67 144 67 134 80 Z" fill="#4E3F3B" />
            <path d="M146 82 Q151 78 156 82" fill="none" stroke="#38495E" strokeWidth="2" strokeLinecap="round" />
            <path d="M164 82 Q169 78 174 82" fill="none" stroke="#38495E" strokeWidth="2" strokeLinecap="round" />
            <path d="M153 94 Q160 99 167 94" fill="none" stroke="#38495E" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );

      case 'topic_smartphone_situation':
        // 대주제 2 (파랑 수채화 만화 스타일): 걸을 때 스마트폰을 가방에 넣고 앞을 보며 걷는 학생
        return (
          <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={altText}>
            <rect width="320" height="240" fill="#EAF6FC" />
            <path d="M0 164 Q160 144 320 164 L320 240 L0 240 Z" fill="#CFE7D8" />
            {/* 보행로 */}
            <path d="M88 240 L132 162 L188 162 L232 240 Z" fill="#E8E4DA" />
            {/* 나무 */}
            <rect x="46" y="102" width="12" height="62" fill="#8C6B54" />
            <circle cx="52" cy="88" r="28" fill="#82C299" />
            {/* 학생 + 크로스백 안의 스마트폰 */}
            <rect x="134" y="114" width="52" height="58" rx="15" fill="#4FA0D6" stroke="#35485C" strokeWidth="1.8" />
            {/* 크로스백 */}
            <line x1="140" y1="114" x2="180" y2="156" stroke="#D9985A" strokeWidth="5" />
            <rect x="168" y="142" width="24" height="26" rx="6" fill="#D9985A" stroke="#5A402A" strokeWidth="1.6" />
            {/* 가방에 쏙 들어간 스마트폰 */}
            <rect x="174" y="135" width="12" height="16" rx="2" fill="#34465A" />
            {/* 머리 */}
            <circle cx="160" cy="80" r="26" fill="#FFE4D2" stroke="#35485C" strokeWidth="1.8" />
            <path d="M134 78 C134 50 186 50 186 78 C176 66 144 66 134 78 Z" fill="#423532" />
            <circle cx="151" cy="82" r="2.8" fill="#35485C" />
            <circle cx="169" cy="82" r="2.8" fill="#35485C" />
            <path d="M153 92 Q160 97 167 92" fill="none" stroke="#35485C" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );

      case 'topic_kind_words':
        // 대주제 2 (파랑 수채화 만화 스타일): 따뜻한 하트 말풍선을 주고받는 디지털 소통
        return (
          <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={altText}>
            <rect width="320" height="240" fill="#EAF6FC" />
            <rect x="0" y="172" width="320" height="68" fill="#D4EAF7" />
            {/* 왼쪽 학생 */}
            <rect x="64" y="128" width="48" height="52" rx="14" fill="#398AC4" stroke="#35485C" strokeWidth="1.8" />
            <circle cx="88" cy="96" r="23" fill="#FFE4D2" stroke="#35485C" strokeWidth="1.8" />
            <path d="M65 94 C65 66 111 66 111 94 C102 81 74 81 65 94 Z" fill="#463733" />
            <circle cx="81" cy="97" r="2.5" fill="#35485C" />
            <circle cx="95" cy="97" r="2.5" fill="#35485C" />
            <path d="M82 106 Q88 111 94 106" fill="none" stroke="#35485C" strokeWidth="1.9" strokeLinecap="round" />
            {/* 오른쪽 학생 */}
            <rect x="208" y="128" width="48" height="52" rx="14" fill="#63ADDC" stroke="#35485C" strokeWidth="1.8" />
            <circle cx="232" cy="96" r="23" fill="#FFE4D2" stroke="#35485C" strokeWidth="1.8" />
            <path d="M209 94 C209 66 255 66 255 94 L257 116 L249 116 L249 88 C240 80 224 80 215 88 L215 116 L207 116 Z" fill="#463733" />
            <circle cx="225" cy="97" r="2.5" fill="#35485C" />
            <circle cx="239" cy="97" r="2.5" fill="#35485C" />
            <path d="M226 106 Q232 111 238 106" fill="none" stroke="#35485C" strokeWidth="1.9" strokeLinecap="round" />
            {/* 중앙 따뜻한 하트 말풍선 */}
            <rect x="128" y="42" width="64" height="44" rx="16" fill="#FFFFFF" stroke="#398AC4" strokeWidth="2.2" />
            <path d="M160 56 C156 50 147 52 147 59 C147 66 160 74 160 74 C160 74 173 66 173 59 C173 52 164 50 160 56 Z" fill="#F08080" />
          </svg>
        );

      case 'topic_digital_manners':
        // 대주제 2 (파랑 수채화 만화 스타일): 사진이나 글을 올리기 전 먼저 허락을 구하고 배려하는 모습
        return (
          <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={altText}>
            <rect width="320" height="240" fill="#EAF6FC" />
            <rect x="0" y="172" width="320" height="68" fill="#D4EAF7" />
            {/* 중앙 태블릿 */}
            <rect x="116" y="106" width="88" height="62" rx="10" fill="#FFFFFF" stroke="#398AC4" strokeWidth="2.4" />
            {/* 태블릿 안 웃는 사진 아이콘 */}
            <rect x="126" y="116" width="68" height="42" rx="6" fill="#EAF6FC" />
            <circle cx="150" cy="136" r="9" fill="#FFE0C6" stroke="#35485C" strokeWidth="1.4" />
            <circle cx="170" cy="136" r="9" fill="#FFE0C6" stroke="#35485C" strokeWidth="1.4" />
            {/* 왼쪽 학생이 손 들고 먼저 물어보는 모습 */}
            <rect x="52" y="130" width="46" height="48" rx="14" fill="#398AC4" stroke="#35485C" strokeWidth="1.8" />
            <circle cx="75" cy="98" r="22" fill="#FFE4D2" stroke="#35485C" strokeWidth="1.8" />
            <path d="M53 96 C53 70 97 70 97 96 C88 84 62 84 53 96 Z" fill="#463733" />
            <circle cx="69" cy="99" r="2.4" fill="#35485C" />
            <circle cx="82" cy="99" r="2.4" fill="#35485C" />
            <path d="M70 107 Q75 111 80 107" fill="none" stroke="#35485C" strokeWidth="1.8" strokeLinecap="round" />
            {/* 오른쪽 친구가 엄지척 허락 표시 */}
            <rect x="222" y="130" width="46" height="48" rx="14" fill="#63ADDC" stroke="#35485C" strokeWidth="1.8" />
            <circle cx="245" cy="98" r="22" fill="#FFE4D2" stroke="#35485C" strokeWidth="1.8" />
            <path d="M223 96 C223 70 267 70 267 96 C258 84 232 84 223 96 Z" fill="#463733" />
            <circle cx="239" cy="99" r="2.4" fill="#35485C" />
            <circle cx="252" cy="99" r="2.4" fill="#35485C" />
            <path d="M240 107 Q245 111 250 107" fill="none" stroke="#35485C" strokeWidth="1.8" strokeLinecap="round" />
            {/* 상단 체크 표시 (배려와 동의) */}
            <circle cx="160" cy="64" r="22" fill="#FFFFFF" stroke="#389B78" strokeWidth="2.4" />
            <path d="M150 64 L157 71 L171 57" fill="none" stroke="#389B78" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );

      case 'char_existing':
        // STEP 2 카드 1: 예전에 만든 캐릭터 그림 액자
        return (
          <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={altText}>
            <rect width="320" height="240" fill="#F1EBFA" />
            <circle cx="160" cy="120" r="88" fill="#FFFFFF" opacity="0.7" />
            {/* 그림 액자 */}
            <rect x="86" y="34" width="148" height="172" rx="16" fill="#FFFFFF" stroke="#6B52A3" strokeWidth="3.5" />
            <rect x="102" y="50" width="116" height="114" rx="10" fill="#F6F1FC" stroke="#C5B4EB" strokeWidth="2" />
            {/* 액자 속 귀여운 기존 캐릭터 초상화 */}
            <circle cx="160" cy="108" r="34" fill="#FFE0C6" stroke="#2D263B" strokeWidth="2.2" />
            <path d="M126 104 C126 70 194 70 194 104 C182 88 138 88 126 104 Z" fill="#46375E" />
            <circle cx="148" cy="108" r="3.5" fill="#2D263B" />
            <circle cx="172" cy="108" r="3.5" fill="#2D263B" />
            <path d="M151 121 Q160 128 169 121" fill="none" stroke="#2D263B" strokeWidth="2.4" strokeLinecap="round" />
            {/* 별 반짝임 */}
            <path d="M248 48 L252 57 L261 61 L252 65 L248 74 L244 65 L235 61 L244 57 Z" fill="#8263BD" />
            <path d="M68 158 L71 164 L77 167 L71 170 L68 176 L65 170 L59 167 L65 164 Z" fill="#8263BD" />
            {/* 액자 하단 작은 3컷 미니 바 */}
            <rect x="108" y="176" width="28" height="16" rx="4" fill="#E3D8F8" />
            <rect x="146" y="176" width="28" height="16" rx="4" fill="#E3D8F8" />
            <rect x="184" y="176" width="28" height="16" rx="4" fill="#E3D8F8" />
          </svg>
        );

      case 'char_new':
      default:
        // STEP 2 카드 2: 만화 속 내 모습을 고르는 카드
        return (
          <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={altText}>
            <rect width="320" height="240" fill="#FFF3E6" />
            <circle cx="152" cy="120" r="84" fill="#FFFFFF" opacity="0.78" />
            {/* 왼쪽 학생 캐릭터 초상 */}
            <rect x="92" y="142" width="76" height="68" rx="22" fill="#D28A48" stroke="#4D3520" strokeWidth="2.2" />
            <circle cx="130" cy="96" r="38" fill="#FFE2CC" stroke="#4D3520" strokeWidth="2.2" />
            <path d="M92 92 C92 54 168 54 168 92 C156 76 104 76 92 92 Z" fill="#3B2E2B" />
            {/* 안경 착용 예시 */}
            <circle cx="116" cy="99" r="10" fill="none" stroke="#4D3520" strokeWidth="2.2" />
            <circle cx="144" cy="99" r="10" fill="none" stroke="#4D3520" strokeWidth="2.2" />
            <line x1="126" y1="99" x2="134" y2="99" stroke="#4D3520" strokeWidth="2.2" />
            <circle cx="116" cy="99" r="2.8" fill="#4D3520" />
            <circle cx="144" cy="99" r="2.8" fill="#4D3520" />
            <path d="M121 116 Q130 123 139 116" fill="none" stroke="#4D3520" strokeWidth="2.4" strokeLinecap="round" />
            {/* 오른쪽 선택 카드 미니 프리뷰 2개 (머리 모양 / 안경) */}
            <rect x="196" y="48" width="72" height="58" rx="12" fill="#FFFFFF" stroke="#D28A48" strokeWidth="2.4" />
            <circle cx="232" cy="74" r="16" fill="#FFE2CC" stroke="#4D3520" strokeWidth="1.6" />
            <path d="M216 74 C216 56 248 56 248 74 C242 66 222 66 216 74 Z" fill="#3B2E2B" />
            <rect x="196" y="122" width="72" height="58" rx="12" fill="#FFFFFF" stroke="#D28A48" strokeWidth="2.4" />
            <circle cx="220" cy="151" r="9" fill="none" stroke="#D28A48" strokeWidth="2.6" />
            <circle cx="244" cy="151" r="9" fill="none" stroke="#D28A48" strokeWidth="2.6" />
            <line x1="229" y1="151" x2="235" y2="151" stroke="#D28A48" strokeWidth="2.6" />
          </svg>
        );
    }
  };

  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5E1D8] bg-[#FAF8F4]">
      {renderScene()}
    </div>
  );
};
