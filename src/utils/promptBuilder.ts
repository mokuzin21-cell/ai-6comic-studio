import {
  ART_STYLE_OPTIONS,
  COMIC_LAYOUT_OPTIONS,
  KEEP_ORIGINAL_STYLE_OPTION,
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

export function buildFinalComicPrompt(state: PracticeState): string {
  const theme = getMainThemeById(state.selectedMainThemeId);
  const subTheme = getSubThemeById(state.selectedSubThemeId);
  const topic = getTopicById(state.selectedTopicId);
  const heroName = getCharacterDisplayName(state);

  const isUploadedChar =
    state.character.sourceType === 'self_lookalike' ||
    state.character.sourceType === 'my_character';

  const allArtStyles = [...ART_STYLE_OPTIONS, KEEP_ORIGINAL_STYLE_OPTION];
  const selectedArtStyle =
    allArtStyles.find((s) => s.id === state.design.artStyle) ?? ART_STYLE_OPTIONS[0];
  const selectedLayout =
    COMIC_LAYOUT_OPTIONS.find((l) => l.id === state.design.layout) ?? COMIC_LAYOUT_OPTIONS[0];

  const topicParts = [theme?.title, subTheme?.title, topic?.title]
    .map((v) => cleanText(v))
    .filter(Boolean);
  const topicSummary = topicParts.length > 0 ? topicParts.join(' > ') : '나의 이야기';

  const safeTitle = cleanText(state.storyTitle, `${heroName}의 6컷 만화`);
  const needsAnyKoreanTextInImage =
    state.design.textMode !== 'image_only' ||
    state.design.includeTitle ||
    state.design.includePanelNumbers;

  const lines: string[] = [];

  // 1. 이미지 생성 요청
  lines.push('[이미지 생성 요청]');
  lines.push(
    '고등학교 학생이 만든 이야기를 바탕으로, 따뜻하고 읽기 쉬운 6컷 만화 이미지 한 장을 생성해 주세요.'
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

  // 4. 주인공 캐릭터
  lines.push('[주인공 캐릭터]');
  if (isUploadedChar) {
    const typeLabel =
      state.character.sourceType === 'self_lookalike'
        ? '나를 닮은 기존 캐릭터 이미지'
        : '내가 만든 기존 캐릭터 이미지';
    lines.push(`- 캐릭터 종류: ${typeLabel} (사용자가 함께 첨부한 원본 이미지 참조)`);
    lines.push(`- 주인공 이름: ${heroName}`);
    lines.push(
      '- 캐릭터 일관성 유지(필수): 함께 첨부한 원본 캐릭터 이미지의 얼굴 생김새, 눈·코·입 특징, 머리 모양, 체형, 의상, 대표색, 소품 등 고유한 특징을 1컷부터 6컷까지 변형 없이 동일하게 유지해 주세요.'
    );
  } else {
    const speciesLabel =
      state.character.species === '직접 입력하기'
        ? cleanText(state.character.customSpecies, '창작 캐릭터')
        : cleanText(state.character.species, '창작 캐릭터');
    const vibeLabel = cleanText(state.character.vibe, '따뜻하고 친근한');
    const colorLabel = state.character.aiPickColors
      ? '이야기 분위기에 어울리는 조화로운 대표 색상'
      : state.character.colors.length > 0
      ? state.character.colors.join(', ')
      : '부드럽고 편안한 파스텔 톤 색상';

    lines.push('- 캐릭터 종류: 새롭게 만드는 오리지널 캐릭터');
    lines.push(
      `- 주인공 이름: ${state.character.nameUndecided ? '이름 미정 (이미지 내 이름 표기 생략)' : heroName}`
    );
    lines.push(`- 외형 특징: ${speciesLabel}`);
    lines.push(`- 분위기: ${vibeLabel} 느낌`);
    lines.push(`- 대표 색상: ${colorLabel}`);
    lines.push(
      '- 창작 및 일관성 조건: 기존 유명 만화나 애니메이션 캐릭터를 닮거나 모방하지 않는 독창적인 디자인으로 만들고, 1컷부터 6컷까지 주인공의 얼굴, 비율, 의상, 대표 색상을 일관되게 유지해 주세요.'
    );
  }
  lines.push('');

  // 5. 그림 스타일
  lines.push('[그림 스타일]');
  lines.push(`- 선택 스타일: ${selectedArtStyle.label}`);
  lines.push(`- 스타일 설명: ${selectedArtStyle.promptDesc}`);
  lines.push(
    '- 표현 지침: 특정 작가나 특정 제작사의 화풍을 모방하지 말고, 선택한 그림 스타일 안에서도 주인공의 고유한 특징과 일관성을 그대로 지켜 주세요.'
  );
  lines.push('');

  // 6. 만화 화면 구성
  lines.push('[만화 화면 구성]');
  lines.push(
    `- 전체 배치: ${selectedLayout.label} (${selectedLayout.gridDesc}, ${selectedLayout.orderDesc}, ${selectedLayout.aspectDesc})`
  );
  lines.push('- 각 만화 칸의 테두리는 둥글고 또렷하게 구분해 주세요.');
  lines.push('- 1컷부터 6컷까지 시간 순서와 이야기의 흐름이 한눈에 자연스럽게 이어지게 구성해 주세요.');
  lines.push('- 한 칸 안에 너무 많은 사건이나 복잡한 배경을 넣지 말고 핵심 행동과 표정이 잘 보이게 그려 주세요.');
  lines.push('- 여백을 충분히 두고 시선이 편안한 구도로 배치해 주세요.');
  lines.push('');

  // 7. 6컷 이야기 구성
  lines.push('[6컷 이야기 구성]');
  for (const panel of state.panels) {
    lines.push(`${panel.panelNumber}컷. ${cleanText(panel.panelTitle, panel.defaultTitle)}`);
    lines.push(`- 장면: ${cleanText(panel.sceneDescription, '이야기 장면')}`);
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
  lines.push('- 고등학교 학생 눈높이에 어울리는 따뜻하고 존중감 있는 분위기로 그려 주세요.');
  lines.push('- 폭력적이거나 지나치게 위협적인 장면, 과도한 공포감, 신체 노출, 특정 외모나 장애를 비하하거나 놀리는 묘사는 절대 포함하지 마세요.');
  for (const extraRule of getTopicSpecificSafetyGuidelines(state)) {
    lines.push(extraRule);
  }
  lines.push('');

  // 12. 최종 결과물
  lines.push('[최종 결과물]');
  lines.push(
    `- 위 6개 장면과 주인공 설정, 디자인 조건이 모두 조화롭게 담긴 한 장의 완성된 6컷 만화 이미지(${selectedLayout.aspectDesc})로 만들어 주세요.`
  );

  return lines.join('\n');
}
