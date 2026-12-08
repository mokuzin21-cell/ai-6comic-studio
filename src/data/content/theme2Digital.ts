import { QuestionItem, QuestionOption } from '../../types/comic';

function opt(
  optionId: string,
  label: string,
  imageKey: string,
  storyValue?: string,
  extra?: Partial<QuestionOption>
): QuestionOption {
  return {
    optionId,
    label,
    imageKey,
    altText: `${label} 선택 카드`,
    storyValue: storyValue ?? label,
    ...extra,
  };
}

/**
 * 대주제 2. 즐거운 디지털 생활
 * - 이야기 소재 03: 디지털 사용 시간 지키기 (6문항)
 * - 이야기 소재 04: 상황에 맞게 스마트폰 사용하기 (6문항)
 * - 이야기 소재 05: 따뜻하고 바른 말 사용하기 (6문항)
 * - 이야기 소재 06: 디지털 공간에서 예절 지키기 (5문항)
 */
export const THEME2_QUESTIONS: Record<string, QuestionItem[]> = {
  // 소재 03: 디지털 사용 시간 지키기 (6문항)
  topic_digital_time: [
    {
      questionId: 't03_q1',
      questionText: '디지털 기기로 무엇을 하는 것을 좋아하나요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      allowCustomInput: true,
      customInputLabel: '좋아하는 디지털 활동을 직접 적어 주세요',
      customInputPlaceholder: '예: 사진 편집하기, 전자책 읽기',
      storyRole: 'beginning',
      options: [
        opt('t03_q1_game', '게임하기', 'topic_digital_time', '게임하기'),
        opt('t03_q1_youtube', '유튜브 보기', 'topic_digital_time', '유튜브 보기'),
        opt('t03_q1_chat', '친구와 채팅하기', 'topic_kind_words', '친구와 채팅하기'),
        opt('t03_q1_music', '음악 듣기', 'topic_favorite_activity', '음악 듣기'),
        opt('t03_q1_sns', 'SNS 보기', 'topic_digital_manners', 'SNS 보기'),
        opt('t03_q1_webtoon', '웹툰 보기', 'sub_favorite_activity', '웹툰 보기'),
        opt('t03_q1_search', '인터넷 검색하기', 'sub_digital_habit', '인터넷 검색하기'),
        opt('t03_q1_ai', 'AI와 대화하기', 'sub_digital_respect', 'AI와 대화하기'),
      ],
    },
    {
      questionId: 't03_q2',
      questionText: '어떤 디지털 기기를 사용하나요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      allowCustomInput: false,
      storyRole: 'beginning',
      options: [
        opt('t03_q2_smartphone', '스마트폰', 'topic_smartphone_situation', '스마트폰'),
        opt('t03_q2_tablet', '태블릿', 'sub_digital_habit', '태블릿'),
        opt('t03_q2_computer', '컴퓨터', 'sub_digital_habit', '컴퓨터'),
        opt('t03_q2_console', '게임기', 'topic_digital_time', '게임기'),
      ],
    },
    {
      questionId: 't03_q3',
      questionText: '디지털 기기를 너무 오래 사용하면 어떤 일이 생길까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: false,
      storyRole: 'situation',
      options: [
        opt('t03_q3_eyes', '눈이 피곤해져요.', 'emotion_worry_generic', '눈이 뻑뻑하고 피곤해져요'),
        opt('t03_q3_neck', '목이나 허리가 아파요.', 'emotion_worry_generic', '목이나 허리가 뻐근하고 아파요'),
        opt('t03_q3_sleep', '잠을 늦게 자요.', 'sub_digital_habit', '잠자는 시간이 자꾸 늦어져요'),
        opt('t03_q3_tasks', '해야 할 일을 못해요.', 'sub_daily_management', '미리 해야 할 일을 못하게 돼요'),
        opt('t03_q3_exercise', '운동할 시간이 줄어들어요.', 'opt_community', '몸을 움직여 운동할 시간이 줄어들어요'),
        opt('t03_q3_family', '가족과 함께하는 시간이 줄어들어요.', 'opt_home', '가족과 이야기하고 함께하는 시간이 줄어들어요'),
      ],
    },
    {
      questionId: 't03_q4',
      questionText: '사용 시간을 지키기 위해 무엇을 해볼까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: false,
      storyRole: 'action',
      options: [
        opt(
          't03_q4_plan',
          '사용 시간을 미리 정하고 시간이 되면 멈춰요.',
          'sub_digital_habit',
          '사용 시간을 미리 정하고 시간이 되면 스스로 멈춘다'
        ),
        opt(
          't03_q4_timer',
          '타이머를 설정하고 알람이 울리면 사용을 마쳐요.',
          'sub_digital_habit',
          '타이머를 맞추고 알람이 울리면 사용을 마친다'
        ),
        opt(
          't03_q4_rest',
          '사용 중간에 스마트폰이나 컴퓨터를 내려놓고 잠깐 쉬어요.',
          'opt_action_step',
          '중간에 디지털 기기를 내려놓고 눈과 몸을 잠깐 쉬게 한다'
        ),
        opt(
          't03_q4_after_tasks',
          '해야 할 일을 마친 후 디지털 기기를 사용해요.',
          'sub_daily_management',
          '해야 할 일을 먼저 마친 뒤에 기기를 사용한다'
        ),
        opt(
          't03_q4_family_rule',
          '가족과 사용 시간을 정하고 약속을 지켜요.',
          'opt_home',
          '가족과 정한 사용 시간 약속을 소중히 지킨다'
        ),
      ],
    },
    {
      questionId: 't03_q5',
      questionText: '디지털 기기를 내려놓고 무엇을 하고 싶나요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: true,
      customInputLabel: '하고 싶은 다른 활동을 직접 적어 주세요',
      customInputPlaceholder: '예: 스트레칭하기, 맛있는 간식 먹기',
      storyRole: 'growth',
      options: [
        opt('t03_q5_walk', '산책하기', 'opt_community', '기분 좋게 산책하기'),
        opt('t03_q5_exercise', '운동하기', 'opt_community', '신나게 운동하기'),
        opt('t03_q5_read', '책 읽기', 'opt_school', '재미있는 책 읽기'),
        opt('t03_q5_draw', '그림 그리기', 'sub_favorite_activity', '마음껏 그림 그리기'),
        opt('t03_q5_family_talk', '가족과 이야기하기', 'opt_home', '가족과 둘러앉아 이야기하기'),
        opt('t03_q5_friend_play', '친구와 놀기', 'sub_daily_manners', '친구와 어울려 놀기'),
        opt('t03_q5_rest', '편안하게 쉬기', 'opt_home', '눈을 감고 편안하게 쉬기'),
        opt('t03_q5_craft', '만들기', 'sub_favorite_activity', '손으로 멋진 작품 만들기'),
      ],
    },
    {
      questionId: 't03_q6',
      questionText: '좋은 디지털 사용 습관을 지킨 나는 어떤 기분일까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: false,
      storyRole: 'ending',
      options: [
        opt('t03_q6_happy', '행복해요.', 'emotion_joy_digital', '행복한 기분'),
        opt('t03_q6_proud', '뿌듯해요.', 'emotion_proud_generic', '뿌듯한 기분'),
        opt('t03_q6_body', '몸이 편안해요.', 'emotion_joy_routine', '몸이 가볍고 편안한 기분'),
        opt('t03_q6_mind', '마음이 편안해요.', 'emotion_joy_courage', '마음이 편안한 기분'),
        opt('t03_q6_confident', '자신감이 생겨요.', 'emotion_determined_generic', '자신감이 생기는 기분'),
        opt('t03_q6_fresh', '기분이 상쾌해요.', 'emotion_joy_digital', '기분이 아주 상쾌한 느낌'),
      ],
    },
  ],

  // 소재 04: 상황에 맞게 스마트폰 사용하기 (6문항)
  topic_smartphone_situation: [
    {
      questionId: 't04_q1',
      questionText: '어떤 상황에서 스마트폰을 사용하고 있나요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      allowCustomInput: false,
      storyRole: 'beginning',
      options: [
        opt('t04_q1_walking', '길을 걸을 때', 'opt_community', '길을 걸을 때'),
        opt('t04_q1_eating', '밥을 먹을 때', 'opt_home', '밥을 먹을 때'),
        opt('t04_q1_class', '수업을 들을 때', 'opt_school', '수업을 들을 때'),
        opt('t04_q1_talking', '친구와 이야기할 때', 'sub_daily_manners', '친구와 이야기할 때'),
        opt('t04_q1_bedtime', '잠자기 전', 'opt_home', '잠자기 전'),
      ],
    },
    {
      questionId: 't04_q2',
      questionText: '스마트폰으로 무엇을 하고 있나요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      allowCustomInput: true,
      customInputLabel: '스마트폰으로 하고 있던 일을 직접 적어 주세요',
      customInputPlaceholder: '예: 음악 듣기, 사진 보기',
      storyRole: 'beginning',
      options: [
        opt('t04_q2_game', '게임하기', 'topic_digital_time', '게임'),
        opt('t04_q2_youtube', '유튜브 보기', 'topic_digital_time', '유튜브 영상'),
        opt('t04_q2_chat', '친구와 채팅하기', 'topic_kind_words', '친구와의 채팅'),
        opt('t04_q2_sns', 'SNS 보기', 'topic_digital_manners', 'SNS'),
        opt('t04_q2_webtoon', '웹툰 보기', 'sub_favorite_activity', '웹툰'),
      ],
    },
    {
      questionId: 't04_q3',
      questionText: '이 상황에서 스마트폰을 계속 사용하면 어떤 일이 생길까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't04_q1',
      visibilityRules: [
        {
          dependsOnQuestionId: 't04_q1',
          requiredOptionIds: ['t04_q1_walking', 't04_q1_eating', 't04_q1_class', 't04_q1_talking', 't04_q1_bedtime'],
        },
      ],
      allowCustomInput: false,
      storyRole: 'situation',
      options: [
        // 길을 걸을 때
        opt('t04_q3_walk_1', '앞을 잘 보지 못해요.', 'emotion_worry_generic', '앞을 잘 보지 못하게 돼요', {
          relatedOptionIds: ['t04_q1_walking'],
        }),
        opt('t04_q3_walk_2', '다른 사람과 부딪힐 수 있어요.', 'sub_safety_action', '다른 사람과 부딪힐 수 있어요', {
          relatedOptionIds: ['t04_q1_walking'],
        }),
        opt('t04_q3_walk_3', '사고가 날 수 있어요.', 'topic_safety_response', '위험한 사고가 날 수 있어요', {
          relatedOptionIds: ['t04_q1_walking'],
        }),
        // 밥을 먹을 때
        opt('t04_q3_eat_1', '음식에 집중하지 못해요.', 'emotion_worry_generic', '음식에 집중하지 못해요', {
          relatedOptionIds: ['t04_q1_eating'],
        }),
        opt('t04_q3_eat_2', '음식을 흘릴 수 있어요.', 'emotion_worry_generic', '음식을 흘릴 수 있어요', {
          relatedOptionIds: ['t04_q1_eating'],
        }),
        opt('t04_q3_eat_3', '함께 먹는 사람과 대화하지 못해요.', 'sub_daily_manners', '함께 식사하는 사람과 이야기하지 못해요', {
          relatedOptionIds: ['t04_q1_eating'],
        }),
        // 수업을 들을 때
        opt('t04_q3_class_1', '선생님 말씀을 놓쳐요.', 'opt_school', '선생님의 중요한 말씀을 놓치게 돼요', {
          relatedOptionIds: ['t04_q1_class'],
        }),
        opt('t04_q3_class_2', '수업에 집중하지 못해요.', 'emotion_worry_generic', '수업에 집중하기 어려워져요', {
          relatedOptionIds: ['t04_q1_class'],
        }),
        opt('t04_q3_class_3', '친구들의 공부를 방해할 수 있어요.', 'sub_daily_manners', '옆 친구들의 공부까지 방해할 수 있어요', {
          relatedOptionIds: ['t04_q1_class'],
        }),
        // 친구와 이야기할 때
        opt('t04_q3_talk_1', '친구의 말을 놓쳐요.', 'emotion_worry_generic', '친구가 하는 말을 놓치게 돼요', {
          relatedOptionIds: ['t04_q1_talking'],
        }),
        opt('t04_q3_talk_2', '친구가 서운할 수 있어요.', 'sub_digital_respect', '이야기하던 친구가 서운해할 수 있어요', {
          relatedOptionIds: ['t04_q1_talking'],
        }),
        opt('t04_q3_talk_3', '대화에 집중하지 못해요.', 'emotion_worry_generic', '서로 눈을 맞추고 대화에 집중하기 어려워요', {
          relatedOptionIds: ['t04_q1_talking'],
        }),
        // 잠자기 전
        opt('t04_q3_bed_1', '잠드는 시간이 늦어져요.', 'sub_digital_habit', '잠드는 시간이 자꾸 늦어져요', {
          relatedOptionIds: ['t04_q1_bedtime'],
        }),
        opt('t04_q3_bed_2', '눈이 피곤해져요.', 'emotion_worry_generic', '어두운 곳에서 눈이 많이 피곤해져요', {
          relatedOptionIds: ['t04_q1_bedtime'],
        }),
        opt('t04_q3_bed_3', '다음 날 피곤할 수 있어요.', 'emotion_worry_generic', '다음 날 아침에 무척 피곤할 수 있어요', {
          relatedOptionIds: ['t04_q1_bedtime'],
        }),
      ],
    },
    {
      questionId: 't04_q4',
      questionText: '이럴 때 어떻게 행동하면 좋을까요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      dependsOn: 't04_q1',
      allowCustomInput: false,
      storyRole: 'action',
      options: [
        // 길을 걸을 때
        opt(
          't04_q4_walk_1',
          '스마트폰을 가방이나 주머니에 넣고 앞을 보며 걸어요.',
          'opt_action_step',
          '스마트폰을 가방이나 주머니에 넣고 앞을 잘 보며 걷는다',
          { relatedOptionIds: ['t04_q1_walking'] }
        ),
        opt(
          't04_q4_walk_2',
          '스마트폰을 사용하고 싶으면 안전한 곳에 멈춰서 사용해요.',
          'sub_safety_action',
          '사용하고 싶을 때는 길가의 안전한 곳에 잠시 멈춰서 사용한다',
          { relatedOptionIds: ['t04_q1_walking'] }
        ),
        // 밥을 먹을 때
        opt(
          't04_q4_eat_1',
          '스마트폰을 내려놓고 식사에 집중해요.',
          'opt_action_step',
          '스마트폰을 내려놓고 맛있는 식사에 집중한다',
          { relatedOptionIds: ['t04_q1_eating'] }
        ),
        opt(
          't04_q4_eat_2',
          '함께 먹는 사람과 즐겁게 이야기하고 식사가 끝난 후 스마트폰을 사용해요.',
          'sub_daily_manners',
          '함께 먹는 사람과 즐겁게 이야기하고 식사가 끝난 뒤에 사용한다',
          { relatedOptionIds: ['t04_q1_eating'] }
        ),
        // 수업을 들을 때
        opt(
          't04_q4_class_1',
          '스마트폰을 가방에 넣고 수업에 집중해요.',
          'opt_school',
          '스마트폰을 가방 속에 넣어두고 수업에 집중한다',
          { relatedOptionIds: ['t04_q1_class'] }
        ),
        opt(
          't04_q4_class_2',
          '수업에 필요한 경우 선생님께 허락받고 사용해요.',
          'opt_ask_help',
          '수업에 꼭 필요할 때는 선생님께 먼저 허락을 받고 사용한다',
          { relatedOptionIds: ['t04_q1_class'] }
        ),
        // 친구와 이야기할 때
        opt(
          't04_q4_talk_1',
          '스마트폰을 내려놓고 친구의 말을 잘 들어요.',
          'sub_digital_respect',
          '스마트폰을 내려놓고 친구의 이야기에 귀를 기울인다',
          { relatedOptionIds: ['t04_q1_talking'] }
        ),
        opt(
          't04_q4_talk_2',
          '친구와 대화를 마친 후 스마트폰을 사용해요.',
          'opt_action_step',
          '친구와 이야기를 모두 나눈 뒤에 스마트폰을 확인한다',
          { relatedOptionIds: ['t04_q1_talking'] }
        ),
        // 잠자기 전
        opt(
          't04_q4_bed_1',
          '스마트폰을 침대에서 멀리 두고 잠잘 준비를 해요.',
          'opt_home',
          '스마트폰을 침대에서 떨어진 곳에 두고 잠잘 준비를 한다',
          { relatedOptionIds: ['t04_q1_bedtime'] }
        ),
        opt(
          't04_q4_bed_2',
          '잠자기 전에 스마트폰 사용을 마치고 편안하게 쉬어요.',
          'opt_action_step',
          '자기 전에는 스마트폰 사용을 마무리하고 편안히 쉰다',
          { relatedOptionIds: ['t04_q1_bedtime'] }
        ),
      ],
    },
    {
      questionId: 't04_q5',
      questionText: '올바르게 행동하면 무엇이 좋아질까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't04_q1',
      allowCustomInput: false,
      storyRole: 'growth',
      options: [
        // 길을 걸을 때
        opt('t04_q5_walk_1', '안전하게 걸을 수 있어요.', 'sub_safety_action', '안전하게 걸을 수 있어요', {
          relatedOptionIds: ['t04_q1_walking'],
        }),
        opt('t04_q5_walk_2', '주변을 잘 살필 수 있어요.', 'opt_community', '주변 길과 사람을 잘 살필 수 있어요', {
          relatedOptionIds: ['t04_q1_walking'],
        }),
        opt('t04_q5_walk_3', '목적지에 안전하게 도착해요.', 'emotion_joy_digital', '가고 싶은 곳에 안전하게 도착해요', {
          relatedOptionIds: ['t04_q1_walking'],
        }),
        // 밥을 먹을 때
        opt('t04_q5_eat_1', '맛있게 밥을 먹어요.', 'emotion_joy_routine', '음식을 더욱 맛있게 먹을 수 있어요', {
          relatedOptionIds: ['t04_q1_eating'],
        }),
        opt('t04_q5_eat_2', '즐겁게 이야기해요.', 'sub_daily_manners', '함께 먹는 사람과 즐겁게 이야기해요', {
          relatedOptionIds: ['t04_q1_eating'],
        }),
        opt('t04_q5_eat_3', '식사에 집중할 수 있어요.', 'opt_action_step', '식사 시간에 온전히 집중할 수 있어요', {
          relatedOptionIds: ['t04_q1_eating'],
        }),
        // 수업을 들을 때
        opt('t04_q5_class_1', '수업 내용을 잘 이해해요.', 'opt_school', '선생님 설명과 수업 내용을 잘 이해해요', {
          relatedOptionIds: ['t04_q1_class'],
        }),
        opt('t04_q5_class_2', '새로운 것을 배워요.', 'emotion_proud_generic', '재미있고 새로운 것을 배울 수 있어요', {
          relatedOptionIds: ['t04_q1_class'],
        }),
        opt('t04_q5_class_3', '수업에 집중할 수 있어요.', 'opt_action_step', '수업에 집중하는 멋진 모습을 보여줘요', {
          relatedOptionIds: ['t04_q1_class'],
        }),
        // 친구와 이야기할 때
        opt('t04_q5_talk_1', '친구와 즐겁게 이야기해요.', 'sub_daily_manners', '친구와 웃으며 즐겁게 이야기해요', {
          relatedOptionIds: ['t04_q1_talking'],
        }),
        opt('t04_q5_talk_2', '친구의 마음을 이해해요.', 'sub_digital_respect', '친구의 마음을 더 잘 이해하게 돼요', {
          relatedOptionIds: ['t04_q1_talking'],
        }),
        opt('t04_q5_talk_3', '친구와 더 친해질 수 있어요.', 'emotion_joy_digital', '친구와 한층 더 가까워져요', {
          relatedOptionIds: ['t04_q1_talking'],
        }),
        // 잠자기 전
        opt('t04_q5_bed_1', '편안하게 잠들어요.', 'emotion_joy_courage', '마음이 놓이며 편안하게 잠들어요', {
          relatedOptionIds: ['t04_q1_bedtime'],
        }),
        opt('t04_q5_bed_2', '충분히 쉴 수 있어요.', 'opt_home', '몸과 눈이 푹 쉴 수 있어요', {
          relatedOptionIds: ['t04_q1_bedtime'],
        }),
        opt('t04_q5_bed_3', '다음 날 상쾌하게 일어나요.', 'emotion_joy_routine', '다음 날 아침 상쾌하게 일어날 수 있어요', {
          relatedOptionIds: ['t04_q1_bedtime'],
        }),
      ],
    },
    {
      questionId: 't04_q6',
      questionText: '좋은 디지털 사용 습관을 지킨 나는 어떤 기분일까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: false,
      storyRole: 'ending',
      options: [
        opt('t04_q6_happy', '행복해요.', 'emotion_joy_digital', '행복한 기분'),
        opt('t04_q6_proud', '뿌듯해요.', 'emotion_proud_generic', '뿌듯한 기분'),
        opt('t04_q6_body', '몸이 편안해요.', 'emotion_joy_routine', '몸이 편안한 기분'),
        opt('t04_q6_mind', '마음이 편안해요.', 'emotion_joy_courage', '마음이 편안한 기분'),
        opt('t04_q6_confident', '자신감이 생겨요.', 'emotion_determined_generic', '자신감이 생기는 기분'),
        opt('t04_q6_fresh', '기분이 상쾌해요.', 'emotion_joy_digital', '상쾌한 기분'),
      ],
    },
  ],

  // 소재 05: 따뜻하고 바른 말 사용하기 (6문항)
  topic_kind_words: [
    {
      questionId: 't05_q1',
      questionText: '어디에서 다른 사람과 소통하고 있나요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      allowCustomInput: false,
      storyRole: 'beginning',
      options: [
        opt('t05_q1_kakao', '카카오톡', 'topic_kind_words', '카카오톡 대화방'),
        opt('t05_q1_groupchat', '단체 채팅방', 'sub_digital_respect', '단체 채팅방'),
        opt('t05_q1_youtube', '유튜브 댓글', 'topic_digital_time', '유튜브 댓글 공간'),
        opt('t05_q1_gamechat', '게임 채팅', 'topic_digital_time', '게임 속 채팅창'),
        opt('t05_q1_sns', 'SNS 댓글', 'topic_digital_manners', 'SNS 댓글 공간'),
        opt('t05_q1_padlet', '패들렛', 'opt_school', '학급 패들렛 게시판'),
      ],
    },
    {
      questionId: 't05_q2',
      questionText: '어떤 일이 일어났나요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      dependsOn: 't05_q1',
      allowCustomInput: false,
      storyRole: 'situation',
      options: [
        opt('t05_q2_s1', '친구가 실수했어요.', 'emotion_worry_generic', '친구가 실수한 일', {
          relatedOptionIds: ['t05_q1_kakao', 't05_q1_groupchat'],
        }),
        opt('t05_q2_s2', '친구와 생각이 달라요.', 'sub_digital_respect', '친구와 서로 생각이 다른 일', {
          relatedOptionIds: [
            't05_q1_kakao',
            't05_q1_groupchat',
            't05_q1_youtube',
            't05_q1_gamechat',
            't05_q1_sns',
            't05_q1_padlet',
          ],
        }),
        opt('t05_q2_s3', '친구가 게임에서 실수했어요.', 'topic_digital_time', '친구가 게임에서 실수한 일', {
          relatedOptionIds: ['t05_q1_kakao', 't05_q1_groupchat', 't05_q1_gamechat'],
        }),
        opt('t05_q2_s4', '친구가 자신이 만든 작품을 보여줬어요.', 'sub_favorite_activity', '친구가 정성껏 만든 작품을 보여준 일', {
          relatedOptionIds: [
            't05_q1_kakao',
            't05_q1_groupchat',
            't05_q1_youtube',
            't05_q1_sns',
            't05_q1_padlet',
          ],
        }),
        opt('t05_q2_s5', '친구가 속상해하고 있어요.', 'emotion_worry_generic', '친구가 속상한 마음을 털어놓은 일', {
          relatedOptionIds: ['t05_q1_kakao', 't05_q1_groupchat', 't05_q1_gamechat'],
        }),
        opt('t05_q2_s6', '친구가 좋은 소식을 알려줬어요.', 'emotion_joy_digital', '친구가 기쁜 소식을 전해 준 일', {
          relatedOptionIds: [
            't05_q1_kakao',
            't05_q1_groupchat',
            't05_q1_youtube',
            't05_q1_sns',
            't05_q1_padlet',
          ],
        }),
      ],
    },
    {
      questionId: 't05_q3',
      questionText: '친구는 어떤 기분일 것 같나요?',
      helperText: '최대 2개까지 골라 보세요. 이야기 속 친구의 마음을 함께 헤아려 보아요.',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't05_q2',
      allowCustomInput: false,
      storyRole: 'emotion',
      options: [
        // S1. 친구가 실수했어요
        opt('t05_q3_s1_sad', '속상해요.', 'emotion_worry_generic', '속상한 기분', { relatedOptionIds: ['t05_q2_s1'] }),
        opt('t05_q3_s1_shy', '부끄러워요.', 'emotion_worry_generic', '부끄러운 기분', { relatedOptionIds: ['t05_q2_s1'] }),
        opt('t05_q3_s1_worry', '걱정돼요.', 'emotion_worry_generic', '걱정되는 기분', { relatedOptionIds: ['t05_q2_s1'] }),
        // S2. 친구와 생각이 달라요
        opt('t05_q3_s2_frustrated', '답답해요.', 'emotion_worry_generic', '답답한 기분', { relatedOptionIds: ['t05_q2_s2'] }),
        opt('t05_q3_s2_sad', '속상해요.', 'emotion_worry_generic', '속상한 기분', { relatedOptionIds: ['t05_q2_s2'] }),
        opt('t05_q3_s2_flustered', '당황스러워요.', 'emotion_worry_generic', '당황스러운 기분', { relatedOptionIds: ['t05_q2_s2'] }),
        opt('t05_q3_s2_okay', '괜찮아요.', 'emotion_joy_digital', '다를 수도 있다고 느끼는 괜찮은 기분', { relatedOptionIds: ['t05_q2_s2'] }),
        // S3. 친구가 게임에서 실수했어요
        opt('t05_q3_s3_sad', '속상해요.', 'emotion_worry_generic', '속상한 기분', { relatedOptionIds: ['t05_q2_s3'] }),
        opt('t05_q3_s3_regret', '아쉬워요.', 'emotion_worry_generic', '아쉬운 기분', { relatedOptionIds: ['t05_q2_s3'] }),
        opt('t05_q3_s3_sorry', '미안해요.', 'emotion_worry_generic', '미안한 기분', { relatedOptionIds: ['t05_q2_s3'] }),
        // S4. 친구가 자신이 만든 작품을 보여줬어요
        opt('t05_q3_s4_proud', '뿌듯해요.', 'emotion_proud_generic', '뿌듯한 기분', { relatedOptionIds: ['t05_q2_s4'] }),
        opt('t05_q3_s4_glad', '기뻐요.', 'emotion_joy_digital', '기쁜 기분', { relatedOptionIds: ['t05_q2_s4'] }),
        opt('t05_q3_s4_nervous', '떨려요.', 'emotion_worry_generic', '설레고 떨리는 기분', { relatedOptionIds: ['t05_q2_s4'] }),
        // S5. 친구가 속상해하고 있어요
        opt('t05_q3_s5_sorrow', '슬퍼요.', 'emotion_worry_generic', '슬픈 기분', { relatedOptionIds: ['t05_q2_s5'] }),
        opt('t05_q3_s5_sad', '속상해요.', 'emotion_worry_generic', '속상한 기분', { relatedOptionIds: ['t05_q2_s5'] }),
        opt('t05_q3_s5_hard', '마음이 힘들어요.', 'emotion_worry_generic', '마음이 힘든 기분', { relatedOptionIds: ['t05_q2_s5'] }),
        // S6. 친구가 좋은 소식을 알려줬어요
        opt('t05_q3_s6_glad', '기뻐요.', 'emotion_joy_digital', '기쁜 기분', { relatedOptionIds: ['t05_q2_s6'] }),
        opt('t05_q3_s6_happy', '행복해요.', 'emotion_joy_digital', '행복한 기분', { relatedOptionIds: ['t05_q2_s6'] }),
        opt('t05_q3_s6_excited', '신나요.', 'emotion_joy_digital', '신나는 기분', { relatedOptionIds: ['t05_q2_s6'] }),
      ],
    },
    {
      questionId: 't05_q4',
      questionText: '친구에게 어떤 말을 해주면 좋을까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't05_q2',
      allowCustomInput: false,
      storyRole: 'action',
      options: [
        // S1
        opt('t05_q4_s1_1', '괜찮아!', 'topic_kind_words', '“괜찮아!”', { relatedOptionIds: ['t05_q2_s1'] }),
        opt('t05_q4_s1_2', '누구나 실수할 수 있어.', 'topic_kind_words', '“누구나 실수할 수 있어.”', { relatedOptionIds: ['t05_q2_s1'] }),
        opt('t05_q4_s1_3', '다시 해보자!', 'emotion_determined_generic', '“다시 해보자!”', { relatedOptionIds: ['t05_q2_s1'] }),
        // S2
        opt('t05_q4_s2_1', '네 생각도 존중해.', 'sub_digital_respect', '“네 생각도 존중해.”', { relatedOptionIds: ['t05_q2_s2'] }),
        opt('t05_q4_s2_2', '우리는 서로 다르게 생각할 수 있어.', 'sub_digital_respect', '“우리는 서로 다르게 생각할 수 있어.”', { relatedOptionIds: ['t05_q2_s2'] }),
        opt('t05_q4_s2_3', '네 이야기도 들어볼게.', 'topic_kind_words', '“네 이야기도 들어볼게.”', { relatedOptionIds: ['t05_q2_s2'] }),
        // S3
        opt('t05_q4_s3_1', '실수해도 괜찮아!', 'topic_kind_words', '“실수해도 괜찮아!”', { relatedOptionIds: ['t05_q2_s3'] }),
        opt('t05_q4_s3_2', '도움이 필요하면 말해 줘.', 'opt_ask_help', '“도움이 필요하면 말해 줘.”', { relatedOptionIds: ['t05_q2_s3'] }),
        opt('t05_q4_s3_3', '게임은 즐겁게 하는 게 중요해!', 'emotion_joy_digital', '“게임은 즐겁게 하는 게 중요해!”', { relatedOptionIds: ['t05_q2_s3'] }),
        // S4
        opt('t05_q4_s4_1', '열심히 만들었구나!', 'emotion_proud_generic', '“열심히 만들었구나!”', { relatedOptionIds: ['t05_q2_s4'] }),
        opt('t05_q4_s4_2', '작품을 보여줘서 고마워!', 'topic_kind_words', '“작품을 보여줘서 고마워!”', { relatedOptionIds: ['t05_q2_s4'] }),
        opt('t05_q4_s4_3', '앞으로도 응원할게!', 'emotion_joy_digital', '“앞으로도 응원할게!”', { relatedOptionIds: ['t05_q2_s4'] }),
        // S5
        opt('t05_q4_s5_1', '괜찮니?', 'topic_kind_words', '“괜찮니?”', { relatedOptionIds: ['t05_q2_s5'] }),
        opt('t05_q4_s5_2', '이야기하고 싶으면 들어줄게.', 'sub_digital_respect', '“이야기하고 싶으면 들어줄게.”', { relatedOptionIds: ['t05_q2_s5'] }),
        opt('t05_q4_s5_3', '내가 응원할게!', 'emotion_joy_digital', '“내가 응원할게!”', { relatedOptionIds: ['t05_q2_s5'] }),
        // S6
        opt('t05_q4_s6_1', '정말 축하해!', 'emotion_joy_digital', '“정말 축하해!”', { relatedOptionIds: ['t05_q2_s6'] }),
        opt('t05_q4_s6_2', '정말 잘됐다!', 'emotion_joy_digital', '“정말 잘됐다!”', { relatedOptionIds: ['t05_q2_s6'] }),
        opt('t05_q4_s6_3', '좋은 소식 알려줘서 고마워!', 'topic_kind_words', '“좋은 소식 알려줘서 고마워!”', { relatedOptionIds: ['t05_q2_s6'] }),
      ],
    },
    {
      questionId: 't05_q5',
      questionText: '따뜻한 말을 들은 친구는 어떤 기분일까요?',
      helperText: '최대 2개까지 골라 보세요. 이야기 속에서 예상되는 기분을 선택해요.',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: false,
      storyRole: 'growth',
      options: [
        opt('t05_q5_good', '기분이 좋아져요.', 'emotion_joy_digital', '기분이 한결 좋아질 것 같아요'),
        opt('t05_q5_calm', '마음이 편안해져요.', 'emotion_joy_courage', '마음이 편안해질 것 같아요'),
        opt('t05_q5_courage', '용기가 생겨요.', 'emotion_determined_generic', '용기가 생길 것 같아요'),
        opt('t05_q5_thankful', '고마워요.', 'topic_kind_words', '고마운 마음이 들 것 같아요'),
        opt('t05_q5_strength', '힘이 나요.', 'emotion_proud_generic', '힘이 날 것 같아요'),
        opt('t05_q5_happy', '행복해요.', 'emotion_joy_digital', '행복한 기분이 들 것 같아요'),
      ],
    },
    {
      questionId: 't05_q6',
      questionText: '친구에게 따뜻한 말을 해준 나는 어떤 기분일까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: false,
      storyRole: 'ending',
      options: [
        opt('t05_q6_happy', '행복해요.', 'emotion_joy_digital', '행복한 기분'),
        opt('t05_q6_proud', '뿌듯해요.', 'emotion_proud_generic', '뿌듯한 기분'),
        opt('t05_q6_good', '기분이 좋아요.', 'emotion_joy_digital', '기분 좋은 마음'),
        opt('t05_q6_warm', '마음이 따뜻해요.', 'sub_precious_self', '마음이 포근하고 따뜻한 기분'),
        opt('t05_q6_closer', '친구와 더 가까워진 것 같아요.', 'sub_digital_respect', '친구와 더 가까워진 듯한 기분'),
        opt('t05_q6_confident', '자신감이 생겨요.', 'emotion_determined_generic', '자신감이 생기는 기분'),
      ],
    },
  ],

  // 소재 06: 디지털 공간에서 예절 지키기 (5문항)
  topic_digital_manners: [
    {
      questionId: 't06_q1',
      questionText: '어떤 상황의 이야기를 만들고 싶나요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      allowCustomInput: false,
      storyRole: 'beginning',
      options: [
        opt('t06_q1_photo', '친구의 사진을 공유하고 싶을 때', 'topic_digital_manners', '친구의 사진을 공유하고 싶을 때'),
        opt('t06_q1_late', '늦은 시간에 메시지를 보내고 싶을 때', 'topic_digital_time', '늦은 시간에 메시지를 보내고 싶을 때'),
        opt('t06_q1_noreply', '친구가 메시지에 답장하지 않을 때', 'sub_digital_respect', '친구가 메시지에 답장하지 않을 때'),
        opt('t06_q1_group', '단체 채팅방에 메시지를 보내고 싶을 때', 'topic_kind_words', '단체 채팅방에 메시지를 보내고 싶을 때'),
        opt('t06_q1_chatshare', '친구와 나눈 대화를 다른 사람에게 보여주고 싶을 때', 'topic_digital_manners', '친구와 나눈 대화를 다른 사람에게 보여주고 싶을 때'),
        opt('t06_q1_videocall', '친구에게 영상통화를 하고 싶을 때', 'topic_smartphone_situation', '친구에게 영상통화를 하고 싶을 때'),
      ],
    },
    {
      questionId: 't06_q2',
      questionText: '예절을 지키지 않으면 어떤 일이 생길까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't06_q1',
      allowCustomInput: false,
      storyRole: 'emotion',
      options: [
        // 사진 공유
        opt('t06_q2_photo_1', '친구가 불편할 수 있어요.', 'emotion_worry_generic', '친구가 불편해할 수 있어요', {
          relatedOptionIds: ['t06_q1_photo'],
        }),
        opt('t06_q2_photo_2', '친구의 사진이 원하지 않는 곳에 퍼질 수 있어요.', 'sub_safety_action', '친구의 사진이 원하지 않는 곳에 퍼질 수 있어요', {
          relatedOptionIds: ['t06_q1_photo'],
        }),
        // 늦은 시간 메시지
        opt('t06_q2_late_1', '친구의 휴식을 방해할 수 있어요.', 'emotion_worry_generic', '친구의 휴식을 방해할 수 있어요', {
          relatedOptionIds: ['t06_q1_late'],
        }),
        opt('t06_q2_late_2', '친구가 잠에서 깰 수 있어요.', 'opt_home', '자고 있던 친구가 잠에서 깰 수 있어요', {
          relatedOptionIds: ['t06_q1_late'],
        }),
        // 답장 없음
        opt('t06_q2_noreply_1', '계속 메시지를 보내면 친구가 부담스러울 수 있어요.', 'emotion_worry_generic', '계속 메시지를 보내면 친구가 부담스러울 수 있어요', {
          relatedOptionIds: ['t06_q1_noreply'],
        }),
        opt('t06_q2_noreply_2', '친구가 불편해할 수 있어요.', 'emotion_worry_generic', '친구가 불편해할 수 있어요', {
          relatedOptionIds: ['t06_q1_noreply'],
        }),
        // 단체 채팅방
        opt('t06_q2_group_1', '많은 메시지로 다른 사람이 불편할 수 있어요.', 'emotion_worry_generic', '메시지가 너무 많아 다른 사람이 불편할 수 있어요', {
          relatedOptionIds: ['t06_q1_group'],
        }),
        opt('t06_q2_group_2', '중요한 메시지를 놓칠 수 있어요.', 'sub_daily_management', '중요한 안내 메시지를 놓칠 수 있어요', {
          relatedOptionIds: ['t06_q1_group'],
        }),
        // 대화 공유
        opt('t06_q2_chat_1', '친구의 비밀이 알려질 수 있어요.', 'sub_safety_action', '친구의 소중한 비밀이 다른 사람에게 알려질 수 있어요', {
          relatedOptionIds: ['t06_q1_chatshare'],
        }),
        opt('t06_q2_chat_2', '친구가 속상해할 수 있어요.', 'emotion_worry_generic', '친구가 속상해할 수 있어요', {
          relatedOptionIds: ['t06_q1_chatshare'],
        }),
        // 영상통화
        opt('t06_q2_video_1', '친구가 하고 있는 일을 방해할 수 있어요.', 'emotion_worry_generic', '친구가 지금 하고 있는 일을 방해할 수 있어요', {
          relatedOptionIds: ['t06_q1_videocall'],
        }),
        opt('t06_q2_video_2', '친구가 당황할 수 있어요.', 'emotion_worry_generic', '갑작스러운 전화에 친구가 당황할 수 있어요', {
          relatedOptionIds: ['t06_q1_videocall'],
        }),
      ],
    },
    {
      questionId: 't06_q3',
      questionText: '이럴 때 어떻게 행동하면 좋을까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't06_q1',
      allowCustomInput: false,
      safetyNote:
        '예외 안내: 만약 괴롭힘이나 위험한 메시지를 받았다면 상대방의 허락 없이도 도움을 받기 위해 가족·선생님 등 믿을 수 있는 어른에게 대화 내용을 보여줄 수 있어요.',
      storyRole: 'action',
      options: [
        // 사진 공유
        opt('t06_q3_photo_1', '친구에게 먼저 물어보고 허락받은 사진만 공유해요.', 'topic_digital_manners', '친구에게 먼저 물어보고 허락받은 사진만 공유한다', {
          relatedOptionIds: ['t06_q1_photo'],
        }),
        opt('t06_q3_photo_2', '친구가 허락하지 않으면 사진을 공유하지 않아요.', 'sub_digital_respect', '친구가 허락하지 않으면 사진을 올리지 않는다', {
          relatedOptionIds: ['t06_q1_photo'],
        }),
        // 늦은 시간
        opt('t06_q3_late_1', '다음 날 메시지를 보내요.', 'topic_digital_time', '늦은 밤에는 기다렸다가 다음 날 메시지를 보낸다', {
          relatedOptionIds: ['t06_q1_late'],
        }),
        opt('t06_q3_late_2', '서로 약속한 연락 시간에 메시지를 보내요.', 'sub_digital_habit', '서로 약속한 편안한 연락 시간에 메시지를 보낸다', {
          relatedOptionIds: ['t06_q1_late'],
        }),
        // 답장 없음
        opt('t06_q3_noreply_1', '친구의 답장을 기다려요.', 'opt_action_step', '친구가 여유 있을 때 답장할 수 있도록 기다린다', {
          relatedOptionIds: ['t06_q1_noreply'],
        }),
        opt('t06_q3_noreply_2', '계속 메시지를 보내지 않고 다른 일을 해요.', 'sub_digital_habit', '연속으로 메시지를 보내지 않고 내 할 일을 한다', {
          relatedOptionIds: ['t06_q1_noreply'],
        }),
        // 단체 채팅방
        opt('t06_q3_group_1', '채팅방의 약속을 지켜요.', 'sub_daily_manners', '단체 채팅방에서 함께 정한 약속을 지킨다', {
          relatedOptionIds: ['t06_q1_group'],
        }),
        opt('t06_q3_group_2', '채팅방 주제에 맞는 메시지를 보내요.', 'topic_kind_words', '채팅방 주제에 알맞은 메시지를 보낸다', {
          relatedOptionIds: ['t06_q1_group'],
        }),
        // 대화 공유
        opt('t06_q3_chat_1', '친구에게 먼저 물어보고 허락받은 대화만 보여줘요.', 'topic_digital_manners', '친구에게 먼저 허락을 구한 대화만 보여준다', {
          relatedOptionIds: ['t06_q1_chatshare'],
        }),
        opt('t06_q3_chat_2', '친구가 허락하지 않으면 다른 사람에게 보여주지 않아요.', 'sub_digital_respect', '허락받지 않은 대화는 다른 사람에게 보여주지 않는다(단, 위험하거나 괴롭힘을 당할 때는 믿을 수 있는 어른에게 알려 도움을 받아요)', {
          relatedOptionIds: ['t06_q1_chatshare'],
        }),
        // 영상통화
        opt('t06_q3_video_1', '먼저 통화할 수 있는지 물어보고 친구가 괜찮다고 하면 전화해요.', 'topic_kind_words', '먼저 통화가 가능한지 물어보고 괜찮다고 하면 전화한다', {
          relatedOptionIds: ['t06_q1_videocall'],
        }),
        opt('t06_q3_video_2', '친구가 통화하기 어렵다면 다음에 연락해요.', 'sub_digital_respect', '친구가 바쁘거나 어렵다면 배려하며 다음에 연락한다', {
          relatedOptionIds: ['t06_q1_videocall'],
        }),
      ],
    },
    {
      questionId: 't06_q4',
      questionText: '예절을 지키면 무엇이 좋아질까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't06_q1',
      allowCustomInput: false,
      storyRole: 'growth',
      options: [
        // 사진 공유
        opt('t06_q4_photo_1', '친구의 사생활을 지킬 수 있어요.', 'topic_digital_manners', '친구의 소중한 사생활을 지킬 수 있어요', {
          relatedOptionIds: ['t06_q1_photo'],
        }),
        opt('t06_q4_photo_2', '서로 믿을 수 있어요.', 'sub_digital_respect', '서로 더욱 믿고 지낼 수 있어요', {
          relatedOptionIds: ['t06_q1_photo'],
        }),
        // 늦은 시간
        opt('t06_q4_late_1', '친구가 편안하게 쉴 수 있어요.', 'opt_home', '친구가 방해받지 않고 편안하게 쉴 수 있어요', {
          relatedOptionIds: ['t06_q1_late'],
        }),
        opt('t06_q4_late_2', '서로 편한 시간에 이야기할 수 있어요.', 'emotion_joy_digital', '서로 편한 시간에 즐겁게 이야기할 수 있어요', {
          relatedOptionIds: ['t06_q1_late'],
        }),
        // 답장 없음
        opt('t06_q4_noreply_1', '친구가 부담을 느끼지 않아요.', 'emotion_joy_courage', '친구가 마음의 부담을 느끼지 않아요', {
          relatedOptionIds: ['t06_q1_noreply'],
        }),
        opt('t06_q4_noreply_2', '서로의 시간을 존중할 수 있어요.', 'sub_digital_respect', '서로의 시간과 생활을 존중할 수 있어요', {
          relatedOptionIds: ['t06_q1_noreply'],
        }),
        // 단체 채팅방
        opt('t06_q4_group_1', '모두가 편하게 채팅할 수 있어요.', 'emotion_joy_digital', '모두가 기분 좋고 편하게 채팅할 수 있어요', {
          relatedOptionIds: ['t06_q1_group'],
        }),
        opt('t06_q4_group_2', '필요한 이야기를 잘 나눌 수 있어요.', 'topic_kind_words', '꼭 필요한 이야기를 빠뜨리지 않고 잘 나눌 수 있어요', {
          relatedOptionIds: ['t06_q1_group'],
        }),
        // 대화 공유
        opt('t06_q4_chat_1', '친구의 비밀을 지킬 수 있어요.', 'topic_digital_manners', '친구의 비밀을 안전하게 지킬 수 있어요', {
          relatedOptionIds: ['t06_q1_chatshare'],
        }),
        opt('t06_q4_chat_2', '서로 믿을 수 있어요.', 'sub_digital_respect', '서로 믿음이 더욱 단단해져요', {
          relatedOptionIds: ['t06_q1_chatshare'],
        }),
        // 영상통화
        opt('t06_q4_video_1', '친구가 편한 시간에 통화할 수 있어요.', 'emotion_joy_digital', '친구가 준비된 편한 시간에 통화할 수 있어요', {
          relatedOptionIds: ['t06_q1_videocall'],
        }),
        opt('t06_q4_video_2', '즐겁게 이야기할 수 있어요.', 'topic_kind_words', '서로 반갑고 즐겁게 이야기할 수 있어요', {
          relatedOptionIds: ['t06_q1_videocall'],
        }),
      ],
    },
    {
      questionId: 't06_q5',
      questionText: '디지털 예절을 지킨 나는 어떤 기분일까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: false,
      storyRole: 'ending',
      options: [
        opt('t06_q5_happy', '행복해요.', 'emotion_joy_digital', '행복한 기분'),
        opt('t06_q5_proud', '뿌듯해요.', 'emotion_proud_generic', '뿌듯한 기분'),
        opt('t06_q5_calm', '마음이 편안해요.', 'emotion_joy_courage', '마음이 편안한 기분'),
        opt('t06_q5_good', '기분이 좋아요.', 'emotion_joy_digital', '기분 좋은 마음'),
        opt('t06_q5_closer', '친구와 더 가까워진 것 같아요.', 'sub_digital_respect', '친구와 더 가까워진 느낌'),
        opt('t06_q5_confident', '자신감이 생겨요.', 'emotion_determined_generic', '자신감이 생기는 기분'),
      ],
    },
  ],
};
