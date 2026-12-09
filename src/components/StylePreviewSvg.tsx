import React from 'react';
import { ArtStyleId, ComicLayoutId, ComicTextModeId } from '../types/comic';

import { StepSceneIllustrationSvg } from './StepSceneIllustrations';

/**
 * 6개 그림 스타일 비교 일러스트:
 * 동일한 주인공 캐릭터(붓을 들고 웃는 학생), 동일한 행동, 동일한 공원 벤치와 나무 배경·구도를 유지하고
 * 그림 스타일만 달라지도록 구성한 SVG 비교 프리뷰입니다.
 */
export const ArtStyleComparisonVisual: React.FC<{ styleId: ArtStyleId; uploadedPreviewUrl?: string | null }> = ({
  styleId,
  uploadedPreviewUrl,
}) => {
  if (styleId === 'keep_original') {
    if (uploadedPreviewUrl) {
      return (
        <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#E5E1D8] bg-[#FAF8F4] p-3">
          <img
            src={uploadedPreviewUrl}
            alt="내가 첨부할 원본 캐릭터 그림 스타일"
            className="h-full w-full object-contain"
          />
        </div>
      );
    }
    return (
      <StepSceneIllustrationSvg
        imageKey="char_existing"
        altText="기존 캐릭터 그림의 원래 스타일 유지 예시"
      />
    );
  }

  // 스타일별 팔레트와 선/질감 설정 (구도와 포즈·배경은 100% 동일)
  const themeMap: Record<
    Exclude<ArtStyleId, 'keep_original'>,
    {
      skyTop: string;
      skyBottom: string;
      hill: string;
      treeLeaf: string;
      bench: string;
      skin: string;
      hair: string;
      shirt: string;
      stroke: string;
      strokeWidth: number;
      eyeStyle: 'round' | 'anime' | 'comic' | 'dot';
      filterType: 'soft3d' | 'flat' | 'cel' | 'halftone' | 'watercolor' | 'clay';
    }
  > = {
    '3d_animation': {
      skyTop: '#CFE9FF',
      skyBottom: '#F6FAFF',
      hill: '#8ED39E',
      treeLeaf: '#52B472',
      bench: '#C98A55',
      skin: '#FFD9BD',
      hair: '#4A3631',
      shirt: '#7F66C6',
      stroke: '#6B4E44',
      strokeWidth: 0.8,
      eyeStyle: 'round',
      filterType: 'soft3d',
    },
    webtoon: {
      skyTop: '#E4F4FF',
      skyBottom: '#FFFFFF',
      hill: '#9BE0AE',
      treeLeaf: '#5BC27B',
      bench: '#D4945A',
      skin: '#FFE2CC',
      hair: '#2E2A33',
      shirt: '#4495CF',
      stroke: '#1E2430',
      strokeWidth: 2,
      eyeStyle: 'anime',
      filterType: 'flat',
    },
    japanese_anime: {
      skyTop: '#AEE0FF',
      skyBottom: '#FFF6E8',
      hill: '#7FD19C',
      treeLeaf: '#3FA76C',
      bench: '#BA7846',
      skin: '#FFE4D0',
      hair: '#352B47',
      shirt: '#537EDB',
      stroke: '#2C223A',
      strokeWidth: 1.5,
      eyeStyle: 'anime',
      filterType: 'cel',
    },
    american_comic: {
      skyTop: '#FFE47A',
      skyBottom: '#FFF3C2',
      hill: '#62B870',
      treeLeaf: '#2E8A49',
      bench: '#B85D32',
      skin: '#FBC79E',
      hair: '#1A1C24',
      shirt: '#E04F44',
      stroke: '#111318',
      strokeWidth: 3.2,
      eyeStyle: 'comic',
      filterType: 'halftone',
    },
    watercolor_storybook: {
      skyTop: '#E9F4FA',
      skyBottom: '#FCF7EF',
      hill: '#B6DFBF',
      treeLeaf: '#7BC090',
      bench: '#D8A679',
      skin: '#FFE6D4',
      hair: '#69534B',
      shirt: '#7CAED6',
      stroke: '#7A685E',
      strokeWidth: 1.1,
      eyeStyle: 'dot',
      filterType: 'watercolor',
    },
    clay_animation: {
      skyTop: '#DDF0FF',
      skyBottom: '#F7F3EA',
      hill: '#86CC8C',
      treeLeaf: '#52A968',
      bench: '#C9844E',
      skin: '#FFD0AE',
      hair: '#4D382F',
      shirt: '#E48947',
      stroke: '#8D5F44',
      strokeWidth: 1.2,
      eyeStyle: 'dot',
      filterType: 'clay',
    },
  };

  const t = themeMap[styleId];
  const uid = `style-${styleId}`;

  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5E1D8] bg-[#FAF8F4]">
      <svg
        viewBox="0 0 320 240"
        className="h-full w-full"
        role="img"
        aria-label="동일한 구도의 공원 장면 스타일 비교 예시"
      >
        <defs>
          <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={t.skyTop} />
            <stop offset="100%" stopColor={t.skyBottom} />
          </linearGradient>
          <radialGradient id={`${uid}-3d`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.12" />
          </radialGradient>
          <pattern id={`${uid}-dots`} width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.2" fill="#111318" fillOpacity="0.12" />
          </pattern>
        </defs>

        {/* 동일한 배경: 하늘 + 태양 + 언덕 */}
        <rect width="320" height="240" fill={`url(#${uid}-sky)`} />
        {t.filterType === 'halftone' && (
          <rect width="320" height="240" fill={`url(#${uid}-dots)`} />
        )}

        {/* 구름 & 햇님 */}
        <circle cx="268" cy="46" r="22" fill="#FFE07D" opacity={t.filterType === 'watercolor' ? 0.7 : 1} />
        <ellipse cx="74" cy="52" rx="34" ry="14" fill="#FFFFFF" opacity="0.85" />

        {/* 공원 언덕 */}
        <path d="M0 175 Q160 140 320 172 L320 240 L0 240 Z" fill={t.hill} />

        {/* 왼쪽 나무 (동일 위치) */}
        <rect x="44" y="102" width="16" height="72" rx="4" fill="#8C6245" stroke={t.stroke} strokeWidth={t.strokeWidth * 0.7} />
        <circle cx="52" cy="88" r="34" fill={t.treeLeaf} stroke={t.stroke} strokeWidth={t.strokeWidth * 0.8} />
        {t.filterType === 'soft3d' || t.filterType === 'clay' ? (
          <circle cx="52" cy="88" r="34" fill={`url(#${uid}-3d)`} />
        ) : null}

        {/* 오른쪽 공원 벤치 (동일 위치) */}
        <rect x="198" y="150" width="90" height="12" rx="3" fill={t.bench} stroke={t.stroke} strokeWidth={t.strokeWidth * 0.8} />
        <rect x="196" y="168" width="94" height="10" rx="3" fill={t.bench} stroke={t.stroke} strokeWidth={t.strokeWidth * 0.8} />
        <rect x="208" y="178" width="8" height="20" fill="#6F4C34" />
        <rect x="272" y="178" width="8" height="20" fill="#6F4C34" />

        {/* 중앙 주인공 캐릭터: 웃으며 오른손에 붓을 들고 왼손에 스케치북을 든 동일 포즈 */}
        {/* 다리 */}
        <rect x="142" y="172" width="13" height="36" rx="5" fill="#3B4863" stroke={t.stroke} strokeWidth={t.strokeWidth} />
        <rect x="163" y="172" width="13" height="36" rx="5" fill="#3B4863" stroke={t.stroke} strokeWidth={t.strokeWidth} />

        {/* 몸통 (셔츠) */}
        <rect x="134" y="120" width="50" height="58" rx="16" fill={t.shirt} stroke={t.stroke} strokeWidth={t.strokeWidth} />
        {(t.filterType === 'soft3d' || t.filterType === 'clay') && (
          <rect x="134" y="120" width="50" height="58" rx="16" fill={`url(#${uid}-3d)`} />
        )}

        {/* 왼손 + 스케치북 */}
        <rect x="174" y="136" width="24" height="30" rx="4" fill="#FFFFFF" stroke={t.stroke} strokeWidth={t.strokeWidth * 0.9} />
        <line x1="179" y1="145" x2="192" y2="145" stroke={t.shirt} strokeWidth="2.5" strokeLinecap="round" />

        {/* 오른팔 + 붓 */}
        <path
          d="M135 130 L114 114"
          stroke={t.shirt}
          strokeWidth="13"
          strokeLinecap="round"
        />
        <line x1="106" y1="120" x2="120" y2="96" stroke="#7A4F33" strokeWidth="4" strokeLinecap="round" />
        <path d="M118 98 L124 88 L126 99 Z" fill="#F29F3D" />

        {/* 머리 + 머리카락 */}
        <circle cx="159" cy="92" r="29" fill={t.skin} stroke={t.stroke} strokeWidth={t.strokeWidth} />
        <path
          d="M130 90 C130 62 188 62 188 90 C180 78 140 78 130 90 Z"
          fill={t.hair}
          stroke={t.stroke}
          strokeWidth={t.strokeWidth * 0.8}
        />
        {(t.filterType === 'soft3d' || t.filterType === 'clay') && (
          <circle cx="159" cy="92" r="29" fill={`url(#${uid}-3d)`} />
        )}

        {/* 눈 & 미소 */}
        {t.eyeStyle === 'anime' ? (
          <>
            <ellipse cx="149" cy="94" rx="4" ry="5.5" fill="#1E2430" />
            <circle cx="147.5" cy="92" r="1.6" fill="#FFFFFF" />
            <ellipse cx="169" cy="94" rx="4" ry="5.5" fill="#1E2430" />
            <circle cx="167.5" cy="92" r="1.6" fill="#FFFFFF" />
          </>
        ) : t.eyeStyle === 'comic' ? (
          <>
            <path d="M143 88 L154 91" stroke="#111318" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="149" cy="95" r="3" fill="#111318" />
            <path d="M175 88 L164 91" stroke="#111318" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="169" cy="95" r="3" fill="#111318" />
          </>
        ) : (
          <>
            <circle cx="149" cy="94" r="3.4" fill="#1E2430" />
            <circle cx="169" cy="94" r="3.4" fill="#1E2430" />
          </>
        )}

        <path
          d="M151 104 Q159 111 167 104"
          fill="none"
          stroke={t.stroke}
          strokeWidth={Math.max(1.8, t.strokeWidth)}
          strokeLinecap="round"
        />

        {/* 수채화 스타일 번짐 느낌 */}
        {t.filterType === 'watercolor' && (
          <rect
            x="6"
            y="6"
            width="308"
            height="228"
            rx="14"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
            opacity="0.6"
          />
        )}
      </svg>
    </div>
  );
};

