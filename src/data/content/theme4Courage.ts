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
 * 대주제 4. 나를 지키는 용기
 * - 이야기 소재 10: 소중한 나의 몸과 마음 (6문항)
 * - 이야기 소재 11: 위험한 상황에 대처하기 (6문항)
 */
export const THEME4_QUESTIONS: Record<string, QuestionItem[]> = {
  // 소재 10: 소중한 나의 몸과 마음 (6문항)
  topic_precious_body_mind: [
    {
      questionId: 't10_q1',
      questionText: '어떤 상황에 대한 이야기를 만들고 싶나요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      allowCustomInput: false,
      storyRole: 'beginning',
      options: [
        opt(
          't10_q1_unwanted',
          '다른 사람이 내가 하기 싫은 일을 하자고 할 때',
          'sub_precious_self',
          '다른 사람이 내가 하기 싫은 일을 하자고 할 때'
        ),
        opt(
          't10_q1_tease',
          '다른 사람이 나를 놀릴 때',
          'topic_precious_body_mind',
          '다른 사람이 나를 놀릴 때'
        ),
        opt(
          't10_q1_mistake',
          '내가 실수해서 속상할 때',
          'emotion_worry_generic',
          '내가 실수해서 속상할 때'
        ),
        opt(
          't10_q1_belongings',
          '다른 사람이 내 물건을 허락 없이 사용할 때',
          'sub_safety_action',
          '다른 사람이 내 물건을 허락 없이 사용할 때'
        ),
      ],
    },
    {
      questionId: 't10_q2',
      questionText: '어떤 일이 일어났나요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      dependsOn: 't10_q1',
      allowCustomInput: false,
      storyRole: 'situation',
      options: [
        // 하기 싫은 일
        opt('t10_q2_unwanted_game', '친구가 하기 싫은 게임을 같이 하자고 해요.', 'topic_digital_time', '친구가 하기 싫은 게임을 같이 하자고 한 일', {
          relatedOptionIds: ['t10_q1_unwanted'],
        }),
        opt('t10_q2_unwanted_food', '친구가 먹기 싫은 음식을 자꾸 먹으라고 해요.', 'opt_home', '친구가 먹기 싫은 음식을 자꾸 먹으라고 한 일', {
          relatedOptionIds: ['t10_q1_unwanted'],
        }),
        opt('t10_q2_unwanted_place', '친구가 가고 싶지 않은 곳에 같이 가자고 해요.', 'opt_community', '친구가 가고 싶지 않은 곳에 같이 가자고 한 일', {
          relatedOptionIds: ['t10_q1_unwanted'],
        }),
        // 놀릴 때
        opt('t10_q2_tease_look', '친구가 내 얼굴이나 몸을 보고 놀려요.', 'emotion_worry_generic', '친구가 내 외모를 보고 놀린 일', {
          relatedOptionIds: ['t10_q1_tease'],
        }),
        opt('t10_q2_tease_mistake', '친구가 내 실수를 보고 놀려요.', 'emotion_worry_generic', '친구가 내 실수를 보고 놀린 일', {
          relatedOptionIds: ['t10_q1_tease'],
        }),
        opt('t10_q2_tease_hobby', '친구가 내가 좋아하는 것을 놀려요.', 'sub_favorite_activity', '친구가 내가 소중하게 좋아하는 것을 놀린 일', {
          relatedOptionIds: ['t10_q1_tease'],
        }),
        // 실수해서 속상할 때
        opt('t10_q2_mistake_art', '열심히 만든 작품을 망쳤어요.', 'sub_favorite_activity', '열심히 만든 작품이 망가진 일', {
          relatedOptionIds: ['t10_q1_mistake'],
        }),
        opt('t10_q2_mistake_practice', '연습한 일을 잘하지 못했어요.', 'opt_action_step', '열심히 연습한 일이 생각만큼 잘 되지 않은 일', {
          relatedOptionIds: ['t10_q1_mistake'],
        }),
        opt('t10_q2_mistake_speech', '친구들 앞에서 발표하다가 실수했어요.', 'opt_school', '친구들 앞에서 발표하다가 실수한 일', {
          relatedOptionIds: ['t10_q1_mistake'],
        }),
        // 허락 없이 물건 사용
        opt('t10_q2_belong_pen', '친구가 내 필기구를 마음대로 사용해요.', 'opt_school', '친구가 내 필기구를 허락 없이 사용한 일', {
          relatedOptionIds: ['t10_q1_belongings'],
        }),
        opt('t10_q2_belong_phone', '친구가 내 스마트폰을 허락 없이 사용해요.', 'topic_smartphone_situation', '친구가 내 스마트폰을 허락 없이 사용한 일', {
          relatedOptionIds: ['t10_q1_belongings'],
        }),
        opt('t10_q2_belong_bag', '친구가 내 가방 속 물건을 마음대로 꺼내요.', 'topic_self_care', '친구가 내 가방 속 물건을 허락 없이 꺼낸 일', {
          relatedOptionIds: ['t10_q1_belongings'],
        }),
      ],
    },
    {
      questionId: 't10_q3',
      questionText: '이럴 때 나는 어떤 기분일까요?',
      helperText: '최대 2개까지 골라 주세요. 어떤 감정이든 틀린 감정은 없어요.',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't10_q1',
      allowCustomInput: false,
      storyRole: 'emotion',
      options: [
        // 하기 싫은 일
        opt('t10_q3_unwanted_1', '하기 싫어요.', 'emotion_worry_generic', '하기 싫은 마음', { relatedOptionIds: ['t10_q1_unwanted'] }),
        opt('t10_q3_unwanted_2', '불편해요.', 'emotion_worry_generic', '마음이 불편한 기분', { relatedOptionIds: ['t10_q1_unwanted'] }),
        opt('t10_q3_unwanted_3', '부담스러워요.', 'emotion_worry_generic', '부담스러운 기분', { relatedOptionIds: ['t10_q1_unwanted'] }),
        opt('t10_q3_unwanted_4', '어떻게 해야 할지 모르겠어요.', 'emotion_worry_generic', '어떻게 해야 할지 망설여지는 마음', { relatedOptionIds: ['t10_q1_unwanted'] }),
        // 놀릴 때
        opt('t10_q3_tease_1', '속상해요.', 'emotion_worry_generic', '속상한 기분', { relatedOptionIds: ['t10_q1_tease'] }),
        opt('t10_q3_tease_2', '화가 나요.', 'emotion_determined_generic', '화가 나는 기분', { relatedOptionIds: ['t10_q1_tease'] }),
        opt('t10_q3_tease_3', '슬퍼요.', 'emotion_worry_generic', '슬픈 기분', { relatedOptionIds: ['t10_q1_tease'] }),
        opt('t10_q3_tease_4', '부끄러워요.', 'emotion_worry_generic', '부끄러운 기분', { relatedOptionIds: ['t10_q1_tease'] }),
        // 실수했을 때
        opt('t10_q3_mistake_1', '속상해요.', 'emotion_worry_generic', '속상한 기분', { relatedOptionIds: ['t10_q1_mistake'] }),
        opt('t10_q3_mistake_2', '아쉬워요.', 'emotion_worry_generic', '아쉬운 기분', { relatedOptionIds: ['t10_q1_mistake'] }),
        opt('t10_q3_mistake_3', '부끄러워요.', 'emotion_worry_generic', '부끄러운 기분', { relatedOptionIds: ['t10_q1_mistake'] }),
        opt('t10_q3_mistake_4', '자신감이 없어져요.', 'emotion_worry_generic', '자신감이 살짝 줄어든 마음', { relatedOptionIds: ['t10_q1_mistake'] }),
        // 물건 허락 없이
        opt('t10_q3_belong_1', '화가 나요.', 'emotion_determined_generic', '화가 나는 기분', { relatedOptionIds: ['t10_q1_belongings'] }),
        opt('t10_q3_belong_2', '속상해요.', 'emotion_worry_generic', '속상한 기분', { relatedOptionIds: ['t10_q1_belongings'] }),
        opt('t10_q3_belong_3', '당황스러워요.', 'emotion_worry_generic', '당황스러운 기분', { relatedOptionIds: ['t10_q1_belongings'] }),
        opt('t10_q3_belong_4', '기분이 나빠요.', 'emotion_worry_generic', '기분이 좋지 않은 마음', { relatedOptionIds: ['t10_q1_belongings'] }),
        // 모든 Q3 공통 추가 감정
        opt('t10_q3_common_unknown', '내 기분을 잘 모르겠어요.', 'emotion_worry_generic', '지금 내 기분을 잘 모르겠는 솔직한 마음', {
          relatedOptionIds: ['t10_q1_unwanted', 't10_q1_tease', 't10_q1_mistake', 't10_q1_belongings'],
        }),
      ],
    },
    {
      questionId: 't10_q4',
      questionText: '나의 몸과 마음을 지키려면 어떻게 해야 할까요?',
      helperText: '최대 2개까지 골라 보세요. 직접 말하기 어려우면 안전한 곳으로 이동해 도움을 요청해도 괜찮아요.',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't10_q2',
      allowCustomInput: false,
      storyRole: 'action',
      options: [
        // 하기 싫은 일
        opt('t10_q4_unw_game_1', '나는 이 게임을 하고 싶지 않아. 라고 말해요.', 'sub_precious_self', '“나는 이 게임을 하고 싶지 않아.”라고 분명히 말한다', {
          relatedOptionIds: ['t10_q2_unwanted_game'],
        }),
        opt('t10_q4_unw_game_2', '내가 하고 싶은 다른 활동을 이야기해요.', 'opt_action_step', '내가 하고 싶은 다른 활동을 이야기한다', {
          relatedOptionIds: ['t10_q2_unwanted_game'],
        }),
        opt('t10_q4_unw_food_1', '나는 먹고 싶지 않아. 라고 말해요.', 'sub_precious_self', '“나는 먹고 싶지 않아.”라고 거절 의사를 말한다', {
          relatedOptionIds: ['t10_q2_unwanted_food'],
        }),
        opt('t10_q4_unw_food_2', '계속 먹으라고 하면 선생님이나 가족에게 도움을 요청해요.', 'opt_ask_help', '계속 권하면 선생님이나 가족에게 도움을 요청한다', {
          relatedOptionIds: ['t10_q2_unwanted_food'],
        }),
        opt('t10_q4_unw_place_1', '나는 그곳에 가고 싶지 않아. 라고 말해요.', 'sub_precious_self', '“나는 그곳에 가고 싶지 않아.”라고 당당히 말한다', {
          relatedOptionIds: ['t10_q2_unwanted_place'],
        }),
        opt('t10_q4_unw_place_2', '억지로 따라가지 않아요.', 'sub_safety_action', '원하지 않는 곳에 억지로 따라가지 않는다', {
          relatedOptionIds: ['t10_q2_unwanted_place'],
        }),
        // 놀릴 때
        opt('t10_q4_tease_look_1', '그런 말을 하지 않았으면 좋겠어. 라고 말해요.', 'sub_precious_self', '“그런 말을 하지 않았으면 좋겠어.”라고 말한다', {
          relatedOptionIds: ['t10_q2_tease_look'],
        }),
        opt('t10_q4_tease_look_2', '믿을 수 있는 사람에게 도움을 요청해요.', 'opt_ask_help', '믿을 수 있는 어른에게 상황을 알리고 도움을 요청한다', {
          relatedOptionIds: ['t10_q2_tease_look'],
        }),
        opt('t10_q4_tease_mis_1', '나를 놀리지 마. 라고 말해요.', 'sub_precious_self', '“나를 놀리지 마.”라고 단호하게 말한다', {
          relatedOptionIds: ['t10_q2_tease_mistake'],
        }),
        opt('t10_q4_tease_mis_2', '누구나 실수할 수 있다고 생각해요.', 'emotion_determined_generic', '누구나 실수할 수 있다고 스스로를 다독인다', {
          relatedOptionIds: ['t10_q2_tease_mistake'],
        }),
        opt('t10_q4_tease_hob_1', '나는 내가 좋아하는 것이 소중해. 라고 말해요.', 'sub_precious_self', '“나는 내가 좋아하는 것이 소중해.”라고 당당히 말한다', {
          relatedOptionIds: ['t10_q2_tease_hobby'],
        }),
        opt('t10_q4_tease_hob_2', '놀리는 친구에게 그만하라고 말해요.', 'sub_safety_action', '계속 놀리면 그만하라고 분명히 말한다', {
          relatedOptionIds: ['t10_q2_tease_hobby'],
        }),
        // 실수했을 때
        opt('t10_q4_mis_art_1', '실수해도 괜찮아! 라고 나를 응원해요.', 'emotion_joy_courage', '“실수해도 괜찮아!”라고 내 마음을 응원한다', {
          relatedOptionIds: ['t10_q2_mistake_art'],
        }),
        opt('t10_q4_mis_art_2', '잠깐 쉬었다가 다시 만들어 봐요.', 'opt_action_step', '잠깐 숨을 고르고 쉬었다가 다시 만들어 본다', {
          relatedOptionIds: ['t10_q2_mistake_art'],
        }),
        opt('t10_q4_mis_prac_1', '처음부터 잘하지 않아도 괜찮다고 생각해요.', 'emotion_joy_courage', '처음부터 완벽하지 않아도 괜찮다고 생각한다', {
          relatedOptionIds: ['t10_q2_mistake_practice'],
        }),
        opt('t10_q4_mis_prac_2', '천천히 다시 연습해 봐요.', 'opt_action_step', '내 속도에 맞추어 천천히 다시 연습해 본다', {
          relatedOptionIds: ['t10_q2_mistake_practice'],
        }),
        opt('t10_q4_mis_sp_1', '누구나 실수할 수 있다고 생각해요.', 'emotion_joy_courage', '누구나 실수할 수 있다는 사실을 떠올린다', {
          relatedOptionIds: ['t10_q2_mistake_speech'],
        }),
        opt('t10_q4_mis_sp_2', '용기를 내어 발표한 나를 칭찬해요.', 'emotion_proud_generic', '용기를 내어 끝까지 발표한 나를 칭찬한다', {
          relatedOptionIds: ['t10_q2_mistake_speech'],
        }),
        // 물건 허락 없이
        opt('t10_q4_bel_pen_1', '내 물건을 사용할 때는 먼저 물어봐 줘. 라고 말해요.', 'sub_precious_self', '“내 물건을 사용할 때는 먼저 물어봐 줘.”라고 말한다', {
          relatedOptionIds: ['t10_q2_belong_pen'],
        }),
        opt('t10_q4_bel_pen_2', '내 물건을 돌려달라고 말해요.', 'opt_action_step', '내 물건을 다시 돌려달라고 말한다', {
          relatedOptionIds: ['t10_q2_belong_pen'],
        }),
        opt('t10_q4_bel_ph_1', '내 스마트폰을 마음대로 사용하지 마. 라고 말해요.', 'sub_precious_self', '“내 스마트폰을 마음대로 사용하지 마.”라고 분명히 말한다', {
          relatedOptionIds: ['t10_q2_belong_phone'],
        }),
        opt('t10_q4_bel_ph_2', '내 스마트폰을 돌려달라고 말해요.', 'opt_action_step', '내 스마트폰을 바로 돌려달라고 말한다', {
          relatedOptionIds: ['t10_q2_belong_phone'],
        }),
        opt('t10_q4_bel_bag_1', '내 가방을 열기 전에 먼저 물어봐 줘. 라고 말해요.', 'sub_precious_self', '“내 가방을 열기 전에 먼저 물어봐 줘.”라고 말한다', {
          relatedOptionIds: ['t10_q2_belong_bag'],
        }),
        opt('t10_q4_bel_bag_2', '내 물건을 돌려달라고 말해요.', 'opt_action_step', '가방 속 내 물건을 돌려달라고 말한다', {
          relatedOptionIds: ['t10_q2_belong_bag'],
        }),
      ],
    },
    {
      questionId: 't10_q5',
      questionText: '도움이 필요할 때 누구에게 이야기할까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: false,
      storyRole: 'growth',
      options: [
        opt('t10_q5_family', '가족', 'opt_home', '따뜻하게 나를 지켜주는 가족'),
        opt('t10_q5_teacher', '선생님', 'opt_school', '언제든 도와주시는 선생님'),
        opt('t10_q5_friend', '믿을 수 있는 친구', 'sub_daily_manners', '내 이야기를 들어주는 믿을 수 있는 친구'),
        opt('t10_q5_adult', '믿을 수 있는 어른', 'opt_ask_help', '가까이에 있는 믿을 수 있는 어른'),
      ],
    },
    {
      questionId: 't10_q6',
      questionText: '나의 몸과 마음을 소중하게 지킨 나는 어떤 기분일까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: false,
      storyRole: 'ending',
      options: [
        opt('t10_q6_calm', '마음이 편안해요.', 'emotion_joy_courage', '마음이 편안한 기분'),
        opt('t10_q6_good', '기분이 좋아요.', 'emotion_joy_courage', '기분이 좋은 마음'),
        opt('t10_q6_proud', '뿌듯해요.', 'emotion_proud_generic', '나를 지켜서 뿌듯한 기분'),
        opt('t10_q6_courage', '용기가 생겨요.', 'emotion_determined_generic', '용기가 생기는 기분'),
        opt('t10_q6_confident', '자신감이 생겨요.', 'emotion_determined_generic', '자신감이 생기는 기분'),
        opt('t10_q6_still_uncomf', '아직 마음이 불편해요.', 'emotion_worry_generic', '아직 마음이 조금 불편하지만 나를 지킨 솔직한 기분'),
      ],
    },
  ],

  // 소재 11: 위험한 상황에 대처하기 (6문항)
  topic_safety_response: [
    {
      questionId: 't11_q1',
      questionText: '어떤 위험한 상황에 대한 이야기를 만들고 싶나요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      allowCustomInput: false,
      storyRole: 'beginning',
      options: [
        opt('t11_q1_msg', '수상한 문자나 메시지를 받았을 때', 'topic_smartphone_situation', '수상한 문자나 메시지를 받았을 때'),
        opt('t11_q1_pii', '다른 사람이 내 개인정보를 물어볼 때', 'sub_safety_action', '다른 사람이 내 개인정보를 물어볼 때'),
        opt('t11_q1_stranger', '모르는 사람이 나에게 다가올 때', 'topic_safety_response', '모르는 사람이 나에게 다가와 행동할 때'),
        opt('t11_q1_lost', '길을 잃었을 때', 'opt_community', '길을 잃었을 때'),
        opt('t11_q1_money', '다른 사람이 나에게 돈을 요구할 때', 'sub_safety_action', '다른 사람이 나에게 돈을 요구할 때'),
        opt('t11_q1_threat', '다른 사람이 나를 위협할 때', 'topic_safety_response', '다른 사람이 나를 위협할 때'),
      ],
    },
    {
      questionId: 't11_q2',
      questionText: '어떤 일이 일어났나요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      dependsOn: 't11_q1',
      allowCustomInput: false,
      storyRole: 'situation',
      options: [
        // 수상한 문자
        opt('t11_q2_msg_prize', '선물에 당첨됐다는 메시지가 왔어요.', 'topic_smartphone_situation', '선물에 당첨됐다는 수상한 메시지가 온 일', {
          relatedOptionIds: ['t11_q1_msg'],
        }),
        opt('t11_q2_msg_delivery', '택배 주소를 확인하라는 링크가 왔어요.', 'topic_smartphone_situation', '택배 주소를 확인하라는 링크가 온 일', {
          relatedOptionIds: ['t11_q1_msg'],
        }),
        opt('t11_q2_msg_app', '모르는 사람이 앱을 설치하라고 해요.', 'sub_digital_habit', '모르는 사람이 알 수 없는 앱을 설치하라고 한 일', {
          relatedOptionIds: ['t11_q1_msg'],
        }),
        // 개인정보
        opt('t11_q2_pii_address', '인터넷에서 만난 사람이 집 주소를 물어봐요.', 'sub_digital_respect', '인터넷에서 만난 사람이 집 주소를 물어본 일', {
          relatedOptionIds: ['t11_q1_pii'],
        }),
        opt('t11_q2_pii_pw', '다른 사람이 내 비밀번호를 알려 달라고 해요.', 'sub_safety_action', '다른 사람이 내 비밀번호를 알려 달라고 한 일', {
          relatedOptionIds: ['t11_q1_pii'],
        }),
        opt('t11_q2_pii_otp', '다른 사람이 문자로 받은 인증번호를 알려 달라고 해요.', 'sub_safety_action', '다른 사람이 문자로 받은 인증번호를 알려 달라고 한 일', {
          relatedOptionIds: ['t11_q1_pii'],
        }),
        // 모르는 사람 다가옴
        opt('t11_q2_str_come', '모르는 사람이 함께 가자고 해요.', 'topic_safety_response', '낯선 사람이 함께 가자고 말을 건 일', {
          relatedOptionIds: ['t11_q1_stranger'],
        }),
        opt('t11_q2_str_car', '모르는 사람이 자동차에 타라고 해요.', 'topic_safety_response', '모르는 사람이 자동차에 타라고 한 일', {
          relatedOptionIds: ['t11_q1_stranger'],
        }),
        opt('t11_q2_str_online', '인터넷에서 알게 된 사람이 둘이서 만나자고 해요.', 'sub_digital_respect', '인터넷에서 알게 된 사람이 둘이서만 만나자고 한 일', {
          relatedOptionIds: ['t11_q1_stranger'],
        }),
        // 길 잃음
        opt('t11_q2_lost_new', '처음 가는 장소에서 길을 잃었어요.', 'opt_community', '처음 가는 장소에서 길을 잃은 일', {
          relatedOptionIds: ['t11_q1_lost'],
        }),
        opt('t11_q2_lost_bus', '버스에서 잘못 내렸어요.', 'opt_community', '버스에서 잘못된 정류장에 내린 일', {
          relatedOptionIds: ['t11_q1_lost'],
        }),
        opt('t11_q2_lost_crowd', '사람이 많은 곳에서 함께 온 사람을 놓쳤어요.', 'opt_community', '사람이 많은 곳에서 함께 온 사람을 놓친 일', {
          relatedOptionIds: ['t11_q1_lost'],
        }),
        // 돈 요구
        opt('t11_q2_money_friend', '친구가 자꾸 돈을 빌려 달라고 해요.', 'emotion_worry_generic', '친구가 자꾸 돈을 빌려 달라고 부탁하는 일', {
          relatedOptionIds: ['t11_q1_money'],
        }),
        opt('t11_q2_money_online', '인터넷에서 만난 사람이 돈을 보내 달라고 해요.', 'sub_safety_action', '인터넷에서 만난 사람이 돈을 보내 달라고 요구한 일', {
          relatedOptionIds: ['t11_q1_money'],
        }),
        opt('t11_q2_money_gift', '모르는 사람이 돈을 내면 선물을 준다고 해요.', 'sub_safety_action', '모르는 사람이 돈을 내면 선물을 주겠다고 한 일', {
          relatedOptionIds: ['t11_q1_money'],
        }),
        // 위협
        opt('t11_q2_threat_hit', '다른 사람이 나를 때리겠다고 해요.', 'topic_safety_response', '다른 사람이 나를 때리겠다고 위협하는 일', {
          relatedOptionIds: ['t11_q1_threat'],
        }),
        opt('t11_q2_threat_follow', '다른 사람이 무서운 말을 하며 따라와요.', 'topic_safety_response', '다른 사람이 무서운 말을 하며 뒤따라오는 일', {
          relatedOptionIds: ['t11_q1_threat'],
        }),
        opt('t11_q2_threat_block', '다른 사람이 내가 가려는 길을 막아요.', 'topic_safety_response', '다른 사람이 내가 가려는 길을 막아서는 일', {
          relatedOptionIds: ['t11_q1_threat'],
        }),
      ],
    },
    {
      questionId: 't11_q3',
      questionText: '이 상황에서 무엇을 조심해야 할까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't11_q2',
      allowCustomInput: false,
      storyRole: 'emotion',
      options: [
        // 수상한 문자
        opt('t11_q3_msg_prize_1', '거짓말로 나를 속일 수 있어요.', 'emotion_worry_generic', '거짓말로 나를 속일 수 있어요', { relatedOptionIds: ['t11_q2_msg_prize'] }),
        opt('t11_q3_msg_prize_2', '개인정보를 빼앗길 수 있어요.', 'sub_safety_action', '소중한 개인정보를 빼앗길 수 있어요', { relatedOptionIds: ['t11_q2_msg_prize'] }),
        opt('t11_q3_msg_deliv_1', '가짜 인터넷 사이트일 수 있어요.', 'emotion_worry_generic', '진짜처럼 꾸민 가짜 인터넷 사이트일 수 있어요', { relatedOptionIds: ['t11_q2_msg_delivery'] }),
        opt('t11_q3_msg_deliv_2', '개인정보를 빼앗길 수 있어요.', 'sub_safety_action', '개인정보를 빼앗길 수 있어요', { relatedOptionIds: ['t11_q2_msg_delivery'] }),
        opt('t11_q3_msg_app_1', '위험한 앱일 수 있어요.', 'topic_safety_response', '스마트폰을 망가뜨리는 위험한 앱일 수 있어요', { relatedOptionIds: ['t11_q2_msg_app'] }),
        opt('t11_q3_msg_app_2', '스마트폰의 개인정보를 빼앗길 수 있어요.', 'sub_safety_action', '스마트폰 안의 개인정보를 빼앗길 수 있어요', { relatedOptionIds: ['t11_q2_msg_app'] }),
        // 개인정보
        opt('t11_q3_pii_addr_1', '모르는 사람이 우리 집을 알게 될 수 있어요.', 'sub_safety_action', '모르는 사람이 우리 집 위치를 알게 될 수 있어요', { relatedOptionIds: ['t11_q2_pii_address'] }),
        opt('t11_q3_pii_addr_2', '개인정보가 다른 사람에게 알려질 수 있어요.', 'emotion_worry_generic', '개인정보가 다른 사람에게 알려질 수 있어요', { relatedOptionIds: ['t11_q2_pii_address'] }),
        opt('t11_q3_pii_pw_1', '다른 사람이 내 계정에 들어갈 수 있어요.', 'sub_safety_action', '다른 사람이 내 계정에 몰래 들어갈 수 있어요', { relatedOptionIds: ['t11_q2_pii_pw'] }),
        opt('t11_q3_pii_pw_2', '내 계정을 마음대로 사용할 수 있어요.', 'emotion_worry_generic', '내 계정을 마음대로 사용할 수 있어요', { relatedOptionIds: ['t11_q2_pii_pw'] }),
        opt('t11_q3_pii_otp_1', '다른 사람이 내 이름으로 가입할 수 있어요.', 'sub_safety_action', '다른 사람이 내 이름으로 마음대로 가입할 수 있어요', { relatedOptionIds: ['t11_q2_pii_otp'] }),
        opt('t11_q3_pii_otp_2', '내 계정이나 돈을 빼앗길 수 있어요.', 'topic_safety_response', '내 계정이나 돈을 빼앗길 수 있어요', { relatedOptionIds: ['t11_q2_pii_otp'] }),
        // 모르는 사람 다가옴
        opt('t11_q3_str_come_1', '어디로 가는지 알 수 없어요.', 'emotion_worry_generic', '어디로 데려가려는지 알 수 없어요', { relatedOptionIds: ['t11_q2_str_come'] }),
        opt('t11_q3_str_come_2', '위험한 곳으로 갈 수 있어요.', 'topic_safety_response', '혼자 따라가면 위험한 곳으로 갈 수 있어요', { relatedOptionIds: ['t11_q2_str_come'] }),
        opt('t11_q3_str_car_1', '내가 원하지 않는 곳으로 갈 수 있어요.', 'sub_safety_action', '내가 원하지 않는 곳으로 이동할 수 있어요', { relatedOptionIds: ['t11_q2_str_car'] }),
        opt('t11_q3_str_car_2', '위험한 상황이 생길 수 있어요.', 'topic_safety_response', '위험한 상황이 생길 수 있어요', { relatedOptionIds: ['t11_q2_str_car'] }),
        opt('t11_q3_str_on_1', '인터넷에서 본 모습과 실제 모습이 다를 수 있어요.', 'emotion_worry_generic', '인터넷에서 본 모습과 실제가 다를 수 있어요', { relatedOptionIds: ['t11_q2_str_online'] }),
        opt('t11_q3_str_on_2', '혼자 만나면 위험할 수 있어요.', 'topic_safety_response', '둘이서만 혼자 만나면 위험할 수 있어요', { relatedOptionIds: ['t11_q2_str_online'] }),
        // 길 잃음
        opt('t11_q3_lost_new_1', '계속 돌아다니면 길을 찾기 더 어려워질 수 있어요.', 'emotion_worry_generic', '무작정 돌아다니면 길을 찾기 더 어려워질 수 있어요', { relatedOptionIds: ['t11_q2_lost_new'] }),
        opt('t11_q3_lost_new_2', '위험한 곳으로 갈 수 있어요.', 'sub_safety_action', '낯설고 어두운 위험한 곳으로 갈 수 있어요', { relatedOptionIds: ['t11_q2_lost_new'] }),
        opt('t11_q3_lost_bus_1', '아무 방향으로 걸어가면 더 멀어질 수 있어요.', 'emotion_worry_generic', '아무 방향으로나 걸어가면 원래 장소와 더 멀어질 수 있어요', { relatedOptionIds: ['t11_q2_lost_bus'] }),
        opt('t11_q3_lost_bus_2', '어디에 있는지 모를 수 있어요.', 'emotion_worry_generic', '내가 지금 어디에 있는지 파악하기 어려워질 수 있어요', { relatedOptionIds: ['t11_q2_lost_bus'] }),
        opt('t11_q3_lost_crd_1', '계속 돌아다니면 서로 찾기 어려워요.', 'emotion_worry_generic', '계속 움직이면 함께 온 사람과 서로 찾기 어려워져요', { relatedOptionIds: ['t11_q2_lost_crowd'] }),
        opt('t11_q3_lost_crd_2', '사람이 적은 곳으로 가면 위험할 수 있어요.', 'sub_safety_action', '사람이 적고 외진 곳으로 가면 위험할 수 있어요', { relatedOptionIds: ['t11_q2_lost_crowd'] }),
        // 돈 요구
        opt('t11_q3_mon_fr_1', '빌려준 돈을 돌려받지 못할 수 있어요.', 'emotion_worry_generic', '빌려준 돈을 다시 돌려받지 못할 수 있어요', { relatedOptionIds: ['t11_q2_money_friend'] }),
        opt('t11_q3_mon_fr_2', '계속 돈을 요구할 수 있어요.', 'emotion_worry_generic', '앞으로도 계속 돈을 빌려 달라고 요구할 수 있어요', { relatedOptionIds: ['t11_q2_money_friend'] }),
        opt('t11_q3_mon_on_1', '거짓말로 돈을 요구할 수 있어요.', 'sub_safety_action', '거짓된 이유로 돈을 요구하는 것일 수 있어요', { relatedOptionIds: ['t11_q2_money_online'] }),
        opt('t11_q3_mon_on_2', '보낸 돈을 돌려받기 어려울 수 있어요.', 'emotion_worry_generic', '한 번 보낸 돈은 돌려받기 어려울 수 있어요', { relatedOptionIds: ['t11_q2_money_online'] }),
        opt('t11_q3_mon_gift_1', '거짓말일 수 있어요.', 'emotion_worry_generic', '선물을 준다는 말이 거짓말일 수 있어요', { relatedOptionIds: ['t11_q2_money_gift'] }),
        opt('t11_q3_mon_gift_2', '돈을 내고도 선물을 받지 못할 수 있어요.', 'sub_safety_action', '돈을 내고도 선물을 받지 못할 수 있어요', { relatedOptionIds: ['t11_q2_money_gift'] }),
        // 위협
        opt('t11_q3_thr_hit_1', '몸을 다칠 수 있어요.', 'topic_safety_response', '소중한 몸을 크게 다칠 수 있어요', { relatedOptionIds: ['t11_q2_threat_hit'] }),
        opt('t11_q3_thr_hit_2', '위험한 상황이 계속될 수 있어요.', 'topic_safety_response', '혼자 있으면 위험한 상황이 계속될 수 있어요', { relatedOptionIds: ['t11_q2_threat_hit'] }),
        opt('t11_q3_thr_fol_1', '혼자 있는 곳으로 가면 위험할 수 있어요.', 'topic_safety_response', '사람이 없는 곳으로 가면 더 위험할 수 있어요', { relatedOptionIds: ['t11_q2_threat_follow'] }),
        opt('t11_q3_thr_fol_2', '계속 따라올 수 있어요.', 'emotion_worry_generic', '위험한 사람이 계속 따라올 수 있어요', { relatedOptionIds: ['t11_q2_threat_follow'] }),
        opt('t11_q3_thr_blk_1', '억지로 지나가려고 하면 다칠 수 있어요.', 'topic_safety_response', '억지로 밀고 지나가려 하면 다칠 수 있어요', { relatedOptionIds: ['t11_q2_threat_block'] }),
        opt('t11_q3_thr_blk_2', '위험한 상황이 생길 수 있어요.', 'sub_safety_action', '더 위험한 상황이 생길 수 있어요', { relatedOptionIds: ['t11_q2_threat_block'] }),
      ],
    },
    {
      questionId: 't11_q4',
      questionText: '안전하게 행동하려면 어떻게 해야 할까요?',
      helperText: '최대 2개까지 골라 보세요. 즉시 위험한 경우에는 바로 안전한 곳으로 피하거나 112에 도움을 요청해요.',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't11_q2',
      allowCustomInput: false,
      safetyNote: '위험한 상황에서 상대방과 맞서 싸우지 말고, 안전한 장소로 이동하거나 즉시 주변 사람·112에 도움을 요청해요.',
      storyRole: 'action',
      options: [
        // 수상한 문자
        opt('t11_q4_msg_prize_1', '메시지에 있는 링크를 누르지 않아요.', 'sub_safety_action', '메시지에 들어 있는 주소 링크를 절대 누르지 않는다', { relatedOptionIds: ['t11_q2_msg_prize'] }),
        opt('t11_q4_msg_prize_2', '믿을 수 있는 사람에게 메시지를 보여줘요.', 'opt_ask_help', '가족이나 선생님께 메시지를 보여주고 확인한다', { relatedOptionIds: ['t11_q2_msg_prize'] }),
        opt('t11_q4_msg_deliv_1', '메시지에 있는 링크를 누르지 않아요.', 'sub_safety_action', '의심스러운 택배 링크를 누르지 않는다', { relatedOptionIds: ['t11_q2_msg_delivery'] }),
        opt('t11_q4_msg_deliv_2', '공식 택배 앱이나 홈페이지에서 확인해요.', 'opt_action_step', '공식 택배 앱이나 홈페이지에서 직접 확인한다', { relatedOptionIds: ['t11_q2_msg_delivery'] }),
        opt('t11_q4_msg_app_1', '알려준 앱을 설치하지 않아요.', 'sub_safety_action', '모르는 사람이 알려준 앱을 절대 설치하지 않는다', { relatedOptionIds: ['t11_q2_msg_app'] }),
        opt('t11_q4_msg_app_2', '믿을 수 있는 사람에게 먼저 물어봐요.', 'opt_ask_help', '믿을 수 있는 어른에게 먼저 물어본다', { relatedOptionIds: ['t11_q2_msg_app'] }),
        // 개인정보
        opt('t11_q4_pii_addr_1', '집 주소를 알려주지 않아요.', 'sub_safety_action', '우리 집 주소를 절대 알려주지 않는다', { relatedOptionIds: ['t11_q2_pii_address'] }),
        opt('t11_q4_pii_addr_2', '믿을 수 있는 사람에게 이야기해요.', 'opt_ask_help', '믿을 수 있는 가족이나 선생님께 바로 이야기한다', { relatedOptionIds: ['t11_q2_pii_address'] }),
        opt('t11_q4_pii_pw_1', '비밀번호를 알려주지 않아요.', 'sub_safety_action', '비밀번호는 다른 사람에게 절대 알려주지 않는다', { relatedOptionIds: ['t11_q2_pii_pw'] }),
        opt('t11_q4_pii_pw_2', '계속 물어보면 도움을 요청해요.', 'opt_ask_help', '계속 알려 달라고 하면 믿을 수 있는 어른에게 도움을 요청한다', { relatedOptionIds: ['t11_q2_pii_pw'] }),
        opt('t11_q4_pii_otp_1', '인증번호를 다른 사람에게 알려주지 않아요.', 'sub_safety_action', '문자로 온 인증번호를 절대 알려주지 않는다', { relatedOptionIds: ['t11_q2_pii_otp'] }),
        opt('t11_q4_pii_otp_2', '믿을 수 있는 사람에게 먼저 확인해요.', 'opt_ask_help', '믿을 수 있는 어른에게 먼저 확인을 부탁한다', { relatedOptionIds: ['t11_q2_pii_otp'] }),
        // 모르는 사람 다가옴
        opt('t11_q4_str_come_1', '모르는 사람을 따라가지 않아요.', 'sub_safety_action', '“안 돼요!”라고 말하며 모르는 사람을 따라가지 않는다', { relatedOptionIds: ['t11_q2_str_come'] }),
        opt('t11_q4_str_come_2', '사람이 많은 안전한 곳으로 이동해요.', 'opt_community', '가까운 가게나 사람이 많은 안전한 곳으로 이동한다', { relatedOptionIds: ['t11_q2_str_come'] }),
        opt('t11_q4_str_car_1', '자동차에 타지 않아요.', 'sub_safety_action', '절대 자동차에 타지 않고 거리를 둔다', { relatedOptionIds: ['t11_q2_str_car'] }),
        opt('t11_q4_str_car_2', '안전한 곳으로 이동해 도움을 요청해요.', 'opt_ask_help', '사람이 많은 안전한 곳으로 피해 도움을 요청한다', { relatedOptionIds: ['t11_q2_str_car'] }),
        opt('t11_q4_str_on_1', '혼자 만나러 가지 않아요.', 'sub_safety_action', '인터넷에서 알게 된 사람을 혼자 만나러 가지 않는다', { relatedOptionIds: ['t11_q2_str_online'] }),
        opt('t11_q4_str_on_2', '믿을 수 있는 사람과 먼저 상의해요.', 'opt_ask_help', '가족이나 선생님과 먼저 상의한다', { relatedOptionIds: ['t11_q2_str_online'] }),
        // 길 잃음
        opt('t11_q4_lost_new_1', '안전한 장소에서 멈춰요.', 'opt_community', '밝고 안전한 장소에 잠시 멈춰 선다', { relatedOptionIds: ['t11_q2_lost_new'] }),
        opt('t11_q4_lost_new_2', '가족이나 선생님에게 전화해요.', 'opt_ask_help', '가족이나 선생님께 전화해 현재 위치를 알린다', { relatedOptionIds: ['t11_q2_lost_new'] }),
        opt('t11_q4_lost_bus_1', '버스 정류장 이름을 확인해요.', 'opt_action_step', '서 있는 버스 정류장의 이름을 차분히 확인한다', { relatedOptionIds: ['t11_q2_lost_bus'] }),
        opt('t11_q4_lost_bus_2', '안전한 장소에서 가족이나 선생님에게 연락해요.', 'opt_ask_help', '안전한 곳에서 가족이나 선생님께 연락해 도움을 청한다', { relatedOptionIds: ['t11_q2_lost_bus'] }),
        opt('t11_q4_lost_crd_1', '가까운 안전한 장소에서 기다려요.', 'opt_community', '더 돌아다니지 않고 가까운 안전한 곳에서 기다린다', { relatedOptionIds: ['t11_q2_lost_crowd'] }),
        opt('t11_q4_lost_crd_2', '안내데스크나 직원에게 도움을 요청해요.', 'opt_ask_help', '가까운 안내데스크나 직원에게 도움을 요청한다', { relatedOptionIds: ['t11_q2_lost_crowd'] }),
        // 돈 요구
        opt('t11_q4_mon_fr_1', '빌려주고 싶지 않으면 싫다고 말해요.', 'sub_precious_self', '빌려주기 어렵다면 “미안하지만 빌려줄 수 없어.”라고 말한다', { relatedOptionIds: ['t11_q2_money_friend'] }),
        opt('t11_q4_mon_fr_2', '계속 요구하면 믿을 수 있는 사람에게 이야기해요.', 'opt_ask_help', '계속 요구하면 선생님이나 가족에게 이야기해 도움을 받는다', { relatedOptionIds: ['t11_q2_money_friend'] }),
        opt('t11_q4_mon_on_1', '바로 돈을 보내지 않아요.', 'sub_safety_action', '바로 돈을 보내지 않고 멈춘다', { relatedOptionIds: ['t11_q2_money_online'] }),
        opt('t11_q4_mon_on_2', '믿을 수 있는 사람과 먼저 상의해요.', 'opt_ask_help', '가족이나 선생님과 먼저 상의한다', { relatedOptionIds: ['t11_q2_money_online'] }),
        opt('t11_q4_mon_gift_1', '바로 돈을 주지 않아요.', 'sub_safety_action', '돈을 바로 꺼내어 주지 않는다', { relatedOptionIds: ['t11_q2_money_gift'] }),
        opt('t11_q4_mon_gift_2', '믿을 수 있는 사람에게 먼저 확인해요.', 'opt_ask_help', '믿을 수 있는 어른에게 먼저 확인한다', { relatedOptionIds: ['t11_q2_money_gift'] }),
        // 위협
        opt('t11_q4_thr_hit_1', '가능하면 안전한 곳으로 이동해요.', 'sub_safety_action', '맞서지 말고 가능한 한 빨리 안전한 곳으로 이동한다', { relatedOptionIds: ['t11_q2_threat_hit'] }),
        opt('t11_q4_thr_hit_2', '주변 사람이나 경찰에게 도움을 요청해요.', 'opt_ask_help', '가까운 어른이나 경찰(112)에게 즉시 도움을 요청한다', { relatedOptionIds: ['t11_q2_threat_hit'] }),
        opt('t11_q4_thr_fol_1', '사람이 많은 안전한 장소로 이동해요.', 'opt_community', '가까운 편의점·가게 등 사람이 많은 안전한 곳으로 들어간다', { relatedOptionIds: ['t11_q2_threat_follow'] }),
        opt('t11_q4_thr_fol_2', '주변 직원이나 경찰에게 도움을 요청해요.', 'opt_ask_help', '주변 직원이나 경찰(112)에게 도움을 요청한다', { relatedOptionIds: ['t11_q2_threat_follow'] }),
        opt('t11_q4_thr_blk_1', '안전하게 이동할 수 있는 다른 길을 찾아요.', 'sub_safety_action', '억지로 지나가지 않고 사람이 있는 안전한 다른 길로 이동한다', { relatedOptionIds: ['t11_q2_threat_block'] }),
        opt('t11_q4_thr_blk_2', '주변 사람에게 도움을 요청해요.', 'opt_ask_help', '움직이기 어렵다면 크게 외쳐 주변 사람이나 112에 도움을 요청한다', { relatedOptionIds: ['t11_q2_threat_block'] }),
      ],
    },
    {
      questionId: 't11_q5',
      questionText: '도움이 필요할 때 누구에게 도움을 요청할까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      dependsOn: 't11_q2',
      allowCustomInput: false,
      storyRole: 'growth',
      options: [
        opt('t11_q5_family', '가족', 'opt_home', '든든한 가족', {
          requiredConditions: [
            {
              questionId: 't11_q1',
              anyOfOptionIds: ['t11_q1_msg', 't11_q1_pii', 't11_q1_stranger', 't11_q1_lost', 't11_q1_money', 't11_q1_threat'],
            },
          ],
        }),
        opt('t11_q5_teacher', '선생님', 'opt_school', '다정한 선생님', {
          requiredConditions: [
            {
              questionId: 't11_q1',
              anyOfOptionIds: ['t11_q1_msg', 't11_q1_pii', 't11_q1_stranger', 't11_q1_lost', 't11_q1_money', 't11_q1_threat'],
            },
          ],
        }),
        opt('t11_q5_trusted_adult', '믿을 수 있는 어른', 'opt_ask_help', '믿을 수 있는 어른', {
          requiredConditions: [
            {
              questionId: 't11_q2',
              anyOfOptionIds: [
                't11_q2_msg_prize',
                't11_q2_msg_delivery',
                't11_q2_msg_app',
                't11_q2_pii_address',
                't11_q2_pii_pw',
                't11_q2_pii_otp',
                't11_q2_money_friend',
                't11_q2_money_online',
                't11_q2_money_gift',
              ],
            },
          ],
        }),
        opt('t11_q5_store', '주변 가게 직원', 'opt_community', '주변 가게나 안전지킴이집 직원', {
          requiredConditions: [
            {
              questionId: 't11_q2',
              anyOfOptionIds: [
                't11_q2_str_come',
                't11_q2_str_car',
                't11_q2_threat_hit',
                't11_q2_threat_follow',
                't11_q2_threat_block',
              ],
            },
          ],
        }),
        opt('t11_q5_info_desk', '안내데스크 직원', 'opt_community', '시설 안내데스크 직원', {
          requiredConditions: [
            {
              questionId: 't11_q2',
              anyOfOptionIds: ['t11_q2_lost_crowd'],
            },
          ],
        }),
        opt('t11_q5_police', '경찰', 'topic_safety_response', '경찰(112 신고)', {
          requiredConditions: [
            {
              questionId: 't11_q2',
              anyOfOptionIds: [
                't11_q2_str_come',
                't11_q2_str_car',
                't11_q2_lost_new',
                't11_q2_lost_bus',
                't11_q2_lost_crowd',
                't11_q2_money_online',
                't11_q2_money_gift',
                't11_q2_threat_hit',
                't11_q2_threat_follow',
                't11_q2_threat_block',
              ],
            },
          ],
        }),
      ],
    },
    {
      questionId: 't11_q6',
      questionText: '안전하게 행동한 나는 어떤 기분일까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: false,
      storyRole: 'ending',
      options: [
        opt('t11_q6_calm', '마음이 편안해요.', 'emotion_joy_courage', '마음이 편안한 기분'),
        opt('t11_q6_relieved', '안심이 돼요.', 'emotion_joy_courage', '안심이 되는 기분'),
        opt('t11_q6_proud', '뿌듯해요.', 'emotion_proud_generic', '나를 안전하게 지켜 뿌듯한 기분'),
        opt('t11_q6_courage', '용기가 생겨요.', 'emotion_determined_generic', '용기가 생기는 기분'),
        opt('t11_q6_confident', '자신감이 생겨요.', 'emotion_determined_generic', '자신감이 생기는 기분'),
        opt('t11_q6_worry', '아직 걱정돼요.', 'emotion_worry_generic', '아직은 조금 걱정이 남지만 안전하게 잘 대처한 마음'),
      ],
    },
  ],
};
