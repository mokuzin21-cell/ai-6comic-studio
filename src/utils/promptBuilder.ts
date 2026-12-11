import {
  ART_STYLE_OPTIONS,
  COMIC_LAYOUT_OPTIONS,
} from '../data/designOptions';
import { getCharacterDisplayName } from '../data/storyTemplates';
import { getMainThemeById, getSubThemeById, getTopicById } from '../data/themes';
import { PracticeState } from '../types/comic';

function getTopicSpecificSafetyGuidelines(state: PracticeState): string[] {
  const topicId = state.selectedTopicId;
  const extra: string[] = [];

  if (topicId === 'topic_dream_job') {
    extra.push(
      '- 직업의 구체적인 도구나 작업 공간은 학생이 선택한 직업에 맞추어 현실적이고 존중감 있게 표현해 주세요.'
    );
    const q5Ids = state.answers['t01_q5']?.selectedOptionIds ?? [];
    if (q5Ids.length > 0) {
      const labelMap: Record<string, string> = {
        t01_q5_family: '가족',
        t01_q5_friend: '친구',
        t01_q5_teacher: '선생님',
        t01_q5_myself: '나 자신',
      };
      const chosenLabels = q5Ids.map((id) => labelMap[id]).filter(Boolean);
      if (chosenLabels.length > 0) {
        extra.push(
          `- 4컷 응원 인물 제한: 4컷에서는 학생이 고른 응원 대상(${chosenLabels.join(', ')})만 반영하고, 선택하지 않은 다른 인물(가족·친구·선생님 등)을 임의로 추가하지 마세요.`
        );
      }
      if (q5Ids.includes('t01_q5_myself')) {
        extra.push(
          '- ‘나 자신’ 응원 표현: ‘나 자신’은 미래의 어른 모습이나 별도의 분신 인물을 추가하지 말고, 현재의 학생 주인공이 스스로 힘을 내어 다시 도전하는 모습으로만 표현해 주세요.'
        );
      }
    }
    extra.push(
      '- 6컷 두 시점 연결: 6컷에서는 30대 초반의 ‘미래의 나’와 학생 시절의 ‘지금의 나’가 얼굴·머리 모양·안경 특징을 이어 같은 인물의 두 시점으로 분명히 알아볼 수 있게 그려 주세요.'
    );
    const includeSpeechBubble =
      state.design.textMode === 'speech_only' || state.design.textMode === 'both';
    if (includeSpeechBubble) {
      const q6Answer = state.answers['t01_q6'];
      const q6LabelMap: Record<string, string> = {
        t01_q6_line_best: '최선을 다해 줘서 고마워.',
        t01_q6_line_start: '시작해 줘서 고마워.',
        t01_q6_line_proud: '그때의 네가 참 자랑스러워.',
        t01_q6_line_dream: '우리, 그때 꿈꿨던 일을 하고 있어!',
        t01_q6_line_nevergiveup: '포기하지 않아 줘서 고마워.',
      };
      const selectedQ6Id = q6Answer?.selectedOptionIds[0] ?? '';
      const q6FromAnswer =
        selectedQ6Id === 't01_q6_line_custom'
          ? (q6Answer?.customText ?? '').trim()
          : q6LabelMap[selectedQ6Id] ?? '';
      const panel6DialogueRaw = state.panels
        .find((p) => p.panelNumber === 6)
        ?.dialogue?.replace(/^[“"]|[”"]$/g, '')
        .trim();
      const targetQuote = panel6DialogueRaw || q6FromAnswer;
      extra.push(
        `- 6컷 미래의 나 말풍선 지시: 6컷의 말풍선은 ‘지금의 나’가 아니라 30대 초반 어른 모습인 ‘미래의 나’의 말풍선으로 배치하고, 문장(${targetQuote ? `"${targetQuote}"` : '6컷 대사'})을 바꾸거나 줄이지 말고 원문 그대로 넣어 주세요.`
      );
    }
  }
  if (topicId === 'topic_clean_body') {
    extra.push(
      '- 씻거나 몸을 돌보는 장면은 수건, 머리 말리기, 깨끗한 옷 입기 등으로 표현하고 신체 노출 장면은 절대 그리지 마세요.'
    );
  }
  if (topicId === 'topic_considerate_manners') {
    extra.push(
      '- 억지 눈 맞춤, 불필요한 신체 접촉, 강요된 사과나 화해 장면은 넣지 말고 서로에게 편안한 배려 행동으로 그려 주세요.'
    );
  }
  if (topicId === 'topic_precious_body_mind') {
    extra.push(
      '- 특정 외모나 신체 특징을 과장하거나 비하하는 묘사 없이, 주인공이 자신의 감정을 존중받고 경계를 지키며 도움을 요청할 권리를 분명하게 표현하세요.'
    );
  }
  if (topicId === 'topic_safety_response') {
    extra.push(
      '- 상대방과 맞서 싸우는 장면이나 지나치게 무섭고 폭력적인 묘사 없이, 거리를 두고 밝고 안전한 장소로 이동해 도움을 요청하는 용기를 중심으로 그려 주세요.'
    );
  }

  const stillUncomfortable =
    state.answers['t10_q6']?.selectedOptionIds.includes('t10_q6_still_uncomf') ||
    state.answers['t11_q6']?.selectedOptionIds.includes('t11_q6_worry');

  if (stillUncomfortable) {
    extra.push(
      '- 마지막 장면에서 주인공에게 불편함이나 걱정이 아직 남아 있더라도 억지로 과장된 웃음으로 바꾸지 말고, 안전한 공간에서 보호받으며 마음을 차분히 다독이는 모습 그대로 표현해 주세요.'
    );
  }

  return extra;
}

