import { CharacterSourceType } from '../types/comic';

export interface CharacterSourceOption {
  id: CharacterSourceType;
  badge: string;
  title: string;
  description: string;
  imageKey: string;
  altText: string;
}

export const CHARACTER_SOURCE_OPTIONS: CharacterSourceOption[] = [
  {
    id: 'self_lookalike',
    badge: 'A',
    title: '나를 닮은 캐릭터',
    description: '이전 수업에서 만든 나를 닮은 캐릭터 이미지를 불러와 주인공으로 사용해요.',
    imageKey: 'char_self_lookalike',
    altText: '나를 닮은 캐릭터 선택 카드',
  },
  {
    id: 'my_character',
    badge: 'B',
    title: '내가 만든 캐릭터',
    description: '이전 굿즈 제작 수업에서 만든 나만의 캐릭터 이미지를 주인공으로 사용해요.',
    imageKey: 'char_my_character',
    altText: '내가 만든 캐릭터 선택 카드',
  },
  {
    id: 'new_character',
    badge: 'C',
    title: '새로운 캐릭터',
    description: '이번 만화를 위한 새로운 주인공 캐릭터를 쉬운 카드로 직접 정해 보아요.',
    imageKey: 'char_new_character',
    altText: '새로운 캐릭터 만들기 선택 카드',
  },
];

export interface SpeciesOption {
  id: string;
  label: string;
  emoji: string;
  description: string;
}

export const CHARACTER_SPECIES_OPTIONS: SpeciesOption[] = [
  { id: '사람', label: '사람', emoji: '🧑', description: '친근한 학생이나 사람 주인공' },
  { id: '강아지', label: '강아지', emoji: '🐶', description: '충직하고 활발한 강아지 친구' },
  { id: '고양이', label: '고양이', emoji: '🐱', description: '차분하고 사랑스러운 고양이 친구' },
  { id: '토끼', label: '토끼', emoji: '🐰', description: '귀엽고 씩씩한 토끼 친구' },
  { id: '공룡', label: '공룡', emoji: '🦕', description: '든든하고 친절한 꼬마 공룡' },
  { id: '로봇', label: '로봇', emoji: '🤖', description: '똑똑하고 다정한 로봇 친구' },
  { id: '과일 캐릭터', label: '과일 캐릭터', emoji: '🍓', description: '상큼하고 개성 있는 과일 친구' },
  { id: '상상 속 캐릭터', label: '상상 속 캐릭터', emoji: '🦄', description: '요정이나 유니콘 같은 상상 친구' },
  { id: '직접 입력하기', label: '직접 입력하기', emoji: '✏️', description: '원하는 모습을 직접 적어요' },
];

export interface VibeOption {
  id: string;
  label: string;
  description: string;
}

export const CHARACTER_VIBE_OPTIONS: VibeOption[] = [
  { id: '귀여운', label: '귀여운', description: '동글동글하고 사랑스러운 느낌' },
  { id: '멋진', label: '멋진', description: '당당하고 듬직한 느낌' },
  { id: '밝고 재미있는', label: '밝고 재미있는', description: '유쾌하고 에너지 넘치는 느낌' },
  { id: '따뜻하고 친절한', label: '따뜻하고 친절한', description: '다정하고 포근한 느낌' },
  { id: '씩씩하고 용감한', label: '씩씩하고 용감한', description: '도전을 두려워하지 않는 느낌' },
  { id: '신비로운', label: '신비로운', description: '특별하고 호기심을 끄는 느낌' },
];

export interface ColorOption {
  id: string;
  label: string;
  hex: string;
  borderHex: string;
}

export const CHARACTER_COLOR_OPTIONS: ColorOption[] = [
  { id: '빨간색', label: '빨간색', hex: '#E05252', borderHex: '#B93A3A' },
  { id: '주황색', label: '주황색', hex: '#F08A3C', borderHex: '#C76B24' },
  { id: '노란색', label: '노란색', hex: '#F3C941', borderHex: '#C9A01E' },
  { id: '초록색', label: '초록색', hex: '#43A472', borderHex: '#2C7F54' },
  { id: '하늘색', label: '하늘색', hex: '#63B8E8', borderHex: '#3B90C2' },
  { id: '파란색', label: '파란색', hex: '#3B6FD8', borderHex: '#2852A8' },
  { id: '보라색', label: '보라색', hex: '#8A63C9', borderHex: '#6743A3' },
  { id: '분홍색', label: '분홍색', hex: '#EC7FA8', borderHex: '#C45982' },
  { id: '흰색', label: '흰색', hex: '#FFFFFF', borderHex: '#CBD2DF' },
  { id: '검은색', label: '검은색', hex: '#282E38', borderHex: '#11151C' },
];
