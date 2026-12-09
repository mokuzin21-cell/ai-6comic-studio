import React, { useState } from 'react';
import { getImageAsset } from '../data/assets';
import { ArtStyleId, ComicLayoutId, ComicTextModeId } from '../types/comic';

const ART_STYLE_SHEET_POSITIONS: Record<
  ArtStyleId,
  { position: string; label: string }
> = {
  '3d_animation': {
    position: '0.6% 0.8%',
    label: '공원에서 스케치하는 학생 - 3D 애니메이션 스타일 예시',
  },
  webtoon: {
    position: '50% 0.8%',
    label: '공원에서 스케치하는 학생 - 웹툰 스타일 예시',
  },
  japanese_anime: {
    position: '99.4% 0.8%',
    label: '공원에서 스케치하는 학생 - 일본 애니메이션 스타일 예시',
  },
  american_comic: {
    position: '0.6% 99.2%',
    label: '공원에서 스케치하는 학생 - 미국 코믹북 스타일 예시',
  },
  watercolor_storybook: {
    position: '50% 99.2%',
    label: '공원에서 스케치하는 학생 - 수채화 그림책 스타일 예시',
  },
  clay_animation: {
    position: '99.4% 99.2%',
    label: '공원에서 스케치하는 학생 - 클레이 애니메이션 스타일 예시',
  },
};

/**
 * 6개 그림 스타일 비교 시각 요소:
 * - 4개 대주제 공통으로 원본 시트(comic-style-sheet.png, 3열 × 2행)에서 선택지 ID에 맞는 한 칸만 표시합니다.
 * - 경계 인접 3~5px 안티앨리어싱 번짐을 피하기 위해 306% × 204% 비율(정확한 2:1 시트 비율 유지)로 미세 크롭합니다.
 * - 이미지 로드 실패 시에는 내장 SVG 비교 일러스트로 안전하게 fallback 됩니다.
 */