function cleanText(value: string | null | undefined, fallback = ''): string {
  const trimmed = (value ?? '').trim();
  return trimmed || fallback;
}

function getStudentAgeLabel(age: PracticeState['character']['studentAge']): string {
  switch (age) {
    case 'elementary':
      return '초등학생';
    case 'middle':
      return '중학생';
    case 'high':
      return '고등학생';
    default:
      return '고등학생';
  }
}

function getGenderLookPromptText(genderLook: PracticeState['character']['genderLook']): string {
  switch (genderLook) {
    case 'male_student':
      return '남학생';
    case 'female_student':
      return '여학생';
    case 'ai_choice':
    default:
      return '이야기 분위기에 자연스럽게 어울리는 학생 모습 (성별 표현은 AI에게 맡김)';
  }
}

function getGlassesPromptText(glasses: PracticeState['character']['glasses']): string {
  switch (glasses) {
    case 'with_glasses':
      return '안경을 착용함 (모든 등장 장면에서 안경 착용 특징 유지)';
    case 'no_glasses':
      return '안경을 착용하지 않음';
    case 'ai_choice':
    default:
      return '이야기와 캐릭터 인상에 어울리게 AI가 자연스럽게 결정';
  }
}

function getHairstylePromptText(hairstyle: PracticeState['character']['hairstyle']): string {
  switch (hairstyle) {
    case 'buzz_short':
      return '스포츠형 짧은 머리 (두피에 가깝게 아주 짧고 깔끔하게 다듬은 머리, 앞머리 없이 이마가 드러남)';
    case 'short_bangs':
      return '짧은 머리 (윗머리 볼륨과 앞머리가 자연스럽게 보이는 단정한 짧은 머리)';
    case 'bob':
      return '단발머리 (턱선에서 어깨 위 길이로 깔끔하게 내려오는 머리)';
    case 'long':
      return '긴 머리 (어깨 아래로 길게 내려오는 머리)';
    case 'tied':
      return '묶은 머리 (머리카락을 뒤로 단정하게 하나로 묶은 모양)';
    case 'ai_choice':
    case '':
    default:
      return '이야기와 캐릭터에 자연스럽게 어울리는 단정한 머리 모양 (AI가 알맞게 결정)';
  }
}

function hasFutureSelfStoryProgression(topicId: string | null): boolean {
  return topicId === 'topic_dream_job' || topicId === 'topic_favorite_activity';
}