/**
 * 만화 배치 작은 프레임 미리보기 (2x3 세로형 vs 3x2 가로형)
 */
export const ComicLayoutPreview: React.FC<{
  layoutId: ComicLayoutId;
  accentColor: string;
}> = ({ layoutId, accentColor }) => {
  const isVertical = layoutId === 'vertical_2x3';

  return (
    <div className="flex h-44 w-full items-center justify-center rounded-2xl border border-[#E5E1D8] bg-[#FAF8F4] p-4">
      <div
        className={`grid gap-2 rounded-xl border-2 bg-white p-2.5 shadow-sm ${
          isVertical ? 'w-28 grid-cols-2' : 'w-44 grid-cols-3'
        }`}
        style={{ borderColor: accentColor }}
      >
        {[1, 2, 3, 4, 5, 6].map((num) => (
          <div
            key={num}
            className="flex h-10 items-center justify-center rounded-md border text-xs font-bold tabular-nums"
            style={{
              backgroundColor: `${accentColor}14`,
              borderColor: `${accentColor}55`,
              color: accentColor,
            }}
          >
            {num}
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * 글자 표현 방식 시각 예시 미리보기
 */
export const TextModePreview: React.FC<{
  modeId: ComicTextModeId;
  accentColor: string;
}> = ({ modeId, accentColor }) => {
  return (
    <div className="flex h-36 w-full flex-col justify-between rounded-2xl border border-[#E5E1D8] bg-[#FAF8F4] p-3.5">
      <div className="relative flex flex-1 items-center justify-center rounded-xl border border-[#D9D4C8] bg-white p-2 overflow-hidden">
        {/* 미니 캐릭터 실루엣 */}
        <div className="flex items-center gap-2">
          <div
            className="h-9 w-9 rounded-full flex items-center justify-center text-lg"
            style={{ backgroundColor: `${accentColor}22` }}
            aria-hidden="true"
          >
            🙂
          </div>
          {(modeId === 'speech_only' || modeId === 'both') && (
            <div
              className="rounded-xl border px-2.5 py-1 text-xs font-bold text-[#1E2430]"
              style={{ borderColor: accentColor, backgroundColor: '#FFFFFF' }}
            >
              “할 수 있어!”
            </div>
          )}
        </div>
      </div>

      {(modeId === 'narration_only' || modeId === 'both') && (
        <div
          className="mt-2 rounded-lg border px-2.5 py-1 text-center text-xs font-semibold text-[#1E2430]"
          style={{ borderColor: `${accentColor}66`, backgroundColor: `${accentColor}12` }}
        >
          주인공이 웃으며 다짐해요.
        </div>
      )}

      {modeId === 'image_only' && (
        <p className="mt-2 text-center text-xs font-medium text-[#525B6C]">
          글자 없이 그림과 표정만 담아요
        </p>
      )}
    </div>
  );
};
