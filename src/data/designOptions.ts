import { ArtStyleId, ComicLayoutId, ComicTextModeId } from '../types/comic';

export interface ArtStyleOption {
  id: ArtStyleId;
  label: string;
  shortDesc: string;
  promptDesc: string;
}

export const ART_STYLE_OPTIONS: ArtStyleOption[] = [
  {
    id: '3d_animation',
    label: '3D 애니메이션',
    shortDesc: '입체감 있고 부드러운 극장판 애니메이션 느낌',
    promptDesc: '부드러운 입체감과 따뜻한 조명이 살아있는 3D 애니메이션 스타일',
  },
  {
    id: 'webtoon',
    label: '웹툰',
    shortDesc: '깔끔한 선과 선명한 색감의 한국 웹툰 느낌',
    promptDesc: '또렷한 외곽선과 밝고 깔끔한 채색이 돋보이는 현대 한국 웹툰 스타일',
  },
  {
    id: 'japanese_anime',
    label: '일본 애니메이션',
    shortDesc: '감성적인 표정과 빛 표현이 돋보이는 셀 애니메이션',
    promptDesc: '섬세한 표정과 부드러운 셀 셰이딩이 어우러진 일본 애니메이션 스타일',
  },
  {
    id: 'american_comic',
    label: '미국 코믹북',
    shortDesc: '힘 있는 잉크 선과 선명한 명암의 그래픽 노블 느낌',
    promptDesc: '강렬한 잉크 라인과 역동적인 하프톤 명암이 돋보이는 미국 코믹북 스타일',
  },
  {
    id: 'watercolor_storybook',
    label: '수채화 그림책',
    shortDesc: '물감이 번진 듯 포근하고 따뜻한 동화책 느낌',
    promptDesc: '부드러운 붓 터치와 포근한 파스텔 번짐이 살아있는 수채화 그림책 스타일',
  },
  {
    id: 'clay_animation',
    label: '클레이 애니메이션',
    shortDesc: '찰흙으로 빚은 듯 아기자기하고 손맛 있는 입체 느낌',
    promptDesc: '손으로 빚은 듯한 포근한 질감과 미니어처 느낌이 살아있는 클레이 애니메이션 스타일',
  },
];

export function isValidArtStyleId(value: string | null | undefined): value is ArtStyleId {
  return ART_STYLE_OPTIONS.some((opt) => opt.id === value);
}

export function sanitizeArtStyle(value: string | null | undefined): ArtStyleId | '' {
  return isValidArtStyleId(value) ? value : '';
}

export interface LayoutOption {
  id: ComicLayoutId;
  badge: string;
  label: string;
  gridDesc: string;
  studentDesc: string;
  orderDesc: string;
  aspectDesc: string;
  aspectRatio: '2:3' | '3:2';
}

export const COMIC_LAYOUT_OPTIONS: LayoutOption[] = [
  {
    id: 'vertical_2x3',
    badge: 'A',
    label: '세로형 6컷 만화',
    gridDesc: '한 줄에 2컷 × 3줄',
    studentDesc: '한 줄에 두 컷씩 읽어요. 가운데 줄의 두 컷은 비스듬한 선으로 나뉘어요.',
    orderDesc: '왼쪽에서 오른쪽, 위에서 아래 순서',
    aspectDesc: '전체 이미지 비율 2:3',
    aspectRatio: '2:3',
  },
  {
    id: 'horizontal_3x2',
    badge: 'B',
    label: '가로형 6컷 만화',
    gridDesc: '한 줄에 3컷 × 2줄',
    studentDesc: '한 줄에 세 컷씩 읽어요. 첫 컷과 마지막 컷이 더 넓어요.',
    orderDesc: '왼쪽에서 오른쪽, 위에서 아래 순서',
    aspectDesc: '전체 이미지 비율 3:2',
    aspectRatio: '3:2',
  },
];

export interface TextModeOption {
  id: ComicTextModeId;
  label: string;
  description: string;
}

export const COMIC_TEXT_MODE_OPTIONS: TextModeOption[] = [
  {
    id: 'speech_only',
    label: '말풍선만 넣기',
    description: '캐릭터의 짧고 쉬운 대사를 말풍선 안에만 넣어요.',
  },
  {
    id: 'narration_only',
    label: '설명문만 넣기',
    description: '장면 아래나 위에 짧은 설명 네모 칸만 넣어요.',
  },
  {
    id: 'both',
    label: '말풍선과 설명문 넣기',
    description: '캐릭터의 말풍선과 장면 설명문을 함께 넣어요.',
  },
  {
    id: 'image_only',
    label: '글자 없이 그림으로만 표현하기',
    description: '글자 없이 캐릭터의 표정과 행동만으로 이야기를 전해요.',
  },
];