export const ArtStyleComparisonVisual: React.FC<{
  styleId: ArtStyleId;
  selectedTopicId?: string | null;
}> = ({ styleId, selectedTopicId }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const isDreamJobPath = selectedTopicId === 'topic_dream_job';

  const comicSheet = getImageAsset('comic_style_sheet');
  const sheetCell = ART_STYLE_SHEET_POSITIONS[styleId];
  if (comicSheet.src && sheetCell && !imageFailed) {
    return (
      <div
        className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5E1D8] bg-[#EAF4FC]"
        role="img"
        aria-label={sheetCell.label}
        style={{
          backgroundImage: `url("${comicSheet.src}")`,
          backgroundSize: '306% 204%',
          backgroundPosition: sheetCell.position,
          backgroundRepeat: 'no-repeat',
        }}
      >
        <img
          src={comicSheet.src}
          alt=""
          aria-hidden="true"
          className="hidden"
          onError={() => setImageFailed(true)}
        />
      </div>
    );
  }

  const uid = `style-${isDreamJobPath ? 'dreams-' : ''}${styleId}`;
  const is3D = styleId === '3d_animation';
  const isWebtoon = styleId === 'webtoon';
  const isAnime = styleId === 'japanese_anime';
  const isComic = styleId === 'american_comic';
  const isWatercolor = styleId === 'watercolor_storybook';
  const isClay = styleId === 'clay_animation';

  const palette = {
    '3d_animation': {
      skyTop: isDreamJobPath ? '#D8D4FF' : '#BDE3FF',
      skyBottom: isDreamJobPath ? '#FFF6ED' : '#F5FAFF',
      hill: '#84CE96',
      hillShadow: '#64B379',
      path: '#EFE2CB',
      treeLeaf: '#4EB46E',
      treeShadow: '#378E54',
      trunk: '#8B6244',
      bench: '#CC8A52',
      benchDark: '#9A6032',
      skin: '#FFD8BD',
      skinShade: '#F2B896',
      hair: '#3F302C',
      hairHighlight: '#735B54',
      hoodie: isDreamJobPath ? '#9B7EE0' : '#5E88D4',
      hoodieShade: isDreamJobPath ? '#7A5CC2' : '#4268B0',
      pants: '#3E4B68',
      stroke: isDreamJobPath ? '#7D63B8' : '#6D554B',
      strokeWidth: 0.6,
    },
    webtoon: {
      skyTop: isDreamJobPath ? '#EAE3FF' : '#DBF1FF',
      skyBottom: '#FFFFFF',
      hill: '#9AE1AC',
      hillShadow: '#7DCA91',
      path: '#F7ECD8',
      treeLeaf: '#56C279',
      treeShadow: '#42A362',
      trunk: '#946847',
      bench: '#D89658',
      benchDark: '#B3723A',
      skin: '#FFE3CE',
      skinShade: '#F4C6A8',
      hair: '#292732',
      hairHighlight: '#4A4658',
      hoodie: isDreamJobPath ? '#9676DE' : '#4B97D6',
      hoodieShade: isDreamJobPath ? '#7858C4' : '#377BB5',
      pants: '#36435E',
      stroke: '#1E2430',
      strokeWidth: 2.2,
    },
    japanese_anime: {
      skyTop: isDreamJobPath ? '#A5B4FC' : '#7CC6FF',
      skyBottom: '#FFF1DB',
      hill: '#72CD93',
      hillShadow: '#47A26D',
      path: '#F5E1C8',
      treeLeaf: '#3AA86E',
      treeShadow: '#237D50',
      trunk: '#7C5440',
      bench: '#C27D49',
      benchDark: '#8E522B',
      skin: '#FFE4D0',
      skinShade: '#EEB79D',
      hair: '#312645',
      hairHighlight: '#FFFFFF',
      hoodie: isDreamJobPath ? '#8E74DB' : '#507AE0',
      hoodieShade: isDreamJobPath ? '#664DB8' : '#3456B4',
      pants: '#2F3957',
      stroke: '#251D36',
      strokeWidth: 1.5,
    },
    american_comic: {
      skyTop: '#FFD84D',
      skyBottom: '#FFF2A6',
      hill: '#52B466',
      hillShadow: '#2F7E41',
      path: '#FFE4A8',
      treeLeaf: '#2B9348',
      treeShadow: '#185C2C',
      trunk: '#8A4826',
      bench: '#CF6A2E',
      benchDark: '#8A3E14',
      skin: '#FFC394',
      skinShade: '#E09260',
      hair: '#14171F',
      hairHighlight: '#4E5870',
      hoodie: isDreamJobPath ? '#9059E8' : '#E34234',
      hoodieShade: isDreamJobPath ? '#5F32AD' : '#9E2218',
      pants: '#263B6E',
      stroke: '#111318',
      strokeWidth: 3.4,
    },
    watercolor_storybook: {
      skyTop: isDreamJobPath ? '#EDE8FA' : '#E5F2F8',
      skyBottom: '#FDF8EE',
      hill: '#B2DEC0',
      hillShadow: '#8DC4A0',
      path: '#F5EAD8',
      treeLeaf: '#7BC092',
      treeShadow: '#5DA677',
      trunk: '#A57E64',
      bench: '#D8A677',
      benchDark: '#BA8559',
      skin: '#FFE7D6',
      skinShade: '#F2C9B2',
      hair: '#69534B',
      hairHighlight: '#967E74',
      hoodie: isDreamJobPath ? '#A992DB' : '#79ADD4',
      hoodieShade: isDreamJobPath ? '#866EC0' : '#5C8EB6',
      pants: '#586680',
      stroke: '#725C52',
      strokeWidth: 1.0,
    },
    clay_animation: {
      skyTop: isDreamJobPath ? '#EAE2FA' : '#D4ECFF',
      skyBottom: '#F7F3EA',
      hill: '#84CA8A',
      hillShadow: '#68AE6F',
      path: '#EFE1C6',
      treeLeaf: '#4EAA64',
      treeShadow: '#3A874C',
      trunk: '#946747',
      bench: '#CE864D',
      benchDark: '#A86533',
      skin: '#FFD0AE',
      skinShade: '#EBA97F',
      hair: '#4B362D',
      hairHighlight: '#7D6053',
      hoodie: isDreamJobPath ? '#A485DC' : '#EA8B46',
      hoodieShade: isDreamJobPath ? '#7F60BD' : '#C46828',
      pants: '#445473',
      stroke: '#8D5F44',
      strokeWidth: 0.45,
    },
  }[styleId];

  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5E1D8] bg-[#FAF8F4]">
      <svg
        viewBox="0 0 320 240"
        className="h-full w-full"
        role="img"
        aria-label="공원 벤치 옆에서 스케치북에 그림을 그리는 학생 장면의 스타일 비교 예시"
      >
        <defs>
          <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.skyTop} />
            <stop offset="100%" stopColor={palette.skyBottom} />
          </linearGradient>

          {/* 3D & Clay 입체 광택 그라데이션 */}
          <radialGradient id={`${uid}-3d-ball`} cx="32%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isClay ? 0.5 : 0.48} />
            <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="100%" stopColor="#1B1F2A" stopOpacity={isClay ? 0.24 : 0.2} />
          </radialGradient>

          {/* 미국 코믹북 하프톤 점 패턴 */}
          <pattern id={`${uid}-halftone`} width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="2.5" cy="2.5" r="1.35" fill="#111318" fillOpacity="0.18" />
          </pattern>
          <pattern id={`${uid}-halftone-dense`} width="5" height="5" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.3" fill="#111318" fillOpacity="0.32" />
          </pattern>

          {/* 수채화 종이 질감 & 번짐 필터 */}
          <pattern id={`${uid}-paper`} width="18" height="18" patternUnits="userSpaceOnUse">
            <rect width="18" height="18" fill="#FFFDF7" fillOpacity="0.12" />
            <circle cx="4" cy="5" r="0.8" fill="#B59F87" fillOpacity="0.14" />
            <circle cx="13" cy="12" r="0.9" fill="#B59F87" fillOpacity="0.12" />
            <path d="M0 9 Q9 8 18 9" stroke="#C8B49A" strokeWidth="0.35" strokeOpacity="0.16" fill="none" />
          </pattern>
          <filter id={`${uid}-blur-soft`} x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="2.6" />
          </filter>
          <filter id={`${uid}-clay-shadow`} x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="2" dy="4" stdDeviation="2.4" floodColor="#3A2D22" floodOpacity="0.28" />
          </filter>
        </defs>

        {/* 1. 하늘 & 구름/햇님 (동일 구도) */}
        <rect width="320" height="240" fill={`url(#${uid}-sky)`} />
        {isComic && <rect width="320" height="165" fill={`url(#${uid}-halftone)`} />}
        {isWatercolor && (
          <>
            <ellipse cx="90" cy="48" rx="88" ry="34" fill="#CBE3F4" opacity="0.55" filter={`url(#${uid}-blur-soft)`} />
            <ellipse cx="235" cy="64" rx="76" ry="30" fill="#FCE6CB" opacity="0.5" filter={`url(#${uid}-blur-soft)`} />
          </>
        )}

        <circle
          cx="274"
          cy="40"
          r="20"
          fill={isComic ? '#FF6B35' : '#FFE078'}
          opacity={isWatercolor ? 0.72 : 1}
          stroke={isComic ? palette.stroke : 'none'}
          strokeWidth={isComic ? 2.6 : 0}
        />
        <g opacity={isWatercolor ? 0.65 : 0.9}>
          <ellipse
            cx="74"
            cy="42"
            rx="28"
            ry="12"
            fill="#FFFFFF"
            stroke={isComic ? palette.stroke : 'none'}
            strokeWidth={isComic ? 2 : 0}
          />
          <ellipse
            cx="96"
            cy="45"
            rx="18"
            ry="10"
            fill="#FFFFFF"
            stroke={isComic ? palette.stroke : 'none'}
            strokeWidth={isComic ? 2 : 0}
          />
        </g>

        {/* 2. 공원 잔디 언덕 & 산책길 (동일 위치) */}
        <path d="M0 158 Q160 132 320 156 L320 240 L0 240 Z" fill={palette.hill} />
        {isWatercolor && (
          <ellipse cx="160" cy="196" rx="170" ry="42" fill={palette.hillShadow} opacity="0.38" filter={`url(#${uid}-blur-soft)`} />
        )}
        <path d="M0 202 Q155 180 320 210 L320 240 L0 240 Z" fill={palette.path} />
        {isComic && <path d="M0 158 Q160 132 320 156 L320 240 L0 240 Z" fill={`url(#${uid}-halftone)`} opacity="0.55" />}

        {/* 3. 왼쪽 공원 나무 (동일 위치) */}
        <g filter={isClay ? `url(#${uid}-clay-shadow)` : undefined}>
          <ellipse cx="52" cy="178" rx="26" ry="7" fill="#1F2B22" opacity={isClay ? 0.25 : 0.14} />
          <rect
            x="44"
            y="102"
            width="16"
            height="74"
            rx={isClay ? 7 : 3}
            fill={palette.trunk}
            stroke={palette.stroke}
            strokeWidth={palette.strokeWidth * 0.75}
          />
          <circle
            cx="52"
            cy="84"
            r="34"
            fill={palette.treeLeaf}
            stroke={palette.stroke}
            strokeWidth={palette.strokeWidth * 0.85}
          />
          <circle
            cx="32"
            cy="95"
            r="19"
            fill={palette.treeLeaf}
            stroke={palette.stroke}
            strokeWidth={palette.strokeWidth * 0.75}
          />
          <circle
            cx="72"
            cy="96"
            r="19"
            fill={palette.treeLeaf}
            stroke={palette.stroke}
            strokeWidth={palette.strokeWidth * 0.75}
          />
          {/* 스타일별 나무 음영 */}
          {(is3D || isClay) && (
            <>
              <circle cx="52" cy="84" r="34" fill={`url(#${uid}-3d-ball)`} />
              <circle cx="32" cy="95" r="19" fill={`url(#${uid}-3d-ball)`} />
              <circle cx="72" cy="96" r="19" fill={`url(#${uid}-3d-ball)`} />
            </>
          )}
          {(isAnime || isWebtoon) && (
            <path d="M26 105 A34 34 0 0 0 82 98 A28 28 0 0 1 26 105 Z" fill={palette.treeShadow} opacity="0.7" />
          )}
          {isComic && (
            <>
              <path d="M24 98 A33 33 0 0 0 84 95 L72 110 L32 110 Z" fill="#111318" opacity="0.65" />
              <circle cx="52" cy="84" r="32" fill={`url(#${uid}-halftone-dense)`} opacity="0.55" />
            </>
          )}
          {isWatercolor && (
            <circle cx="58" cy="88" r="28" fill={palette.treeShadow} opacity="0.35" filter={`url(#${uid}-blur-soft)`} />
          )}
        </g>

        {/* 4. 오른쪽 공원 벤치 (학생이 앉아 그림 그리는 벤치 - 동일 위치) */}
        <g filter={isClay ? `url(#${uid}-clay-shadow)` : undefined}>
          <ellipse cx="222" cy="204" rx="74" ry="8" fill="#1E2430" opacity={isClay ? 0.25 : 0.14} />
          {/* 벤치 다리 */}
          <rect x="166" y="172" width="10" height="30" rx={isClay ? 4 : 2} fill={palette.benchDark} stroke={palette.stroke} strokeWidth={palette.strokeWidth * 0.75} />
          <rect x="266" y="172" width="10" height="30" rx={isClay ? 4 : 2} fill={palette.benchDark} stroke={palette.stroke} strokeWidth={palette.strokeWidth * 0.75} />
          {/* 벤치 등받이 */}
          <rect x="156" y="128" width="132" height="13" rx={isClay ? 6 : 3} fill={palette.bench} stroke={palette.stroke} strokeWidth={palette.strokeWidth * 0.8} />
          <rect x="156" y="145" width="132" height="12" rx={isClay ? 6 : 3} fill={palette.bench} stroke={palette.stroke} strokeWidth={palette.strokeWidth * 0.8} />
          {/* 벤치 좌판 */}
          <rect x="152" y="162" width="140" height="13" rx={isClay ? 6 : 3} fill={palette.bench} stroke={palette.stroke} strokeWidth={palette.strokeWidth * 0.85} />
          {(is3D || isClay) && (
            <rect x="152" y="162" width="140" height="13" rx={isClay ? 6 : 3} fill={`url(#${uid}-3d-ball)`} />
          )}
          {isComic && (
            <rect x="154" y="169" width="136" height="5" fill="#111318" opacity="0.55" />
          )}
        </g>

        {/* 5. 학생 주인공: 벤치 옆(앞쪽)에 앉아 스케치북에 연필로 그림을 그리는 동일 포즈 */}
        <g filter={isClay ? `url(#${uid}-clay-shadow)` : undefined}>
          <ellipse cx="164" cy="216" rx="34" ry="7" fill="#1E2430" opacity={isClay ? 0.26 : 0.16} />

          {/* 다리 & 운동화 */}
          <rect x="145" y="174" width="15" height="36" rx={isClay ? 7 : 5} fill={palette.pants} stroke={palette.stroke} strokeWidth={palette.strokeWidth} />
          <rect x="167" y="174" width="15" height="36" rx={isClay ? 7 : 5} fill={palette.pants} stroke={palette.stroke} strokeWidth={palette.strokeWidth} />
          <ellipse cx="151" cy="212" rx="10" ry="5" fill="#FFFFFF" stroke={palette.stroke} strokeWidth={palette.strokeWidth * 0.9} />
          <ellipse cx="176" cy="212" rx="10" ry="5" fill="#FFFFFF" stroke={palette.stroke} strokeWidth={palette.strokeWidth * 0.9} />

          {/* 상체 (후드 티셔츠) */}
          <rect
            x="136"
            y="118"
            width="54"
            height="62"
            rx={isClay ? 22 : 17}
            fill={palette.hoodie}
            stroke={palette.stroke}
            strokeWidth={palette.strokeWidth}
          />
          {(is3D || isClay) && (
            <rect x="136" y="118" width="54" height="62" rx={isClay ? 22 : 17} fill={`url(#${uid}-3d-ball)`} />
          )}
          {(isAnime || isWebtoon) && (
            <path d="M168 120 L186 125 L186 175 L162 178 Z" fill={palette.hoodieShade} opacity="0.55" />
          )}
          {isComic && (
            <path d="M168 122 L188 130 L186 176 L160 176 Z" fill="#111318" opacity="0.55" />
          )}

          {/* 왼팔 + 무릎 위 펼쳐진 스케치북 */}
          <path
            d="M140 130 Q124 148 138 158"
            fill="none"
            stroke={palette.hoodie}
            strokeWidth={isClay ? 15 : 13}
            strokeLinecap="round"
          />
          <g transform="rotate(-8 158 156)">
            <rect
              x="126"
              y="141"
              width="58"
              height="38"
              rx={isClay ? 6 : 3}
              fill="#FFFFFF"
              stroke={palette.stroke}
              strokeWidth={palette.strokeWidth}
            />
            <line x1="155" y1="142" x2="155" y2="178" stroke="#CBD2DE" strokeWidth="1.5" />
            {/* 스케치북 속 작은 그림 스케치 */}
            <circle cx="141" cy="156" r="6" fill="#FFD97D" opacity="0.85" />
            <path d="M162 166 Q169 152 177 166 Z" fill="#6BCB77" opacity="0.85" />
          </g>

          {/* 오른팔 + 그림 그리는 색연필 */}
          <path
            d="M186 130 Q200 148 178 156"
            fill="none"
            stroke={palette.hoodie}
            strokeWidth={isClay ? 15 : 13}
            strokeLinecap="round"
          />
          <circle cx="177" cy="156" r="6.5" fill={palette.skin} stroke={palette.stroke} strokeWidth={palette.strokeWidth * 0.85} />
          <line x1="168" y1="162" x2="188" y2="143" stroke="#E86A33" strokeWidth="4.2" strokeLinecap="round" />
          <polygon points="164,165 170,163 167,159" fill="#3B3F4A" />

          {/* 머리 & 머리카락 */}
          <circle
            cx="163"
            cy="91"
            r="28"
            fill={palette.skin}
            stroke={palette.stroke}
            strokeWidth={palette.strokeWidth}
          />
          {(is3D || isClay) && (
            <circle cx="163" cy="91" r="28" fill={`url(#${uid}-3d-ball)`} />
          )}
          {isAnime && (
            <path d="M136 88 A28 28 0 0 0 189 96 A26 24 0 0 1 136 88 Z" fill={palette.skinShade} opacity="0.55" />
          )}

          {/* 머리 위 앞머리 & 볼륨 */}
          <path
            d="M133 90 C133 58 193 58 193 90 C186 77 174 75 164 82 C154 74 142 78 133 90 Z"
            fill={palette.hair}
            stroke={palette.stroke}
            strokeWidth={palette.strokeWidth * 0.9}
          />
          {(is3D || isClay) && (
            <path
              d="M133 90 C133 58 193 58 193 90 C186 77 174 75 164 82 C154 74 142 78 133 90 Z"
              fill={`url(#${uid}-3d-ball)`}
            />
          )}
          {isAnime && (
            <path
              d="M144 72 Q163 66 182 72"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
              opacity="0.88"
            />
          )}
          {isWebtoon && (
            <path d="M148 72 Q163 68 178 72" fill="none" stroke={palette.hairHighlight} strokeWidth="2.4" strokeLinecap="round" />
          )}
          {isComic && (
            <path d="M145 71 L156 68 M168 68 L180 72" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          )}

          {/* 스타일별 눈과 표정 */}
          {isAnime ? (
            <>
              <ellipse cx="152" cy="94" rx="4.4" ry="5.8" fill="#1D1A2B" />
              <circle cx="150.5" cy="91.5" r="1.8" fill="#FFFFFF" />
              <circle cx="153.5" cy="96.5" r="0.9" fill="#FFFFFF" />
              <ellipse cx="174" cy="94" rx="4.4" ry="5.8" fill="#1D1A2B" />
              <circle cx="172.5" cy="91.5" r="1.8" fill="#FFFFFF" />
              <circle cx="175.5" cy="96.5" r="0.9" fill="#FFFFFF" />
              <ellipse cx="145" cy="101" rx="4.5" ry="2.2" fill="#FF9AA8" opacity="0.55" />
              <ellipse cx="181" cy="101" rx="4.5" ry="2.2" fill="#FF9AA8" opacity="0.55" />
            </>
          ) : isComic ? (
            <>
              <path d="M146 87 L157 90" stroke="#111318" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="152" cy="95" r="3.4" fill="#111318" />
              <path d="M180 87 L169 90" stroke="#111318" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="174" cy="95" r="3.4" fill="#111318" />
            </>
          ) : is3D || isClay ? (
            <>
              <ellipse cx="152" cy="94" rx="3.8" ry="4.5" fill="#1E2430" />
              <circle cx="150.7" cy="92.2" r="1.4" fill="#FFFFFF" />
              <ellipse cx="174" cy="94" rx="3.8" ry="4.5" fill="#1E2430" />
              <circle cx="172.7" cy="92.2" r="1.4" fill="#FFFFFF" />
              <ellipse cx="145" cy="101" rx="4" ry="2" fill="#FF9F9A" opacity="0.45" />
              <ellipse cx="181" cy="101" rx="4" ry="2" fill="#FF9F9A" opacity="0.45" />
            </>
          ) : (
            <>
              <circle cx="152" cy="94" r="3.4" fill="#1E2430" />
              <circle cx="151" cy="92.6" r="1.1" fill="#FFFFFF" />
              <circle cx="174" cy="94" r="3.4" fill="#1E2430" />
              <circle cx="173" cy="92.6" r="1.1" fill="#FFFFFF" />
            </>
          )}

          {/* 웃는 입 */}
          <path
            d="M155 104 Q163 111 171 104"
            fill="none"
            stroke={isComic ? '#111318' : '#7A4638'}
            strokeWidth={isComic ? 2.6 : 2}
            strokeLinecap="round"
          />
        </g>

        {/* 스타일 마무리 질감 오버레이 */}
        {isWatercolor && (
          <>
            <rect width="320" height="240" fill={`url(#${uid}-paper)`} />
            <rect
              x="6"
              y="6"
              width="308"
              height="228"
              rx="14"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="7"
              opacity="0.72"
            />
          </>
        )}
        {isAnime && (
          <path d="M0 0 L120 0 L55 240 L0 240 Z" fill="#FFFFFF" opacity="0.12" />
        )}
        {isComic && (
          <rect
            x="4"
            y="4"
            width="312"
            height="232"
            rx="10"
            fill="none"
            stroke="#111318"
            strokeWidth="4"
          />
        )}
      </svg>
    </div>
  );
};

