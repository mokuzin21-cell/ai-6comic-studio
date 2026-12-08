import { MainTheme, StoryTopic, SubTheme } from '../types/comic';

export const MAIN_THEMES: MainTheme[] = [
  {
    id: 'dreams',
    order: 1,
    title: '나의 꿈과 미래',
    description: '내가 해보고 싶은 일과 멋진 꿈을 상상으로 펼쳐 보아요.',
    primaryColor: '#8263BD',
    secondaryColor: '#C5B4EB',
    backgroundColor: '#F1EBFA',
    imageStyle: '따뜻한 3D 애니메이션',
    imageExpression: '꿈꾸는 미래, 직업, 좋아하는 활동',
    imageKey: 'theme_dreams',
    subThemeIds: ['sub_dream_job', 'sub_favorite_activity'],
  },
  {
    id: 'digital',
    order: 2,
    title: '즐거운 디지털 생활',
    description: '스마트폰과 컴퓨터를 건강하고 예의 바르게 사용하는 이야기를 만들어요.',
    primaryColor: '#398AC4',
    secondaryColor: '#A8D5F0',
    backgroundColor: '#EAF6FC',
    imageStyle: '감성적인 수채화 만화',
    imageExpression: '스마트폰, 컴퓨터, 건강한 디지털 생활, 친구와의 소통',
    imageKey: 'theme_digital',
    subThemeIds: ['sub_digital_habit', 'sub_digital_respect'],
  },
  {
    id: 'routine',
    order: 3,
    title: '스스로 해보는 나의 일상',
    description: '몸을 깨끗이 하고, 내 일은 스스로 챙기며 배려하는 하루를 그려요.',
    primaryColor: '#389B78',
    secondaryColor: '#A9DCC3',
    backgroundColor: '#EAF7EF',
    imageStyle: '밝고 깔끔한 웹툰',
    imageExpression: '자기 관리, 건강한 생활, 일정 관리, 생활 예절',
    imageKey: 'theme_routine',
    subThemeIds: ['sub_healthy_habit', 'sub_daily_management', 'sub_daily_manners'],
  },
  {
    id: 'courage',
    order: 4,
    title: '나를 지키는 용기',
    description: '소중한 나를 존중하고, 도움이 필요할 때 용기 있게 대처하는 이야기예요.',
    primaryColor: '#D28A48',
    secondaryColor: '#F4C89D',
    backgroundColor: '#FFF2E5',
    imageStyle: '따뜻한 색연필 그림책',
    imageExpression: '자기 존중, 안전, 용기, 도움 요청',
    imageKey: 'theme_courage',
    subThemeIds: ['sub_precious_self', 'sub_safety_action'],
  },
];

export const SUB_THEMES: SubTheme[] = [
  // 대주제 1: 나의 꿈과 미래 (2개 소주제)
  {
    id: 'sub_dream_job',
    mainThemeId: 'dreams',
    order: 1,
    title: '내가 꿈꾸는 직업',
    description: '앞으로 내가 일해보고 싶은 멋진 직업을 상상해 보아요.',
    imageKey: 'sub_dream_job',
    topicIds: ['topic_dream_job'],
  },
  {
    id: 'sub_favorite_activity',
    mainThemeId: 'dreams',
    order: 2,
    title: '내가 좋아하는 일',
    description: '할 때마다 마음이 즐겁고 신나는 활동을 이야기로 만들어요.',
    imageKey: 'sub_favorite_activity',
    topicIds: ['topic_favorite_activity'],
  },

  // 대주제 2: 즐거운 디지털 생활 (2개 소주제)
  {
    id: 'sub_digital_habit',
    mainThemeId: 'digital',
    order: 1,
    title: '건강한 디지털 사용 습관',
    description: '시간과 상황에 맞추어 알맞게 디지털 기기를 사용해요.',
    imageKey: 'sub_digital_habit',
    topicIds: ['topic_digital_time', 'topic_smartphone_situation'],
  },
  {
    id: 'sub_digital_respect',
    mainThemeId: 'digital',
    order: 2,
    title: '서로를 존중하는 디지털 소통',
    description: '온라인에서도 친구의 마음을 배려하며 따뜻하게 이야기해요.',
    imageKey: 'sub_digital_respect',
    topicIds: ['topic_kind_words', 'topic_digital_manners'],
  },

  // 대주제 3: 스스로 해보는 나의 일상 (3개 소주제)
  {
    id: 'sub_healthy_habit',
    mainThemeId: 'routine',
    order: 1,
    title: '건강한 생활 습관',
    description: '깨끗하고 상쾌하게 내 몸을 돌보는 좋은 습관을 만들어요.',
    imageKey: 'sub_healthy_habit',
    topicIds: ['topic_clean_body'],
  },
  {
    id: 'sub_daily_management',
    mainThemeId: 'routine',
    order: 2,
    title: '나의 일상 관리',
    description: '준비물 챙기기, 방 정리하기처럼 내 일을 스스로 해내요.',
    imageKey: 'sub_daily_management',
    topicIds: ['topic_self_care'],
  },
  {
    id: 'sub_daily_manners',
    mainThemeId: 'routine',
    order: 3,
    title: '함께 지키는 생활 예절',
    description: '가족, 친구, 이웃과 함께 어울릴 때 지키는 예절을 담아요.',
    imageKey: 'sub_daily_manners',
    topicIds: ['topic_considerate_manners'],
  },

  // 대주제 4: 나를 지키는 용기 (2개 소주제)
  {
    id: 'sub_precious_self',
    mainThemeId: 'courage',
    order: 1,
    title: '소중한 나의 몸과 마음',
    description: '내 마음과 몸의 경계를 소중히 여기고 당당하게 표현해요.',
    imageKey: 'sub_precious_self',
    topicIds: ['topic_precious_body_mind'],
  },
  {
    id: 'sub_safety_action',
    mainThemeId: 'courage',
    order: 2,
    title: '위험한 상황에 대처하기',
    description: '불편하거나 위험할 때 멈추고 도움을 요청하는 용기를 배워요.',
    imageKey: 'sub_safety_action',
    topicIds: ['topic_safety_response'],
  },
];

