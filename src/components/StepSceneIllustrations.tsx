import React, { useState } from 'react';
import { getImageAsset } from '../data/assets';
import { CharacterSourceType, HairstyleOptionId } from '../types/comic';

const CHARACTER_SOURCE_SHEET_POSITIONS: Record<
  CharacterSourceType,
  { position: string; fallbackKey: string }
> = {
  existing_character: {
    position: '0.5% 50%',
    fallbackKey: 'char_existing',
  },
  new_character: {
    position: '99.5% 50%',
    fallbackKey: 'char_new',
  },
};

/**
 * STEP 2 주인공 선택 메인 카드 2장 (4개 대주제 공통):
 * - 2열 × 1행 원본 시트(character-source-sheet.png, 2048×768)에서 왼쪽(기존 캐릭터)·오른쪽(새 캐릭터) 한 칸만 표시합니다.
 * - 중앙 1~2px 경계 안티앨리어싱 비침을 피하기 위해 202% × 101%(정확한 8:3 시트 비율 유지)로 미세 크롭합니다.
 */
export const CharacterSourcePreview: React.FC<{
  sourceType: CharacterSourceType;
  altText: string;
}> = ({ sourceType, altText }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const sourceSheet = getImageAsset('character_source_sheet');
  const cell = CHARACTER_SOURCE_SHEET_POSITIONS[sourceType];

  if (sourceSheet.src && cell && !imageFailed) {
    return (
      <div
        className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5E1D8] bg-[#F5EDE2]"
        role="img"
        aria-label={altText}
        style={{
          backgroundImage: `url("${sourceSheet.src}")`,
          backgroundSize: '202% 101%',
          backgroundPosition: cell.position,
          backgroundRepeat: 'no-repeat',
        }}
      >
        <img
          src={sourceSheet.src}
          alt=""
          aria-hidden="true"
          className="hidden"
          onError={() => setImageFailed(true)}
        />
      </div>
    );
  }

  return <StepSceneIllustrationSvg imageKey={cell.fallbackKey} altText={altText} />;
};

const HAIRSTYLE_SHEET_POSITIONS: Record<
  HairstyleOptionId,
  { position: string; label: string }
> = {
  buzz_short: { position: '0% 0%', label: '스포츠형 짧은 머리 예시' },
  short_bangs: { position: '50% 0%', label: '짧은 머리 예시' },
  bob: { position: '100% 0%', label: '단발머리 예시' },
  long: { position: '0% 100%', label: '긴 머리 예시' },
  tied: { position: '50% 100%', label: '묶은 머리 예시' },
  ai_choice: { position: '100% 100%', label: 'AI에게 맡기기 머리 모양 예시' },
};

/**
 * Q5 머리 모양 비교 카드 시각 요소:
 * - 모든 대주제에서 공통 원본 시트(hair-style-sheet.png, 3열 × 2행)를 사용하며 선택지 ID 기준으로 한 칸만 표시합니다.
 * - 이미지 로드 실패 시에는 내장 SVG 일러스트로 안전하게 fallback 됩니다.
 */