function getPanelAgeDirective(
  topicId: string | null,
  panelNumber: number,
  startingAgeLabel: string,
  sceneText: string
): string {
  if (topicId === 'topic_dream_job') {
    if (panelNumber === 2) {
      return `${startingAgeLabel} 모습의 주인공이 미래를 상상하는 장면 (상상 속 말풍선이나 그림에 미래의 모습이 함께 나올 경우, 그 상상 속 미래의 인물만 30대 초반의 어른으로 표현하고 현재의 주인공은 ${startingAgeLabel} 나이를 그대로 유지)`;
    }
    if (panelNumber === 5) {
      return '시간이 흘러 꿈을 이룬 30대 초반의 어른 모습 (학생 시절 주인공과 같은 얼굴·머리 모양·안경 특징을 자연스럽게 이어 동일 인물임이 드러나게 표현)';
    }
    if (panelNumber === 6) {
      return `시간이 흘러 30대 초반의 어른이 된 ‘미래의 나’와 ‘${startingAgeLabel}’ 학생 시절의 ‘지금의 나’가 함께 마주 보는 장면 (두 시점의 주인공은 얼굴 특징·머리 모양·안경 착용 여부를 일관되게 이어 같은 사람임을 한눈에 알아볼 수 있게 표현)`;
    }
    return `${startingAgeLabel} 나이의 학생 모습 유지`;
  }

  if (topicId === 'topic_favorite_activity') {
    if (panelNumber === 3) {
      return `${startingAgeLabel} 모습의 주인공이 앞으로의 목표를 기대하는 장면 (상상 속 미래의 모습이 함께 나온다면 그 상상 속 모습만 30대 초반의 어른으로 표현하고 현재의 주인공은 ${startingAgeLabel} 유지)`;
    }
    if (panelNumber === 5 || panelNumber === 6) {
      return '시간이 흐른 뒤 미래의 30대 초반 어른 모습 (학생 시절 주인공과 같은 얼굴 특징·안경 여부를 자연스럽게 이어 동일 인물임이 드러나게 표현)';
    }
    return `${startingAgeLabel} 나이의 학생 모습 유지`;
  }

  // 기타 주제에서도 수동 편집 등으로 명확히 미래 성인 장면이 서술된 경우에만 예외 반영
  if (/30대|어른이 된|미래의 나/.test(sceneText)) {
    return '시간이 흐른 미래의 30대 초반 어른 모습 (학생 시절 얼굴 특징과 안경 여부 유지)';
  }

  return `${startingAgeLabel} 나이의 학생 모습 유지`;
}

