import {
  PracticeState,
  QuestionAnswer,
  QuestionItem,
  StoryPanel,
} from '../types/comic';
import {
  attachParticle,
  joinUniqueKorean,
  stripTrailingPeriod,
} from '../utils/koreanGrammar';
import { getMainThemeById, getTopicById } from './themes';

export interface PanelDefinition {
  panelNumber: 1 | 2 | 3 | 4 | 5 | 6;
  defaultTitle: string;
  sourceQuestionIndices: number[];
}

export const DEFAULT_PANEL_DEFINITIONS: PanelDefinition[] = [
  { panelNumber: 1, defaultTitle: '이야기의 시작', sourceQuestionIndices: [0] },
  { panelNumber: 2, defaultTitle: '상황의 발생', sourceQuestionIndices: [1] },
  { panelNumber: 3, defaultTitle: '생각과 감정', sourceQuestionIndices: [2] },
  { panelNumber: 4, defaultTitle: '행동과 도전', sourceQuestionIndices: [3] },
  { panelNumber: 5, defaultTitle: '변화와 성장', sourceQuestionIndices: [4] },
  { panelNumber: 6, defaultTitle: '이야기의 마무리', sourceQuestionIndices: [5] },
];

export const TOPIC_PANEL_OVERRIDES: Record<string, PanelDefinition[]> = {
  topic_dream_job: [
    { panelNumber: 1, defaultTitle: '꿈의 시작', sourceQuestionIndices: [0, 1] },
    { panelNumber: 2, defaultTitle: '나의 꿈', sourceQuestionIndices: [0, 2] },
    { panelNumber: 3, defaultTitle: '꿈을 위한 도전', sourceQuestionIndices: [0, 3] },
    { panelNumber: 4, defaultTitle: '응원과 성장', sourceQuestionIndices: [0, 3, 4] },
    { panelNumber: 5, defaultTitle: '꿈을 이룬 나', sourceQuestionIndices: [0] },
    { panelNumber: 6, defaultTitle: '미래의 내가 건네는 말', sourceQuestionIndices: [0, 5] },
  ],
  topic_favorite_activity: [
    { panelNumber: 1, defaultTitle: '나의 즐거운 일상', sourceQuestionIndices: [0, 1] },
    { panelNumber: 2, defaultTitle: '내가 좋아하는 이유', sourceQuestionIndices: [2] },
    { panelNumber: 3, defaultTitle: '새로운 기대', sourceQuestionIndices: [3] },
    { panelNumber: 4, defaultTitle: '즐거운 도전', sourceQuestionIndices: [3, 4] },
    { panelNumber: 5, defaultTitle: '미래의 즐거운 일상', sourceQuestionIndices: [0, 3, 4] },
    { panelNumber: 6, defaultTitle: '행복한 미래의 나', sourceQuestionIndices: [5] },
  ],
  topic_digital_time: [
    { panelNumber: 1, defaultTitle: '즐거운 디지털 생활', sourceQuestionIndices: [0, 1] },
    { panelNumber: 2, defaultTitle: '시간이 너무 지났어요', sourceQuestionIndices: [0, 1] },
    { panelNumber: 3, defaultTitle: '문제가 생겼어요', sourceQuestionIndices: [2] },
    { panelNumber: 4, defaultTitle: '좋은 습관 만들기', sourceQuestionIndices: [3] },
    { panelNumber: 5, defaultTitle: '달라진 나의 일상', sourceQuestionIndices: [4] },
    { panelNumber: 6, defaultTitle: '행복한 나의 변화', sourceQuestionIndices: [3, 5] },
  ],
  topic_smartphone_situation: [
    { panelNumber: 1, defaultTitle: '나의 일상', sourceQuestionIndices: [0, 1] },
    { panelNumber: 2, defaultTitle: '스마트폰에 집중', sourceQuestionIndices: [0, 1] },
    { panelNumber: 3, defaultTitle: '문제가 생겼어요', sourceQuestionIndices: [2] },
    { panelNumber: 4, defaultTitle: '올바른 행동', sourceQuestionIndices: [3] },
    { panelNumber: 5, defaultTitle: '달라진 일상', sourceQuestionIndices: [4] },
    { panelNumber: 6, defaultTitle: '나의 좋은 습관', sourceQuestionIndices: [3, 5] },
  ],
  topic_kind_words: [
    { panelNumber: 1, defaultTitle: '디지털 공간에서 친구와 소통', sourceQuestionIndices: [0] },
    { panelNumber: 2, defaultTitle: '친구에게 일이 일어남', sourceQuestionIndices: [1] },
    { panelNumber: 3, defaultTitle: '친구의 마음 생각하기', sourceQuestionIndices: [2] },
    { panelNumber: 4, defaultTitle: '따뜻하고 바른 말 사용하기', sourceQuestionIndices: [3] },
    { panelNumber: 5, defaultTitle: '친구의 반응', sourceQuestionIndices: [4] },
    { panelNumber: 6, defaultTitle: '서로 존중하는 소통의 기쁨', sourceQuestionIndices: [5] },
  ],
  topic_digital_manners: [
    { panelNumber: 1, defaultTitle: '디지털 생활 속 상황', sourceQuestionIndices: [0] },
    { panelNumber: 2, defaultTitle: '어떻게 행동할지 고민', sourceQuestionIndices: [0] },
    { panelNumber: 3, defaultTitle: '상대방에게 생길 문제 생각하기', sourceQuestionIndices: [1] },
    { panelNumber: 4, defaultTitle: '디지털 예절 실천', sourceQuestionIndices: [2] },
    { panelNumber: 5, defaultTitle: '좋은 변화', sourceQuestionIndices: [3] },
    { panelNumber: 6, defaultTitle: '기쁨과 나의 약속', sourceQuestionIndices: [2, 4] },
  ],
  topic_clean_body: [
    { panelNumber: 1, defaultTitle: '나의 일상', sourceQuestionIndices: [0, 1] },
    { panelNumber: 2, defaultTitle: '몸을 관리할 시간', sourceQuestionIndices: [1] },
    { panelNumber: 3, defaultTitle: '건강을 생각해요', sourceQuestionIndices: [2] },
    { panelNumber: 4, defaultTitle: '깨끗하게 관리해요', sourceQuestionIndices: [3] },
    { panelNumber: 5, defaultTitle: '건강해지는 나', sourceQuestionIndices: [4] },
    { panelNumber: 6, defaultTitle: '소중한 나의 몸', sourceQuestionIndices: [5] },
  ],
  topic_self_care: [
    { panelNumber: 1, defaultTitle: '나의 일상', sourceQuestionIndices: [0, 1] },
    { panelNumber: 2, defaultTitle: '내가 해야 할 일', sourceQuestionIndices: [0, 1] },
    { panelNumber: 3, defaultTitle: '어떤 문제가 생길까요?', sourceQuestionIndices: [2] },
    { panelNumber: 4, defaultTitle: '내 일은 스스로 챙겨요', sourceQuestionIndices: [3] },
    { panelNumber: 5, defaultTitle: '달라진 나의 일상', sourceQuestionIndices: [4] },
    { panelNumber: 6, defaultTitle: '스스로 해낸 나', sourceQuestionIndices: [5] },
  ],
  topic_considerate_manners: [
    { panelNumber: 1, defaultTitle: '나의 일상생활', sourceQuestionIndices: [0, 1] },
    { panelNumber: 2, defaultTitle: '예절이 필요한 상황', sourceQuestionIndices: [1] },
    { panelNumber: 3, defaultTitle: '어떻게 될까요?', sourceQuestionIndices: [2] },
    { panelNumber: 4, defaultTitle: '올바른 예절 실천하기', sourceQuestionIndices: [3] },
    { panelNumber: 5, defaultTitle: '배려가 만든 변화', sourceQuestionIndices: [4] },
    { panelNumber: 6, defaultTitle: '배려를 실천한 나', sourceQuestionIndices: [5] },
  ],
  topic_precious_body_mind: [
    { panelNumber: 1, defaultTitle: '나의 일상생활', sourceQuestionIndices: [0, 1] },
    { panelNumber: 2, defaultTitle: '어떤 일이 생겼어요', sourceQuestionIndices: [1] },
    { panelNumber: 3, defaultTitle: '나의 마음 알아보기', sourceQuestionIndices: [2] },
    { panelNumber: 4, defaultTitle: '나를 소중하게 지키기', sourceQuestionIndices: [3] },
    { panelNumber: 5, defaultTitle: '나를 도와주는 사람', sourceQuestionIndices: [3, 4] },
    { panelNumber: 6, defaultTitle: '나는 소중한 사람이에요', sourceQuestionIndices: [5] },
  ],
  topic_safety_response: [
    { panelNumber: 1, defaultTitle: '나의 일상생활', sourceQuestionIndices: [0, 1] },
    { panelNumber: 2, defaultTitle: '위험한 상황이 생겼어요', sourceQuestionIndices: [1] },
    { panelNumber: 3, defaultTitle: '위험을 알아차려요', sourceQuestionIndices: [2] },
    { panelNumber: 4, defaultTitle: '안전하게 행동해요', sourceQuestionIndices: [3] },
    { panelNumber: 5, defaultTitle: '도움을 요청해요', sourceQuestionIndices: [3, 4] },
    { panelNumber: 6, defaultTitle: '나를 지키는 용기', sourceQuestionIndices: [5] },
  ],
};

export function getPanelDefinitionsForTopic(topicId: string | null): PanelDefinition[] {
  if (topicId && TOPIC_PANEL_OVERRIDES[topicId]) {
    return TOPIC_PANEL_OVERRIDES[topicId];
  }
  return DEFAULT_PANEL_DEFINITIONS;
}

export function createEmptyPanels(topicId: string | null = null): StoryPanel[] {
  const defs = getPanelDefinitionsForTopic(topicId);
  return defs.map((def) => ({
    panelNumber: def.panelNumber,
    defaultTitle: def.defaultTitle,
    panelTitle: def.defaultTitle,
    sceneDescription: '',
    characterAction: '',
    characterEmotion: '',
    background: '',
    dialogue: '',
    narration: '',
    sourceQuestionIds: [],
    sourceOptionIds: [],
    isManuallyEdited: false,
    sourceSignature: '',
  }));
}

export function getCharacterDisplayName(state: PracticeState): string {
  const { character } = state;
  if (character.sourceType === 'new_character') {
    if (character.name.trim()) {
      return character.name.trim();
    }
    return '나';
  }
  if (character.name.trim()) {
    return character.name.trim();
  }
  return '주인공';
}

function getAnswerLabels(
  question: QuestionItem | undefined,
  answer: QuestionAnswer | undefined,
  useStoryValue = true
): string[] {
  if (!question || !answer) return [];
  const items: string[] = [];
  let hasCustomSelected = false;

  for (const id of answer.selectedOptionIds) {
    if (id === '__custom__') {
      hasCustomSelected = true;
      continue;
    }
    const found = question.options.find((o) => o.optionId === id);
    if (found) {
      if (found.isCustomOption) {
        hasCustomSelected = true;
        continue;
      }
      items.push(useStoryValue ? found.storyValue || found.label : found.label);
    }
  }
  if (hasCustomSelected && answer.customText?.trim()) {
    items.push(answer.customText.trim());
  }
  return items;
}

function hasOpt(answer: QuestionAnswer | undefined, optionId: string): boolean {
  return Boolean(answer?.selectedOptionIds.includes(optionId));
}

export function computePanelSignature(
  questionIndices: number[],
  questions: QuestionItem[],
  answers: Record<string, QuestionAnswer>
): string {
  return questionIndices
    .map((idx) => {
      const q = questions[idx];
      if (!q) return '';
      const a = answers[q.questionId];
      if (!a) return `${q.questionId}:none`;
      return `${q.questionId}:${a.selectedOptionIds.join(',')}:${a.customText ?? ''}:${
        a.confirmed ? '1' : '0'
      }`;
    })
    .join('|');
}

export function generateRecommendedTitle(state: PracticeState): string {
  const topic = getTopicById(state.selectedTopicId);
  if (!topic) return '나의 특별한 6컷 만화';

  const ans = state.answers;
  const getRawFirst = (qId: string, registryMap?: Record<string, string>) => {
    const a = ans[qId];
    if (!a) return '';
    const id = a.selectedOptionIds[0];
    if (id === '__custom__' && a.customText?.trim()) return a.customText.trim();
    if (!id) return '';
    return registryMap?.[id] ?? '';
  };

  switch (topic.id) {
    case 'topic_dream_job': {
      const custom =
        ans['t01_q1']?.selectedOptionIds.includes('__custom__')
          ? ans['t01_q1']?.customText?.trim()
          : '';
      const jobMap: Record<string, string> = {
        t01_q1_chef: '요리사',
        t01_q1_barista: '바리스타',
        t01_q1_baker: '제과제빵사',
        t01_q1_designer: '디자이너',
        t01_q1_webtoon: '웹툰 작가',
        t01_q1_gamedev: '게임 개발자',
        t01_q1_creator: '크리에이터',
        t01_q1_singer: '가수',
        t01_q1_athlete: '운동선수',
        t01_q1_animal: '동물 돌봄 전문가',
        t01_q1_florist: '플로리스트',
        t01_q1_photographer: '사진작가',
        t01_q1_mechanic: '자동차 정비사',
        t01_q1_office: '회사 사무 직원',
        t01_q1_store: '매장 직원',
        t01_q1_librarian: '도서관 직원',
      };
      const job = custom || getRawFirst('t01_q1', jobMap);
      return job ? `나의 멋진 꿈, ${job}!` : '나의 멋진 꿈 이야기';
    }

    case 'topic_favorite_activity': {
      const custom = ans['t02_q1']?.customText?.trim();
      const actMap: Record<string, string> = {
        t02_q1_drawing: '그림',
        t02_q1_music: '음악',
        t02_q1_singing: '노래',
        t02_q1_dancing: '춤',
        t02_q1_gaming: '게임',
        t02_q1_sports: '운동',
        t02_q1_cooking: '요리',
        t02_q1_photo: '사진',
        t02_q1_crafting: '만들기',
        t02_q1_reading: '독서',
        t02_q1_video: '영상',
        t02_q1_animals: '동물 돌보기',
        t02_q1_travel: '여행',
        t02_q1_plants: '식물 가꾸기',
        t02_q1_computer: '컴퓨터',
        t02_q1_chatting: '친구와의 대화',
      };
      const act = custom || getRawFirst('t02_q1', actMap);
      return act
        ? `${attachParticle(act, '으로/로')} 만드는 나의 행복`
        : '내가 좋아하는 행복한 시간';
    }

    case 'topic_digital_time': {
      const devMap: Record<string, string> = {
        t03_q2_smartphone: '스마트폰',
        t03_q2_tablet: '태블릿',
        t03_q2_computer: '컴퓨터',
        t03_q2_console: '게임기',
      };
      const dev = getRawFirst('t03_q2', devMap) || '디지털 기기';
      return `${attachParticle(dev, '와/과')} 함께하는 건강한 하루`;
    }

    case 'topic_smartphone_situation': {
      const sitId = ans['t04_q1']?.selectedOptionIds[0];
      if (sitId === 't04_q1_walking') return '길을 걸을 땐 앞을 보아요!';
      if (sitId === 't04_q1_eating') return '밥 먹을 땐 식사에 집중해요!';
      if (sitId === 't04_q1_class') return '수업 시간엔 스마트한 집중!';
      if (sitId === 't04_q1_talking') return '친구와 눈 맞추며 이야기해요';
      if (sitId === 't04_q1_bedtime') return '편안한 밤을 위한 스마트폰 약속';
      return '스마트폰은 안전한 곳에서!';
    }

    case 'topic_kind_words': {
      const sitId = ans['t05_q2']?.selectedOptionIds[0];
      if (sitId === 't05_q2_s4') return '작품을 응원하는 따뜻한 말 한마디';
      if (sitId === 't05_q2_s6') return '기쁨을 나누는 따뜻한 말 한마디';
      return '따뜻한 말 한마디';
    }

    case 'topic_digital_manners': {
      const sitId = ans['t06_q1']?.selectedOptionIds[0];
      if (sitId === 't06_q1_photo') return '허락받고 나누는 사진 예절';
      if (sitId === 't06_q1_group') return '서로 존중하는 채팅방';
      if (sitId === 't06_q1_videocall') return '먼저 물어보는 통화 예절';
      return '서로 존중하는 디지털 예절';
    }

    case 'topic_clean_body': {
      const habitId = ans['t07_q1']?.selectedOptionIds[0];
      if (habitId === 't07_q1_hand') return '깨끗한 손, 건강한 나';
      if (habitId === 't07_q1_teeth') return '상쾌한 양치질, 건강한 나';
      if (habitId === 't07_q1_shower') return '개운하고 깨끗한 나의 하루';
      if (habitId === 't07_q1_clothes') return '보송보송 깨끗한 옷, 건강한 나';
      if (habitId === 't07_q1_nails') return '단정한 손톱, 건강한 나';
      return '깨끗한 몸, 건강한 나';
    }

    case 'topic_self_care': {
      const taskId = ans['t08_q1']?.selectedOptionIds[0];
      if (taskId === 't08_q1_schedule') return '일정표로 척척! 내 일은 내가 챙겨요!';
      if (taskId === 't08_q1_time') return '약속 시간을 지키는 멋진 나!';
      if (taskId === 't08_q1_items') return '준비물 척척! 내 일은 내가 챙겨요!';
      if (taskId === 't08_q1_tidy') return '정리정돈 척척! 깨끗한 나의 공간';
      return '내 일은 내가 챙겨요!';
    }

    case 'topic_considerate_manners': {
      const sitId = ans['t09_q2']?.selectedOptionIds[0];
      if (sitId === 't09_q2_public_lib') return '도서관에서 배려하는 마음';
      if (sitId === 't09_q2_public_bus') return '모두가 편안한 대중교통 예절';
      return '배려하는 마음';
    }

    case 'topic_precious_body_mind':
      return '나는 소중한 사람이에요';

    case 'topic_safety_response': {
      const sitId = ans['t11_q1']?.selectedOptionIds[0];
      if (sitId === 't11_q1_msg') return '수상한 메시지, 멈추고 확인해요!';
      if (sitId === 't11_q1_lost') return '길을 잃어도 침착하게 나를 지켜요';
      return '나를 지키는 용기';
    }

    default:
      return `${topic.title} 이야기`;
  }
}