/**
 * 만화 배치 프레임 미리보기
 * - 세로형(2:3): 2컷 × 3줄, 가운데 줄(3컷·4컷 사이) 경계만 살짝 비스듬한 사선, 줄 사이는 수평 직선
 * - 가로형(3:2): 3컷 × 2줄, 1컷과 6컷을 더 넓게 배치하고 모든 경계는 직선 유지
 * - 1~6 번호가 프레임 안쪽에 왼쪽→오른쪽, 위→아래 순서로 표시됨
 */
export const ComicLayoutPreview: React.FC<{
  layoutId: ComicLayoutId;
  accentColor: string;
}> = ({ layoutId, accentColor }) => {
  const isVertical = layoutId === 'vertical_2x3';

  return (
    <div className="flex h-52 w-full items-center justify-center rounded-2xl border border-[#E5E1D8] bg-[#FAF8F4] p-3">
      {isVertical ? (
        <svg
          viewBox="0 0 160 240"
          className="h-44 w-auto rounded-xl border-2 bg-white shadow-sm"
          style={{ borderColor: accentColor }}
          role="img"
          aria-label="세로형 6컷 만화 배치 미리보기: 2대 3 비율, 한 줄에 2컷씩 3줄, 가운데 줄 3컷과 4컷 사이만 비스듬한 선"
        >
          {/* 첫째 줄 (직선 분할: 1, 2) */}
          <rect
            x="10"
            y="10"
            width="67"
            height="69"
            rx="4"
            fill={`${accentColor}16`}
            stroke={`${accentColor}88`}
            strokeWidth="1.5"
          />
          <rect
            x="83"
            y="10"
            width="67"
            height="69"
            rx="4"
            fill={`${accentColor}16`}
            stroke={`${accentColor}88`}
            strokeWidth="1.5"
          />

          {/* 가운데 줄 (3컷과 4컷 사이만 살짝 비스듬한 선, 위·아래 줄 경계는 수평 유지) */}
          <polygon
            points="10,85 88,85 66,155 10,155"
            fill={`${accentColor}22`}
            stroke={accentColor}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <polygon
            points="94,85 150,85 150,155 72,155"
            fill={`${accentColor}22`}
            stroke={accentColor}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* 마지막 줄 (직선 분할: 5, 6) */}
          <rect
            x="10"
            y="161"
            width="67"
            height="69"
            rx="4"
            fill={`${accentColor}16`}
            stroke={`${accentColor}88`}
            strokeWidth="1.5"
          />
          <rect
            x="83"
            y="161"
            width="67"
            height="69"
            rx="4"
            fill={`${accentColor}16`}
            stroke={`${accentColor}88`}
            strokeWidth="1.5"
          />

          {/* 1~6 번호 (왼쪽→오른쪽, 위→아래) */}
          <g
            fill={accentColor}
            fontSize="17"
            fontWeight="800"
            textAnchor="middle"
            dominantBaseline="central"
          >
            <text x="43.5" y="44.5">1</text>
            <text x="116.5" y="44.5">2</text>
            <text x="44" y="120">3</text>
            <text x="116" y="120">4</text>
            <text x="43.5" y="195.5">5</text>
            <text x="116.5" y="195.5">6</text>
          </g>
        </svg>
      ) : (
        <svg
          viewBox="0 0 240 160"
          className="h-36 w-auto max-w-full rounded-xl border-2 bg-white shadow-sm"
          style={{ borderColor: accentColor }}
          role="img"
          aria-label="가로형 6컷 만화 배치 미리보기: 3대 2 비율, 한 줄에 3컷씩 2줄, 1컷과 6컷이 더 넓고 모든 경계는 직선"
        >
          {/* 첫째 줄: 1컷(넓게), 2컷, 3컷 */}
          <rect
            x="10"
            y="10"
            width="92"
            height="67"
            rx="4"
            fill={`${accentColor}22`}
            stroke={accentColor}
            strokeWidth="1.8"
          />
          <rect
            x="108"
            y="10"
            width="58"
            height="67"
            rx="4"
            fill={`${accentColor}16`}
            stroke={`${accentColor}88`}
            strokeWidth="1.5"
          />
          <rect
            x="172"
            y="10"
            width="58"
            height="67"
            rx="4"
            fill={`${accentColor}16`}
            stroke={`${accentColor}88`}
            strokeWidth="1.5"
          />

          {/* 둘째 줄: 4컷, 5컷, 6컷(넓게) */}
          <rect
            x="10"
            y="83"
            width="58"
            height="67"
            rx="4"
            fill={`${accentColor}16`}
            stroke={`${accentColor}88`}
            strokeWidth="1.5"
          />
          <rect
            x="74"
            y="83"
            width="58"
            height="67"
            rx="4"
            fill={`${accentColor}16`}
            stroke={`${accentColor}88`}
            strokeWidth="1.5"
          />
          <rect
            x="138"
            y="83"
            width="92"
            height="67"
            rx="4"
            fill={`${accentColor}22`}
            stroke={accentColor}
            strokeWidth="1.8"
          />

          {/* 1~6 번호 (왼쪽→오른쪽, 위→아래) */}
          <g
            fill={accentColor}
            fontSize="16"
            fontWeight="800"
            textAnchor="middle"
            dominantBaseline="central"
          >
            <text x="56" y="43.5">1</text>
            <text x="137" y="43.5">2</text>
            <text x="201" y="43.5">3</text>
            <text x="39" y="116.5">4</text>
            <text x="103" y="116.5">5</text>
            <text x="184" y="116.5">6</text>
          </g>
        </svg>
      )}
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