export const STORY_TOPICS: StoryTopic[] = [
  // 대주제 1 (2개 소재)
  {
    id: 'topic_dream_job',
    mainThemeId: 'dreams',
    subThemeId: 'sub_dream_job',
    title: '내가 꿈꾸는 직업',
    description: '멋진 유니폼이나 도구를 가지고 일하는 미래의 나를 그려 보아요.',
    imageKey: 'topic_dream_job',
  },
  {
    id: 'topic_favorite_activity',
    mainThemeId: 'dreams',
    subThemeId: 'sub_favorite_activity',
    title: '내가 좋아하는 일',
    description: '시간 가는 줄 모르고 즐겁게 집중할 수 있는 좋아하는 일을 담아 보아요.',
    imageKey: 'topic_favorite_activity',
  },

  // 대주제 2 (4개 소재)
  {
    id: 'topic_digital_time',
    mainThemeId: 'digital',
    subThemeId: 'sub_digital_habit',
    title: '디지털 사용 시간 지키기',
    description: '정해진 시간이 되면 스스로 기기를 내려놓고 쉬는 건강한 이야기예요.',
    imageKey: 'topic_digital_time',
  },
  {
    id: 'topic_smartphone_situation',
    mainThemeId: 'digital',
    subThemeId: 'sub_digital_habit',
    title: '상황에 맞게 스마트폰 사용하기',
    description: '걸을 때나 수업 시간, 식사 시간에는 스마트폰을 잠시 넣어 두어요.',
    imageKey: 'topic_smartphone_situation',
  },
  {
    id: 'topic_kind_words',
    mainThemeId: 'digital',
    subThemeId: 'sub_digital_respect',
    title: '따뜻하고 바른 말 사용하기',
    description: '메신저와 댓글에서도 기분 좋은 따뜻한 말을 전하는 이야기예요.',
    imageKey: 'topic_kind_words',
  },
  {
    id: 'topic_digital_manners',
    mainThemeId: 'digital',
    subThemeId: 'sub_digital_respect',
    title: '디지털 공간에서 예절 지키기',
    description: '사진 올리기 전 허락 구하기 등 서로를 존중하는 디지털 예절이에요.',
    imageKey: 'topic_digital_manners',
  },

  // 대주제 3 (3개 소재)
  {
    id: 'topic_clean_body',
    mainThemeId: 'routine',
    subThemeId: 'sub_healthy_habit',
    title: '깨끗한 나의 몸 관리하기',
    description: '손 씻기, 양치질, 세수 등 몸을 깨끗하고 건강하게 가꾸는 이야기예요.',
    imageKey: 'topic_clean_body',
  },
  {
    id: 'topic_self_care',
    mainThemeId: 'routine',
    subThemeId: 'sub_daily_management',
    title: '내 일은 스스로 챙기기',
    description: '알림장을 보고 가방을 싸고 하루 일과를 스스로 해내는 뿌듯한 이야기예요.',
    imageKey: 'topic_self_care',
  },
  {
    id: 'topic_considerate_manners',
    mainThemeId: 'routine',
    subThemeId: 'sub_daily_manners',
    title: '서로 배려하는 생활 속 예절',
    description: '대중교통, 학교, 가정에서 서로를 배려하며 인사하고 나누는 이야기예요.',
    imageKey: 'topic_considerate_manners',
  },

  // 대주제 4 (2개 소재)
  {
    id: 'topic_precious_body_mind',
    mainThemeId: 'courage',
    subThemeId: 'sub_precious_self',
    title: '소중한 나의 몸과 마음',
    description: '나는 소중한 사람이라는 것을 기억하고 싫은 것은 거절할 수 있어요.',
    imageKey: 'topic_precious_body_mind',
  },
  {
    id: 'topic_safety_response',
    mainThemeId: 'courage',
    subThemeId: 'sub_safety_action',
    title: '위험한 상황에 대처하기',
    description: '불안하거나 위험한 순간에 안전한 곳으로 이동하고 도움을 요청해요.',
    imageKey: 'topic_safety_response',
  },
];

export function getMainThemeById(id: string | null | undefined): MainTheme | undefined {
  return MAIN_THEMES.find((t) => t.id === id);
}

export function getSubThemeById(id: string | null | undefined): SubTheme | undefined {
  return SUB_THEMES.find((s) => s.id === id);
}

export function getTopicById(id: string | null | undefined): StoryTopic | undefined {
  return STORY_TOPICS.find((t) => t.id === id);
}

export function getSubThemesByMainTheme(mainThemeId: string): SubTheme[] {
  return SUB_THEMES.filter((s) => s.mainThemeId === mainThemeId).sort((a, b) => a.order - b.order);
}

export function getTopicsBySubTheme(subThemeId: string): StoryTopic[] {
  return STORY_TOPICS.filter((t) => t.subThemeId === subThemeId);
}