interface RawPanelBlueprint {
  sceneDescription: string;
  characterAction: string;
  characterEmotion: string;
  background: string;
  dialogue: string;
  narration: string;
}

function buildPanelFromBlueprint(
  def: PanelDefinition,
  questions: QuestionItem[],
  answers: Record<string, QuestionAnswer>,
  bp: RawPanelBlueprint
): StoryPanel {
  const sourceQuestionIds: string[] = [];
  const sourceOptionIds: string[] = [];

  for (const idx of def.sourceQuestionIndices) {
    const q = questions[idx];
    if (!q) continue;
    sourceQuestionIds.push(q.questionId);
    const a = answers[q.questionId];
    if (a) {
      for (const optId of a.selectedOptionIds) {
        if (!sourceOptionIds.includes(optId)) {
          sourceOptionIds.push(optId);
        }
      }
    }
  }

  return {
    panelNumber: def.panelNumber,
    defaultTitle: def.defaultTitle,
    panelTitle: def.defaultTitle,
    sceneDescription: bp.sceneDescription,
    characterAction: bp.characterAction,
    characterEmotion: bp.characterEmotion,
    background: bp.background,
    dialogue: bp.dialogue,
    narration: bp.narration,
    sourceQuestionIds,
    sourceOptionIds,
    isManuallyEdited: false,
    sourceSignature: computePanelSignature(def.sourceQuestionIndices, questions, answers),
  };
}