export function buildFinalComicPrompt(state: PracticeState): string {
  const theme = getMainThemeById(state.selectedMainThemeId);
  const subTheme = getSubThemeById(state.selectedSubThemeId);
  const topic = getTopicById(state.selectedTopicId);
  const heroName = getCharacterDisplayName(state);

  const isExistingCharacter = state.character.sourceType === 'existing_character';

  const selectedArtStyle =
    ART_STYLE_OPTIONS.find((s) => s.id === state.design.artStyle) ?? ART_STYLE_OPTIONS[0];
  const selectedLayout =
    COMIC_LAYOUT_OPTIONS.find((l) => l.id === state.design.layout) ?? COMIC_LAYOUT_OPTIONS[0];

  const topicParts = [theme?.title, subTheme?.title, topic?.title]
    .map((v) => cleanText(v))
    .filter(Boolean);
  const topicSummary = topicParts.length > 0 ? topicParts.join(' > ') : '나의 이야기';

  const safeTitle = cleanText(
    state.storyTitle,
    heroName === '나' ? '나의 6컷 만화' : `${heroName}의 6컷 만화`
  );
  const needsAnyKoreanTextInImage =
    state.design.textMode !== 'image_only' ||
    state.design.includeTitle ||
    state.design.includePanelNumbers;

  const startingAgeLabel = getStudentAgeLabel(state.character.studentAge);
  const usesFutureAgeRule =
    !isExistingCharacter && hasFutureSelfStoryProgression(state.selectedTopicId);

  const lines: string[] = [];

  // 1. 이미지 생성 요청
  lines.push('[이미지 생성 요청]');
  lines.push(
    '학생이 직접 구성한 이야기를 바탕으로, 따뜻하고 읽기 쉬운 6컷 만화 이미지 한 장을 생성해 주세요.'
  );
  lines.push('');

  // 2. 만화 주제
  lines.push('[만화 주제]');
  lines.push(`- ${topicSummary}`);
  lines.push('');

  // 3. 만화 제목
  lines.push('[만화 제목]');
  if (state.design.includeTitle) {
    lines.push(`- 만화 상단에 다음 제목을 크고 또렷하게 넣어 주세요: "${safeTitle}"`);
  } else {
    lines.push('- 이미지 안에 만화 제목 글자를 넣지 마세요.');
  }
  lines.push('');

  // 4. 주인공 캐릭터 (현재 선택된 방식만 반영)
  lines.push('[주인공 캐릭터]');
  if (isExistingCharacter) {
    lines.push(
      `- 캐릭터 방식: 기존 캐릭터로 만들기 (첨부한 캐릭터의 특징을 살려 ${selectedArtStyle.label}풍으로 다시 그리기)`
    );
    lines.push(
      `- 참고 이미지 활용 지침(필수): 함께 첨부한 그림을 주인공의 참고 이미지로 사용해 주세요. 얼굴의 주요 특징, 머리 모양, 안경이나 액세서리, 대표색처럼 캐릭터를 알아볼 수 있는 특징을 살려 주세요. 주인공은 ${selectedArtStyle.label} 그림체로 다시 그리고, 다른 등장인물과 배경도 같은 그림체로 표현해 주세요. 1컷부터 6컷까지 같은 주인공으로 알아볼 수 있도록 주요 특징을 일관되게 유지해 주세요.`
    );
    lines.push(
      `- 장면별 행동·의상 조화: 캐릭터의 알아볼 수 있는 주요 특징은 그대로 살리면서, 각 장면의 활동과 장소에 어울리는 자연스러운 포즈·표정·소품(필요한 복장 변화 포함)을 ${selectedArtStyle.label} 스타일로 그려 주세요.`
    );
  } else {
    const hasCustomName = Boolean(state.character.name.trim());
    lines.push('- 캐릭터 방식: 새 캐릭터 만들기 (한국 학생 주인공 창작)');
    lines.push(
      hasCustomName
        ? `- 주인공 이름: ${heroName}`
        : '- 주인공 호칭: 나 (별도의 캐릭터 이름 없이 이야기 속 1인칭 학생 주인공으로 표현)'
    );
    lines.push(`- 학생 모습: ${getGenderLookPromptText(state.character.genderLook)}`);
    lines.push(`- 이야기 시작 연령대: ${startingAgeLabel}`);
    lines.push(`- 안경 착용 여부: ${getGlassesPromptText(state.character.glasses)}`);
    lines.push(`- 머리 모양: ${getHairstylePromptText(state.character.hairstyle)}`);
    lines.push(
      '- 복장 및 소품 표현: 각 컷의 장소, 활동, 역할(예: 교실, 집, 실외 활동, 미래 직업 등)에 자연스럽게 어울리는 복장과 소품을 맞추어 그려 주세요.'
    );
    if (usesFutureAgeRule) {
      lines.push(
        `- 성장 및 미래 모습 연령 규칙(필수): 학생 시절 장면은 선택한 '${startingAgeLabel}' 나이로 그리고, 시간이 흘러 미래의 내가 실제로 등장하는 장면(5컷, 6컷)은 시작 연령대가 초·중·고등학생 중 무엇이든 상관없이 '30대 초반의 어른'으로 표현해 주세요.`
      );
      lines.push(
        `- 상상 장면 구분 규칙: 학생 주인공이 미래를 상상하는 장면(2컷 등)에서 학생 시절의 나와 상상 속 미래의 내가 함께 등장할 때는, 상상 속 미래의 인물에게만 '30대 초반의 어른' 설정을 적용하고 현재의 주인공은 '${startingAgeLabel}' 나이를 그대로 유지해 주세요.`
      );
      lines.push(
        '- 동일 인물 연결성(필수): 학생 시절의 나와 30대 초반 어른이 된 미래의 나는 얼굴형, 눈매·표정 특징, 안경 착용 여부(안경을 쓰는 설정이면 계속 착용)를 자연스럽게 이어 서로 같은 사람임이 한눈에 보이게 그려 주세요.'
      );
    } else {
      lines.push(
        `- 연령 및 일관성 유지(필수): 1컷부터 6컷까지 주인공을 '${startingAgeLabel}' 나이와 동일한 얼굴·머리 모양·안경 설정으로 일관되게 유지해 주세요. 기존 유명 만화나 애니메이션 캐릭터를 모방하지 않는 독창적인 디자인으로 그려 주세요.`
      );
    }
  }
  lines.push('');

  // 5. 그림 스타일
  lines.push('[그림 스타일]');
  lines.push(`- 선택 스타일: ${selectedArtStyle.label}`);
  if (isExistingCharacter) {
    lines.push(
      `- 적용 방식: 첨부한 캐릭터의 특징을 살려 ${selectedArtStyle.label}풍으로 다시 그리기`
    );
  }
  lines.push(`- 스타일 설명: ${selectedArtStyle.promptDesc}`);
  lines.push(
    '- 표현 지침: 특정 작가나 특정 제작사의 화풍을 모방하지 말고, 선택한 그림 스타일 안에서도 주인공의 고유한 특징과 일관성을 그대로 지켜 주세요.'
  );
  lines.push('');

  // 6. 만화 화면 구성
  lines.push('[만화 화면 구성]');
  lines.push(
    `- 전체 배치: ${selectedLayout.label} (${selectedLayout.aspectDesc}, ${selectedLayout.gridDesc})`
  );
  lines.push(
    '- 칸 수 엄수(필수): 어떤 칸도 생략하거나 합치거나 7컷 이상으로 늘리지 말고, 한 장의 이미지 안에 반드시 정확히 6개의 만화 칸(1컷~6컷)을 그려 주세요.'
  );
  lines.push(
    `- 읽는 순서(필수): 1컷 → 2컷 → 3컷 → 4컷 → 5컷 → 6컷 순서대로 ${selectedLayout.orderDesc}로 배치해 주세요.`
  );
  if (selectedLayout.id === 'vertical_2x3') {
    lines.push(
      '- 전체 이미지 비율(필수): 세로가 더 긴 2:3 비율의 한 장짜리 만화 페이지로 구성해 주세요.'
    );
    lines.push(
      '- 줄과 칸 구성: 첫째 줄(1컷·2컷), 가운데 줄(3컷·4컷), 마지막 줄(5컷·6컷)로 한 줄에 두 컷씩 총 세 줄로 배치해 주세요.'
    );
    lines.push(
      '- 경계선 모양(필수): 줄과 줄 사이의 가로 경계선은 모두 반듯한 수평 직선으로 유지하고, 첫째 줄(1컷과 2컷 사이)과 마지막 줄(5컷과 6컷 사이)의 세로 경계선도 곧은 직선으로 유지해 주세요. 오직 가운데 줄의 3컷과 4컷 사이 세로 경계선만 살짝 비스듬한 사선으로 나누어 주세요.'
    );
  } else {
    lines.push(
      '- 전체 이미지 비율(필수): 가로가 더 긴 3:2 비율의 한 장짜리 만화 페이지로 구성해 주세요.'
    );
    lines.push(
      '- 줄과 칸 구성: 첫째 줄(1컷·2컷·3컷), 둘째 줄(4컷·5컷·6컷)로 한 줄에 세 컷씩 총 두 줄로 배치해 주세요.'
    );
    lines.push(
      '- 칸 너비와 경계선 모양(필수): 모든 칸 경계선과 줄 경계선은 기울이지 않고 곧은 직선으로 유지해 주세요. 첫째 줄에서는 1컷을 2컷·3컷보다 더 넓게 배치하고, 둘째 줄에서는 6컷을 4컷·5컷보다 더 넓게 배치해 주세요. 이때 나머지 2·3·4·5컷도 주인공 인물과 짧은 말풍선(또는 설명문)을 답답하지 않게 담을 수 있도록 충분한 가로 폭을 확보해 주세요.'
    );
  }
  lines.push('- 각 만화 칸의 테두리는 또렷하게 구분하고 칸 사이에 적당한 흰 여백을 두어 시선이 편안하게 이어지게 해 주세요.');
  lines.push('- 한 칸 안에 너무 많은 사건이나 복잡한 배경을 넣지 말고 핵심 행동과 표정이 잘 보이게 그려 주세요.');
  lines.push('');

  // 7. 6컷 이야기 구성
  lines.push('[6컷 이야기 구성]');
  for (const panel of state.panels) {
    lines.push(`${panel.panelNumber}컷. ${cleanText(panel.panelTitle, panel.defaultTitle)}`);
    lines.push(`- 장면: ${cleanText(panel.sceneDescription, '이야기 장면')}`);
    if (!isExistingCharacter) {
      lines.push(
        `- 주인공 연령·모습: ${getPanelAgeDirective(
          state.selectedTopicId,
          panel.panelNumber,
          startingAgeLabel,
          panel.sceneDescription
        )}`
      );
    }
    if (cleanText(panel.characterAction)) {
      lines.push(`- 주인공 행동: ${cleanText(panel.characterAction)}`);
    }
    if (cleanText(panel.characterEmotion)) {
      lines.push(`- 주인공 감정: ${cleanText(panel.characterEmotion)}`);
    }
    if (cleanText(panel.background)) {
      lines.push(`- 배경: ${cleanText(panel.background)}`);
    }

    const includeDialogue =
      state.design.textMode === 'speech_only' || state.design.textMode === 'both';
    const includeNarration =
      state.design.textMode === 'narration_only' || state.design.textMode === 'both';

    if (includeDialogue && cleanText(panel.dialogue)) {
      lines.push(`- 말풍선 대사: ${cleanText(panel.dialogue)}`);
    }
    if (includeNarration && cleanText(panel.narration)) {
      lines.push(`- 설명문: ${cleanText(panel.narration)}`);
    }
  }
  lines.push('');

  // 8. 말풍선 및 설명문
  lines.push('[말풍선 및 설명문]');
  if (state.design.textMode === 'speech_only') {
    lines.push('- 말풍선만 넣기: 캐릭터의 짧은 한국어 대사만 말풍선으로 넣어 주세요. 설명 네모 칸은 넣지 마세요.');
  } else if (state.design.textMode === 'narration_only') {
    lines.push('- 설명문만 넣기: 말풍선 없이 각 장면의 짧은 한국어 설명문 네모 칸만 넣어 주세요.');
  } else if (state.design.textMode === 'both') {
    lines.push('- 말풍선과 설명문 함께 넣기: 각 장면에 지정된 말풍선 대사와 짧은 설명문을 모두 보기 좋게 넣어 주세요.');
  } else {
    lines.push('- 글자 없이 그림으로만 표현: 만화 칸 안에 말풍선이나 설명문 글자를 일절 넣지 말고 표정, 몸짓, 배경만으로 이야기를 전달해 주세요.');
  }
  lines.push('');

  // 9. 한국어 글자 표현 조건 (이미지 안에 글자/제목/번호가 포함될 때만 포함)
  if (needsAnyKoreanTextInImage) {
    lines.push('[한국어 글자 표현 조건]');
    lines.push('- 이미지 안에 들어가는 모든 한국어 글자와 숫자는 크고 반듯하며 오탈자 없이 선명하게 써 주세요.');
    if (state.design.textMode !== 'image_only') {
      lines.push('- 대사와 설명문은 10자~20자 내외의 짧고 읽기 쉬운 한국어 문장을 유지하고, 말풍선 밖으로 글자가 넘치지 않게 배치해 주세요.');
    }
    lines.push('');
  }

  // 10. 장면 번호
  lines.push('[장면 번호]');
  if (state.design.includePanelNumbers) {
    lines.push('- 각 칸의 왼쪽 위 모서리에 1, 2, 3, 4, 5, 6 순서 번호를 작고 또렷하게 표시해 주세요.');
  } else {
    lines.push('- 각 칸 안에 1~6 숫자 번호를 표시하지 마세요.');
  }
  lines.push('');

  // 11. 교육 및 안전 표현 조건
  lines.push('[교육 및 안전 표현 조건]');
  lines.push('- 학생 눈높이에 어울리는 따뜻하고 존중감 있는 분위기로 그려 주세요.');
  lines.push('- 폭력적이거나 지나치게 위협적인 장면, 과도한 공포감, 신체 노출, 특정 외모나 장애를 비하하거나 놀리는 묘사는 절대 포함하지 마세요.');
  for (const extraRule of getTopicSpecificSafetyGuidelines(state)) {
    lines.push(extraRule);
  }
  lines.push('');

  // 12. 최종 결과물
  lines.push('[최종 결과물]');
  lines.push(
    `- 위 6개 장면(1컷~6컷)과 주인공 설정, ${selectedLayout.label}(${selectedLayout.aspectDesc}, ${selectedLayout.gridDesc}, ${selectedLayout.orderDesc}) 및 디자인 조건이 모두 조화롭게 담긴 한 장의 완성된 정확히 6컷 만화 이미지로 만들어 주세요.`
  );

  return lines.join('\n');
}
