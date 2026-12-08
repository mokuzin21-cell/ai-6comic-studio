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
 * 대주제 3. 스스로 해보는 나의 일상
 * - 이야기 소재 07: 깨끗한 나의 몸 관리하기 (6문항)
 * - 이야기 소재 08: 내 일은 스스로 챙기기 (6문항)
 * - 이야기 소재 09: 서로 배려하는 생활 속 예절 (6문항)
 */
export const THEME3_QUESTIONS: Record<string, QuestionItem[]> = {
  // 소재 07: 깨끗한 나의 몸 관리하기 (6문항)
  topic_clean_body: [
    {
      questionId: 't07_q1',
      questionText: '어떤 생활 습관에 대한 이야기를 만들고 싶나요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      allowCustomInput: false,
      storyRole: 'beginning',
      options: [
        opt('t07_q1_hand', '손 씻기', 'opt_handwash', '손 씻기'),
        opt('t07_q1_teeth', '양치질하기', 'opt_brushing', '양치질하기'),
        opt('t07_q1_shower', '샤워하기', 'topic_clean_body', '샤워하기'),
        opt('t07_q1_clothes', '깨끗한 옷 입기', 'sub_healthy_habit', '깨끗한 옷 입기'),
        opt('t07_q1_nails', '손톱 관리하기', 'opt_action_step', '손톱 관리하기'),
      ],
    },
    {
      questionId: 't07_q2',
      questionText: '언제 몸을 깨끗하게 관리해야 할까요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      dependsOn: 't07_q1',
      allowCustomInput: false,
      storyRole: 'situation',
      options: [
        // 손 씻기
        opt('t07_q2_hand_meal', '밥을 먹기 전', 'opt_home', '밥을 먹기 전', { relatedOptionIds: ['t07_q1_hand'] }),
        opt('t07_q2_hand_toilet', '화장실을 다녀온 후', 'opt_handwash', '화장실을 다녀온 후', { relatedOptionIds: ['t07_q1_hand'] }),
        opt('t07_q2_hand_outside', '외출하고 돌아왔을 때', 'opt_community', '외출하고 돌아왔을 때', { relatedOptionIds: ['t07_q1_hand'] }),
        // 양치질하기
        opt('t07_q2_teeth_meal', '밥을 먹은 후', 'opt_brushing', '밥을 먹은 후', { relatedOptionIds: ['t07_q1_teeth'] }),
        opt('t07_q2_teeth_bed', '잠자기 전', 'opt_home', '잠자기 전', { relatedOptionIds: ['t07_q1_teeth'] }),
        // 샤워하기
        opt('t07_q2_shower_sweat', '운동하고 땀이 났을 때', 'opt_community', '운동하고 땀이 났을 때', { relatedOptionIds: ['t07_q1_shower'] }),
        opt('t07_q2_shower_outside', '외출하고 돌아왔을 때', 'opt_home', '외출하고 돌아왔을 때', { relatedOptionIds: ['t07_q1_shower'] }),
        opt('t07_q2_shower_bed', '잠자기 전', 'opt_home', '잠자기 전', { relatedOptionIds: ['t07_q1_shower'] }),
        // 깨끗한 옷 입기
        opt('t07_q2_clothes_morning', '아침에 옷을 갈아입을 때', 'opt_home', '아침에 옷을 갈아입을 때', { relatedOptionIds: ['t07_q1_clothes'] }),
        opt('t07_q2_clothes_dirty', '옷이 더러워졌을 때', 'sub_healthy_habit', '옷이 더러워졌을 때', { relatedOptionIds: ['t07_q1_clothes'] }),
        opt('t07_q2_clothes_sweat', '운동하고 땀이 났을 때', 'opt_community', '운동하고 땀이 났을 때', { relatedOptionIds: ['t07_q1_clothes'] }),
        // 손톱 관리하기
        opt('t07_q2_nail_long', '손톱이 길어졌을 때', 'opt_action_step', '손톱이 길어졌을 때', { relatedOptionIds: ['t07_q1_nails'] }),
        opt('t07_q2_nail_dirty', '손톱 밑이 더러워졌을 때', 'opt_handwash', '손톱 밑이 더러워졌을 때', { relatedOptionIds: ['t07_q1_nails'] }),
      ],
    },
    {
      questionId: 't07_q3',
      questionText: '몸을 깨끗하게 관리하지 않으면 어떤 일이 생길까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't07_q1',
      allowCustomInput: false,
      storyRole: 'emotion',
      options: [
        // 손 씻기
        opt('t07_q3_hand_1', '손에 세균이 남을 수 있어요.', 'emotion_worry_generic', '손에 보이지 않는 세균이 남을 수 있어요', {
          relatedOptionIds: ['t07_q1_hand'],
        }),
        opt('t07_q3_hand_2', '세균이 입으로 들어가 배가 아플 수 있어요.', 'emotion_worry_generic', '세균이 입으로 들어가 배가 아플 수 있어요', {
          relatedOptionIds: ['t07_q1_hand'],
        }),
        // 양치질하기
        opt('t07_q3_teeth_1', '충치가 생길 수 있어요.', 'emotion_worry_generic', '치아에 충치가 생길 수 있어요', {
          relatedOptionIds: ['t07_q1_teeth'],
        }),
        opt('t07_q3_teeth_2', '입에서 냄새가 날 수 있어요.', 'emotion_worry_generic', '입에서 냄새가 날 수 있어요', {
          relatedOptionIds: ['t07_q1_teeth'],
        }),
        // 샤워하기
        opt('t07_q3_shower_1', '몸이 끈적거리고 불편할 수 있어요.', 'emotion_worry_generic', '몸이 끈적거리고 찝찝해 불편할 수 있어요', {
          relatedOptionIds: ['t07_q1_shower'],
        }),
        opt('t07_q3_shower_2', '몸에서 냄새가 날 수 있어요.', 'emotion_worry_generic', '몸에서 땀 냄새가 날 수 있어요', {
          relatedOptionIds: ['t07_q1_shower'],
        }),
        opt('t07_q3_shower_3', '머리나 피부가 가려울 수 있어요.', 'emotion_worry_generic', '머리나 피부가 가려울 수 있어요', {
          relatedOptionIds: ['t07_q1_shower'],
        }),
        // 깨끗한 옷 입기
        opt('t07_q3_clothes_1', '옷에서 냄새가 날 수 있어요.', 'emotion_worry_generic', '옷에서 땀이나 얼룩 냄새가 날 수 있어요', {
          relatedOptionIds: ['t07_q1_clothes'],
        }),
        opt('t07_q3_clothes_2', '피부가 가렵거나 불편할 수 있어요.', 'emotion_worry_generic', '피부가 가렵거나 찝찝해 불편할 수 있어요', {
          relatedOptionIds: ['t07_q1_clothes'],
        }),
        // 손톱 관리하기 (긴 손톱 vs 더러워진 손톱 밑 구분)
        opt('t07_q3_nail_long_1', '손톱 밑에 먼지와 세균이 쌓일 수 있어요.', 'emotion_worry_generic', '손톱 밑에 먼지와 세균이 쌓일 수 있어요', {
          requiredConditions: [
            { questionId: 't07_q1', anyOfOptionIds: ['t07_q1_nails'] },
            { questionId: 't07_q2', anyOfOptionIds: ['t07_q2_nail_long'] },
          ],
        }),
        opt('t07_q3_nail_long_2', '긴 손톱에 긁혀 다칠 수 있어요.', 'sub_safety_action', '긴 손톱에 피부나 주변이 긁혀 다칠 수 있어요', {
          requiredConditions: [
            { questionId: 't07_q1', anyOfOptionIds: ['t07_q1_nails'] },
            { questionId: 't07_q2', anyOfOptionIds: ['t07_q2_nail_long'] },
          ],
        }),
        opt('t07_q3_nail_dirty_1', '손톱 밑에 먼지와 세균이 쌓일 수 있어요.', 'opt_handwash', '손톱 밑에 먼지와 세균이 쌓일 수 있어요', {
          requiredConditions: [
            { questionId: 't07_q1', anyOfOptionIds: ['t07_q1_nails'] },
            { questionId: 't07_q2', anyOfOptionIds: ['t07_q2_nail_dirty'] },
          ],
        }),
        opt('t07_q3_nail_dirty_2', '세균이 입으로 들어가 배가 아플 수 있어요.', 'emotion_worry_generic', '손톱 밑 세균이 입으로 들어가 배가 아플 수 있어요', {
          requiredConditions: [
            { questionId: 't07_q1', anyOfOptionIds: ['t07_q1_nails'] },
            { questionId: 't07_q2', anyOfOptionIds: ['t07_q2_nail_dirty'] },
          ],
        }),
      ],
    },
    {
      questionId: 't07_q4',
      questionText: '몸을 깨끗하게 관리하려면 어떻게 해야 할까요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      dependsOn: 't07_q2',
      allowCustomInput: false,
      autoConfirmWhenSingleOption: true,
      singleOptionConfirmationText: '이렇게 실천할래요!',
      safetyNote: '샤워 장면은 샤워 준비, 머리 말리기, 깨끗한 옷 입기 등으로 표현하며 신체 노출은 포함하지 않아요.',
      storyRole: 'action',
      options: [
        opt(
          't07_q4_hand',
          '비누로 손바닥, 손등, 손가락 사이, 손톱 밑까지 30초 이상 꼼꼼하게 씻어요.',
          'opt_handwash',
          '비누 거품으로 손바닥, 손등, 손가락 사이, 손톱 밑까지 30초 이상 꼼꼼하게 씻는다',
          { requiredConditions: [{ questionId: 't07_q1', anyOfOptionIds: ['t07_q1_hand'] }] }
        ),
        opt(
          't07_q4_teeth',
          '칫솔과 치약으로 치아의 안쪽, 바깥쪽, 씹는 면까지 골고루 닦아요.',
          'opt_brushing',
          '칫솔과 치약으로 치아의 안쪽, 바깥쪽, 씹는 면까지 골고루 닦는다',
          { requiredConditions: [{ questionId: 't07_q1', anyOfOptionIds: ['t07_q1_teeth'] }] }
        ),
        opt(
          't07_q4_shower',
          '몸과 머리를 깨끗하게 씻고 수건으로 물기를 닦아요.',
          'topic_clean_body',
          '따뜻한 물로 씻을 준비를 한 뒤 개운하게 머리를 말리고 수건으로 물기를 닦아 깨끗한 옷으로 갈아입는다',
          { requiredConditions: [{ questionId: 't07_q1', anyOfOptionIds: ['t07_q1_shower'] }] }
        ),
        opt(
          't07_q4_clothes',
          '깨끗한 옷으로 갈아입고 벗은 옷은 빨래통에 넣어요.',
          'sub_healthy_habit',
          '깨끗한 옷으로 갈아입고 벗은 옷은 빨래통에 가지런히 넣는다',
          { requiredConditions: [{ questionId: 't07_q1', anyOfOptionIds: ['t07_q1_clothes'] }] }
        ),
        opt(
          't07_q4_nail_clip',
          '손톱깎이로 손톱을 안전하게 정리해요.',
          'opt_action_step',
          '손톱깎이로 손톱을 안전하고 단정하게 정리한다',
          {
            requiredConditions: [
              { questionId: 't07_q1', anyOfOptionIds: ['t07_q1_nails'] },
              { questionId: 't07_q2', anyOfOptionIds: ['t07_q2_nail_long'] },
            ],
          }
        ),
        opt(
          't07_q4_nail_help',
          '손톱을 정리하기 어려우면 가족이나 선생님께 도움을 요청해요.',
          'opt_ask_help',
          '혼자 정리하기 어려울 때는 가족이나 선생님께 도움을 요청해 안전하게 정리한다',
          {
            requiredConditions: [
              { questionId: 't07_q1', anyOfOptionIds: ['t07_q1_nails'] },
              { questionId: 't07_q2', anyOfOptionIds: ['t07_q2_nail_long'] },
            ],
          }
        ),
        opt(
          't07_q4_nail_wash',
          '비누와 물로 손톱 밑을 깨끗하게 씻어요.',
          'opt_handwash',
          '비누와 깨끗한 물로 손톱 밑까지 구석구석 깨끗하게 씻는다',
          {
            requiredConditions: [
              { questionId: 't07_q1', anyOfOptionIds: ['t07_q1_nails'] },
              { questionId: 't07_q2', anyOfOptionIds: ['t07_q2_nail_dirty'] },
            ],
          }
        ),
      ],
    },
    {
      questionId: 't07_q5',
      questionText: '몸을 깨끗하게 관리하면 무엇이 좋아질까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't07_q2',
      allowCustomInput: false,
      storyRole: 'growth',
      options: [
        // 손 씻기
        opt('t07_q5_hand_1', '손이 깨끗해져요.', 'opt_handwash', '두 손이 뽀득뽀득 깨끗해져요', {
          requiredConditions: [{ questionId: 't07_q1', anyOfOptionIds: ['t07_q1_hand'] }],
        }),
        opt('t07_q5_hand_2', '세균이 옮겨가는 것을 줄일 수 있어요.', 'sub_healthy_habit', '세균이 옮겨가는 것을 크게 줄일 수 있어요', {
          requiredConditions: [{ questionId: 't07_q1', anyOfOptionIds: ['t07_q1_hand'] }],
        }),
        // 양치질하기
        opt('t07_q5_teeth_1', '치아를 건강하게 지킬 수 있어요.', 'opt_brushing', '소중한 치아를 튼튼하고 건강하게 지킬 수 있어요', {
          requiredConditions: [{ questionId: 't07_q1', anyOfOptionIds: ['t07_q1_teeth'] }],
        }),
        opt('t07_q5_teeth_2', '입안이 깨끗하고 상쾌해져요.', 'emotion_joy_routine', '입안이 깨끗하고 상쾌해져요', {
          requiredConditions: [{ questionId: 't07_q1', anyOfOptionIds: ['t07_q1_teeth'] }],
        }),
        // 샤워하기
        opt('t07_q5_shower_1', '몸과 머리가 깨끗해져요.', 'topic_clean_body', '몸과 머리가 한결 깨끗해져요', {
          requiredConditions: [{ questionId: 't07_q1', anyOfOptionIds: ['t07_q1_shower'] }],
        }),
        opt('t07_q5_shower_2', '몸의 땀과 먼지를 씻어낼 수 있어요.', 'emotion_joy_routine', '땀과 먼지를 개운하게 씻어낼 수 있어요', {
          requiredConditions: [{ questionId: 't07_q1', anyOfOptionIds: ['t07_q1_shower'] }],
        }),
        // 깨끗한 옷 입기
        opt('t07_q5_clothes_1', '깨끗하고 편안한 옷을 입을 수 있어요.', 'sub_healthy_habit', '보송보송하고 편안한 옷을 입을 수 있어요', {
          requiredConditions: [{ questionId: 't07_q1', anyOfOptionIds: ['t07_q1_clothes'] }],
        }),
        opt('t07_q5_clothes_2', '옷에서 나는 불쾌한 냄새를 줄일 수 있어요.', 'emotion_joy_routine', '불쾌한 냄새 없이 상쾌하게 지낼 수 있어요', {
          requiredConditions: [{ questionId: 't07_q1', anyOfOptionIds: ['t07_q1_clothes'] }],
        }),
        // 손톱 (길어짐)
        opt('t07_q5_nail_long_1', '손톱이 깨끗하고 단정해져요.', 'opt_action_step', '손톱이 단정하고 깨끗해져요', {
          requiredConditions: [
            { questionId: 't07_q1', anyOfOptionIds: ['t07_q1_nails'] },
            { questionId: 't07_q2', anyOfOptionIds: ['t07_q2_nail_long'] },
          ],
        }),
        opt('t07_q5_nail_long_2', '손톱에 긁혀 다칠 위험이 줄어들어요.', 'sub_safety_action', '손톱에 긁혀 다칠 위험이 줄어들어요', {
          requiredConditions: [
            { questionId: 't07_q1', anyOfOptionIds: ['t07_q1_nails'] },
            { questionId: 't07_q2', anyOfOptionIds: ['t07_q2_nail_long'] },
          ],
        }),
        // 손톱 (밑이 더러움 -> 청결)
        opt('t07_q5_nail_dirty_1', '손톱 밑이 깨끗해져요.', 'opt_handwash', '손톱 밑까지 깨끗해져요', {
          requiredConditions: [
            { questionId: 't07_q1', anyOfOptionIds: ['t07_q1_nails'] },
            { questionId: 't07_q2', anyOfOptionIds: ['t07_q2_nail_dirty'] },
          ],
        }),
        opt('t07_q5_nail_dirty_2', '세균이 옮겨가는 것을 줄일 수 있어요.', 'sub_healthy_habit', '손톱 밑 세균이 옮겨가는 것을 줄일 수 있어요', {
          requiredConditions: [
            { questionId: 't07_q1', anyOfOptionIds: ['t07_q1_nails'] },
            { questionId: 't07_q2', anyOfOptionIds: ['t07_q2_nail_dirty'] },
          ],
        }),
      ],
    },
    {
      questionId: 't07_q6',
      questionText: '내 몸을 깨끗하게 관리한 나는 어떤 기분일까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: false,
      storyRole: 'ending',
      options: [
        opt('t07_q6_happy', '행복해요.', 'emotion_joy_routine', '행복한 기분'),
        opt('t07_q6_proud', '뿌듯해요.', 'emotion_proud_generic', '뿌듯한 기분'),
        opt('t07_q6_fresh', '기분이 상쾌해요.', 'emotion_joy_routine', '몸과 마음이 상쾌한 기분'),
        opt('t07_q6_confident', '자신감이 생겨요.', 'emotion_determined_generic', '자신감이 생기는 기분'),
        opt('t07_q6_calm', '마음이 편안해요.', 'emotion_joy_courage', '마음이 편안한 기분'),
      ],
    },
  ],

  // 소재 08: 내 일은 스스로 챙기기 (6문항)
  topic_self_care: [
    {
      questionId: 't08_q1',
      questionText: '어떤 일에 대한 이야기를 만들고 싶나요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      allowCustomInput: false,
      storyRole: 'beginning',
      options: [
        opt('t08_q1_schedule', '하루 일정 확인하기', 'sub_daily_management', '하루 일정 확인하기'),
        opt('t08_q1_time', '시간과 약속 지키기', 'opt_action_step', '시간과 약속 지키기'),
        opt('t08_q1_items', '필요한 물건 챙기기', 'topic_self_care', '필요한 물건 챙기기'),
        opt('t08_q1_tidy', '내 물건과 주변 정리하기', 'opt_home', '내 물건과 주변 정리하기'),
      ],
    },
    {
      questionId: 't08_q2',
      questionText: '언제 또는 어떤 상황에서 해야 할까요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      dependsOn: 't08_q1',
      allowCustomInput: false,
      storyRole: 'situation',
      options: [
        // 하루 일정 확인하기
        opt('t08_q2_sched_morning', '아침에 일어났을 때', 'opt_home', '아침에 일어났을 때', {
          relatedOptionIds: ['t08_q1_schedule'],
        }),
        opt('t08_q2_sched_new', '새로운 일정이 생겼을 때', 'sub_daily_management', '새로운 일정이 생겼을 때', {
          relatedOptionIds: ['t08_q1_schedule'],
        }),
        opt('t08_q2_sched_night', '잠자기 전', 'opt_home', '잠자기 전', {
          relatedOptionIds: ['t08_q1_schedule'],
        }),
        // 시간과 약속 지키기
        opt('t08_q2_time_school', '학교에 갈 때', 'opt_school', '학교에 갈 때', {
          relatedOptionIds: ['t08_q1_time'],
        }),
        opt('t08_q2_time_friend', '친구와 만나기로 했을 때', 'sub_daily_manners', '친구와 만나기로 했을 때', {
          relatedOptionIds: ['t08_q1_time'],
        }),
        opt('t08_q2_time_class', '수업이나 활동에 참여할 때', 'opt_school', '수업이나 활동에 참여할 때', {
          relatedOptionIds: ['t08_q1_time'],
        }),
        // 필요한 물건 챙기기
        opt('t08_q2_item_school', '학교에 가기 전', 'opt_school', '학교에 가기 전', {
          relatedOptionIds: ['t08_q1_items'],
        }),
        opt('t08_q2_item_trip', '체험학습을 가기 전', 'opt_community', '체험학습을 가기 전', {
          relatedOptionIds: ['t08_q1_items'],
        }),
        opt('t08_q2_item_out', '외출하기 전', 'opt_home', '외출하기 전', {
          relatedOptionIds: ['t08_q1_items'],
        }),
        opt('t08_q2_item_home', '집으로 돌아가기 전', 'opt_home', '집으로 돌아가기 전', {
          relatedOptionIds: ['t08_q1_items'],
        }),
        // 내 물건과 주변 정리하기
        opt('t08_q2_tidy_study', '공부를 마친 후', 'opt_school', '공부를 마친 후', {
          relatedOptionIds: ['t08_q1_tidy'],
        }),
        opt('t08_q2_tidy_use', '물건을 사용한 후', 'opt_home', '물건을 사용한 후', {
          relatedOptionIds: ['t08_q1_tidy'],
        }),
        opt('t08_q2_tidy_room', '방이 어질러졌을 때', 'opt_home', '방이 어질러졌을 때', {
          relatedOptionIds: ['t08_q1_tidy'],
        }),
        opt('t08_q2_tidy_craft', '만들기 활동을 마친 후', 'sub_favorite_activity', '만들기 활동을 마친 후', {
          relatedOptionIds: ['t08_q1_tidy'],
        }),
      ],
    },
    {
      questionId: 't08_q3',
      questionText: '해야 할 일을 챙기지 않으면 어떤 일이 생길까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't08_q2',
      allowCustomInput: false,
      autoConfirmWhenSingleOption: true,
      singleOptionConfirmationText: '이해했어요!',
      storyRole: 'emotion',
      options: [
        // 하루 일정
        opt('t08_q3_sched_1', '해야 할 일을 잊어버릴 수 있어요.', 'emotion_worry_generic', '해야 할 일을 깜빡 잊어버릴 수 있어요', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_schedule'] }],
        }),
        opt('t08_q3_sched_2', '중요한 일정을 놓칠 수 있어요.', 'emotion_worry_generic', '중요한 일정을 놓칠 수 있어요', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_schedule'] }],
        }),
        // 시간과 약속 (학교/수업 vs 친구 만남 구분)
        opt('t08_q3_time_school', '학교나 수업에 늦을 수 있어요.', 'opt_school', '학교나 수업 시간에 늦을 수 있어요', {
          requiredConditions: [
            { questionId: 't08_q1', anyOfOptionIds: ['t08_q1_time'] },
            { questionId: 't08_q2', anyOfOptionIds: ['t08_q2_time_school', 't08_q2_time_class'] },
          ],
        }),
        opt('t08_q3_time_wait', '다른 사람이 기다리게 될 수 있어요.', 'sub_daily_manners', '다른 사람이 오래 기다리게 될 수 있어요', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_time'] }],
        }),
        // 물건 챙기기 (집으로 돌아가기 전 우선 규칙 적용)
        opt('t08_q3_items_leave', '필요한 물건을 두고 올 수 있어요.', 'topic_self_care', '필요한 소지품을 두고 올 수 있어요', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_items'] }],
        }),
        opt('t08_q3_items_activity', '준비물이 없어 활동하기 어려울 수 있어요.', 'emotion_worry_generic', '준비물이 없어 활동에 참여하기 어려울 수 있어요', {
          requiredConditions: [
            { questionId: 't08_q1', anyOfOptionIds: ['t08_q1_items'] },
            { questionId: 't08_q2', anyOfOptionIds: ['t08_q2_item_school', 't08_q2_item_trip', 't08_q2_item_out'] },
          ],
        }),
        // 정리하기
        opt('t08_q3_tidy_1', '필요한 물건을 찾기 어려워요.', 'emotion_worry_generic', '다음에 필요한 물건을 찾기가 어려워요', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_tidy'] }],
        }),
        opt('t08_q3_tidy_2', '주변이 어지러워 불편할 수 있어요.', 'emotion_worry_generic', '주변이 어지러워 생활하기 불편할 수 있어요', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_tidy'] }],
        }),
      ],
    },
    {
      questionId: 't08_q4',
      questionText: '내 일을 잘 챙기려면 어떻게 해야 할까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't08_q2',
      allowCustomInput: false,
      autoConfirmWhenSingleOption: true,
      singleOptionConfirmationText: '이렇게 실천할래요!',
      helperText: '혼자 하기 어렵다면 가족이나 선생님께 도움을 받는 것도 멋진 자기 관리예요.',
      storyRole: 'action',
      options: [
        // 하루 일정 세부 연동 우선 적용
        opt('t08_q4_sched_morning', '오늘의 일정을 확인해요.', 'sub_daily_management', '아침에 오늘의 일정을 차근차근 확인한다', {
          requiredConditions: [
            { questionId: 't08_q1', anyOfOptionIds: ['t08_q1_schedule'] },
            { questionId: 't08_q2', anyOfOptionIds: ['t08_q2_sched_morning'] },
          ],
        }),
        opt('t08_q4_sched_new', '새로운 일정을 달력에 기록해요.', 'sub_daily_management', '새로운 일정을 달력이나 일정표에 바로 기록한다', {
          requiredConditions: [
            { questionId: 't08_q1', anyOfOptionIds: ['t08_q1_schedule'] },
            { questionId: 't08_q2', anyOfOptionIds: ['t08_q2_sched_new'] },
          ],
        }),
        opt('t08_q4_sched_night', '다음 날 일정을 미리 확인해요.', 'sub_daily_management', '잠자기 전에 다음 날 일정을 미리 확인하고 준비한다', {
          requiredConditions: [
            { questionId: 't08_q1', anyOfOptionIds: ['t08_q1_schedule'] },
            { questionId: 't08_q2', anyOfOptionIds: ['t08_q2_sched_night'] },
          ],
        }),
        // 시간과 약속
        opt('t08_q4_time_1', '시간을 미리 확인하고 준비해요.', 'opt_action_step', '시계를 보고 여유 있게 미리 준비한다', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_time'] }],
        }),
        opt('t08_q4_time_2', '알람을 설정해서 시간을 지켜요.', 'sub_digital_habit', '알람을 맞추어 정해진 약속 시간을 지킨다', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_time'] }],
        }),
        // 물건 챙기기
        opt('t08_q4_items_1', '필요한 물건의 목록을 만들고 하나씩 챙겨요.', 'topic_self_care', '필요한 물건 목록을 확인하며 하나씩 챙긴다', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_items'] }],
        }),
        opt('t08_q4_items_2', '출발하기 전에 필요한 물건을 잘 챙겼는지 확인해요.', 'opt_action_step', '출발하기 전에 빠진 물건이 없는지 다시 한 번 확인한다', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_items'] }],
        }),
        // 정리하기
        opt('t08_q4_tidy_1', '사용한 물건은 제자리에 놓아요.', 'opt_home', '사용을 마친 물건은 원래 있던 제자리에 돌려놓는다', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_tidy'] }],
        }),
        opt('t08_q4_tidy_2', '주변을 살펴보고 어질러진 곳을 정리해요.', 'opt_action_step', '주변을 살펴보며 어질러진 곳을 깔끔하게 정리한다', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_tidy'] }],
        }),
      ],
    },
    {
      questionId: 't08_q5',
      questionText: '내 일을 잘 챙기면 무엇이 좋아질까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't08_q2',
      allowCustomInput: false,
      autoConfirmWhenSingleOption: true,
      singleOptionConfirmationText: '좋아요!',
      storyRole: 'growth',
      options: [
        // 일정
        opt('t08_q5_sched_1', '해야 할 일을 미리 알 수 있어요.', 'sub_daily_management', '오늘과 내일 해야 할 일을 미리 알 수 있어요', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_schedule'] }],
        }),
        opt('t08_q5_sched_2', '중요한 일정을 잊지 않을 수 있어요.', 'emotion_proud_generic', '중요한 일정을 빠뜨리지 않고 기억할 수 있어요', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_schedule'] }],
        }),
        // 시간
        opt('t08_q5_time_1', '늦지 않고 도착할 수 있어요.', 'opt_action_step', '약속 시간에 늦지 않고 여유 있게 도착할 수 있어요', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_time'] }],
        }),
        opt('t08_q5_time_2', '다른 사람과의 약속을 지킬 수 있어요.', 'sub_daily_manners', '다른 사람과의 소중한 약속을 지킬 수 있어요', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_time'] }],
        }),
        // 물건 (집으로 돌아가기 전 우선 규칙 적용)
        opt('t08_q5_items_1', '필요한 물건을 빠뜨리지 않아요.', 'topic_self_care', '내 소중한 물건을 하나도 빠뜨리지 않고 챙길 수 있어요', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_items'] }],
        }),
        opt('t08_q5_items_2', '준비한 활동에 잘 참여할 수 있어요.', 'opt_school', '준비물을 잘 챙겨 즐겁게 활동에 참여할 수 있어요', {
          requiredConditions: [
            { questionId: 't08_q1', anyOfOptionIds: ['t08_q1_items'] },
            { questionId: 't08_q2', anyOfOptionIds: ['t08_q2_item_school', 't08_q2_item_trip', 't08_q2_item_out'] },
          ],
        }),
        // 정리
        opt('t08_q5_tidy_1', '필요한 물건을 쉽게 찾을 수 있어요.', 'opt_home', '원할 때 필요한 물건을 금방 찾을 수 있어요', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_tidy'] }],
        }),
        opt('t08_q5_tidy_2', '깨끗하고 편리한 공간에서 생활할 수 있어요.', 'emotion_joy_routine', '깨끗하고 편안한 공간에서 기분 좋게 생활할 수 있어요', {
          requiredConditions: [{ questionId: 't08_q1', anyOfOptionIds: ['t08_q1_tidy'] }],
        }),
      ],
    },
    {
      questionId: 't08_q6',
      questionText: '내 일을 스스로 챙긴 나는 어떤 기분일까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: false,
      storyRole: 'ending',
      options: [
        opt('t08_q6_happy', '행복해요.', 'emotion_joy_routine', '행복한 기분'),
        opt('t08_q6_proud', '뿌듯해요.', 'emotion_proud_generic', '뿌듯한 기분'),
        opt('t08_q6_confident', '자신감이 생겨요.', 'emotion_determined_generic', '자신감이 생기는 기분'),
        opt('t08_q6_calm', '마음이 편안해요.', 'emotion_joy_courage', '마음이 편안한 기분'),
        opt('t08_q6_good', '기분이 좋아요.', 'emotion_joy_routine', '기분이 좋은 마음'),
        opt('t08_q6_next', '다음에도 잘할 수 있을 것 같아요.', 'emotion_determined_generic', '다음에도 잘해낼 수 있을 것 같은 믿음'),
      ],
    },
  ],

  // 소재 09: 서로 배려하는 생활 속 예절 (6문항)
  topic_considerate_manners: [
    {
      questionId: 't09_q1',
      questionText: '어떤 생활 예절에 대한 이야기를 만들고 싶나요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      allowCustomInput: false,
      storyRole: 'beginning',
      options: [
        opt('t09_q1_greet', '인사하기', 'sub_daily_manners', '인사하기'),
        opt('t09_q1_thanks', '감사 표현하기', 'topic_considerate_manners', '감사 표현하기'),
        opt('t09_q1_sorry', '사과하기', 'sub_digital_respect', '사과하기'),
        opt('t09_q1_talk', '대화 예절 지키기', 'topic_kind_words', '대화 예절 지키기'),
        opt('t09_q1_public', '공공장소 예절 지키기', 'opt_community', '공공장소 예절 지키기'),
        opt('t09_q1_respect', '다른 사람 존중하기', 'sub_precious_self', '다른 사람 존중하기'),
      ],
    },
    {
      questionId: 't09_q2',
      questionText: '어떤 상황에서 예절을 지켜야 할까요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      dependsOn: 't09_q1',
      allowCustomInput: false,
      storyRole: 'situation',
      options: [
        // 인사하기
        opt('t09_q2_greet_family', '아침에 가족을 만났을 때', 'opt_home', '아침에 가족을 만났을 때', { relatedOptionIds: ['t09_q1_greet'] }),
        opt('t09_q2_greet_school', '학교에서 선생님이나 친구를 만났을 때', 'opt_school', '학교에서 선생님이나 친구를 만났을 때', { relatedOptionIds: ['t09_q1_greet'] }),
        opt('t09_q2_greet_new', '처음 소개받은 사람을 만났을 때', 'sub_daily_manners', '처음 소개받은 사람을 만났을 때', { relatedOptionIds: ['t09_q1_greet'] }),
        opt('t09_q2_greet_bye', '헤어질 때', 'opt_community', '헤어질 때', { relatedOptionIds: ['t09_q1_greet'] }),
        // 감사 표현하기
        opt('t09_q2_thanks_help', '다른 사람이 나를 도와줬을 때', 'opt_ask_help', '다른 사람이 나를 도와줬을 때', { relatedOptionIds: ['t09_q1_thanks'] }),
        opt('t09_q2_thanks_gift', '선물을 받았을 때', 'emotion_joy_routine', '선물을 받았을 때', { relatedOptionIds: ['t09_q1_thanks'] }),
        opt('t09_q2_thanks_lend', '다른 사람이 물건을 빌려줬을 때', 'sub_daily_manners', '다른 사람이 물건을 빌려줬을 때', { relatedOptionIds: ['t09_q1_thanks'] }),
        // 사과하기
        opt('t09_q2_sorry_bump', '실수로 다른 사람과 부딪혔을 때', 'opt_community', '실수로 다른 사람과 부딪혔을 때', { relatedOptionIds: ['t09_q1_sorry'] }),
        opt('t09_q2_sorry_break', '친구의 물건을 실수로 망가뜨렸을 때', 'emotion_worry_generic', '친구의 물건을 실수로 망가뜨렸을 때', { relatedOptionIds: ['t09_q1_sorry'] }),
        opt('t09_q2_sorry_word', '내가 한 말로 친구의 마음을 상하게 했을 때', 'emotion_worry_generic', '내가 한 말로 친구의 마음을 상하게 했을 때', { relatedOptionIds: ['t09_q1_sorry'] }),
        // 대화 예절
        opt('t09_q2_talk_friend', '친구가 이야기하고 있을 때', 'sub_daily_manners', '친구가 이야기하고 있을 때', { relatedOptionIds: ['t09_q1_talk'] }),
        opt('t09_q2_talk_teacher', '선생님이 설명하고 있을 때', 'opt_school', '선생님이 설명하고 있을 때', { relatedOptionIds: ['t09_q1_talk'] }),
        opt('t09_q2_talk_diff', '나와 다른 생각을 가진 사람과 이야기할 때', 'sub_digital_respect', '나와 다른 생각을 가진 사람과 이야기할 때', { relatedOptionIds: ['t09_q1_talk'] }),
        // 공공장소 예절
        opt('t09_q2_public_bus', '버스나 지하철을 이용할 때', 'opt_community', '버스나 지하철을 이용할 때', { relatedOptionIds: ['t09_q1_public'] }),
        opt('t09_q2_public_lib', '도서관을 이용할 때', 'opt_school', '도서관을 이용할 때', { relatedOptionIds: ['t09_q1_public'] }),
        opt('t09_q2_public_cafeteria', '급식실이나 식당을 이용할 때', 'opt_school', '급식실이나 식당을 이용할 때', { relatedOptionIds: ['t09_q1_public'] }),
        opt('t09_q2_public_mart', '마트나 편의점을 이용할 때', 'opt_community', '마트나 편의점을 이용할 때', { relatedOptionIds: ['t09_q1_public'] }),
        // 존중하기
        opt('t09_q2_respect_borrow', '다른 사람의 물건을 빌리고 싶을 때', 'sub_daily_manners', '다른 사람의 물건을 빌리고 싶을 때', { relatedOptionIds: ['t09_q1_respect'] }),
        opt('t09_q2_respect_no', '다른 사람이 싫다고 말했을 때', 'sub_precious_self', '다른 사람이 싫다고 말했을 때', { relatedOptionIds: ['t09_q1_respect'] }),
        opt('t09_q2_respect_slow', '다른 사람이 나보다 일을 천천히 할 때', 'opt_action_step', '다른 사람이 나보다 일을 천천히 할 때', { relatedOptionIds: ['t09_q1_respect'] }),
      ],
    },
    {
      questionId: 't09_q3',
      questionText: '예절을 지키지 않으면 어떤 일이 생길까요?',
      helperText: '올바르게 행동하기 전에 생길 수 있는 일을 미리 생각해 보아요.',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't09_q2',
      allowCustomInput: false,
      autoConfirmWhenSingleOption: true,
      singleOptionConfirmationText: '이해했어요!',
      storyRole: 'emotion',
      options: [
        // 인사하기
        opt('t09_q3_greet_family_1', '반가운 마음을 전하지 못해요.', 'emotion_worry_generic', '가족에게 반가운 마음을 전하지 못할 수 있어요', {
          relatedOptionIds: ['t09_q2_greet_family'],
        }),
        opt('t09_q3_greet_school_1', '반가운 마음을 전하지 못해요.', 'emotion_worry_generic', '반가운 마음을 전하지 못할 수 있어요', {
          relatedOptionIds: ['t09_q2_greet_school'],
        }),
        opt('t09_q3_greet_new_1', '서로 친해질 기회를 놓칠 수 있어요.', 'emotion_worry_generic', '서로 친해질 좋은 기회를 놓칠 수 있어요', {
          relatedOptionIds: ['t09_q2_greet_new'],
        }),
        opt('t09_q3_greet_bye_1', '작별 인사를 전하지 못해요.', 'emotion_worry_generic', '아쉬운 작별 인사를 전하지 못할 수 있어요', {
          relatedOptionIds: ['t09_q2_greet_bye'],
        }),
        // 감사 표현
        opt('t09_q3_thanks_help_1', '상대방이 내 고마운 마음을 알기 어려워요.', 'emotion_worry_generic', '상대방이 내 고마운 마음을 알기 어려워요', {
          relatedOptionIds: ['t09_q2_thanks_help'],
        }),
        opt('t09_q3_thanks_gift_1', '선물을 준 사람에게 감사한 마음을 전하지 못해요.', 'emotion_worry_generic', '선물을 준 사람에게 고마운 마음을 전하지 못해요', {
          relatedOptionIds: ['t09_q2_thanks_gift'],
        }),
        opt('t09_q3_thanks_lend_1', '상대방에게 고마운 마음을 전하지 못해요.', 'emotion_worry_generic', '물건을 빌려준 사람에게 고마운 마음을 전하지 못해요', {
          relatedOptionIds: ['t09_q2_thanks_lend'],
        }),
        // 사과하기
        opt('t09_q3_sorry_bump_1', '상대방이 당황할 수 있어요.', 'emotion_worry_generic', '상대방이 놀라거나 당황할 수 있어요', {
          relatedOptionIds: ['t09_q2_sorry_bump'],
        }),
        opt('t09_q3_sorry_bump_2', '상대방이 다쳤는지 알 수 없어요.', 'sub_safety_action', '상대방이 다쳤는지 확인하기 어려워요', {
          relatedOptionIds: ['t09_q2_sorry_bump'],
        }),
        opt('t09_q3_sorry_break_1', '친구가 속상할 수 있어요.', 'emotion_worry_generic', '친구가 속상해할 수 있어요', {
          relatedOptionIds: ['t09_q2_sorry_break'],
        }),
        opt('t09_q3_sorry_break_2', '망가진 물건을 사용하기 어려워요.', 'emotion_worry_generic', '친구가 망가진 물건을 다시 사용하기 어려워요', {
          relatedOptionIds: ['t09_q2_sorry_break'],
        }),
        opt('t09_q3_sorry_word_1', '친구가 속상할 수 있어요.', 'emotion_worry_generic', '친구의 마음이 속상해질 수 있어요', {
          relatedOptionIds: ['t09_q2_sorry_word'],
        }),
        opt('t09_q3_sorry_word_2', '친구와 사이가 멀어질 수 있어요.', 'emotion_worry_generic', '소중한 친구와 사이가 멀어질 수 있어요', {
          relatedOptionIds: ['t09_q2_sorry_word'],
        }),
        // 대화 예절
        opt('t09_q3_talk_friend_1', '친구의 이야기를 놓칠 수 있어요.', 'emotion_worry_generic', '친구가 하는 이야기를 놓칠 수 있어요', {
          relatedOptionIds: ['t09_q2_talk_friend'],
        }),
        opt('t09_q3_talk_friend_2', '친구가 불편할 수 있어요.', 'emotion_worry_generic', '이야기하던 친구가 불편해할 수 있어요', {
          relatedOptionIds: ['t09_q2_talk_friend'],
        }),
        opt('t09_q3_talk_teacher_1', '중요한 내용을 놓칠 수 있어요.', 'opt_school', '중요한 설명 내용을 놓칠 수 있어요', {
          relatedOptionIds: ['t09_q2_talk_teacher'],
        }),
        opt('t09_q3_talk_teacher_2', '다른 친구들의 공부를 방해할 수 있어요.', 'emotion_worry_generic', '다른 친구들의 공부를 방해할 수 있어요', {
          relatedOptionIds: ['t09_q2_talk_teacher'],
        }),
        opt('t09_q3_talk_diff_1', '서로 다툴 수 있어요.', 'emotion_worry_generic', '서로 다툼이 생길 수 있어요', {
          relatedOptionIds: ['t09_q2_talk_diff'],
        }),
        opt('t09_q3_talk_diff_2', '상대방의 생각을 이해하기 어려워요.', 'emotion_worry_generic', '상대방의 생각을 이해하기 어려워져요', {
          relatedOptionIds: ['t09_q2_talk_diff'],
        }),
        // 공공장소 예절
        opt('t09_q3_public_bus_1', '다른 사람이 타고 내리기 어려워요.', 'opt_community', '다른 사람이 편하게 타고 내리기 어려워요', {
          relatedOptionIds: ['t09_q2_public_bus'],
        }),
        opt('t09_q3_public_bus_2', '큰 소리 때문에 다른 사람이 불편할 수 있어요.', 'emotion_worry_generic', '큰 소리 때문에 주변 사람이 불편할 수 있어요', {
          relatedOptionIds: ['t09_q2_public_bus'],
        }),
        opt('t09_q3_public_lib_1', '다른 사람이 책을 읽는 데 방해가 될 수 있어요.', 'opt_school', '다른 사람이 조용히 책을 읽는 데 방해가 될 수 있어요', {
          relatedOptionIds: ['t09_q2_public_lib'],
        }),
        opt('t09_q3_public_lib_2', '책이 더러워지거나 망가질 수 있어요.', 'emotion_worry_generic', '소중한 책이 더러워지거나 망가질 수 있어요', {
          relatedOptionIds: ['t09_q2_public_lib'],
        }),
        opt('t09_q3_public_caf_1', '다른 사람과 순서 때문에 다툴 수 있어요.', 'emotion_worry_generic', '순서 때문에 다툼이 생길 수 있어요', {
          relatedOptionIds: ['t09_q2_public_cafeteria'],
        }),
        opt('t09_q3_public_caf_2', '다음 사람이 식사하기 불편할 수 있어요.', 'emotion_worry_generic', '다음 사람이 깨끗하게 식사하기 불편할 수 있어요', {
          relatedOptionIds: ['t09_q2_public_cafeteria'],
        }),
        opt('t09_q3_public_mart_1', '다른 사람이 계산하는 데 방해가 될 수 있어요.', 'opt_community', '다른 사람이 차례대로 계산하는 데 방해가 될 수 있어요', {
          relatedOptionIds: ['t09_q2_public_mart'],
        }),
        opt('t09_q3_public_mart_2', '다른 사람이 물건을 고르기 불편할 수 있어요.', 'emotion_worry_generic', '다른 사람이 물건을 고르기 불편할 수 있어요', {
          relatedOptionIds: ['t09_q2_public_mart'],
        }),
        // 존중하기
        opt('t09_q3_respect_borrow_1', '상대방이 당황하거나 속상할 수 있어요.', 'emotion_worry_generic', '상대방이 놀라거나 속상할 수 있어요', {
          relatedOptionIds: ['t09_q2_respect_borrow'],
        }),
        opt('t09_q3_respect_borrow_2', '상대방이 필요한 물건을 사용하지 못할 수 있어요.', 'emotion_worry_generic', '정작 물건 주인이 필요할 때 사용하지 못할 수 있어요', {
          relatedOptionIds: ['t09_q2_respect_borrow'],
        }),
        opt('t09_q3_respect_no_1', '상대방이 불편할 수 있어요.', 'emotion_worry_generic', '상대방이 무척 불편해할 수 있어요', {
          relatedOptionIds: ['t09_q2_respect_no'],
        }),
        opt('t09_q3_respect_no_2', '상대방이 속상할 수 있어요.', 'emotion_worry_generic', '마음을 존중받지 못해 속상할 수 있어요', {
          relatedOptionIds: ['t09_q2_respect_no'],
        }),
        opt('t09_q3_respect_slow_1', '상대방이 당황할 수 있어요.', 'emotion_worry_generic', '상대방이 당황해 마음이 급해질 수 있어요', {
          relatedOptionIds: ['t09_q2_respect_slow'],
        }),
        opt('t09_q3_respect_slow_2', '재촉하면 상대방이 일을 하기 어려워질 수 있어요.', 'emotion_worry_generic', '재촉하면 오히려 일을 차근차근하기 어려워질 수 있어요', {
          relatedOptionIds: ['t09_q2_respect_slow'],
        }),
      ],
    },
    {
      questionId: 't09_q4',
      questionText: '이럴 때 어떻게 행동하면 좋을까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't09_q2',
      allowCustomInput: false,
      autoConfirmWhenSingleOption: true,
      singleOptionConfirmationText: '이렇게 실천할래요!',
      safetyNote: '눈 맞춤이나 신체 접촉, 억지 사과를 강요하지 않고 각자에게 편한 방식으로 마음을 표현해요.',
      storyRole: 'action',
      options: [
        // 인사하기
        opt('t09_q4_greet_family_1', '좋은 아침이에요! 라고 인사해요.', 'opt_home', '“좋은 아침이에요!”라고 밝게 인사한다', {
          relatedOptionIds: ['t09_q2_greet_family'],
        }),
        opt('t09_q4_greet_school_1', '선생님께 안녕하세요! 라고 인사해요.', 'opt_school', '선생님께 “안녕하세요!”라고 인사한다', {
          relatedOptionIds: ['t09_q2_greet_school'],
        }),
        opt('t09_q4_greet_school_2', '친구에게 안녕! 이라고 인사해요.', 'sub_daily_manners', '친구에게 “안녕!”이라고 반갑게 인사한다', {
          relatedOptionIds: ['t09_q2_greet_school'],
        }),
        opt('t09_q4_greet_new_1', '안녕하세요! 라고 인사해요.', 'sub_daily_manners', '“안녕하세요!”라고 인사한다', {
          relatedOptionIds: ['t09_q2_greet_new'],
        }),
        opt('t09_q4_greet_new_2', '만나서 반가워요! 라고 말해요.', 'topic_considerate_manners', '“만나서 반가워요!”라고 인사한다', {
          relatedOptionIds: ['t09_q2_greet_new'],
        }),
        opt('t09_q4_greet_bye_1', '안녕히 가세요! 라고 인사해요.', 'opt_community', '“안녕히 가세요!”라고 작별 인사를 한다', {
          relatedOptionIds: ['t09_q2_greet_bye'],
        }),
        opt('t09_q4_greet_bye_2', '다음에 또 만나요! 라고 인사해요.', 'sub_daily_manners', '“다음에 또 만나요!”라고 인사한다', {
          relatedOptionIds: ['t09_q2_greet_bye'],
        }),
        // 감사
        opt('t09_q4_thanks_help_1', '도와줘서 고마워요! 라고 말해요.', 'topic_considerate_manners', '“도와줘서 고마워요!”라고 마음을 전한다', {
          relatedOptionIds: ['t09_q2_thanks_help'],
        }),
        opt('t09_q4_thanks_gift_1', '선물 고마워요! 라고 말해요.', 'topic_considerate_manners', '“선물 고마워요!”라고 기쁘게 말로 전한다', {
          relatedOptionIds: ['t09_q2_thanks_gift'],
        }),
        opt('t09_q4_thanks_lend_1', '빌려줘서 고마워요! 라고 말해요.', 'topic_considerate_manners', '“빌려줘서 고마워요!”라고 말한다', {
          relatedOptionIds: ['t09_q2_thanks_lend'],
        }),
        opt('t09_q4_thanks_lend_2', '사용한 물건을 잘 돌려줘요.', 'opt_action_step', '사용한 물건을 깨끗하게 잘 돌려준다', {
          relatedOptionIds: ['t09_q2_thanks_lend'],
        }),
        // 사과
        opt('t09_q4_sorry_bump_1', '미안해요! 라고 말해요.', 'sub_digital_respect', '“미안해요!”라고 바로 마음을 전한다', {
          relatedOptionIds: ['t09_q2_sorry_bump'],
        }),
        opt('t09_q4_sorry_bump_2', '괜찮은지 물어봐요.', 'opt_ask_help', '상대방이 다치지 않았는지 괜찮은지 물어본다', {
          relatedOptionIds: ['t09_q2_sorry_bump'],
        }),
        opt('t09_q4_sorry_break_1', '실수로 망가뜨려서 미안해! 라고 말해요.', 'sub_digital_respect', '“실수로 망가뜨려서 미안해!”라고 진심을 전한다', {
          relatedOptionIds: ['t09_q2_sorry_break'],
        }),
        opt('t09_q4_sorry_break_2', '선생님이나 가족에게 도움을 요청해요.', 'opt_ask_help', '어떻게 해결할지 선생님이나 가족에게 도움을 요청한다', {
          relatedOptionIds: ['t09_q2_sorry_break'],
        }),
        opt('t09_q4_sorry_word_1', '그런 말을 해서 미안해! 라고 말해요.', 'sub_digital_respect', '“그런 말을 해서 미안해!”라고 솔직히 전한다', {
          relatedOptionIds: ['t09_q2_sorry_word'],
        }),
        opt('t09_q4_sorry_word_2', '마음을 상하게 하는 말을 다시 하지 않도록 노력해요.', 'topic_kind_words', '마음을 상하게 하는 말은 다시 하지 않도록 조심한다', {
          relatedOptionIds: ['t09_q2_sorry_word'],
        }),
        // 대화 예절
        opt('t09_q4_talk_friend_1', '친구의 이야기를 끝까지 들어요.', 'sub_daily_manners', '친구가 하는 이야기를 끝까지 귀 기울여 듣는다', {
          relatedOptionIds: ['t09_q2_talk_friend'],
        }),
        opt('t09_q4_talk_friend_2', '친구의 말이 끝난 후 내 이야기를 해요.', 'topic_kind_words', '친구의 말이 모두 끝난 뒤 차례를 지켜 내 이야기를 한다', {
          relatedOptionIds: ['t09_q2_talk_friend'],
        }),
        opt('t09_q4_talk_teacher_1', '선생님의 설명을 잘 들어요.', 'opt_school', '선생님의 설명을 차분하게 잘 듣는다', {
          relatedOptionIds: ['t09_q2_talk_teacher'],
        }),
        opt('t09_q4_talk_teacher_2', '질문이 있으면 손을 들고 기다려요.', 'opt_action_step', '궁금한 점이 있으면 손을 들고 차례를 기다린다', {
          relatedOptionIds: ['t09_q2_talk_teacher'],
        }),
        opt('t09_q4_talk_diff_1', '상대방의 이야기를 끝까지 들어요.', 'sub_digital_respect', '나와 생각이 달라도 끝까지 이야기를 들어본다', {
          relatedOptionIds: ['t09_q2_talk_diff'],
        }),
        opt('t09_q4_talk_diff_2', '나는 이렇게 생각해요! 라고 차분하게 말해요.', 'topic_kind_words', '“나는 이렇게 생각해요!”라고 차분한 목소리로 말한다', {
          relatedOptionIds: ['t09_q2_talk_diff'],
        }),
        // 공공장소 예절
        opt('t09_q4_public_bus_1', '내리는 사람이 먼저 내릴 수 있도록 기다려요.', 'opt_community', '내리는 사람이 먼저 내린 뒤에 차례로 탄다', {
          relatedOptionIds: ['t09_q2_public_bus'],
        }),
        opt('t09_q4_public_bus_2', '큰 소리로 떠들지 않아요.', 'opt_action_step', '주변 사람을 배려해 작은 목소리로 이야기한다', {
          relatedOptionIds: ['t09_q2_public_bus'],
        }),
        opt('t09_q4_public_lib_1', '조용히 이야기해요.', 'opt_school', '도서관에서는 다른 사람을 배려해 조용히 이야기한다', {
          relatedOptionIds: ['t09_q2_public_lib'],
        }),
        opt('t09_q4_public_lib_2', '책을 깨끗하고 소중하게 사용해요.', 'opt_action_step', '빌린 책과 읽은 책을 깨끗하고 소중하게 다룬다', {
          relatedOptionIds: ['t09_q2_public_lib'],
        }),
        opt('t09_q4_public_caf_1', '줄을 서서 내 차례를 기다려요.', 'opt_action_step', '질서를 지켜 줄을 서서 내 차례를 기다린다', {
          relatedOptionIds: ['t09_q2_public_cafeteria'],
        }),
        opt('t09_q4_public_caf_2', '식사가 끝나면 사용한 자리를 정리해요.', 'opt_home', '식사가 끝나면 내가 앉았던 자리를 깨끗이 정리한다', {
          relatedOptionIds: ['t09_q2_public_cafeteria'],
        }),
        opt('t09_q4_public_mart_1', '계산할 때 내 차례를 기다려요.', 'opt_community', '계산대 앞에서 차례를 지키며 기다린다', {
          relatedOptionIds: ['t09_q2_public_mart'],
        }),
        opt('t09_q4_public_mart_2', '다른 사람이 지나갈 수 있도록 길을 비켜줘요.', 'sub_daily_manners', '다른 사람이 지나갈 때 통로를 조금 비켜준다', {
          relatedOptionIds: ['t09_q2_public_mart'],
        }),
        // 존중하기
        opt('t09_q4_respect_borrow_1', '이 물건을 빌려도 될까요? 라고 먼저 물어봐요.', 'topic_considerate_manners', '“이 물건을 빌려도 될까요?”라고 먼저 물어본다', {
          relatedOptionIds: ['t09_q2_respect_borrow'],
        }),
        opt('t09_q4_respect_borrow_2', '허락을 받은 후에 사용해요.', 'opt_action_step', '주인의 허락을 받은 다음에 조심히 사용한다', {
          relatedOptionIds: ['t09_q2_respect_borrow'],
        }),
        opt('t09_q4_respect_no_1', '상대방이 싫다고 하면 하던 행동을 멈춰요.', 'sub_precious_self', '상대방이 싫다고 하면 그 행동을 바로 멈춘다', {
          relatedOptionIds: ['t09_q2_respect_no'],
        }),
        opt('t09_q4_respect_no_2', '억지로 권하지 않아요.', 'sub_digital_respect', '상대방의 마음을 존중해 억지로 권하지 않는다', {
          relatedOptionIds: ['t09_q2_respect_no'],
        }),
        opt('t09_q4_respect_slow_1', '재촉하지 않고 기다려 줘요.', 'opt_action_step', '재촉하지 않고 여유를 가지고 기다려 준다', {
          relatedOptionIds: ['t09_q2_respect_slow'],
        }),
        opt('t09_q4_respect_slow_2', '도움이 필요한지 먼저 물어봐요.', 'opt_ask_help', '먼저 “도와줄까?” 하고 필요한지 물어본다', {
          relatedOptionIds: ['t09_q2_respect_slow'],
        }),
      ],
    },
    {
      questionId: 't09_q5',
      questionText: '예절을 지키면 무엇이 좋아질까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't09_q4',
      allowCustomInput: false,
      autoConfirmWhenSingleOption: true,
      singleOptionConfirmationText: '좋아요!',
      storyRole: 'growth',
      options: [
        // 인사하기
        opt('t09_q5_greet_family_1', '기분 좋게 하루를 시작할 수 있어요.', 'emotion_joy_routine', '가족 모두 기분 좋게 하루를 시작할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_greet_family'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_greet_family_1'] },
          ],
        }),
        opt('t09_q5_greet_school_1', '반갑게 하루를 시작할 수 있어요.', 'emotion_joy_routine', '반갑고 활기차게 하루를 시작할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_greet_school'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_greet_school_1', 't09_q4_greet_school_2'] },
          ],
        }),
        opt('t09_q5_greet_school_2', '서로 친근하게 지낼 수 있어요.', 'sub_daily_manners', '서로 웃으며 친근하게 지낼 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_greet_school'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_greet_school_1', 't09_q4_greet_school_2'] },
          ],
        }),
        opt('t09_q5_greet_new_1', '서로 반가운 마음을 나눌 수 있어요.', 'emotion_joy_routine', '서로 반가운 마음을 나눌 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_greet_new'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_greet_new_1'] },
          ],
        }),
        opt('t09_q5_greet_new_2', '새로운 사람과 이야기를 시작할 수 있어요.', 'sub_daily_manners', '새로운 사람과 자연스럽게 이야기를 시작할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_greet_new'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_greet_new_2'] },
          ],
        }),
        opt('t09_q5_greet_bye_1', '기분 좋게 헤어질 수 있어요.', 'emotion_joy_routine', '다음 만남을 기약하며 기분 좋게 헤어질 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_greet_bye'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_greet_bye_1', 't09_q4_greet_bye_2'] },
          ],
        }),
        // 감사 표현
        opt('t09_q5_thanks_help_1', '고마운 마음을 전할 수 있어요.', 'topic_considerate_manners', '도와준 사람에게 고마운 마음을 잘 전할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_thanks_help'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_thanks_help_1'] },
          ],
        }),
        opt('t09_q5_thanks_gift_1', '서로 따뜻한 마음을 나눌 수 있어요.', 'emotion_joy_routine', '서로 따뜻하고 행복한 마음을 나눌 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_thanks_gift'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_thanks_gift_1'] },
          ],
        }),
        opt('t09_q5_thanks_lend_1', '서로 믿을 수 있어요.', 'sub_daily_manners', '물건을 깨끗이 돌려주어 서로 믿을 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_thanks_lend'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_thanks_lend_2'] },
          ],
        }),
        opt('t09_q5_thanks_lend_2', '고마운 마음을 전할 수 있어요.', 'topic_considerate_manners', '고마운 마음을 말로 잘 전할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_thanks_lend'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_thanks_lend_1'] },
          ],
        }),
        // 사과하기
        opt('t09_q5_sorry_bump_1', '미안한 마음을 전할 수 있어요.', 'sub_digital_respect', '미안한 마음을 바로 전할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_sorry_bump'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_sorry_bump_1'] },
          ],
        }),
        opt('t09_q5_sorry_bump_2', '상대방의 상태를 확인할 수 있어요.', 'sub_safety_action', '상대방이 괜찮은지 살피고 확인할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_sorry_bump'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_sorry_bump_2'] },
          ],
        }),
        opt('t09_q5_sorry_break_1', '친구에게 미안한 마음을 전할 수 있어요.', 'sub_digital_respect', '친구에게 미안한 마음을 전할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_sorry_break'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_sorry_break_1'] },
          ],
        }),
        opt('t09_q5_sorry_break_2', '문제를 해결할 방법을 찾을 수 있어요.', 'opt_ask_help', '어른의 도움을 받아 문제를 함께 해결할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_sorry_break'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_sorry_break_2'] },
          ],
        }),
        opt('t09_q5_sorry_word_1', '미안한 마음을 전할 수 있어요.', 'sub_digital_respect', '친구에게 미안한 마음을 진심으로 전할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_sorry_word'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_sorry_word_1'] },
          ],
        }),
        opt('t09_q5_sorry_word_2', '서로의 마음을 이해하는 데 도움이 돼요.', 'topic_kind_words', '서로의 마음을 이해하고 배려하는 데 도움이 돼요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_sorry_word'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_sorry_word_2'] },
          ],
        }),
        // 대화 예절
        opt('t09_q5_talk_friend_1', '친구의 이야기를 잘 이해할 수 있어요.', 'sub_daily_manners', '친구의 이야기를 끝까지 들어 잘 이해할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_talk_friend'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_talk_friend_1'] },
          ],
        }),
        opt('t09_q5_talk_friend_2', '즐겁게 대화할 수 있어요.', 'emotion_joy_routine', '서로 순서를 지키며 즐겁게 대화할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_talk_friend'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_talk_friend_2'] },
          ],
        }),
        opt('t09_q5_talk_teacher_1', '수업 내용을 잘 이해할 수 있어요.', 'opt_school', '선생님 말씀을 잘 들어 수업 내용을 잘 이해할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_talk_teacher'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_talk_teacher_1'] },
          ],
        }),
        opt('t09_q5_talk_teacher_2', '모두가 편안하게 공부할 수 있어요.', 'opt_school', '교실에서 모두가 편안하게 공부할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_talk_teacher'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_talk_teacher_2'] },
          ],
        }),
        opt('t09_q5_talk_diff_1', '서로의 생각을 이해할 수 있어요.', 'sub_digital_respect', '서로의 생각을 차분히 이해할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_talk_diff'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_talk_diff_1'] },
          ],
        }),
        opt('t09_q5_talk_diff_2', '서로 다른 생각을 존중할 수 있어요.', 'topic_kind_words', '서로 다른 생각도 기분 나쁘지 않게 존중할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_talk_diff'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_talk_diff_2'] },
          ],
        }),
        // 공공장소 예절
        opt('t09_q5_public_bus_1', '모두가 안전하게 타고 내릴 수 있어요.', 'opt_community', '모두가 부딪히지 않고 안전하게 타고 내릴 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_public_bus'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_public_bus_1'] },
          ],
        }),
        opt('t09_q5_public_bus_2', '편안하게 대중교통을 이용할 수 있어요.', 'emotion_joy_routine', '모두가 조용하고 편안하게 대중교통을 이용할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_public_bus'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_public_bus_2'] },
          ],
        }),
        opt('t09_q5_public_lib_1', '모두가 편안하게 책을 읽을 수 있어요.', 'opt_school', '모두가 조용한 도서관에서 편안하게 책을 읽을 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_public_lib'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_public_lib_1'] },
          ],
        }),
        opt('t09_q5_public_lib_2', '다른 사람도 깨끗한 책을 이용할 수 있어요.', 'opt_action_step', '다음 사람도 깨끗한 책을 기분 좋게 이용할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_public_lib'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_public_lib_2'] },
          ],
        }),
        opt('t09_q5_public_caf_1', '모두가 차례대로 식사할 수 있어요.', 'opt_school', '모두가 차례를 지키며 기분 좋게 식사할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_public_cafeteria'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_public_caf_1'] },
          ],
        }),
        opt('t09_q5_public_caf_2', '깨끗한 곳에서 식사할 수 있어요.', 'emotion_joy_routine', '다음 사람도 깨끗한 자리에서 식사할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_public_cafeteria'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_public_caf_2'] },
          ],
        }),
        opt('t09_q5_public_mart_1', '모두가 차례대로 계산할 수 있어요.', 'opt_community', '모두가 질서를 지키며 차례대로 계산할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_public_mart'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_public_mart_1'] },
          ],
        }),
        opt('t09_q5_public_mart_2', '편안하게 물건을 살 수 있어요.', 'emotion_joy_routine', '좁은 통로에서도 모두가 편안하게 물건을 살 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_public_mart'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_public_mart_2'] },
          ],
        }),
        // 존중하기
        opt('t09_q5_respect_borrow_1', '서로 믿을 수 있어요.', 'sub_daily_manners', '허락을 받고 사용하여 서로 믿을 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_respect_borrow'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_respect_borrow_2'] },
          ],
        }),
        opt('t09_q5_respect_borrow_2', '다른 사람의 물건을 존중할 수 있어요.', 'topic_considerate_manners', '먼저 물어보며 다른 사람의 물건을 존중할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_respect_borrow'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_respect_borrow_1'] },
          ],
        }),
        opt('t09_q5_respect_no_1', '서로의 선택을 존중할 수 있어요.', 'sub_precious_self', '서로의 생각과 선택을 존중할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_respect_no'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_respect_no_2'] },
          ],
        }),
        opt('t09_q5_respect_no_2', '서로 편안하게 지낼 수 있어요.', 'emotion_joy_courage', '부담 없이 서로 편안하게 지낼 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_respect_no'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_respect_no_1'] },
          ],
        }),
        opt('t09_q5_respect_slow_1', '서로 편안하게 활동할 수 있어요.', 'emotion_joy_routine', '도움이 필요한지 물어봐 주어 서로 편안하게 활동할 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_respect_slow'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_respect_slow_2'] },
          ],
        }),
        opt('t09_q5_respect_slow_2', '각자의 속도에 맞게 일을 할 수 있어요.', 'opt_action_step', '기다려 준 덕분에 각자의 속도에 맞게 잘 마칠 수 있어요', {
          requiredConditions: [
            { questionId: 't09_q2', anyOfOptionIds: ['t09_q2_respect_slow'] },
            { questionId: 't09_q4', anyOfOptionIds: ['t09_q4_respect_slow_1'] },
          ],
        }),
      ],
    },
    {
      questionId: 't09_q6',
      questionText: '다른 사람을 배려한 나는 어떤 기분일까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: false,
      storyRole: 'ending',
      options: [
        opt('t09_q6_happy', '행복해요.', 'emotion_joy_routine', '행복한 기분'),
        opt('t09_q6_proud', '뿌듯해요.', 'emotion_proud_generic', '뿌듯한 기분'),
        opt('t09_q6_good', '기분이 좋아요.', 'emotion_joy_routine', '기분 좋은 마음'),
        opt('t09_q6_warm', '마음이 따뜻해요.', 'sub_precious_self', '마음이 따뜻한 기분'),
        opt('t09_q6_calm', '마음이 편안해요.', 'emotion_joy_courage', '마음이 편안한 기분'),
        opt('t09_q6_confident', '자신감이 생겨요.', 'emotion_determined_generic', '자신감이 생기는 기분'),
      ],
    },
  ],
};