export const HairstylePreviewSvg: React.FC<{
  hairstyleId: HairstyleOptionId;
  accentColor: string;
  visualStyle?: 'webtoon' | '3d_dreams';
}> = ({ hairstyleId, accentColor, visualStyle = 'webtoon' }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const hairSheet = getImageAsset('hair_style_sheet');
  const sheetCell = HAIRSTYLE_SHEET_POSITIONS[hairstyleId];

  if (hairSheet.src && sheetCell && !imageFailed) {
    return (
      <div
        className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5E1D8] bg-[#FDF4E6]"
        role="img"
        aria-label={sheetCell.label}
        style={{
          backgroundImage: `url("${hairSheet.src}")`,
          backgroundSize: '300% 200%',
          backgroundPosition: sheetCell.position,
          backgroundRepeat: 'no-repeat',
        }}
      >
        <img
          src={hairSheet.src}
          alt=""
          aria-hidden="true"
          className="hidden"
          onError={() => setImageFailed(true)}
        />
      </div>
    );
  }

  const is3DDreams = visualStyle === '3d_dreams';
  const hairColor = is3DDreams ? '#3D2E2A' : '#252126';
  const hairHighlight = is3DDreams ? '#735C56' : '#4F4750';
  const skinColor = is3DDreams ? '#FFD9BE' : '#FFE1CB';
  const skinShadow = is3DDreams ? '#EEB999' : '#F2C5A8';
  const shirtColor = '#FFFFFF';
  const vestColor = is3DDreams ? '#9B7EE0' : '#66A88D';
  const strokeColor = is3DDreams ? '#7D63B8' : '#1E2430';
  const sw = is3DDreams ? '0.6' : '2';
  const uid = `hair-${visualStyle}-${hairstyleId}`;

  if (hairstyleId === 'ai_choice') {
    const miniCard = (cx: number, cy: number, variant: 'short' | 'bob' | 'tied') => (
      <g filter={is3DDreams ? `url(#${uid}-shadow)` : undefined}>
        <rect
          x={cx - 26}
          y={cy - 24}
          width="52"
          height="48"
          rx="10"
          fill="#FFFFFF"
          stroke={is3DDreams ? '#C6B3EE' : accentColor}
          strokeWidth={is3DDreams ? '1.6' : '2'}
        />
        {variant === 'bob' && (
          <path
            d={`M${cx - 12} ${cy - 6} C${cx - 14} ${cy + 5} ${cx - 13} ${cy + 12} ${cx - 10} ${cy + 15} L${cx + 10} ${cy + 15} C${cx + 13} ${cy + 12} ${cx + 14} ${cy + 5} ${cx + 12} ${cy - 6} Z`}
            fill={hairColor}
            stroke={strokeColor}
            strokeWidth={is3DDreams ? '0.5' : '1.4'}
          />
        )}
        {variant === 'tied' && (
          <g>
            <path
              d={`M${cx + 10} ${cy - 8} C${cx + 19} ${cy - 9} ${cx + 21} ${cy + 2} ${cx + 15} ${cy + 10} Z`}
              fill={hairColor}
              stroke={strokeColor}
              strokeWidth={is3DDreams ? '0.5' : '1.3'}
            />
            <circle cx={cx + 11} cy={cy - 7} r="2.6" fill={is3DDreams ? '#8263BD' : accentColor} />
          </g>
        )}
        <circle cx={cx} cy={cy - 1} r="11" fill={skinColor} stroke={strokeColor} strokeWidth={is3DDreams ? '0.5' : '1.4'} />
        {variant === 'short' && (
          <path
            d={`M${cx - 11} ${cy - 2} C${cx - 11} ${cy - 15} ${cx + 11} ${cy - 15} ${cx + 11} ${cy - 2} L${cx + 6} ${cy - 6} L${cx} ${cy - 3} L${cx - 6} ${cy - 6} Z`}
            fill={hairColor}
            stroke={strokeColor}
            strokeWidth={is3DDreams ? '0.5' : '1.3'}
          />
        )}
        {variant === 'bob' && (
          <path
            d={`M${cx - 12} ${cy - 1} C${cx - 12} ${cy - 15} ${cx + 12} ${cy - 15} ${cx + 12} ${cy - 1} L${cx + 5} ${cy - 6} L${cx - 5} ${cy - 6} Z`}
            fill={hairColor}
            stroke={strokeColor}
            strokeWidth={is3DDreams ? '0.5' : '1.3'}
          />
        )}
        {variant === 'tied' && (
          <path
            d={`M${cx - 11} ${cy - 2} C${cx - 11} ${cy - 14} ${cx + 11} ${cy - 14} ${cx + 11} ${cy - 2} C${cx + 7} ${cy - 9} ${cx - 7} ${cy - 9} ${cx - 11} ${cy - 2} Z`}
            fill={hairColor}
            stroke={strokeColor}
            strokeWidth={is3DDreams ? '0.5' : '1.3'}
          />
        )}
        <circle cx={cx - 4} cy={cy} r="1.4" fill="#1E2430" />
        <circle cx={cx + 4} cy={cy} r="1.4" fill="#1E2430" />
        <path d={`M${cx - 2.5} ${cy + 5} Q${cx} ${cy + 7.5} ${cx + 2.5} ${cy + 5}`} fill="none" stroke="#6A3B32" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    );

    return (
      <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5E1D8] bg-[#FAF8F4]">
        <svg viewBox="0 0 240 180" className="h-full w-full" role="img" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ECE3FA" />
              <stop offset="100%" stopColor="#FAF3EB" />
            </linearGradient>
            <radialGradient id={`${uid}-3d`} cx="32%" cy="26%" r="74%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
              <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="100%" stopColor="#261E3B" stopOpacity="0.18" />
            </radialGradient>
            <filter id={`${uid}-shadow`} x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="1" dy="3" stdDeviation="2" floodColor="#342654" floodOpacity="0.18" />
            </filter>
          </defs>
          <rect width="240" height="180" fill={is3DDreams ? `url(#${uid}-bg)` : '#F8F9FC'} />
          {/* 중앙 같은 학생 상반신 (단정한 기본 실루엣) */}
          <g filter={is3DDreams ? `url(#${uid}-shadow)` : undefined}>
            <path d="M58 172 C62 142 78 130 100 130 C122 130 138 142 142 172 Z" fill={vestColor} stroke={strokeColor} strokeWidth={sw} strokeLinejoin="round" />
            {is3DDreams && <path d="M58 172 C62 142 78 130 100 130 C122 130 138 142 142 172 Z" fill={`url(#${uid}-3d)`} />}
            <path d="M84 130 L100 146 L116 130 Z" fill={shirtColor} stroke={strokeColor} strokeWidth={sw} strokeLinejoin="round" />
            <rect x="92" y="114" width="16" height="18" rx="6" fill={skinShadow} />
            <circle cx="72" cy="92" r="6.5" fill={skinColor} stroke={strokeColor} strokeWidth={sw} />
            <circle cx="128" cy="92" r="6.5" fill={skinColor} stroke={strokeColor} strokeWidth={sw} />
            <ellipse cx="100" cy="89" rx="26" ry="29" fill={skinColor} stroke={strokeColor} strokeWidth={sw} />
            {is3DDreams && <ellipse cx="100" cy="89" rx="26" ry="29" fill={`url(#${uid}-3d)`} />}
            <path d="M74 86 C73 56 127 56 126 86 C118 72 82 72 74 86 Z" fill={hairColor} stroke={strokeColor} strokeWidth={sw} />
            <circle cx="89" cy="89" r="2.8" fill="#1E2430" />
            <circle cx="111" cy="89" r="2.8" fill="#1E2430" />
            {is3DDreams && (
              <>
                <circle cx="88" cy="88" r="1" fill="#FFFFFF" />
                <circle cx="110" cy="88" r="1" fill="#FFFFFF" />
                <ellipse cx="83" cy="95" rx="4" ry="2" fill="#F59B95" opacity="0.55" />
                <ellipse cx="117" cy="95" rx="4" ry="2" fill="#F59B95" opacity="0.55" />
              </>
            )}
            <path d="M94 101 Q100 106 106 101" fill="none" stroke="#6A3B32" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* 오른쪽: 같은 학생의 다른 머리 모양 작은 예시 3개 */}
          {miniCard(176, 44, 'short')}
          {miniCard(198, 96, 'bob')}
          {miniCard(168, 144, 'tied')}

          {/* 작은 반짝임 효과 */}
          <path d="M40 42 L43 50 L51 53 L43 56 L40 64 L37 56 L29 53 L37 50 Z" fill={is3DDreams ? '#8263BD' : accentColor} />
          <path d="M138 30 L140 36 L146 38 L140 40 L138 46 L136 40 L130 38 L136 36 Z" fill={is3DDreams ? '#FFD166' : accentColor} />
          <path d="M48 112 L50 116 L54 118 L50 120 L48 124 L46 120 L42 118 L46 116 Z" fill={accentColor} opacity="0.75" />
        </svg>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5E1D8] bg-[#FAF8F4]">
      <svg
        viewBox="0 0 240 180"
        className="h-full w-full"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ECE3FA" />
            <stop offset="100%" stopColor="#FAF3EB" />
          </linearGradient>
          <radialGradient id={`${uid}-3d`} cx="32%" cy="26%" r="74%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
            <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="100%" stopColor="#261E3B" stopOpacity="0.2" />
          </radialGradient>
          <filter id={`${uid}-shadow`} x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="1" dy="3" stdDeviation="2.2" floodColor="#342654" floodOpacity="0.2" />
          </filter>
        </defs>

        <rect width="240" height="180" fill={is3DDreams ? `url(#${uid}-bg)` : '#F8F9FC'} />

        {/* 배경 부드러운 원형 스튜디오 백드롭 (충분한 여백) */}
        <circle
          cx="120"
          cy="92"
          r="72"
          fill={is3DDreams ? '#FFFFFF' : '#FFFFFF'}
          opacity={is3DDreams ? 0.68 : 1}
          stroke={is3DDreams ? '#DFD4F3' : '#E5E1D8'}
          strokeWidth="1.5"
        />

        <g filter={is3DDreams ? `url(#${uid}-shadow)` : undefined}>
          {/* 뒤쪽 머리 실루엣 (단발 / 긴 머리 / 묶은 머리) */}
          {hairstyleId === 'bob' && (
            <path
              d="M84 68 C75 88 76 112 85 120 C93 123 102 120 104 115 L136 115 C138 120 147 123 155 120 C164 112 165 88 156 68 Z"
              fill={hairColor}
              stroke={strokeColor}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
          )}

          {hairstyleId === 'long' && (
            <path
              d="M82 68 C72 90 71 132 78 158 C88 162 99 160 103 154 L137 154 C141 160 152 162 162 158 C169 132 168 90 158 68 Z"
              fill={hairColor}
              stroke={strokeColor}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
          )}

          {hairstyleId === 'tied' && (
            <g>
              {/* 얼굴 옆으로 살짝 보이는 묶은 머리끈과 묶인 머리카락 */}
              <path
                d="M150 66 C169 68 175 88 168 112 C164 122 156 125 152 117 C155 103 155 86 147 75 Z"
                fill={hairColor}
                stroke={strokeColor}
                strokeWidth={sw}
                strokeLinejoin="round"
              />
              <ellipse
                cx="152"
                cy="71"
                rx="6"
                ry="7"
                fill={is3DDreams ? '#8263BD' : accentColor}
                stroke={strokeColor}
                strokeWidth={sw}
              />
            </g>
          )}

          {/* 상반신 어깨 & 옷 (머리 위~가슴 윗부분, 모든 옵션 100% 동일 좌표) */}
          <path
            d="M72 168 C77 137 95 126 120 126 C145 126 163 137 168 168 Z"
            fill={vestColor}
            stroke={strokeColor}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {is3DDreams && (
            <path
              d="M72 168 C77 137 95 126 120 126 C145 126 163 137 168 168 Z"
              fill={`url(#${uid}-3d)`}
            />
          )}
          <path
            d="M99 126 L120 145 L141 126 Z"
            fill={shirtColor}
            stroke={strokeColor}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {is3DDreams && (
            <>
              <line x1="112" y1="140" x2="112" y2="156" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
              <line x1="128" y1="140" x2="128" y2="156" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
            </>
          )}

          {/* 목 */}
          <rect x="111" y="109" width="18" height="20" rx="7" fill={skinShadow} />

          {/* 양쪽 귀 (짧은 머리·스포츠형·묶은 머리 등에서 또렷이 보임) */}
          <circle cx="89" cy="83" r="7" fill={skinColor} stroke={strokeColor} strokeWidth={sw} />
          <circle cx="151" cy="83" r="7" fill={skinColor} stroke={strokeColor} strokeWidth={sw} />

          {/* 얼굴 (5가지 모두 100% 동일 크기·위치) */}
          <ellipse
            cx="120"
            cy="80"
            rx="30"
            ry="32"
            fill={skinColor}
            stroke={strokeColor}
            strokeWidth={sw}
          />
          {is3DDreams && (
            <ellipse cx="120" cy="80" rx="30" ry="32" fill={`url(#${uid}-3d)`} />
          )}

          {/* 5가지 헤어스타일별 앞/윗머리 라인 */}
          {hairstyleId === 'buzz_short' && (
            <g>
              <path
                d="M90 73 C90 48 104 42 120 42 C136 42 150 48 150 73 C145 59 134 54 120 54 C106 54 95 59 90 73 Z"
                fill={hairColor}
                stroke={strokeColor}
                strokeWidth={sw}
                strokeLinejoin="round"
              />
              {is3DDreams && (
                <path
                  d="M90 73 C90 48 104 42 120 42 C136 42 150 48 150 73 C145 59 134 54 120 54 C106 54 95 59 90 73 Z"
                  fill={`url(#${uid}-3d)`}
                />
              )}
              <line x1="107" y1="47" x2="108" y2="51" stroke={hairHighlight} strokeWidth="1.5" strokeLinecap="round" />
              <line x1="120" y1="45" x2="120" y2="50" stroke={hairHighlight} strokeWidth="1.5" strokeLinecap="round" />
              <line x1="133" y1="47" x2="132" y2="51" stroke={hairHighlight} strokeWidth="1.5" strokeLinecap="round" />
            </g>
          )}

          {hairstyleId === 'short_bangs' && (
            <g>
              <path
                d="M88 73 C84 42 100 32 120 32 C140 32 156 42 152 73 C148 63 142 60 137 62 L131 69 L123 60 L115 70 L108 61 L99 68 C94 64 91 66 88 73 Z"
                fill={hairColor}
                stroke={strokeColor}
                strokeWidth={sw}
                strokeLinejoin="round"
              />
              {is3DDreams && (
                <path
                  d="M88 73 C84 42 100 32 120 32 C140 32 156 42 152 73 C148 63 142 60 137 62 L131 69 L123 60 L115 70 L108 61 L99 68 C94 64 91 66 88 73 Z"
                  fill={`url(#${uid}-3d)`}
                />
              )}
              <path
                d="M101 41 Q120 36 139 42"
                fill="none"
                stroke={hairHighlight}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          )}

          {hairstyleId === 'bob' && (
            <g>
              <path
                d="M85 80 C83 45 99 35 120 35 C141 35 157 45 155 80 L154 114 C148 116 144 112 144 104 L144 68 L133 65 L123 69 L112 65 L96 68 L96 104 C96 112 92 116 86 114 Z"
                fill={hairColor}
                stroke={strokeColor}
                strokeWidth={sw}
                strokeLinejoin="round"
              />
              {is3DDreams && (
                <path
                  d="M85 80 C83 45 99 35 120 35 C141 35 157 45 155 80 L154 114 C148 116 144 112 144 104 L144 68 L133 65 L123 69 L112 65 L96 68 L96 104 C96 112 92 116 86 114 Z"
                  fill={`url(#${uid}-3d)`}
                />
              )}
              <path
                d="M102 44 Q120 39 138 44"
                fill="none"
                stroke={hairHighlight}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          )}

          {hairstyleId === 'long' && (
            <g>
              <path
                d="M84 82 C83 45 99 35 120 35 C141 35 157 45 156 82 L162 152 C156 156 148 154 146 144 L146 68 C135 58 126 55 120 58 C114 55 105 58 94 68 L94 144 C92 154 84 156 78 152 Z"
                fill={hairColor}
                stroke={strokeColor}
                strokeWidth={sw}
                strokeLinejoin="round"
              />
              {is3DDreams && (
                <path
                  d="M84 82 C83 45 99 35 120 35 C141 35 157 45 156 82 L162 152 C156 156 148 154 146 144 L146 68 C135 58 126 55 120 58 C114 55 105 58 94 68 L94 144 C92 154 84 156 78 152 Z"
                  fill={`url(#${uid}-3d)`}
                />
              )}
              <path
                d="M103 44 Q113 40 120 43 Q127 40 137 44"
                fill="none"
                stroke={hairHighlight}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          )}

          {hairstyleId === 'tied' && (
            <g>
              <path
                d="M89 74 C89 45 103 37 120 37 C137 37 151 45 151 74 C144 59 133 54 120 54 C107 54 96 59 89 74 Z"
                fill={hairColor}
                stroke={strokeColor}
                strokeWidth={sw}
                strokeLinejoin="round"
              />
              {is3DDreams && (
                <path
                  d="M89 74 C89 45 103 37 120 37 C137 37 151 45 151 74 C144 59 133 54 120 54 C107 54 96 59 89 74 Z"
                  fill={`url(#${uid}-3d)`}
                />
              )}
              <path
                d="M103 45 Q120 41 137 46"
                fill="none"
                stroke={hairHighlight}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* 눈썹, 눈, 볼터치, 미소 (5가지 100% 동일 좌표·표정) */}
          <path d="M101 70 Q107 67 113 70" fill="none" stroke="#3D2E2A" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M127 70 Q133 67 139 70" fill="none" stroke="#3D2E2A" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="107" cy="80" r={is3DDreams ? '3.3' : '3'} fill="#1E2430" />
          <circle cx="133" cy="80" r={is3DDreams ? '3.3' : '3'} fill="#1E2430" />
          <circle cx="106" cy="79" r="1.1" fill="#FFFFFF" />
          <circle cx="132" cy="79" r="1.1" fill="#FFFFFF" />
          <ellipse cx="99" cy="88" rx="4.5" ry="2.4" fill="#F4A59A" opacity="0.55" />
          <ellipse cx="141" cy="88" rx="4.5" ry="2.4" fill="#F4A59A" opacity="0.55" />
          <path
            d="M113 94 Q120 100 127 94"
            fill="none"
            stroke={is3DDreams ? '#6A3B32' : strokeColor}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </g>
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
