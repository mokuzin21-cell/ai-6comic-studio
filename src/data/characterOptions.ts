import {
  CharacterSourceType,
  GenderLookId,
  GlassesOptionId,
  HairstyleOptionId,
  StudentAgeId,
} from '../types/comic';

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
    id: 'existing_character',
    badge: '1',
    title: '기존 캐릭터로 만들기',
    description: '예전에 만든 캐릭터 그림을 만화의 주인공으로 써요.',
    imageKey: 'char_existing',
    altText: '기존 캐릭터로 만들기 선택 카드',
  },
  {
    id: 'new_character',
    badge: '2',
    title: '새 캐릭터 만들기',
    description: '만화에 나오는 내 모습을 골라요.',
    imageKey: 'char_new',
    altText: '새 캐릭터 만들기 선택 카드',
  },
];

export interface GenderLookOption {
  id: GenderLookId;
  label: string;
  description: string;
}

export const GENDER_LOOK_OPTIONS: GenderLookOption[] = [
  { id: 'male_student', label: '남학생', description: '남학생 모습으로 그려요.' },
  { id: 'female_student', label: '여학생', description: '여학생 모습으로 그려요.' },
  { id: 'ai_choice', label: 'AI에게 맡기기', description: '이야기에 어울리는 모습으로 AI가 정해요.' },
];

export interface StudentAgeOption {
  id: StudentAgeId;
  label: string;
  description: string;
}

export const STUDENT_AGE_OPTIONS: StudentAgeOption[] = [
  { id: 'elementary', label: '초등학생', description: '초등학생 나이의 모습으로 시작해요.' },
  { id: 'middle', label: '중학생', description: '중학생 나이의 모습으로 시작해요.' },
  { id: 'high', label: '고등학생', description: '고등학생 나이의 모습으로 시작해요.' },
];

export interface GlassesOption {
  id: GlassesOptionId;
  label: string;
  description: string;
}

export const GLASSES_OPTIONS: GlassesOption[] = [
  { id: 'with_glasses', label: '안경을 써요', description: '주인공이 안경을 착용해요.' },
  { id: 'no_glasses', label: '안경을 안 써요', description: '안경 없이 맨눈으로 그려요.' },
  { id: 'ai_choice', label: 'AI에게 맡기기', description: '어울리는 모습으로 AI가 정해요.' },
];

export interface HairstyleOption {
  id: HairstyleOptionId;
  label: string;
  description: string;
}

export const HAIRSTYLE_OPTIONS: HairstyleOption[] = [
  {
    id: 'buzz_short',
    label: '스포츠형 짧은 머리',
    description: '머리카락이 아주 짧고 두피 가까이 다듬은 머리예요.',
  },
  {
    id: 'short_bangs',
    label: '짧은 머리',
    description: '앞머리와 윗머리가 보이는 단정한 짧은 머리예요.',
  },
  {
    id: 'bob',
    label: '단발머리',
    description: '턱선에서 어깨 위 길이로 내려오는 머리예요.',
  },
  {
    id: 'long',
    label: '긴 머리',
    description: '어깨 아래로 길게 내려오는 머리예요.',
  },
  {
    id: 'tied',
    label: '묶은 머리',
    description: '머리를 하나로 단정하게 묶은 모양이에요.',
  },
  {
    id: 'ai_choice',
    label: 'AI에게 맡기기',
    description: '이야기와 캐릭터에 어울리게 AI가 정해요.',
  },
];