export function generateDraftPanels(
  state: PracticeState,
  questions: QuestionItem[]
): StoryPanel[] {
  const defs = getPanelDefinitionsForTopic(state.selectedTopicId);
  const hero = getCharacterDisplayName(state);
  const heroSubject = attachParticle(hero, '은/는');
  const heroNominative = attachParticle(hero, '이/가');
  const topic = getTopicById(state.selectedTopicId);
  const theme = getMainThemeById(state.selectedMainThemeId);

  const q = (idx: number) => questions[idx];
  const a = (idx: number) => state.answers[q(idx)?.questionId ?? ''];
  const vals = (idx: number) => getAnswerLabels(q(idx), a(idx), true);
  const rawLabels = (idx: number) => getAnswerLabels(q(idx), a(idx), false);
  const joined = (idx: number) => joinUniqueKorean(vals(idx));
  const joinedRaw = (idx: number) => joinUniqueKorean(rawLabels(idx));

  const topicId = state.selectedTopicId;
  const blueprints: Record<1 | 2 | 3 | 4 | 5 | 6, RawPanelBlueprint> = {
    1: { sceneDescription: '', characterAction: '', characterEmotion: '', background: '', dialogue: '', narration: '' },
    2: { sceneDescription: '', characterAction: '', characterEmotion: '', background: '', dialogue: '', narration: '' },
    3: { sceneDescription: '', characterAction: '', characterEmotion: '', background: '', dialogue: '', narration: '' },
    4: { sceneDescription: '', characterAction: '', characterEmotion: '', background: '', dialogue: '', narration: '' },
    5: { sceneDescription: '', characterAction: '', characterEmotion: '', background: '', dialogue: '', narration: '' },
    6: { sceneDescription: '', characterAction: '', characterEmotion: '', background: '', dialogue: '', narration: '' },
  };

  if (topicId === 'topic_dream_job') {
    const isUnsureJob = hasOpt(a(0), 't01_q1_unsure');
    const selectedJobOptionId = a(0)?.selectedOptionIds[0] ?? '';
    const isUnknownOrigin = hasOpt(a(1), 't01_q2_unknown');
    const isVideoOrigin = hasOpt(a(1), 't01_q2_video');
    const isBookOrigin = hasOpt(a(1), 't01_q2_book');
    const isHeardOrigin = hasOpt(a(1), 't01_q2_heard');
    const isSeenOrigin = hasOpt(a(1), 't01_q2_seen');
    const isTriedOrigin = hasOpt(a(1), 't01_q2_tried');
    const job = joined(0) || '나만의 꿈';
    const origin = joined(1);
    const effort = joined(3);
    const supporter = joined(4);
    const feeling = stripTrailingPeriod(joinedRaw(5) || '행복해요');

    const DREAM_JOB_SCENE_CONTEXT: Record<
      string,
      {
        workplace: string;
        watchAction: string;
        tryAction: string;
        struggleScene: string;
        struggleAction: string;
        struggleDialogue: string;
        askAction: string;
        practiceAction: string;
        retryWayAction: string;
        togetherAction: string;
        restAction: string;
      }
    > = {
      t01_q1_chef: {
        workplace: '요리 공간이나 식당 주방',
        watchAction: '요리사가 재료를 손질하고 음식을 정성껏 만드는 모습을 곁에서 지켜본다',
        tryAction: '앞치마를 두르고 요리 도구를 사용해 직접 음식을 만들어 본다',
        struggleScene: '요리 연습 중 재료 손질과 불 조절이 마음처럼 되지 않아 막힙니다',
        struggleAction: '냄비와 재료를 내려다보며 당황한 표정으로 손을 멈춘다',
        struggleDialogue: '“어라, 불 조절이 생각처럼 쉽지 않네…”',
        askAction: '막혔던 요리 순서를 가리키며 조리 방법을 물어보고 다시 요리를 이어 간다',
        practiceAction: '재료 손질과 조리 동작을 서두르지 않고 천천히 여러 번 연습한다',
        retryWayAction: '조리 순서를 다시 정리하고 다른 냄비와 도구로 바꾸어 음식을 다시 만든다',
        togetherAction: '한 사람은 재료를 다듬고 한 사람은 볶으며 역할을 나누어 요리를 이어 간다',
        restAction: '잠깐 숨을 고르고 물 한 잔을 마신 뒤, 멈췄던 요리 작업을 다시 이어 간다',
      },
      t01_q1_barista: {
        workplace: '카페 카운터와 음료 제조 공간',
        watchAction: '바리스타가 음료를 정성껏 만들고 컵을 준비하는 모습을 곁에서 지켜본다',
        tryAction: '체험 활동에서 음료 제조 도구를 사용해 음료를 직접 만들어 본다',
        struggleScene: '음료 만들기 연습 중 재료 비율과 거품 맞추기가 잘 되지 않아 막힙니다',
        struggleAction: '컵과 계량 도구를 바라보며 아쉬운 표정으로 손을 멈춘다',
        struggleDialogue: '“음, 음료 비율이 생각처럼 잘 안 맞네…”',
        askAction: '어려웠던 음료 제조 순서를 질문해 알맞은 비율을 익히고 다시 만든다',
        practiceAction: '붓는 속도와 손동작을 천천히 조절하며 여러 번 반복해 연습한다',
        retryWayAction: '재료를 넣는 순서와 계량 도구를 바꾸어 음료를 새로 만들어 본다',
        togetherAction: '한 사람은 재료를 준비하고 한 사람은 음료를 담아 역할을 나누어 완성한다',
        restAction: '잠깐 의자에 앉아 숨을 고른 뒤, 다시 음료 제조대에 서서 작업을 이어 간다',
      },
      t01_q1_baker: {
        workplace: '따뜻한 빵 냄새가 가득한 베이커리 작업 공간',
        watchAction: '제과제빵사가 반죽을 빚고 빵을 굽는 모습을 곁에서 지켜본다',
        tryAction: '앞치마를 입고 반죽을 만지며 빵과 과자를 직접 만들어 본다',
        struggleScene: '제과제빵 연습 중 빵 반죽 모양이 생각처럼 잘 잡히지 않아 막힙니다',
        struggleAction: '고르게 빚어지지 않은 반죽을 작업대 위에서 보며 고민한다',
        struggleDialogue: '“어라, 반죽 모양이 생각대로 잘 안 잡히네…”',
        askAction: '반죽이 뭉치는 부분을 가리키며 빚는 방법을 물어보고 다시 만들어 본다',
        practiceAction: '손의 힘을 고르게 조절하며 반죽 빚는 동작을 천천히 여러 번 연습한다',
        retryWayAction: '반죽을 작은 덩이로 나누어 순서를 바꿔 차근차근 다시 빚어 간다',
        togetherAction: '계량과 반죽 성형 역할을 나누어 함께 호흡을 맞춰 빵을 빚는다',
        restAction: '잠깐 숨을 고르고 물 한 잔을 마신 뒤, 작업대 위 반죽을 다시 손에 쥐고 이어 빚는다',
      },
      t01_q1_designer: {
        workplace: '스케치와 색상 견본이 놓인 디자인 작업실',
        watchAction: '디자이너가 스케치를 그리고 색상을 고르며 작품을 구상하는 모습을 지켜본다',
        tryAction: '스케치 도구와 색상 자료를 이용해 원하는 디자인을 직접 그려 본다',
        struggleScene: '디자인 구상 중 색 조합과 형태가 어울리지 않아 막힙니다',
        struggleAction: '스케치북과 색상 견본을 번갈아 보며 연필을 멈춘다',
        struggleDialogue: '“음, 색이랑 모양이 잘 안 어울리는 것 같아…”',
        askAction: '막히는 스케치 부분을 짚어 보며 어울리는 구성을 물어보고 고쳐 나간다',
        practiceAction: '선 긋기와 색칠을 서두르지 않고 천천히 여러 번 그려 보며 익힌다',
        retryWayAction: '그리는 순서를 바꾸고 다른 색연필과 도구를 사용해 디자인을 다시 그린다',
        togetherAction: '아이디어 스케치와 색 고르기 역할을 나누어 함께 작품을 이어 간다',
        restAction: '잠깐 눈을 쉬고 기지개를 켠 뒤, 다시 책상에 앉아 그리던 디자인을 이어 간다',
      },
      t01_q1_webtoon: {
        workplace: '그림 태블릿과 원고가 놓인 웹툰 작업 공간',
        watchAction: '웹툰 작가가 장면을 구상하고 캐릭터를 그려 나가는 모습을 지켜본다',
        tryAction: '만화 칸을 나누고 캐릭터와 짧은 장면을 직접 그려 본다',
        struggleScene: '웹툰을 그리던 중 인물 표정과 칸의 연결이 자연스럽지 않아 막힙니다',
        struggleAction: '태블릿 화면을 바라보며 펜을 멈추고 고개를 갸웃거린다',
        struggleDialogue: '“장면이 자연스럽게 이어지지 않아서 어렵네…”',
        askAction: '어색한 만화 칸을 보여 주며 구도 잡는 방법을 물어보고 다시 그린다',
        practiceAction: '인물 표정과 선 긋기를 작은 칸에 천천히 여러 번 연습한다',
        retryWayAction: '칸 배치를 바꾸고 굵기가 다른 브러시 도구로 장면을 다시 그려 본다',
        togetherAction: '이야기 구상과 밑그림·채색 역할을 나누어 함께 웹툰 장면을 이어 간다',
        restAction: '잠깐 손목을 풀고 물 한 잔을 마신 뒤, 멈췄던 만화 칸을 다시 이어 그린다',
      },
      t01_q1_gamedev: {
        workplace: '컴퓨터 모니터와 기획 노트가 놓인 게임 개발 공간',
        watchAction: '게임 개발자가 화면 속 캐릭터와 규칙을 만들며 테스트하는 모습을 지켜본다',
        tryAction: '체험 활동에서 간단한 게임 화면이나 캐릭터 움직임을 직접 만들어 본다',
        struggleScene: '게임 만들기 중 캐릭터 움직임과 규칙이 생각대로 작동하지 않아 막힙니다',
        struggleAction: '모니터 화면을 바라보며 손이 멈춘 채 원인을 찾는다',
        struggleDialogue: '“어? 캐릭터가 내가 정한 대로 안 움직이네…”',
        askAction: '오류가 난 화면을 가리키며 고치는 방법을 물어보고 다시 시험해 본다',
        practiceAction: '문제가 생긴 동작을 한 단계씩 천천히 실행하며 여러 번 확인한다',
        retryWayAction: '명령 블록의 순서를 바꾸고 다른 테스트 방식으로 규칙을 다시 짜 본다',
        togetherAction: '화면 꾸미기와 움직임 만들기 역할을 나누어 함께 게임을 이어 만든다',
        restAction: '잠깐 화면에서 눈을 떼고 숨을 고른 뒤, 다시 자리에 앉아 개발을 이어 간다',
      },
      t01_q1_creator: {
        workplace: '카메라와 촬영 조명이 준비된 스튜디오',
        watchAction: '크리에이터가 카메라 앞에서 소품을 소개하고 영상을 촬영하는 모습을 지켜본다',
        tryAction: '카메라 앞에서 주제를 정해 짧은 영상을 직접 촬영해 본다',
        struggleScene: '영상 촬영 중 카메라 앞에서 말하기와 화면 구성이 어색해 막힙니다',
        struggleAction: '카메라와 대본 노트를 번갈아 보며 촬영을 잠시 멈춘다',
        struggleDialogue: '“어떻게 말해야 더 재미있게 전달될까…”',
        askAction: '잘 안 풀리던 촬영 부분을 보여 주며 전달하는 방법을 물어보고 다시 찍는다',
        practiceAction: '카메라 앞에서 말하기와 소품 보여 주기를 천천히 여러 번 연습한다',
        retryWayAction: '카메라 각도와 촬영 순서를 바꾸어 새로운 방식으로 다시 촬영한다',
        togetherAction: '카메라 들기와 진행·소품 정리 역할을 나누어 함께 촬영을 이어 간다',
        restAction: '잠깐 물 한 모금을 마시며 목을 축인 뒤, 다시 카메라 앞에 서서 촬영을 이어 간다',
      },
      t01_q1_singer: {
        workplace: '마이크와 악기가 있는 연습실이나 무대',
        watchAction: '가수가 무대나 연습실에서 마이크를 잡고 노래하는 모습을 지켜본다',
        tryAction: '마이크를 잡고 리듬에 맞추어 직접 노래를 불러 본다',
        struggleScene: '노래 연습 중 높은 음정과 박자가 자꾸 흔들려 막힙니다',
        struggleAction: '악보를 내려다보며 아쉬운 표정으로 노래를 멈춘다',
        struggleDialogue: '“이 부분에서 자꾸 음정이 흔들려서 어렵네…”',
        askAction: '막히는 소절을 짚으며 호흡과 음정 맞추는 방법을 물어보고 다시 부른다',
        practiceAction: '어려운 소절을 느린 박자로 천천히 여러 번 반복해 부른다',
        retryWayAction: '호흡 위치와 반주 속도를 바꾸어 다른 순서로 다시 불러 본다',
        togetherAction: '박자 맞추기와 화음 넣기 역할을 나누어 함께 호흡을 맞추며 노래한다',
        restAction: '잠깐 따뜻한 물을 마시며 목을 쉬게 한 뒤, 부르던 노래를 다시 이어 부른다',
      },
      t01_q1_athlete: {
        workplace: '푸른 잔디 운동장이나 체육관',
        watchAction: '운동선수가 경기장에서 땀을 흘리며 훈련하고 움직이는 모습을 지켜본다',
        tryAction: '운동복을 입고 공이나 운동 기구로 직접 몸을 움직여 본다',
        struggleScene: '훈련 중 원하는 동작과 몸의 균형이 잘 맞지 않아 막힙니다',
        struggleAction: '숨을 고르며 제자리에 멈춰 서서 자세를 되짚어 본다',
        struggleDialogue: '“자세가 자꾸 흔들려서 생각대로 잘 안 되네…”',
        askAction: '어려운 동작을 보여 주며 바른 자세를 물어보고 다시 움직여 본다',
        practiceAction: '기본 동작을 무리하지 않고 천천히 여러 번 되풀이해 연습한다',
        retryWayAction: '발 위치와 동작 순서를 바꾸어 다른 자세로 다시 시도해 본다',
        togetherAction: '패스와 수비처럼 역할을 나누어 서로 호흡을 맞추며 함께 훈련한다',
        restAction: '잠깐 벤치에 앉아 물을 마시며 숨을 고른 뒤, 다시 운동장에서 연습을 이어 간다',
      },
      t01_q1_animal: {
        workplace: '동물들이 지내는 따뜻한 돌봄 공간',
        watchAction: '동물 돌봄 전문가가 동물의 상태를 살피고 먹이를 챙겨 주는 모습을 지켜본다',
        tryAction: '안내에 따라 동물에게 먹이를 주거나 조심스럽게 돌보는 활동을 해 본다',
        struggleScene: '동물 돌봄 활동 중 동물이 낯설어하며 다가오지 않아 막힙니다',
        struggleAction: '조심스럽게 거리를 두며 동물을 바라보고 고민한다',
        struggleDialogue: '“어떻게 해야 동물 친구가 편안해할까…”',
        askAction: '동물이 안심하는 돌봄 방법을 물어보고 배운 대로 다시 다가간다',
        practiceAction: '목소리를 낮추고 천천히 손짓하며 돌봄 동작을 여러 번 익힌다',
        retryWayAction: '다가가는 순서와 돌봄 도구를 바꾸어 차분히 다시 시도한다',
        togetherAction: '먹이 준비와 공간 정리 역할을 나누어 함께 동물 돌봄을 이어 간다',
        restAction: '잠깐 숨을 고르며 동물이 진정할 시간을 준 뒤, 조심스럽게 돌봄을 이어 간다',
      },
      t01_q1_florist: {
        workplace: '싱그러운 꽃과 리본이 놓인 꽃집 작업대',
        watchAction: '플로리스트가 꽃을 다듬고 꽃다발로 묶는 모습을 곁에서 지켜본다',
        tryAction: '꽃과 리본을 골라 작은 꽃다발을 직접 만들어 본다',
        struggleScene: '꽃다발 만들기 중 꽃 높이와 균형이 맞지 않아 막힙니다',
        struggleAction: '한쪽으로 기운 꽃다발을 작업대 위에서 내려다보며 손을 멈춘다',
        struggleDialogue: '“꽃 모양이 자꾸 한쪽으로 기울어져서 어렵네…”',
        askAction: '균형이 어긋난 부분을 보여 주며 꽃 잡는 방법을 물어보고 다시 꽂는다',
        practiceAction: '큰 꽃부터 작은 꽃까지 순서를 익히며 천천히 여러 번 만들어 본다',
        retryWayAction: '꽃을 꽂는 순서와 리본 묶는 방법을 바꾸어 꽃다발을 다시 만든다',
        togetherAction: '꽃 손질과 포장 역할을 나누어 함께 예쁜 꽃다발을 완성해 간다',
        restAction: '잠깐 물 한 모금을 마시며 손을 쉰 뒤, 테이블 위 꽃다발 작업을 이어 간다',
      },
      t01_q1_photographer: {
        workplace: '카메라와 풍경이 어우러진 야외나 촬영 스튜디오',
        watchAction: '사진작가가 카메라 뷰파인더를 보며 장면을 담는 모습을 지켜본다',
        tryAction: '카메라를 들고 구도를 잡으며 사진을 직접 찍어 본다',
        struggleScene: '사진 촬영 중 구도와 초점이 흐릿하게 나와 막힙니다',
        struggleAction: '카메라 화면을 확인하며 아쉬운 표정으로 잠시 멈춘다',
        struggleDialogue: '“찍고 싶은 장면이 또렷하게 안 담기네…”',
        askAction: '아쉬웠던 사진을 보여 주며 구도와 초점 맞추는 방법을 물어본다',
        practiceAction: '카메라를 두 손으로 안정감 있게 잡고 천천히 여러 번 찍어 본다',
        retryWayAction: '카메라 위치와 각도를 바꾸어 다른 구도로 다시 촬영해 본다',
        togetherAction: '소품 정돈과 촬영 역할을 나누어 함께 멋진 장면을 담아낸다',
        restAction: '잠깐 자리에 앉아 눈을 쉬게 한 뒤, 다시 카메라를 들고 촬영을 이어 간다',
      },
      t01_q1_mechanic: {
        workplace: '공구와 차량 점검 장비가 갖춰진 자동차 정비소',
        watchAction: '자동차 정비사가 보닛을 열고 공구로 차량을 점검하는 모습을 지켜본다',
        tryAction: '안전 안내에 따라 정비 도구를 살펴보고 간단한 점검 체험을 직접 해 본다',
        struggleScene: '정비 점검 체험 중 부품 위치와 공구 사용 순서가 헷갈려 막힙니다',
        struggleAction: '부품과 공구를 번갈아 바라보며 손을 멈추고 고민한다',
        struggleDialogue: '“이 부품은 어떤 순서로 확인해야 맞지…”',
        askAction: '헷갈리는 부품을 가리키며 공구 사용 방법을 물어보고 다시 점검한다',
        practiceAction: '안전 수칙에 따라 부품 확인 순서를 천천히 여러 번 따라 해 본다',
        retryWayAction: '점검 순서를 다시 정리하고 알맞은 다른 공구로 바꾸어 살펴본다',
        togetherAction: '공구 건네주기와 부품 점검 역할을 나누어 함께 작업을 이어 간다',
        restAction: '잠깐 장갑을 벗고 물을 마시며 쉰 뒤, 다시 작업대 앞에서 점검을 이어 간다',
      },
      t01_q1_office: {
        workplace: '컴퓨터와 서류가 정돈된 밝은 사무실',
        watchAction: '회사 사무 직원이 서류를 정리하고 컴퓨터로 업무를 처리하는 모습을 지켜본다',
        tryAction: '책상에 앉아 서류를 분류하고 컴퓨터 입력 작업을 직접 해 본다',
        struggleScene: '문서 정리와 표 작성 중 항목 순서가 꼬여 막힙니다',
        struggleAction: '모니터와 서류를 번갈아 보며 난감한 표정으로 멈춘다',
        struggleDialogue: '“어디서부터 다시 정리해야 할지 헷갈리네…”',
        askAction: '헷갈리는 문서 항목을 짚으며 정리 방법을 물어보고 차근히 다시 정리한다',
        practiceAction: '서류 한 묶음씩 천천히 확인하며 입력하는 동작을 여러 번 연습한다',
        retryWayAction: '분류 기준과 입력 순서를 바꾸어 처음부터 깔끔하게 다시 정리한다',
        togetherAction: '자료 확인과 문서 정리 역할을 나누어 함께 업무를 이어 간다',
        restAction: '잠깐 자리에서 일어나 숨을 고른 뒤, 다시 책상에 앉아 하던 정리를 이어 간다',
      },
      t01_q1_store: {
        workplace: '상품이 깔끔하게 진열된 밝은 매장',
        watchAction: '매장 직원이 물건을 진열하고 손님을 친절하게 안내하는 모습을 지켜본다',
        tryAction: '체험 활동에서 물건을 가지런히 정리하고 손님 응대를 직접 해 본다',
        struggleScene: '매장 진열과 안내 연습 중 물건 자리와 설명 순서가 헷갈려 막힙니다',
        struggleAction: '진열대와 상품 상자를 바라보며 머뭇거린다',
        struggleDialogue: '“물건을 어떤 순서로 놓아야 보기 편할까…”',
        askAction: '헷갈리는 진열 구역을 가리키며 정리 방법을 물어보고 다시 채운다',
        practiceAction: '물건 정돈과 밝은 인사 연습을 서두르지 않고 천천히 여러 번 한다',
        retryWayAction: '진열 순서를 크기별·종류별로 바꾸어 처음부터 다시 정돈해 본다',
        togetherAction: '물건 옮기기와 진열대 정리 역할을 나누어 함께 매장을 꾸며 간다',
        restAction: '잠깐 숨을 돌리고 물 한 잔을 마신 뒤, 이어서 매대 정리를 마저 끝낸다',
      },
      t01_q1_librarian: {
        workplace: '책장이 가지런히 놓인 조용하고 밝은 도서관',
        watchAction: '도서관 직원이 책을 분류해 서가에 꽂고 이용자를 돕는 모습을 지켜본다',
        tryAction: '북카트의 책을 정리하고 알맞은 책장에 직접 꽂아 본다',
        struggleScene: '책 분류와 서가 정리 중 책 번호 순서가 헷갈려 막힙니다',
        struggleAction: '책등 번호와 책장을 번갈아 보며 잠시 멈춰 선다',
        struggleDialogue: '“이 책은 어느 칸에 꽂아야 알맞을까…”',
        askAction: '헷갈리는 책 번호를 가리키며 분류 방법을 물어보고 알맞은 자리에 꽂는다',
        practiceAction: '분류 기호 읽기를 서두르지 않고 천천히 여러 번 확인하며 정리한다',
        retryWayAction: '책 분류 순서를 다시 정하고 분야별로 나누어 북카트를 다시 정리한다',
        togetherAction: '책 분류하기와 서가에 꽂기 역할을 나누어 함께 북카트를 정리한다',
        restAction: '잠깐 의자에 앉아 물 한 모금을 마신 뒤, 북카트 남은 책 정리를 이어 간다',
      },
    };

    const jobContext = DREAM_JOB_SCENE_CONTEXT[selectedJobOptionId] ?? {
      workplace: `${job}의 일터`,
      watchAction: `${attachParticle(job, '이/가')} 실제로 일하는 모습을 곁에서 지켜본다`,
      tryAction: `${job} 관련 활동에 직접 참여해 도구를 다루며 체험해 본다`,
      struggleScene: `${job} 관련 활동을 연습하던 중 어려운 부분에서 막힙니다`,
      struggleAction: `${job} 도구와 작업물을 바라보며 고민에 잠겨 손을 멈춘다`,
      struggleDialogue: '“어라, 이 부분이 생각처럼 잘 안 되네…”',
      askAction: `막혔던 ${job} 작업 부분을 가리키며 방법을 물어보고 다시 시도한다`,
      practiceAction: `${job}의 어려운 동작을 서두르지 않고 천천히 여러 번 연습한다`,
      retryWayAction: `${job}에 쓰는 도구와 작업 순서를 바꾸어 다른 방법으로 다시 해 본다`,
      togetherAction: `함께하는 사람과 역할을 나누어 ${job} 관련 작업을 이어 간다`,
      restAction: `잠깐 숨을 고르고 물을 마신 뒤, 멈췄던 ${job} 작업을 다시 이어 간다`,
    };

    if (isUnknownOrigin) {
      blueprints[1] = {
        sceneDescription: isUnsureJob
          ? `${heroSubject} 미래에 자신이 어떤 일을 하며 살아갈지 차분히 떠올려 봅니다.`
          : `${heroSubject} 마음속에 품어 온 ‘${job}’ 꿈을 조용히 떠올려 봅니다.`,
        characterAction: isUnsureJob
          ? '턱을 괴고 생각에 잠긴 표정으로 미래의 모습을 조용히 상상한다'
          : `책상 앞에 앉아 생각에 잠긴 채 ${job}의 모습을 조용히 떠올린다`,
        characterEmotion: '차분한 호기심과 설렘',
        background: '따뜻한 햇살이 드는 교실 또는 편안한 책상 앞',
        dialogue: isUnsureJob
          ? '“나에게 잘 어울리는 꿈은 무엇일까?”'
          : `“나는 왜인지 ${attachParticle(job, '이/가')} 계속 마음에 끌려!”`,
        narration: isUnsureJob
          ? `${heroNominative} 미래의 꿈을 차분히 그려 보기 시작했어요.`
          : `${heroNominative} 평소 마음에 담아 둔 ${job}의 꿈을 떠올렸어요.`,
      };
    } else if (isSeenOrigin) {
      blueprints[1] = {
        sceneDescription: isUnsureJob
          ? `${heroSubject} 일터에서 다른 사람이 자신의 일을 정성껏 해내는 모습을 한 걸음 떨어져 직접 지켜봅니다.`
          : `${heroSubject} ${jobContext.workplace}에서 다른 사람이 ‘${job}’ 일을 하는 모습을 직접 지켜봅니다.`,
        characterAction: isUnsureJob
          ? '다른 사람이 일하는 모습을 곁에서 조용히 바라보며 감탄한다'
          : jobContext.watchAction,
        characterEmotion: '놀라움과 동경',
        background: isUnsureJob ? '누군가 성실하게 일하고 있는 밝은 현장' : jobContext.workplace,
        dialogue: isUnsureJob
          ? '“직접 보니까 일하는 모습이 정말 멋지고 신기해!”'
          : `“와, 실제로 일하는 ${job} 모습을 보니 정말 멋지다!”`,
        narration: isUnsureJob
          ? '다른 사람이 일하는 모습을 직접 보며 나에게 맞는 꿈을 찾고 싶어졌어요.'
          : `다른 사람이 ${job} 일을 하는 모습을 직접 본 경험이 꿈의 시작이 되었어요.`,
      };
    } else if (isTriedOrigin) {
      blueprints[1] = {
        sceneDescription: isUnsureJob
          ? `${heroSubject} 직업을 알아보는 체험 활동에 직접 참여해 여러 가지 일을 몸소 해 봅니다.`
          : `${heroSubject} ${jobContext.workplace}의 체험 활동에서 ‘${job}’ 관련 일을 직접 참여해 해 봅니다.`,
        characterAction: isUnsureJob
          ? '체험 도구를 직접 손에 쥐고 움직이며 즐겁게 활동에 참여한다'
          : jobContext.tryAction,
        characterEmotion: '즐거움과 설렘',
        background: isUnsureJob
          ? '학생이 직접 체험해 볼 수 있는 밝은 직업체험 공간'
          : `${jobContext.workplace} 또는 직업체험 공간`,
        dialogue: isUnsureJob
          ? '“내가 직접 해 보니까 느낌이 새로워서 재미있어!”'
          : `“내가 직접 ${job} 일을 해 보니까 정말 재미있어!”`,
        narration: isUnsureJob
          ? '직접 참여해 해 본 경험 덕분에 나만의 꿈을 찾고 싶어졌어요.'
          : `${job} 일을 직접 해 본 소중한 경험이 꿈으로 이어졌어요.`,
      };
    } else if (isVideoOrigin) {
      blueprints[1] = {
        sceneDescription: isUnsureJob
          ? `${heroSubject} 화면 속 영상에서 여러 사람이 각자의 일을 멋지게 해내는 모습을 흥미롭게 바라봅니다.`
          : `${heroSubject} 화면 속 영상에서 ‘${job}’ 일을 하는 모습을 보며 눈을 반짝입니다.`,
        characterAction: isUnsureJob
          ? '편안하게 앉아 영상 화면 속 다양한 직업의 모습을 집중해서 본다'
          : `편안하게 앉아 ${job} 관련 영상이 나오는 화면을 집중해서 바라본다`,
        characterEmotion: '호기심과 설렘',
        background: '화면이 켜진 편안한 거실이나 책상 앞',
        dialogue: isUnsureJob
          ? '“세상에는 정말 멋지고 다양한 일이 많구나!”'
          : `“우와, 영상 속 ${job} 모습 정말 멋지다!”`,
        narration: isUnsureJob
          ? '영상으로 여러 직업을 보며 호기심이 생겼어요.'
          : `영상으로 ${attachParticle(job, '을/를')} 보며 관심이 커졌어요.`,
      };
    } else if (isBookOrigin) {
      blueprints[1] = {
        sceneDescription: isUnsureJob
          ? `${heroSubject} 여러 직업이 소개된 책을 펼쳐 읽으며 세상에 어떤 일이 있는지 살펴봅니다.`
          : `${heroSubject} 책 속에서 ‘${job}’에 대한 그림과 이야기를 읽으며 마음을 빼앗깁니다.`,
        characterAction: isUnsureJob
          ? '두 손으로 책을 펼치고 그림과 글을 호기심 어린 눈으로 읽는다'
          : `${job} 이야기가 담긴 책을 손에 들고 미소 지으며 읽는다`,
        characterEmotion: '호기심과 설렘',
        background: '책이 놓인 밝고 아늑한 책상 앞이나 도서관',
        dialogue: isUnsureJob
          ? '“책 속에 이렇게 재미있는 직업 이야기가 가득하네!”'
          : `“책에서 본 ${job}, 나도 꼭 해보고 싶어!”`,
        narration: isUnsureJob
          ? '책에서 만난 이야기 덕분에 미래를 상상하게 되었어요.'
          : `책에서 읽은 ${job} 이야기가 오래 마음에 남았어요.`,
      };
    } else if (isHeardOrigin) {
      blueprints[1] = {
        sceneDescription: isUnsureJob
          ? `${heroSubject} 다른 사람에게 여러 직업에 관한 생생한 이야기를 들으며 귀를 기울입니다.`
          : `${heroSubject} 다른 사람에게 ‘${job}’ 직업과 하는 일에 대한 이야기를 듣습니다.`,
        characterAction: isUnsureJob
          ? '상대방의 얼굴을 바라보고 고개를 끄덕이며 이야기를 듣는다'
          : `${job} 이야기를 들려주는 사람에게 귀를 기울이며 밝게 미소 짓는다`,
        characterEmotion: '호기심과 반가움',
        background: '서로 마주 앉아 편안하게 이야기를 나누는 실내 공간',
        dialogue: isUnsureJob
          ? '“그렇구나! 나도 어떤 일을 좋아할지 궁금해져요.”'
          : `“${job} 일에는 그런 보람이 있군요!”`,
        narration: isUnsureJob
          ? '다른 사람에게 들은 이야기가 새로운 관심으로 이어졌어요.'
          : `다른 사람에게 들은 이야기로 ${attachParticle(job, '을/를')} 알게 되었어요.`,
      };
    } else {
      blueprints[1] = {
        sceneDescription: isUnsureJob
          ? `${heroSubject} ${attachParticle(origin, '을/를')} 떠올리며 세상에 어떤 다양한 직업이 있는지 궁금해합니다.`
          : `${heroSubject} ${attachParticle(origin, '을/를')} 통해 ‘${job}’이라는 멋진 직업을 처음 알게 됩니다.`,
        characterAction: '궁금한 표정으로 미래의 직업 모습을 바라본다',
        characterEmotion: '호기심과 설렘',
        background: '따뜻한 햇살이 드는 교실 또는 편안한 책상 앞',
        dialogue: isUnsureJob ? '“나에게 어울리는 꿈은 무엇일까?”' : `“우와, ${job} 정말 멋지다!”`,
        narration: `${origin || '작은 계기'}에서 시작된 호기심이 싹트기 시작했어요.`,
      };
    }
    const reasonQuestion = q(2);
    const reasonAnswer = a(2);
    const selectedReasonIds = reasonAnswer?.selectedOptionIds ?? [];
    const hasUnsureReason = selectedReasonIds.includes('t01_q3_unsure');
    const concreteReasonIds = selectedReasonIds.filter(
      (id) => id !== 't01_q3_unsure' && id !== '__custom__'
    );
    const concreteReasonLabels: string[] = [];
    for (const id of concreteReasonIds) {
      const found = reasonQuestion?.options.find((o) => o.optionId === id);
      if (found) {
        concreteReasonLabels.push(found.storyValue || found.label);
      }
    }
    if (reasonAnswer?.customText?.trim()) {
      concreteReasonLabels.push(reasonAnswer.customText.trim());
    }
    const concreteReason = joinUniqueKorean(concreteReasonLabels);
    const hasConcreteReason = Boolean(concreteReason);

    const buildJobReasonAction = () => {
      if (!hasConcreteReason) {
        return isUnsureJob
          ? '빈 꿈 노트를 펼쳐 두고 앞으로 어떤 일이 나와 맞을지 조용히 생각해 본다'
          : `꿈 노트를 펼쳐 두고 ${job}에 마음이 끌리는 까닭을 조용히 생각해 본다`;
      }
      if (isUnsureJob) {
        return `노트에 ‘${concreteReason}’ 기준을 적으며 나에게 어울리는 일을 찾아본다`;
      }
      if (concreteReasonIds.length === 1) {
        switch (concreteReasonIds[0]) {
          case 't01_q3_fun':
            return `즐겁게 몰입해 ${job} 일을 하는 자신의 모습을 떠올리며 환하게 웃는다`;
          case 't01_q3_good':
            return `자신의 장점을 살려 ${job} 일을 능숙하게 해내는 모습을 노트에 그려 본다`;
          case 't01_q3_cool':
            return `멋지게 ${job} 일을 해내는 모습을 머릿속에 생생하게 떠올린다`;
          case 't01_q3_help':
            return `${job} 일을 통해 다른 사람에게 도움을 주고 기쁨을 나누는 장면을 떠올린다`;
          case 't01_q3_money':
            return `성실하게 ${job} 일을 하며 스스로 돈을 벌어 자립하는 모습을 떠올린다`;
        }
      }
      return `${job} 일에서 느끼는 ${attachParticle(concreteReason, '을/를')} 노트에 적으며 생생하게 떠올린다`;
    };

    if (!hasConcreteReason) {
      blueprints[2] = {
        sceneDescription: isUnsureJob
          ? `${heroSubject} 아직 직업도 구체적인 이유도 정하지 않았지만, 자신에게 어울리는 미래를 천천히 탐색합니다.`
          : `${heroNominative} 꿈꾸는 직업은 ‘${job}’이지만, 왜 그 일을 하고 싶은지 구체적인 이유는 아직 천천히 생각해 보는 중입니다.`,
        characterAction: buildJobReasonAction(),
        characterEmotion: '차분한 기대와 열린 마음',
        background: '꿈 노트가 펼쳐진 아늑한 방',
        dialogue: isUnsureJob
          ? '“아직 잘 모르겠지만 천천히 하나씩 알아보면 돼!”'
          : `“아직 이유는 잘 모르겠지만 ${job} 일을 더 알아보고 싶어!”`,
        narration: isUnsureJob
          ? '아직 뚜렷한 이유를 정하지 않은 채 나에게 어울리는 기준을 찾아보기로 했어요.'
          : `구체적인 이유는 아직 정하지 않았지만 ${job} 꿈을 천천히 살펴보고 있어요.`,
      };
    } else {
      blueprints[2] = {
        sceneDescription: isUnsureJob
          ? `${heroSubject} 아직 한 가지 직업을 정하지는 않았지만, ${attachParticle(concreteReason, '을/를')} 소중한 기준으로 삼아 꿈을 탐색합니다.`
          : `${heroNominative} 꿈꾸는 직업은 ‘${job}’입니다. ${attachParticle(concreteReason, '을/를')} 떠올리며 눈을 반짝입니다.`,
        characterAction: buildJobReasonAction(),
        characterEmotion: '기대와 반짝이는 마음',
        background: '꿈 노트가 펼쳐진 아늑한 방',
        dialogue: isUnsureJob ? '“천천히 하나씩 알아보면 돼!”' : `“나는 멋진 ${attachParticle(job, '이/가')} 되고 싶어!”`,
        narration: isUnsureJob
          ? hasUnsureReason
            ? `${attachParticle(concreteReason, '을/를')} 떠올리며 나에게 어울리는 일을 더 알아가기로 했어요.`
            : '지금부터 나에게 어울리는 일을 차근차근 찾아보기로 했어요.'
          : hasUnsureReason
          ? `${concreteReason}에 더해 더 깊은 이유도 천천히 찾아보기로 했어요.`
          : `${concreteReason} 때문에 더욱 해보고 싶은 꿈이에요.`,
      };
    }
    const q4MethodId = a(3)?.selectedOptionIds[0] ?? '';
    const q5SelectedIds = a(4)?.selectedOptionIds ?? [];
    const hasMyselfSupporter = q5SelectedIds.includes('t01_q5_myself');
    const externalSupporters = q5SelectedIds.filter((id) => id !== 't01_q5_myself');
    const supporterQuestion = q(4);
    const externalSupporterNames = externalSupporters
      .map((id) => supporterQuestion?.options.find((o) => o.optionId === id)?.label ?? '')
      .filter(Boolean);
    const hasExternalSupporter = externalSupporterNames.length > 0;
    const externalGroupLabel =
      externalSupporterNames.length >= 2
        ? `${attachParticle(externalSupporterNames[0], '와/과')} ${externalSupporterNames.slice(1).join(', ')}`
        : externalSupporterNames[0] ?? '';
    const externalSubject = attachParticle(externalGroupLabel, '이/가');
    const externalPartnerWithParticle =
      externalSupporterNames.length >= 2
        ? attachParticle(externalSupporterNames.join(', '), '와/과')
        : attachParticle(externalGroupLabel, '와/과');

    blueprints[3] = {
      sceneDescription: isUnsureJob
        ? `${heroSubject} 여러 활동을 직접 해 보던 중 어려운 부분에서 잠시 막힙니다.`
        : `${heroSubject} ${jobContext.workplace}에서 ${jobContext.struggleScene}.`,
      characterAction: isUnsureJob
        ? '활동 노트를 내려다보며 풀리지 않는 부분을 짚고 고민한다'
        : jobContext.struggleAction,
      characterEmotion: '고민과 막막함',
      background: isUnsureJob ? '실습실 또는 체험 책상 앞' : jobContext.workplace,
      dialogue: isUnsureJob ? '“음, 생각처럼 이 부분이 잘 안 풀리네…”' : jobContext.struggleDialogue,
      narration: isUnsureJob
        ? '처음 해 보는 일이라 중간에 어려운 순간이 찾아왔어요.'
        : `${job} 일을 연습하던 중 예상보다 어려운 벽을 만났어요.`,
    };

    if (q4MethodId === 't01_q4_ask') {
      if (hasExternalSupporter && hasMyselfSupporter) {
        blueprints[4] = {
          sceneDescription: isUnsureJob
            ? `${externalSubject} 곁에서 따뜻하게 응원해 주자, ${heroSubject} “한 번 더 해 보자!”라고 스스로 마음을 다잡고 ${externalGroupLabel}에게 막힌 부분의 방법을 물어본 뒤 다시 해 봅니다.`
            : `${externalSubject} 곁에서 응원해 주자, ${heroSubject} “한 번 더 해 보자!”라고 스스로 용기를 내어 ${externalGroupLabel}에게 막힌 부분을 물어본 뒤 ${job} 일을 다시 이어 갑니다.`,
          characterAction: isUnsureJob
            ? `${externalGroupLabel}의 격려 속에서 스스로 마음을 다잡고 어려운 부분을 짚어 물어보며 다시 시도한다`
            : `${externalGroupLabel}의 격려를 받고 스스로 힘을 내어 ${jobContext.askAction}`,
          characterEmotion: '배움의 기쁨과 스스로 다진 용기',
          background: isUnsureJob ? '실습실 또는 질문할 수 있는 교실' : jobContext.workplace,
          dialogue: '“알려 주셔서 감사해요! 나도 한 번 더 해 볼게요!”',
          narration: `${externalGroupLabel}의 응원에 힘입어 스스로 마음을 다잡고 물어보며 다시 해냈어요.`,
        };
      } else if (hasExternalSupporter) {
        blueprints[4] = {
          sceneDescription: isUnsureJob
            ? `${externalSubject} 곁에서 따뜻하게 응원해 주는 가운데, ${heroSubject} 막힌 부분을 가리키며 ${externalGroupLabel}에게 방법을 물어보고 설명을 들으며 다시 해 봅니다.`
            : `${externalSubject} 곁에서 응원해 주는 가운데, ${heroSubject} 막힌 부분을 가리키며 ${externalGroupLabel}에게 방법을 물어본 뒤 ${job} 일을 다시 이어 갑니다.`,
          characterAction: isUnsureJob
            ? `${externalGroupLabel}의 격려를 받으며 어려운 부분을 짚어 물어보고 고개를 끄덕이며 다시 시도한다`
            : `${externalGroupLabel}에게 질문해 방법을 듣고 응원을 받으며 ${jobContext.askAction}`,
          characterEmotion: '배움의 기쁨과 든든함',
          background: isUnsureJob ? '실습실 또는 질문할 수 있는 교실' : jobContext.workplace,
          dialogue: '“여기는 어떻게 해야 하나요? 응원해 주셔서 감사해요!”',
          narration: `${externalGroupLabel}의 따뜻한 응원과 도움 덕분에 막혔던 일을 다시 풀어냈어요.`,
        };
      } else {
        blueprints[4] = {
          sceneDescription: isUnsureJob
            ? `현재 학생 모습의 ${heroSubject} 스스로 “한 번 더 해 보자!”라고 용기를 내어, 막힌 부분의 안내 자료와 방법을 확인해 익힌 뒤 다시 해 봅니다.`
            : `현재 학생 모습의 ${heroSubject} 스스로 “한 번 더 해 보자!”라고 용기를 내어, 막힌 부분의 방법을 안내에 따라 물어보고 익힌 뒤 ${job} 일을 다시 이어 갑니다.`,
          characterAction: isUnsureJob
            ? '스스로 주먹을 살짝 쥐고 마음을 다잡은 뒤 막힌 부분의 방법을 확인해 익히며 다시 시도한다'
            : `스스로 주먹을 살짝 쥐고 마음을 다잡은 뒤 ${jobContext.askAction}`,
          characterEmotion: '스스로 다진 용기와 배움의 기쁨',
          background: isUnsureJob ? '실습실 또는 안내 자료가 놓인 책상 앞' : jobContext.workplace,
          dialogue: '“모르는 건 찾아서 물어보며 한 번 더 해 보자!”',
          narration: '스스로 용기를 내어 방법을 배우고 다시 해내며 한 걸음 성장했어요.',
        };
      }
    } else if (q4MethodId === 't01_q4_practice') {
      if (hasExternalSupporter && hasMyselfSupporter) {
        blueprints[4] = {
          sceneDescription: isUnsureJob
            ? `${externalSubject} 옆에서 따뜻하게 격려해 주자, ${heroSubject} 스스로 “한 번 더 해 보자!”라고 마음을 다잡고 서두르지 않고 천천히 여러 번 연습합니다.`
            : `${externalSubject} 옆에서 따뜻하게 격려해 주자, ${heroSubject} 스스로 “한 번 더 해 보자!”라고 마음을 다잡고 서두르지 않고 천천히 여러 번 연습하며 ${job} 일을 이어 갑니다.`,
          characterAction: isUnsureJob
            ? `${externalGroupLabel}의 격려를 받고 스스로 힘을 내어 어려웠던 동작을 천천히 되풀이하며 연습한다`
            : `${externalGroupLabel}의 격려를 받은 뒤 스스로 마음을 다잡고 ${jobContext.practiceAction}`,
          characterEmotion: '든든한 용기와 차분한 집중',
          background: isUnsureJob ? '조용하고 집중하기 좋은 연습 공간' : jobContext.workplace,
          dialogue: '“응원해 줘서 고마워요! 마음 다잡고 천천히 다시 연습할게요!”',
          narration: `${externalGroupLabel}의 격려를 받은 뒤 스스로 마음을 다잡고 천천히 연습해 이겨냈어요.`,
        };
      } else if (hasExternalSupporter) {
        blueprints[4] = {
          sceneDescription: isUnsureJob
            ? `${externalSubject} 옆에서 따뜻하게 격려해 주는 가운데, ${heroSubject} 서두르지 않고 어려운 부분을 천천히 여러 번 연습하며 감을 잡아 갑니다.`
            : `${externalSubject} 옆에서 따뜻하게 격려해 주는 가운데, ${heroSubject} 어려운 부분을 서두르지 않고 천천히 여러 번 연습하며 ${job} 일을 이어 갑니다.`,
          characterAction: isUnsureJob
            ? `${externalGroupLabel}의 응원을 받으며 어려웠던 동작을 차분히 되풀이해 연습한다`
            : `${externalGroupLabel}의 응원을 받으며 ${jobContext.practiceAction}`,
          characterEmotion: '따뜻한 격려 속 차분한 끈기',
          background: isUnsureJob ? '조용하고 집중하기 좋은 연습 공간' : jobContext.workplace,
          dialogue: '“응원해 줘서 고마워! 천천히 여러 번 연습해 볼게!”',
          narration: `${externalGroupLabel}의 따뜻한 응원 속에서 천천히 연습하며 어려움을 이겨냈어요.`,
        };
      } else {
        blueprints[4] = {
          sceneDescription: isUnsureJob
            ? `현재 학생 모습의 ${heroSubject} 스스로 “한 번 더 해 보자!”라고 마음을 다잡고, 서두르지 않고 어려운 부분을 천천히 여러 번 연습합니다.`
            : `현재 학생 모습의 ${heroSubject} 스스로 “한 번 더 해 보자!”라고 힘을 내며, 서두르지 않고 천천히 여러 번 연습해 ${job} 일을 이어 갑니다.`,
          characterAction: isUnsureJob
            ? '스스로 주먹을 살짝 쥐며 마음을 다잡고 어려웠던 동작을 천천히 되풀이한다'
            : `스스로 주먹을 살짝 쥐고 마음을 다잡은 뒤 ${jobContext.practiceAction}`,
          characterEmotion: '스스로를 믿는 차분한 끈기',
          background: isUnsureJob ? '조용하고 집중하기 좋은 연습 공간' : jobContext.workplace,
          dialogue: '“괜찮아, 스스로를 믿고 한 번 더 천천히 연습해 보자!”',
          narration: '스스로를 응원하며 천천히 여러 번 연습해 어려움을 이겨냈어요.',
        };
      }
    } else if (q4MethodId === 't01_q4_retry_way') {
      if (hasExternalSupporter && hasMyselfSupporter) {
        blueprints[4] = {
          sceneDescription: isUnsureJob
            ? `${externalSubject} 곁에서 따뜻하게 응원해 주자, ${heroSubject} 스스로 “한 번 더 해 보자!”라고 마음을 다잡고 도구나 순서를 바꾸어 다른 방법으로 다시 해 봅니다.`
            : `${externalSubject} 곁에서 따뜻하게 응원해 주자, ${heroSubject} 스스로 “한 번 더 해 보자!”라고 마음을 다잡고 도구나 순서를 바꾸는 다른 방법으로 ${job} 일을 다시 시도합니다.`,
          characterAction: isUnsureJob
            ? `${externalGroupLabel}의 격려 속에서 스스로 용기를 내어 다른 도구와 순서로 다시 해 본다`
            : `${externalGroupLabel}의 격려를 받은 뒤 스스로 마음을 다잡고 ${jobContext.retryWayAction}`,
          characterEmotion: '반짝이는 깨달음과 스스로 다진 의욕',
          background: isUnsureJob ? '다양한 도구가 놓인 작업 공간' : jobContext.workplace,
          dialogue: '“응원 덕분에 힘이 나요! 방법을 바꿔서 한 번 더 해 볼게요!”',
          narration: `${externalGroupLabel}의 격려를 받고 스스로 마음을 다잡아 다른 방법으로 다시 해냈어요.`,
        };
      } else if (hasExternalSupporter) {
        blueprints[4] = {
          sceneDescription: isUnsureJob
            ? `${externalSubject} 옆에서 따뜻하게 응원하는 가운데, ${heroSubject} 생각대로 안 되는 부분에서 도구나 순서를 바꾸어 다른 방법으로 다시 해 봅니다.`
            : `${externalSubject} 옆에서 따뜻하게 응원하는 가운데, ${heroSubject} 도구나 순서를 바꾸는 다른 방법으로 ${job} 일을 새롭게 다시 시도합니다.`,
          characterAction: isUnsureJob
            ? `${externalGroupLabel}의 응원을 받으며 다른 도구와 순서로 바꾸어 다시 해 본다`
            : `${externalGroupLabel}의 응원을 받으며 ${jobContext.retryWayAction}`,
          characterEmotion: '따뜻한 응원 속 반짝이는 의욕',
          background: isUnsureJob ? '다양한 도구가 놓인 작업 공간' : jobContext.workplace,
          dialogue: '“응원해 줘서 고마워! 다른 방법으로 해 보니까 잘 되네!”',
          narration: `${externalGroupLabel}의 응원에 힘입어 방법을 바꾸어 다시 해냈어요.`,
        };
      } else {
        blueprints[4] = {
          sceneDescription: isUnsureJob
            ? `현재 학생 모습의 ${heroSubject} 스스로 “한 번 더 해 보자!”라고 힘을 내며, 도구나 순서를 바꾸어 다른 방법으로 다시 해 봅니다.`
            : `현재 학생 모습의 ${heroSubject} 스스로 “한 번 더 해 보자!”라고 마음을 다잡고, 도구나 순서를 바꾸는 다른 방법으로 ${job} 일을 새롭게 다시 시도합니다.`,
          characterAction: isUnsureJob
            ? '스스로 용기를 내며 기존 도구를 내려놓고 다른 도구와 순서로 다시 해 본다'
            : `스스로 주먹을 살짝 쥐고 마음을 다잡은 뒤 ${jobContext.retryWayAction}`,
          characterEmotion: '스스로 찾은 깨달음과 의욕',
          background: isUnsureJob ? '다양한 도구가 놓인 작업 공간' : jobContext.workplace,
          dialogue: '“포기하지 말자! 방법을 바꿔서 한 번 더 해 보자!”',
          narration: '스스로를 응원하며 방법을 바꾸어 다시 시도해 막혔던 일을 풀어냈어요.',
        };
      }
    } else if (q4MethodId === 't01_q4_together') {
      if (hasExternalSupporter && hasMyselfSupporter) {
        blueprints[4] = {
          sceneDescription: isUnsureJob
            ? `${externalSubject} 격려하며 ${externalPartnerWithParticle} 역할을 나누어 함께 하자, ${heroSubject} 스스로도 “한 번 더 해 보자!”라고 마음을 다잡고 작업을 이어 갑니다.`
            : `${externalSubject} 격려하며 ${externalPartnerWithParticle} 역할을 나누어 호흡을 맞추자, ${heroSubject} 스스로도 “한 번 더 해 보자!”라고 힘을 내며 ${job} 일을 이어 갑니다.`,
          characterAction: isUnsureJob
            ? `스스로 마음을 다잡고 ${externalPartnerWithParticle} 마주 보고 역할을 나누어 작업을 완성한다`
            : `스스로 마음을 다잡고 ${externalPartnerWithParticle} 함께 ${jobContext.togetherAction}`,
          characterEmotion: '함께하는 즐거움과 스스로 다진 힘',
          background: isUnsureJob ? '여럿이 어울려 작업하는 밝은 공간' : jobContext.workplace,
          dialogue: '“함께 응원하고 도와주니 힘이 나요! 저도 한 번 더 힘내서 해 볼게요!”',
          narration: `${externalGroupLabel}의 응원과 협력 속에서 스스로 마음을 다잡고 어려움을 넘겼어요.`,
        };
      } else if (hasExternalSupporter) {
        blueprints[4] = {
          sceneDescription: isUnsureJob
            ? `${externalSubject} 따뜻하게 응원하며 ${externalPartnerWithParticle} 역할을 나누어 혼자 하기 어려운 일을 함께 해 나갑니다.`
            : `${externalSubject} 곁에서 응원하며 ${externalPartnerWithParticle} 역할을 나누어 호흡을 맞추며 ${job} 일을 함께 이어 갑니다.`,
          characterAction: isUnsureJob
            ? `${externalPartnerWithParticle} 마주 보고 응원하며 역할을 나누어 함께 작업을 완성한다`
            : `${externalPartnerWithParticle} 함께 ${jobContext.togetherAction}`,
          characterEmotion: '함께하는 즐거움과 든든함',
          background: isUnsureJob ? '여럿이 어울려 작업하는 밝은 공간' : jobContext.workplace,
          dialogue: '“함께 응원하고 역할을 나누니까 훨씬 잘돼!”',
          narration: `${externalPartnerWithParticle} 힘을 합쳐 응원하고 역할을 나눈 덕분에 어려움을 넘겼어요.`,
        };
      } else {
        blueprints[4] = {
          sceneDescription: isUnsureJob
            ? `현재 학생 모습의 ${heroSubject} 스스로 “한 번 더 해 보자!”라고 마음을 다잡고, 혼자 버거운 일은 함께 활동하는 동료와 역할을 나누어 해 나갑니다.`
            : `현재 학생 모습의 ${heroSubject} 스스로 “한 번 더 해 보자!”라고 마음을 다잡고, 혼자 하기 어려운 ${job} 일은 현장 동료와 역할을 나누어 이어 갑니다.`,
          characterAction: isUnsureJob
            ? '스스로 주먹을 살짝 쥐고 마음을 다잡은 뒤 함께 일하는 사람과 역할을 나누어 작업을 완성한다'
            : `스스로 주먹을 살짝 쥐고 마음을 다잡은 뒤 ${jobContext.togetherAction}`,
          characterEmotion: '스스로 다진 용기와 협력의 보람',
          background: isUnsureJob ? '여럿이 어울려 작업하는 밝은 공간' : jobContext.workplace,
          dialogue: '“스스로 힘을 내고 역할을 나누어 한 번 더 해 보자!”',
          narration: '스스로를 응원하며 역할을 나누어 멋지게 어려움을 넘겼어요.',
        };
      }
    } else if (q4MethodId === 't01_q4_rest') {
      if (hasExternalSupporter && hasMyselfSupporter) {
        blueprints[4] = {
          sceneDescription: isUnsureJob
            ? `${externalSubject} 옆에서 따뜻하게 격려해 주는 가운데, ${heroSubject} 잠깐 쉬며 숨을 고른 뒤 “한 번 더 해 보자!”라고 스스로 마음을 다잡고 아까 하던 일을 다시 이어 갑니다.`
            : `${externalSubject} 옆에서 따뜻하게 격려해 주는 가운데, ${heroSubject} 잠시 쉬면서 물을 마시고 숨을 고른 뒤 “한 번 더 해 보자!”라고 스스로 다짐하며 멈췄던 ${job} 일을 다시 이어 갑니다.`,
          characterAction: isUnsureJob
            ? `${externalGroupLabel}의 격려 속에서 잠깐 물을 마시며 쉰 뒤 스스로 마음을 다잡고 아까 하던 일을 다시 손에 쥔다`
            : `${externalGroupLabel}의 격려를 받은 뒤 스스로 마음을 다잡고 ${jobContext.restAction}`,
          characterEmotion: '여유와 스스로 되찾은 활력',
          background: isUnsureJob ? '잠시 숨을 돌릴 수 있는 작업 공간' : jobContext.workplace,
          dialogue: '“잠깐 쉬고 응원받았으니 이제 스스로 다시 시작해 볼게요!”',
          narration: `${externalGroupLabel}의 격려를 받고 스스로 마음을 다잡아 하던 일을 끝까지 이어 갔어요.`,
        };
      } else if (hasExternalSupporter) {
        blueprints[4] = {
          sceneDescription: isUnsureJob
            ? `${externalSubject} 옆에서 따뜻하게 격려해 주는 가운데, ${heroSubject} 지친 마음을 달래기 위해 잠깐 쉬며 숨을 고른 뒤 아까 하던 일을 다시 이어 갑니다.`
            : `${externalSubject} 옆에서 따뜻하게 격려해 주는 가운데, ${heroSubject} 잠시 쉬면서 물을 마시고 숨을 고른 뒤 멈췄던 ${job} 일을 다시 이어 갑니다.`,
          characterAction: isUnsureJob
            ? `${externalGroupLabel}의 응원을 받으며 잠깐 자리에 멈춰 물 한 잔을 마신 뒤 아까 하던 일을 다시 손에 쥔다`
            : `${externalGroupLabel}의 응원을 받으며 ${jobContext.restAction}`,
          characterEmotion: '든든한 응원 속 되찾은 활력',
          background: isUnsureJob ? '잠시 숨을 돌릴 수 있는 작업 공간' : jobContext.workplace,
          dialogue: '“잠깐 쉬고 응원받으니까 힘이 나! 아까 하던 일 다시 이어 하자!”',
          narration: `${externalGroupLabel}의 응원 속에서 잠깐 쉰 뒤 하던 일을 끝까지 이어 갔어요.`,
        };
      } else {
        blueprints[4] = {
          sceneDescription: isUnsureJob
            ? `현재 학생 모습의 ${heroSubject} 잠깐 쉬며 숨을 고른 뒤, 스스로 “한 번 더 해 보자!”라고 힘을 내어 아까 하던 일을 다시 이어 갑니다.`
            : `현재 학생 모습의 ${heroSubject} 잠시 쉬면서 물을 마시고 숨을 고른 뒤, 스스로 “한 번 더 해 보자!”라고 다짐하며 멈췄던 ${job} 일을 다시 이어 갑니다.`,
          characterAction: isUnsureJob
            ? '잠깐 물 한 잔을 마시며 쉰 뒤 스스로 주먹을 살짝 쥐고 아까 하던 일을 다시 손에 쥔다'
            : `잠깐 숨을 고른 뒤 스스로 마음을 다잡고 ${jobContext.restAction}`,
          characterEmotion: '여유와 스스로 되찾은 활력',
          background: isUnsureJob ? '잠시 숨을 돌릴 수 있는 작업 공간' : jobContext.workplace,
          dialogue: '“잠깐 쉬었으니 괜찮아! 나 자신을 믿고 한 번 더 해 보자!”',
          narration: '잠깐 쉬고 스스로를 응원하며 하던 일을 다시 이어 갔어요.',
        };
      }
    } else {
      const supporterDesc =
        hasExternalSupporter && hasMyselfSupporter
          ? `${externalSubject} 응원하는 가운데 스스로도 “한 번 더 해 보자!”라고 힘을 내며`
          : hasExternalSupporter
          ? `${externalSubject} 따뜻하게 응원하는 가운데`
          : '현재 학생 모습 그대로 스스로 “한 번 더 해 보자!”라고 힘을 내며';
      blueprints[4] = {
        sceneDescription: `${supporterDesc} ${heroSubject} ${attachParticle(effort || '도전', '을/를')} 이어가며 조금씩 성장합니다.`,
        characterAction: hasMyselfSupporter && !hasExternalSupporter
          ? '스스로 주먹을 살짝 쥐고 밝게 웃으며 다시 힘을 내어 연습을 이어 간다'
          : '응원을 받으며 밝게 웃고 다시 힘을 내어 연습을 이어 간다',
        characterEmotion: '든든함과 용기',
        background: isUnsureJob ? '서로 격려하는 따뜻한 공간' : jobContext.workplace,
        dialogue: '“한 번 더 힘내서 끝까지 해 보자!”',
        narration: `${supporter || '나 자신'}의 응원이 큰 힘이 되었어요.`,
      };
    }
    blueprints[5] = {
      sceneDescription: isUnsureJob
        ? `시간이 지나 30대 초반의 어른이 된 ${heroSubject} 여러 활동을 경험하며 자신에게 가장 잘 맞는 미래의 일을 찾아 당당히 서 있습니다.`
        : `시간이 흘러 30대 초반의 어른이 된 ${heroSubject} 드디어 ‘${job}’ 꿈을 이루어 ${jobContext.workplace}에서 멋지고 자연스럽게 일하고 있습니다.`,
      characterAction: isUnsureJob
        ? '자신 있는 자세로 앞으로 나아가며 기뻐한다'
        : `${job}에 어울리는 복장과 도구를 갖추고 자신의 일을 능숙하고 즐겁게 해낸다`,
      characterEmotion: '자신감과 뿌듯함',
      background: isUnsureJob ? '밝은 빛이 비치는 미래의 거리' : `${jobContext.workplace}`,
      dialogue: isUnsureJob
        ? '“나만의 길을 드디어 찾았어!”'
        : `“드디어 내가 원하던 ${attachParticle(job, '이/가')} 되었어!”`,
      narration: isUnsureJob
        ? '꾸준한 탐색 끝에 나만의 꿈을 만나게 되었어요.'
        : `시간이 흘러 30대 초반의 어른이 된 ${heroSubject} 멋진 ${attachParticle(job, '으로/로')} 성장했어요.`,
    };
    const rawFutureMessage =
      (rawLabels(5)[0] || '').trim() || '최선을 다해 줘서 고마워.';
    const futureHero = hero === '나' ? '미래의 나' : `미래의 ${hero}`;
    const presentHero = hero === '나' ? '지금의 나' : `지금의 ${hero}`;
    const futureHeroSubject = attachParticle(futureHero, '이/가');
    const futureHeroTopic = attachParticle(futureHero, '은/는');
    blueprints[6] = {
      sceneDescription: `${jobContext.workplace}의 따뜻한 빛 속에서 30대 초반의 어른이 된 ‘${futureHero}’와 학생 시절의 ‘${presentHero}’가 마주 보고 서 있습니다. 두 사람은 얼굴형과 눈매, 머리 모양, 안경 착용 여부까지 같은 인물의 두 시점임을 한눈에 알아볼 수 있게 이어지며, ${futureHeroSubject} ${presentHero}에게 “${rawFutureMessage}”라고 따뜻하게 말을 건넵니다.`,
      characterAction: `30대 초반의 ${futureHeroTopic} ${job} 일터의 차림으로 ${presentHero}와 같은 얼굴 특징·머리 모양·안경 설정을 이은 채 따뜻하게 미소 지으며 말을 건네고, 학생 시절의 ${presentHero}는 기쁘게 마주 본다`,
      characterEmotion: '따뜻한 감동과 희망',
      background: `${jobContext.workplace} 창가로 따뜻한 햇살이 드는 공간`,
      dialogue: `“${rawFutureMessage}”`,
      narration: `${futureHeroSubject} ${presentHero}에게 건네준 따뜻한 응원이 앞으로의 미래를 환하게 밝혀 주어요.`,
    };
  } else if (topicId === 'topic_favorite_activity') {
    const activity = joined(0) || '좋아하는 활동';
    const place = joined(1) || '편안한 장소';
    const reason = joined(2);
    const goal = joined(3);
    const companion = joined(4);
    const isAlone = hasOpt(a(4), 't02_q5_alone');
    const feeling = stripTrailingPeriod(joinedRaw(5) || '행복해요');

    blueprints[1] = {
      sceneDescription: `${place}에서 ${heroNominative} 가장 좋아하는 ‘${activity}’ 시간을 즐겁게 보내고 있습니다.`,
      characterAction: `${place}에서 ${attachParticle(activity, '을/를')} 즐겁게 한다`,
      characterEmotion: '즐거움과 편안함',
      background: place,
      dialogue: `“역시 ${activity} 시간은 정말 즐거워!”`,
      narration: `${place}에서 좋아하는 일을 하는 하루예요.`,
    };
    blueprints[2] = {
      sceneDescription: `${heroSubject} ${reason} 이 활동을 무척 좋아합니다.`,
      characterAction: '미소를 지으며 활동에 푹 빠져 있다',
      characterEmotion: '기쁨과 몰입',
      background: `${place}의 따뜻한 풍경`,
      dialogue: '“마음이 정말 편안하고 신나!”',
      narration: `${reason} 더욱 소중한 시간이에요.`,
    };
    blueprints[3] = {
      sceneDescription: `${heroSubject} 앞으로 ‘${goal}’라는 새로운 기대를 마음속에 품습니다.`,
      characterAction: '반짝이는 눈으로 다음 목표를 떠올린다',
      characterEmotion: '설렘과 기대',
      background: `${place}에서 하늘이나 창밖을 바라보는 모습`,
      dialogue: '“앞으로 더 멋진 일도 해보고 싶어!”',
      narration: '좋아하는 일로 이루고 싶은 꿈이 생겼어요.',
    };
    blueprints[4] = {
      sceneDescription: `${companion} 함께 어울리며 ${heroSubject} ‘${goal}’를 향해 즐겁게 도전해 봅니다.`,
      characterAction: isAlone
        ? '혼자서 차분히 집중하며 새로운 방법을 시도한다'
        : '함께하는 사람과 웃으며 즐겁게 연습한다',
      characterEmotion: '열정과 즐거움',
      background: isAlone ? `조용하고 아늑한 ${place}` : `활기차고 따뜻한 ${place}`,
      dialogue: isAlone ? '“혼자서도 차근차근 잘할 수 있어!”' : '“같이 하니까 훨씬 더 신난다!”',
      narration: `${companion} 즐거운 도전을 시작했어요.`,
    };
    blueprints[5] = {
      sceneDescription: `미래의 어느 날에도 ${heroSubject} ${companion} ‘${activity}’을(를) 즐기며 ‘${goal}’를 이어갑니다.`,
      characterAction: `능숙하고 행복한 모습으로 ${attachParticle(activity, '을/를')} 즐긴다`,
      characterEmotion: '성취감과 만족',
      background: `시간이 흐른 뒤의 포근한 ${place}`,
      dialogue: '“계속 즐기니까 정말 멋지게 해냈어!”',
      narration: '좋아하는 일이 삶의 빛나는 기쁨이 되었어요.',
    };
    blueprints[6] = {
      sceneDescription: `자신이 좋아하는 일을 마음껏 즐기는 ${heroSubject} ‘${feeling}’ 감정을 느끼며 환히 웃습니다.`,
      characterAction: '만족스러운 표정으로 기분 좋게 웃는다',
      characterEmotion: feeling,
      background: '밝고 따뜻한 빛이 감도는 공간',
      dialogue: '“내가 좋아하는 일이 있어 참 좋아!”',
      narration: '나만의 즐거운 행복이 매일 이어집니다.',
    };
  } else if (topicId === 'topic_digital_time') {
    const activity = joined(0);
    const device = joined(1);
    const problem = stripTrailingPeriod(joined(2));
    const habit = stripTrailingPeriod(joined(3));
    const alternative = joined(4);
    const feeling = stripTrailingPeriod(joinedRaw(5) || '행복해요');

    blueprints[1] = {
      sceneDescription: `${heroNominative} ${attachParticle(device, '으로/로')} 재미있는 ${attachParticle(activity, '을/를')} 시작하며 즐거워합니다.`,
      characterAction: `편안한 자세로 ${device} 화면을 보며 ${attachParticle(activity, '을/를')} 한다`,
      characterEmotion: '재미와 신남',
      background: '밝은 거실 소파 또는 책상',
      dialogue: `“와, ${activity} 정말 재미있다!”`,
      narration: `${attachParticle(device, '으로/로')} 즐거운 시간을 보내고 있어요.`,
    };
    blueprints[2] = {
      sceneDescription: `${activity}에 푹 빠져 있다 보니 어느새 시간이 훌쩍 지나 버렸습니다.`,
      characterAction: `시계를 보지 못하고 계속 ${device} 화면만 보고 있다`,
      characterEmotion: '몰입과 약간의 피로',
      background: '시간이 흘러 조금 어두워진 방 안과 시계',
      dialogue: '“어라, 벌써 시간이 이렇게 됐나?”',
      narration: '즐겁다 보니 사용 시간이 훌쩍 지나갔어요.',
    };
    blueprints[3] = {
      sceneDescription: `오래 사용한 탓에 ${problem}는 불편함을 느낍니다.`,
      characterAction: '눈을 비비거나 목을 만지며 불편해한다',
      characterEmotion: '피곤함과 걱정',
      background: '책상 앞, 시계가 보이는 방',
      dialogue: '“조금 오래 했더니 몸이 힘들어…”',
      narration: `계속 사용하면 ${problem}는 걸 알았어요.`,
    };
    blueprints[4] = {
      sceneDescription: `${heroSubject} 건강한 디지털 생활을 위해 ${habit}.`,
      characterAction: `${attachParticle(device, '을/를')} 내려놓고 타이머나 약속을 확인한다`,
      characterEmotion: '다짐과 침착함',
      background: '정리된 책상 위 타이머와 내려놓은 기기',
      dialogue: '“이제 정해진 시간이 됐으니 여기서 멈출래!”',
      narration: '스스로 약속한 디지털 사용 규칙을 실천했어요.',
    };
    blueprints[5] = {
      sceneDescription: `${attachParticle(device, '을/를')} 내려놓은 ${heroSubject} ${attachParticle(alternative, '을/를')} 하며 활기찬 시간을 보냅니다.`,
      characterAction: `${attachParticle(alternative, '을/를')} 즐겁게 실천한다`,
      characterEmotion: '상쾌함과 활력',
      background: '기기를 내려놓고 즐기는 밝은 활동 공간',
      dialogue: '“몸을 움직이고 쉬니까 훨씬 개운해!”',
      narration: `디지털 기기 대신 ${attachParticle(alternative, '을/를')} 즐겼어요.`,
    };
    blueprints[6] = {
      sceneDescription: `좋은 사용 습관을 지킨 ${heroSubject} ‘${feeling}’ 마음으로 밝게 미소 짓습니다.`,
      characterAction: '기지개를 켜며 환하게 웃는다',
      characterEmotion: feeling,
      background: '햇살이 비치는 건강한 일상 공간',
      dialogue: '“약속을 지킨 내가 정말 자랑스러워!”',
      narration: '스스로 시간을 지키는 멋진 디지털 습관이 생겼어요.',
    };
  } else if (topicId === 'topic_smartphone_situation') {
    const situation = joined(0);
    const activity = joined(1);
    const problem = stripTrailingPeriod(joined(2));
    const action = stripTrailingPeriod(joined(3));
    const benefit = stripTrailingPeriod(joined(4));
    const feeling = stripTrailingPeriod(joinedRaw(5) || '마음이 편안해요');

    blueprints[1] = {
      sceneDescription: `${situation}, ${heroNominative} 스마트폰으로 ${attachParticle(activity, '을/를')} 보고 있습니다.`,
      characterAction: `${situation} 손에 스마트폰을 들고 화면을 본다`,
      characterEmotion: '일상적이고 무심한 상태',
      background: `${situation}에 어울리는 일상 배경`,
      dialogue: `“잠깐만 ${activity} 확인해야지.”`,
      narration: `${situation} 스마트폰을 보기 시작했어요.`,
    };
    blueprints[2] = {
      sceneDescription: `${situation}인데도 ${heroSubject} 계속 스마트폰 화면에만 집중하고 있습니다.`,
      characterAction: '주변을 살피지 못하고 고개를 숙여 화면만 본다',
      characterEmotion: '화면에만 쏠린 집중',
      background: `${situation}의 주변 환경`,
      dialogue: '“어, 조금만 더 보고 싶은데…”',
      narration: '스마트폰을 보느라 주변을 놓치고 있었어요.',
    };
    blueprints[3] = {
      sceneDescription: `이 상황에서 계속 스마트폰을 사용하면 ${problem}는 위험과 불편을 떠올립니다.`,
      characterAction: '깜짝 놀라며 멈춰 서서 상황을 살핀다',
      characterEmotion: '조심스러움과 알아차림',
      background: `${situation}에서 주의를 기울이는 모습`,
      dialogue: '“앗, 이러면 안 되겠다!”',
      narration: `계속 사용하면 ${problem}는 걸 떠올렸어요.`,
    };
    blueprints[4] = {
      sceneDescription: `${heroSubject} 상황에 맞게 ${action}.`,
      characterAction: '스마트폰을 가방이나 테이블에 내려놓고 올바르게 행동한다',
      characterEmotion: '차분함과 책임감',
      background: `${situation}의 정돈된 배경`,
      dialogue: '“지금은 스마트폰을 잠시 넣어 둘게!”',
      narration: '상황에 알맞은 멋진 행동을 선택했어요.',
    };
    blueprints[5] = {
      sceneDescription: `올바르게 행동한 덕분에 ${benefit}.`,
      characterAction: '주변이나 사람·활동에 온전히 집중하며 밝게 지낸다',
      characterEmotion: '안심과 즐거움',
      background: `${situation}의 평화롭고 안전한 모습`,
      dialogue: '“이렇게 하니까 훨씬 편하고 안전해!”',
      narration: `${benefit}는 좋은 변화가 생겼어요.`,
    };
    blueprints[6] = {
      sceneDescription: `좋은 습관을 지킨 ${heroSubject} ‘${feeling}’ 기분으로 하루를 이어갑니다.`,
      characterAction: '미소를 지으며 엄지를 세우거나 편안히 걷는다',
      characterEmotion: feeling,
      background: '따뜻한 햇살 아래 일상 공간',
      dialogue: '“앞으로도 때와 장소에 맞게 잘 사용할래!”',
      narration: '안전하고 바른 스마트폰 사용 습관이 완성되었어요.',
    };
  } else if (topicId === 'topic_kind_words') {
    const space = joined(0);
    const event = stripTrailingPeriod(joined(1));
    const friendFeeling = stripTrailingPeriod(joinedRaw(2));
    const kindWords = joined(3);
    const reaction = stripTrailingPeriod(joined(4));
    const myFeeling = stripTrailingPeriod(joinedRaw(5) || '마음이 따뜻해요');

    blueprints[1] = {
      sceneDescription: `${heroNominative} ${space}에서 친구와 반갑게 대화를 나누고 있습니다.`,
      characterAction: '스마트폰이나 태블릿을 보며 친구의 이야기를 읽는다',
      characterEmotion: '반가움과 관심',
      background: `${space} 화면이 보이는 밝은 책상`,
      dialogue: '“친구들이 무슨 이야기를 올렸을까?”',
      narration: `${space}에서 친구와 소통하는 시간이에요.`,
    };
    blueprints[2] = {
      sceneDescription: `대화 중에 ‘${event}’ 일이 일어났습니다.`,
      characterAction: '메시지 내용을 자세히 읽어 본다',
      characterEmotion: '진지한 관심',
      background: '메시지 창이 열린 화면 앞',
      dialogue: '“어? 친구에게 이런 일이 생겼구나.”',
      narration: `${event} 상황이 나타났어요.`,
    };
    blueprints[3] = {
      sceneDescription: `${heroSubject} 이야기 속 친구의 기분이 ‘${friendFeeling}’일 것 같다고 조심스럽게 헤아려 봅니다.`,
      characterAction: '턱을 괴고 친구의 마음을 따뜻하게 생각해 본다',
      characterEmotion: '공감과 배려',
      background: '따뜻한 파스텔 톤의 생각 공간',
      dialogue: '“지금 친구 마음이 어떨지 생각해 봐야지.”',
      narration: '상대방의 마음을 단정하지 않고 다정히 헤아려 보았어요.',
    };
    blueprints[4] = {
      sceneDescription: `${heroSubject} 친구에게 ${kindWords}라고 따뜻하고 바른 말을 정성껏 보냅니다.`,
      characterAction: '미소 지으며 다정한 답글이나 메시지를 입력한다',
      characterEmotion: '다정함과 응원',
      background: '따뜻한 말풍선이 피어나는 화면 앞',
      dialogue: kindWords,
      narration: '친구의 마음에 힘이 되는 따뜻한 말을 건넸어요.',
    };
    blueprints[5] = {
      sceneDescription: `따뜻한 말을 받은 친구는 이야기 속에서 ${reaction}며 환하게 웃을 것 같습니다.`,
      characterAction: '서로 기분 좋게 답장을 주고받는다',
      characterEmotion: '고마움과 기쁨',
      background: '밝고 화기애애한 소통 공간',
      dialogue: '“따뜻한 말 덕분에 정말 힘이 나!”',
      narration: '다정한 말 한마디가 친구에게 큰 응원이 되었어요.',
    };
    blueprints[6] = {
      sceneDescription: `서로 존중하며 말을 나눈 ${heroSubject} ‘${myFeeling}’ 마음을 느낍니다.`,
      characterAction: '기기를 내려놓고 포근하게 미소 짓는다',
      characterEmotion: myFeeling,
      background: '따뜻한 빛이 감도는 방',
      dialogue: '“따뜻한 말로 대화하니 내 마음도 포근해!”',
      narration: '서로를 배려하는 디지털 소통이 모두를 웃게 해요.',
    };
  } else if (topicId === 'topic_digital_manners') {
    const situation = joined(0);
    const problem = stripTrailingPeriod(joined(1));
    const manner = stripTrailingPeriod(joined(2));
    const benefit = stripTrailingPeriod(joined(3));
    const feeling = stripTrailingPeriod(joinedRaw(4) || '마음이 편안해요');
    const isChatShare = hasOpt(a(0), 't06_q1_chatshare');

    blueprints[1] = {
      sceneDescription: `디지털 생활 중 ${heroSubject} ‘${situation}’ 순간을 맞이합니다.`,
      characterAction: '스마트폰을 들고 화면을 바라본다',
      characterEmotion: '일상적인 호기심',
      background: '밝은 방 안 책상 앞',
      dialogue: '“음, 이걸 보내거나 올려도 될까?”',
      narration: `${situation} 상황이 되었어요.`,
    };
    blueprints[2] = {
      sceneDescription: `${heroSubject} 바로 행동하지 않고 ‘${situation}’ 어떻게 해야 예절에 맞을지 잠시 멈춰 고민합니다.`,
      characterAction: '전송 버튼을 누르기 전에 손을 멈추고 생각한다',
      characterEmotion: '신중함',
      background: '메시지 입력 창 앞, 잠시 멈춘 손',
      dialogue: '“잠깐! 먼저 한 번 더 생각해 보자.”',
      narration: '행동하기 전에 상대방을 먼저 떠올려 보았어요.',
    };
    blueprints[3] = {
      sceneDescription: `만약 예절을 지키지 않으면 ${problem}는 점을 차분히 생각합니다.`,
      characterAction: '상대방의 입장을 떠올리며 고개를 끄덕인다',
      characterEmotion: '이해와 배려',
      background: '조용하고 차분한 방',
      dialogue: '“상대방이 불편하지 않도록 조심해야겠어.”',
      narration: `예절을 지키지 않았을 때 생길 문제를 미리 알았어요.`,
    };
    blueprints[4] = {
      sceneDescription: isChatShare
        ? `${heroSubject} ${manner}. (단, 괴롭힘이나 위험한 메시지라면 도움을 받기 위해 믿을 수 있는 어른에게 알릴 수 있습니다.)`
        : `${heroSubject} 배려를 담아 ${manner}.`,
      characterAction: '친구의 허락을 구하거나 정해진 예절대로 차분히 행동한다',
      characterEmotion: '존중과 바른 태도',
      background: '정돈된 디지털 소통 화면 앞',
      dialogue: '“먼저 물어보고 약속을 지키는 게 맞지!”',
      narration: '상대방을 존중하는 디지털 예절을 실천했어요.',
    };
    blueprints[5] = {
      sceneDescription: `디지털 예절을 지킨 덕분에 ${benefit}.`,
      characterAction: '기분 좋게 화면을 보며 안심한다',
      characterEmotion: '신뢰와 편안함',
      background: '따뜻하고 평화로운 공간',
      dialogue: '“서로 배려하니까 정말 편하고 좋다!”',
      narration: '배려 있는 행동이 좋은 변화를 만들었어요.',
    };
    blueprints[6] = {
      sceneDescription: `디지털 예절을 지킨 ${heroSubject} ‘${feeling}’ 마음으로 앞으로도 약속을 지키기로 다짐합니다.`,
      characterAction: '밝게 웃으며 손을 흔들거나 고개를 끄덕인다',
      characterEmotion: feeling,
      background: '햇살이 비치는 기분 좋은 창가',
      dialogue: '“앞으로도 서로를 존중하는 멋진 친구가 될래!”',
      narration: '디지털 공간에서도 서로의 마음을 지켜 주어요.',
    };
  } else if (topicId === 'topic_clean_body') {
    const habit = joined(0);
    const when = joined(1);
    const problem = stripTrailingPeriod(joined(2));
    const action = stripTrailingPeriod(joined(3));
    const benefit = stripTrailingPeriod(joined(4));
    const feeling = stripTrailingPeriod(joinedRaw(5) || '기분이 상쾌해요');
    const isShower = hasOpt(a(0), 't07_q1_shower');

    blueprints[1] = {
      sceneDescription: `${when}, ${heroSubject} 오늘 챙겨야 할 ‘${habit}’ 습관을 떠올립니다.`,
      characterAction: `${when} 상황에 맞게 집이나 학교에서 준비한다`,
      characterEmotion: '차분함',
      background: '깔끔한 집 거실 또는 학교 복도',
      dialogue: `“아, 지금은 ${habit} 할 시간이야!”`,
      narration: `${when}, 내 몸을 돌볼 시간이 되었어요.`,
    };
    blueprints[2] = {
      sceneDescription: `${heroSubject} ${when} 맞추어 세면대나 준비 공간 앞으로 이동합니다.`,
      characterAction: isShower
        ? '깨끗한 수건과 갈아입을 옷을 미리 챙긴다'
        : `${habit}에 필요한 비누·칫솔 등 도구를 살핀다`,
      characterEmotion: '성실함',
      background: '깨끗하고 정돈된 세면대 또는 준비 공간',
      dialogue: '“차근차근 순서대로 해볼까?”',
      narration: '몸을 깨끗하게 관리하기 위해 준비했어요.',
    };
    blueprints[3] = {
      sceneDescription: `깨끗하게 관리하지 않으면 ${problem}는 점을 생각하며 건강의 소중함을 느낍니다.`,
      characterAction: '잠시 생각하며 고개를 끄덕인다',
      characterEmotion: '건강을 생각하는 마음',
      background: '밝고 깔끔한 공간',
      dialogue: '“건강을 지키려면 깨끗이 씻고 관리해야 해!”',
      narration: `관리하지 않았을 때 생기는 문제를 떠올렸어요.`,
    };
    blueprints[4] = {
      sceneDescription: isShower
        ? `${heroSubject} 수건과 깨끗한 옷을 준비한 뒤 씻고 나와 머리를 말리며 단정히 정돈합니다.`
        : `${heroSubject} ${action}.`,
      characterAction: isShower
        ? '깨끗한 옷을 입고 수건으로 머리를 말리며 단정하게 정돈한다'
        : action,
      characterEmotion: '집중과 상쾌함',
      background: isShower ? '단정하게 옷을 입고 거울 앞에 선 밝은 방' : '거품이나 물이 반짝이는 깔끔한 세면대',
      dialogue: '“구석구석 빠뜨리지 않고 꼼꼼하게!”',
      narration: '올바른 방법으로 내 몸을 깨끗하게 관리했어요.',
    };
    blueprints[5] = {
      sceneDescription: `몸을 깨끗하게 관리한 덕분에 ${benefit}.`,
      characterAction: '깨끗해진 모습을 보며 개운하게 웃는다',
      characterEmotion: '만족과 상쾌함',
      background: '반짝이고 상쾌한 느낌의 공간',
      dialogue: '“와, 정말 깨끗하고 상쾌해졌어!”',
      narration: '건강하고 단정한 변화가 바로 느껴졌어요.',
    };
    blueprints[6] = {
      sceneDescription: `소중한 몸을 잘 돌본 ${heroSubject} ‘${feeling}’ 기분으로 활짝 웃습니다.`,
      characterAction: '자신감 있는 표정으로 밝게 미소 짓는다',
      characterEmotion: feeling,
      background: '산뜻한 바람이 부는 밝은 일상 공간',
      dialogue: '“스스로 내 몸을 돌보니까 정말 좋아!”',
      narration: '소중한 나를 아끼는 건강한 생활 습관이 자리 잡았어요.',
    };
  } else if (topicId === 'topic_self_care') {
    const task = joined(0);
    const when = joined(1);
    const problem = stripTrailingPeriod(joined(2));
    const action = stripTrailingPeriod(joined(3));
    const benefit = stripTrailingPeriod(joined(4));
    const feeling = stripTrailingPeriod(joinedRaw(5) || '뿌듯해요');

    blueprints[1] = {
      sceneDescription: `${when}, ${heroNominative} 자신의 하루 일과와 주변을 차분히 살핍니다.`,
      characterAction: `${when} 시계나 달력, 가방 등을 바라본다`,
      characterEmotion: '차분함',
      background: '정돈된 방 또는 교실',
      dialogue: '“지금 내가 챙겨야 할 일이 무엇일까?”',
      narration: `${when}, 하루를 돌아보는 시간이에요.`,
    };
    blueprints[2] = {
      sceneDescription: `${heroSubject} ${when} 꼭 해야 할 일이 ‘${task}’임을 기억해 냅니다.`,
      characterAction: '할 일을 떠올리며 준비 자세를 갖춘다',
      characterEmotion: '책임감',
      background: '달력과 준비물이 놓인 책상',
      dialogue: `“맞아, 지금은 ${task} 시간이지!”`,
      narration: '내가 스스로 해야 할 일을 정확히 떠올렸어요.',
    };
    blueprints[3] = {
      sceneDescription: `해야 할 일을 챙기지 않으면 ${problem}는 점을 생각해 봅니다.`,
      characterAction: '고개를 끄덕이며 놓치지 말아야겠다고 생각한다',
      characterEmotion: '신중함',
      background: '조용한 방 안',
      dialogue: '“잊어버리지 않도록 미리 챙겨야겠어.”',
      narration: '미리 준비하지 않으면 생기는 불편을 떠올렸어요.',
    };
    blueprints[4] = {
      sceneDescription: `${heroSubject} 스스로 차근차근(어려울 때는 도움도 받아) ${action}.`,
      characterAction: action,
      characterEmotion: '집중과 성실함',
      background: '차근차근 정돈해 나가는 공간',
      dialogue: '“하나씩 확인하면서 차분히 해보자!”',
      narration: '내 일을 스스로 챙기는 멋진 행동을 실천했어요.',
    };
    blueprints[5] = {
      sceneDescription: `내 일을 잘 챙긴 덕분에 ${benefit}.`,
      characterAction: '깔끔하게 정리되거나 준비된 모습을 보며 기뻐한다',
      characterEmotion: '안심과 성취감',
      background: '깨끗하고 정돈된 밝은 공간',
      dialogue: '“다 챙기고 나니 마음이 한결 가벼워!”',
      narration: '스스로 챙긴 덕분에 하루가 훨씬 편해졌어요.',
    };
    blueprints[6] = {
      sceneDescription: `스스로 해낸 ${heroSubject} ‘${feeling}’ 마음으로 자신감 있게 웃습니다.`,
      characterAction: '두 주먹을 살짝 쥐며 기분 좋게 웃는다',
      characterEmotion: feeling,
      background: '햇살이 환하게 들어오는 창가',
      dialogue: '“내 일은 스스로 잘 해낼 수 있어!”',
      narration: '나를 믿고 한 걸음 더 자란 멋진 하루예요.',
    };
  } else if (topicId === 'topic_considerate_manners') {
    const mannerType = joined(0);
    const situation = joined(1);
    const problem = stripTrailingPeriod(joined(2));
    const action = stripTrailingPeriod(joined(3));
    const benefit = stripTrailingPeriod(joined(4));
    const feeling = stripTrailingPeriod(joinedRaw(5) || '마음이 따뜻해요');

    blueprints[1] = {
      sceneDescription: `일상생활 중 ${situation}, ${heroNominative} ‘${mannerType}’ 상황을 맞이합니다.`,
      characterAction: `${situation} 편안하게 서 있거나 앉아 있다`,
      characterEmotion: '평온함',
      background: `${situation}에 어울리는 공간`,
      dialogue: '“여기는 많은 사람이 함께 어울리는 곳이야.”',
      narration: `${situation} 상황이 시작되었어요.`,
    };
    blueprints[2] = {
      sceneDescription: `${heroSubject} 지금이 서로 배려하며 예절을 지켜야 하는 순간임을 알아차립니다.`,
      characterAction: '주변 사람과 상황을 차분히 살핀다',
      characterEmotion: '배려하는 마음',
      background: `${situation}의 주변 풍경`,
      dialogue: '“이럴 때는 어떻게 행동하면 좋을까?”',
      narration: '서로를 존중하는 예절이 필요한 순간이에요.',
    };
    blueprints[3] = {
      sceneDescription: `행동하기 전에 예절을 지키지 않으면 ${problem}는 점을 먼저 생각해 봅니다.`,
      characterAction: '잠시 멈추어 상대방의 입장을 생각해 본다',
      characterEmotion: '배려와 이해',
      background: '차분하게 생각하는 모습',
      dialogue: '“서로 불편하지 않도록 조심해야겠어.”',
      narration: '먼저 생각한 덕분에 실수하기 전에 배려를 떠올렸어요.',
    };
    blueprints[4] = {
      sceneDescription: `${heroSubject} 각자에게 편안하고 자연스러운 방식으로 ${action}.`,
      characterAction: action,
      characterEmotion: '존중과 친절',
      background: `${situation}의 질서 있고 따뜻한 모습`,
      dialogue: stripTrailingPeriod(joinedRaw(3).split(',')[0] || '함께 예절을 지켜요!'),
      narration: '마음을 담아 올바른 생활 예절을 실천했어요.',
    };
    blueprints[5] = {
      sceneDescription: `서로를 배려한 덕분에 ${benefit}.`,
      characterAction: '주변 사람들도 편안하게 웃으며 활동한다',
      characterEmotion: '화목함과 편안함',
      background: `평화롭고 기분 좋은 ${situation} 공간`,
      dialogue: '“서로 배려하니까 모두가 편안하고 좋아!”',
      narration: '작은 배려가 모두의 하루를 따뜻하게 바꾸었어요.',
    };
    blueprints[6] = {
      sceneDescription: `배려를 실천한 ${heroSubject} ‘${feeling}’ 감정을 느끼며 기분 좋게 하루를 보냅니다.`,
      characterAction: '온화한 미소를 지으며 편안하게 서 있다',
      characterEmotion: feeling,
      background: '따뜻한 빛이 감도는 일상 공간',
      dialogue: '“함께 지키는 예절이 있어 참 든든해!”',
      narration: '서로를 존중하며 함께 어울리는 기쁨을 배웠어요.',
    };
  } else if (topicId === 'topic_precious_body_mind') {
    const situation = joined(0);
    const event = stripTrailingPeriod(joined(1));
    const emotion = stripTrailingPeriod(joinedRaw(2));
    const action = stripTrailingPeriod(joined(3));
    const helper = joined(4);
    const endingFeeling = stripTrailingPeriod(joinedRaw(5) || '마음이 편안해요');
    const stillUncomfortable = hasOpt(a(5), 't10_q6_still_uncomf');

    blueprints[1] = {
      sceneDescription: `일상생활을 하던 중 ${heroSubject} ‘${situation}’ 상황을 만납니다.`,
      characterAction: '평소처럼 시간을 보내다 예상치 못한 상황을 마주한다',
      characterEmotion: '놀람과 주의',
      background: '학교 교실이나 일상적인 활동 공간',
      dialogue: '“어? 지금 이런 상황이 생겼네.”',
      narration: `${situation} 순간이 찾아왔어요.`,
    };
    blueprints[2] = {
      sceneDescription: `구체적으로 ${heroSubject} ‘${event}’ 일을 겪게 됩니다.`,
      characterAction: '잠시 멈추어 눈앞의 상황을 살핀다',
      characterEmotion: '당황스러움 또는 진지함',
      background: '상황이 일어난 일상 공간(특정 외모나 행동을 과장하지 않는 자연스러운 표현)',
      dialogue: '“나는 지금 이 상황이 편하지 않아.”',
      narration: `${event} 상황이 일어났어요.`,
    };
    blueprints[3] = {
      sceneDescription: `${heroSubject} 지금 느끼는 ‘${emotion}’ 감정이 나의 솔직하고 소중한 마음임을 알아차립니다.`,
      characterAction: '가슴에 손을 얹고 자신의 마음을 차분히 들여다본다',
      characterEmotion: emotion,
      background: '마음의 소리에 귀 기울이는 조용한 분위기',
      dialogue: '“내 마음은 지금 이런 기분이구나. 내 감정은 소중해.”',
      narration: '어떤 감정이든 틀리지 않으며, 있는 그대로 존중받아야 해요.',
    };
    blueprints[4] = {
      sceneDescription: `자신의 몸과 마음을 소중히 지키기 위해 ${heroSubject} ${action}.`,
      characterAction: '차분하지만 분명한 자세로 자신의 의사를 표현하거나 안전하게 자리를 옮긴다',
      characterEmotion: '용기와 자기 존중',
      background: '당당하게 서 있는 모습',
      dialogue: '“내 몸과 마음은 내가 지킬 권리가 있어!”',
      narration: '싫다고 말하거나 스스로를 보호하는 용기를 냈어요.',
    };
    blueprints[5] = {
      sceneDescription: `${heroSubject} 혼자 해결하기 어렵거나 알릴 필요가 있을 때 ${helper}에게 이야기하며 마음을 나눕니다.`,
      characterAction: `${helper} 곁에서 차분히 이야기를 나누거나 스스로 마음을 다독인다`,
      characterEmotion: '안정감과 신뢰',
      background: '믿을 수 있는 사람과 함께 있는 안전한 공간',
      dialogue: '“이런 일이 있었는데 이야기할 수 있어서 다행이야.”',
      narration: '도움이 필요할 때 이야기하는 것은 용기 있고 멋진 선택이에요.',
    };
    blueprints[6] = {
      sceneDescription: stillUncomfortable
        ? `자신을 지켜낸 ${heroSubject} 아직 마음이 조금 불편하기도 하지만, 스스로를 소중히 대처한 자신의 용기를 인정합니다.`
        : `나의 몸과 마음을 소중하게 지킨 ${heroSubject} ‘${endingFeeling}’ 감정을 느끼며 당당히 섭니다.`,
      characterAction: stillUncomfortable
        ? '깊게 숨을 쉬며 자신을 토닥이고 믿을 수 있는 어른 곁에서 안정을 찾는다'
        : '어깨를 펴고 편안하고 당당하게 미소 짓는다',
      characterEmotion: endingFeeling,
      background: '안전하고 보호받는 따뜻한 공간',
      dialogue: stillUncomfortable
        ? '“아직 마음은 조금 무겁지만, 나를 지킨 건 정말 잘한 일이야.”'
        : '“나는 언제나 소중한 사람이에요!”',
      narration: stillUncomfortable
        ? '불편한 감정이 남아도 괜찮아요. 천천히 마음을 돌보며 회복할 수 있어요.'
        : '나를 소중하게 여기는 마음이 한층 단단해졌어요.',
    };
  } else if (topicId === 'topic_safety_response') {
    const situation = joined(0);
    const event = stripTrailingPeriod(joined(1));
    const caution = stripTrailingPeriod(joined(2));
    const action = stripTrailingPeriod(joined(3));
    const helper = joined(4);
    const endingFeeling = stripTrailingPeriod(joinedRaw(5) || '안심이 돼요');
    const stillWorried = hasOpt(a(5), 't11_q6_worry');
    const isThreat = hasOpt(a(0), 't11_q1_threat');

    blueprints[1] = {
      sceneDescription: `일상생활을 하던 중 ${heroSubject} ‘${situation}’ 상황을 맞이합니다.`,
      characterAction: '평범한 일상 공간에서 주변이나 스마트폰을 살핀다',
      characterEmotion: '주의 깊음',
      background: '집, 길거리, 버스 정류장 등 일상 공간(지나치게 어둡거나 무섭지 않게 표현)',
      dialogue: '“어? 평소와 조금 다른 상황이야.”',
      narration: `${situation} 상황이 시작되었어요.`,
    };
    blueprints[2] = {
      sceneDescription: `‘${event}’ 일이 일어나 주의가 필요합니다.`,
      characterAction: '상대방이나 메시지를 보고 거리를 두며 멈춰 선다',
      characterEmotion: '경계와 침착함',
      background: '거리를 두고 안전하게 상황을 살피는 모습',
      dialogue: '“잠깐, 이건 위험할 수도 있어!”',
      narration: `${event} 상황이 생겼어요.`,
    };
    blueprints[3] = {
      sceneDescription: `${heroSubject} 이 상황에서 ${caution}는 위험 신호를 정확히 알아차립니다.`,
      characterAction: '안전 수칙을 떠올리며 섣불리 따라가거나 누르지 않는다',
      characterEmotion: '판단력과 주의',
      background: '멈추어 생각하는 밝은 화면 구도',
      dialogue: '“절대 함부로 믿거나 따라가면 안 돼!”',
      narration: '무엇을 조심해야 하는지 바로 알아차렸어요.',
    };
    blueprints[4] = {
      sceneDescription: isThreat
        ? `즉각적인 위험에서 벗어나기 위해 ${heroSubject} 상대방과 맞서지 않고 곧바로 ${action}.`
        : `안전을 지키기 위해 ${heroSubject} ${action}.`,
      characterAction: isThreat
        ? '맞서 싸우지 않고 즉시 밝고 사람이 많은 안전한 곳으로 이동한다'
        : action,
      characterEmotion: '침착함과 용기',
      background: '사람들이 있고 밝고 안전한 장소',
      dialogue: '“지금 바로 안전한 곳으로 가야 해!”',
      narration: '위험을 피하고 안전을 지키는 행동을 바로 실천했어요.',
    };
    blueprints[5] = {
      sceneDescription: `안전한 곳으로 이동한 ${heroSubject} ${helper}에게 상황을 알리고 즉시 도움을 요청합니다.`,
      characterAction: `${helper}에게 다가가거나 전화(필요 시 112)로 도움을 요청한다`,
      characterEmotion: '용기와 안도감',
      background: '믿을 수 있는 어른이나 직원·경찰이 함께 있는 안전한 곳',
      dialogue: '“저 지금 도움이 필요해요!”',
      narration: '혼자 감당하지 않고 도움을 요청한 것은 아주 현명한 행동이에요.',
    };
    blueprints[6] = {
      sceneDescription: stillWorried
        ? `안전한 곳에 도착해 보호를 받고 있는 ${heroSubject} 아직 조금 걱정이 남지만, 침착하게 대처해 자신을 지켜냈습니다.`
        : `안전하게 대처한 ${heroSubject} ‘${endingFeeling}’ 마음으로 보호자 곁에서 안정을 되찾습니다.`,
      characterAction: stillWorried
        ? '안전을 확인하며 천천히 숨을 고른다'
        : '안전한 곳에서 든든한 어른과 함께 안심하며 미소 짓는다',
      characterEmotion: endingFeeling,
      background: '밝고 안전하게 보호받는 공간',
      dialogue: stillWorried
        ? '“아직 조금 놀랐지만 안전한 곳에 와서 다행이야.”'
        : '“안전하게 대처해서 나를 지킬 수 있었어!”',
      narration: '위험할 때는 피하고 도움을 요청하는 용기가 나를 지켜 줘요.',
    };
  } else {
    const title = topic?.title ?? theme?.title ?? '나의 이야기';
    for (let i = 1; i <= 6; i++) {
      const n = i as 1 | 2 | 3 | 4 | 5 | 6;
      blueprints[n] = {
        sceneDescription: `${heroSubject} 「${title}」 이야기를 이어갑니다.`,
        characterAction: '차분하게 행동한다',
        characterEmotion: '따뜻한 마음',
        background: '밝고 편안한 공간',
        dialogue: '“할 수 있어!”',
        narration: `${title} 장면 ${n}`,
      };
    }
  }

  return defs.map((def) => buildPanelFromBlueprint(def, questions, state.answers, blueprints[def.panelNumber]));
}
