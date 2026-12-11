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
 * 대주제 1. 나의 꿈과 미래
 * - 이야기 소재 01: 내가 꿈꾸는 직업 (6문항)
 * - 이야기 소재 02: 내가 좋아하는 일 (6문항)
 */
export const THEME1_QUESTIONS: Record<string, QuestionItem[]> = {
  topic_dream_job: [
    {
      questionId: 't01_q1',
      questionText: '미래에 어떤 직업을 갖고 싶나요?',
      helperText: '아직 꿈이 정해지지 않아도 괜찮아요. 만화에서 한 번 해 보고 싶은 일을 골라 주세요.',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      allowCustomInput: true,
      customInputLabel: '원하는 직업을 직접 적어 주세요',
      customInputPlaceholder: '예: 마술사, 유튜브 편집자, 카페 사장님',
      storyRole: 'situation',
      options: [
        opt('t01_q1_chef', '요리사', 'job_3d_chef', '요리사'),
        opt('t01_q1_barista', '바리스타', 'job_3d_barista', '바리스타'),
        opt('t01_q1_baker', '제과제빵사', 'job_3d_baker', '제과제빵사'),
        opt('t01_q1_designer', '디자이너', 'job_3d_designer', '디자이너'),
        opt('t01_q1_webtoon', '웹툰 작가', 'job_3d_webtoon', '웹툰 작가'),
        opt('t01_q1_gamedev', '게임 개발자', 'job_3d_gamedev', '게임 개발자'),
        opt('t01_q1_creator', '크리에이터', 'job_3d_creator', '크리에이터'),
        opt('t01_q1_singer', '가수', 'job_3d_singer', '가수'),
        opt('t01_q1_athlete', '운동선수', 'job_3d_athlete', '운동선수'),
        opt('t01_q1_animal', '동물 돌봄 전문가', 'job_3d_animal', '동물 돌봄 전문가'),
        opt('t01_q1_florist', '플로리스트', 'job_3d_florist', '플로리스트'),
        opt('t01_q1_photographer', '사진작가', 'job_3d_photographer', '사진작가'),
        opt('t01_q1_mechanic', '자동차 정비사', 'job_3d_mechanic', '자동차 정비사'),
        opt('t01_q1_office', '회사 사무 직원', 'job_3d_office', '회사 사무 직원'),
        opt('t01_q1_store', '매장 직원', 'job_3d_store', '매장 직원'),
        opt('t01_q1_librarian', '도서관 직원', 'job_3d_librarian', '도서관 직원'),
      ],
    },
    {
      questionId: 't01_q2',
      questionText: '이 직업을 어떻게 알게 됐나요?',
      conditionalTexts: [
        {
          when: [{ questionId: 't01_q1', anyOfOptionIds: ['t01_q1_unsure'] }],
          text: '여러 가지 직업을 어디에서 보고 들은 적이 있나요?',
        },
      ],
      helperText: '만화에 넣고 싶은 경험을 하나 골라 주세요.',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      allowCustomInput: false,
      storyRole: 'beginning',
      options: [
        opt('t01_q2_video', '영상으로 봤어요.', 't01_scene_video', '영상으로 본 경험'),
        opt('t01_q2_book', '책에서 봤어요.', 't01_scene_book', '책 속에서 본 이야기'),
        opt('t01_q2_heard', '다른 사람에게 들었어요.', 't01_scene_heard', '다른 사람에게 들은 이야기'),
        opt('t01_q2_seen', '일하는 모습을 직접 봤어요.', 't01_scene_seen', '일하는 모습을 직접 본 경험'),
        opt('t01_q2_tried', '그 일을 직접 해 봤어요.', 't01_scene_tried', '직접 해 본 경험'),
        opt('t01_q2_unknown', '잘 기억나지 않아요.', 't01_scene_q2_unknown', '잘 기억나지 않음'),
      ],
    },
    {
      questionId: 't01_q3',
      questionText: '이 일을 하고 싶은 이유는 무엇인가요?',
      conditionalTexts: [
        {
          when: [{ questionId: 't01_q1', anyOfOptionIds: ['t01_q1_unsure'] }],
          text: '미래의 일을 알아볼 때 어떤 점이 가장 중요할까요?',
        },
      ],
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: false,
      storyRole: 'emotion',
      options: [
        opt('t01_q3_fun', '재미있을 것 같아요.', 't01_scene_fun', '재미있을 것 같은 마음'),
        opt('t01_q3_good', '내가 잘할 수 있을 것 같아요.', 't01_scene_good', '잘할 수 있을 것 같은 자신감'),
        opt('t01_q3_cool', '일하는 모습이 멋있어 보여요.', 't01_scene_cool', '일하는 모습이 멋져 보이는 마음'),
        opt('t01_q3_help', '다른 사람을 돕고 싶어요.', 't01_scene_help', '다른 사람을 돕고 싶은 마음'),
        opt('t01_q3_money', '돈을 벌고 싶어요.', 't01_scene_money', '스스로 돈을 벌어 자립하고 싶은 마음'),
        opt('t01_q3_unsure', '아직 이유를 잘 모르겠어요.', 't01_scene_q3_unsure', '앞으로 천천히 알아가고 싶은 마음'),
      ],
    },
    {
      questionId: 't01_q4',
      questionText: '어려울 때, 어떻게 다시 해 볼까요?',
      helperText: '내가 해 보고 싶은 방법을 하나 골라 주세요.',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      allowCustomInput: false,
      storyRole: 'action',
      options: [
        opt(
          't01_q4_ask',
          '방법을 물어봐요.',
          't01_scene_q4_ask',
          '모르는 부분을 질문해 배우고 다시 도전하기',
          { description: '방법을 모르겠을 때 선생님이나 친구에게 물어봐요.' }
        ),
        opt(
          't01_q4_practice',
          '천천히 연습해요.',
          't01_scene_q4_practice',
          '어려운 부분을 천천히 여러 번 연습하기',
          { description: '어려운 부분을 천천히 여러 번 해 봐요.' }
        ),
        opt(
          't01_q4_retry_way',
          '다른 방법으로 해 봐요.',
          't01_scene_q4_retry_way',
          '도구나 순서를 바꾸어 다른 방법으로 다시 해 보기',
          { description: '생각대로 안 되면 도구나 순서를 바꿔 봐요.' }
        ),
        opt(
          't01_q4_together',
          '함께 해 봐요.',
          't01_scene_q4_together',
          '다른 사람과 역할을 나누어 함께 해 보기',
          { description: '혼자 하기 어려우면 다른 사람과 역할을 나눠요.' }
        ),
        opt(
          't01_q4_rest',
          '잠깐 쉬고 다시 해요.',
          't01_scene_q4_rest',
          '잠깐 쉬고 기운을 차린 뒤 하던 일을 이어 하기',
          { description: '지치면 잠깐 쉬고 하던 일을 이어 해요.' }
        ),
      ],
    },
    {
      questionId: 't01_q5',
      questionText: '다시 해 볼 때, 누가 응원해 주면 좋을까요?',
      helperText: '나에게 힘이 되는 사람을 최대 2명까지 골라 주세요.',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: false,
      storyRole: 'growth',
      options: [
        opt('t01_q5_family', '가족', 't01_scene_q5_family', '따뜻한 가족'),
        opt('t01_q5_friend', '친구', 't01_scene_q5_friend', '든든한 친구'),
        opt('t01_q5_teacher', '선생님', 't01_scene_q5_teacher', '다정한 선생님'),
        opt('t01_q5_myself', '나 자신', 't01_scene_q5_myself', '스스로를 믿는 나 자신', {
          description: '내가 나를 응원해요.',
        }),
      ],
    },
    {
      questionId: 't01_q6',
      questionText: '미래의 내가 지금의 나에게 어떤 말을 해 줄까요?',
      helperText: '마지막 컷에 넣을 말을 하나 고르거나 직접 써 보세요.',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      allowCustomInput: false,
      customInputLabel: '미래의 내가 지금의 나에게 해 줄 말을 한 문장으로 써 보세요.',
      customInputPlaceholder: '예: 지금처럼 한 걸음씩 나아가면 꼭 해낼 거야!',
      emptyCustomInputMessage: '한 문장을 써 주세요.',
      storyRole: 'ending',
      options: [
        opt(
          't01_q6_line_best',
          '최선을 다해 줘서 고마워.',
          't01_scene_q6_best',
          '최선을 다해 줘서 고마워.'
        ),
        opt(
          't01_q6_line_start',
          '시작해 줘서 고마워.',
          't01_scene_q6_start',
          '시작해 줘서 고마워.'
        ),
        opt(
          't01_q6_line_proud',
          '그때의 네가 참 자랑스러워.',
          't01_scene_q6_proud',
          '그때의 네가 참 자랑스러워.'
        ),
        opt(
          't01_q6_line_dream',
          '우리, 그때 꿈꿨던 일을 하고 있어!',
          't01_scene_q6_dream',
          '우리, 그때 꿈꿨던 일을 하고 있어!'
        ),
        opt(
          't01_q6_line_nevergiveup',
          '포기하지 않아 줘서 고마워.',
          't01_scene_q6_nevergiveup',
          '포기하지 않아 줘서 고마워.'
        ),
        opt('t01_q6_line_custom', '직접 쓰기', 't01_scene_q6_custom', '', {
          isCustomOption: true,
        }),
      ],
    },
  ],

  topic_favorite_activity: [
    {
      questionId: 't02_q1',
      questionText: '무엇을 하는 것을 좋아하나요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      allowCustomInput: true,
      customInputLabel: '좋아하는 활동을 직접 적어 주세요',
      customInputPlaceholder: '예: 보드게임 하기, 자전거 타기',
      storyRole: 'beginning',
      options: [
        opt('t02_q1_drawing', '그림 그리기', 'sub_favorite_activity', '그림 그리기'),
        opt('t02_q1_music', '음악 듣기', 'topic_favorite_activity', '음악 듣기'),
        opt('t02_q1_singing', '노래 부르기', 'topic_favorite_activity', '노래 부르기'),
        opt('t02_q1_dancing', '춤추기', 'topic_favorite_activity', '춤추기'),
        opt('t02_q1_gaming', '게임하기', 'topic_digital_time', '게임하기'),
        opt('t02_q1_sports', '운동하기', 'opt_community', '운동하기'),
        opt('t02_q1_cooking', '요리하기', 'opt_home', '요리하기'),
        opt('t02_q1_photo', '사진 찍기', 'topic_favorite_activity', '사진 찍기'),
        opt('t02_q1_crafting', '만들기', 'sub_favorite_activity', '만들기'),
        opt('t02_q1_reading', '책 읽기', 'opt_school', '책 읽기'),
        opt('t02_q1_video', '영상 보기', 'topic_digital_time', '영상 보기'),
        opt('t02_q1_animals', '동물 돌보기', 'sub_precious_self', '동물 돌보기'),
        opt('t02_q1_travel', '여행하기', 'opt_community', '여행하기'),
        opt('t02_q1_plants', '식물 키우기', 'opt_community', '식물 키우기'),
        opt('t02_q1_computer', '컴퓨터 활용하기', 'sub_digital_habit', '컴퓨터 활용하기'),
        opt('t02_q1_chatting', '친구와 이야기하기', 'sub_digital_respect', '친구와 이야기하기'),
      ],
    },
    {
      questionId: 't02_q2',
      questionText: '그 활동을 어디에서 즐기나요?',
      selectionType: 'single',
      minSelections: 1,
      maxSelections: 1,
      allowCustomInput: true,
      customInputLabel: '활동하는 장소를 직접 적어 주세요',
      customInputPlaceholder: '예: 도서관, 노래방, 수영장, PC방 등',
      storyRole: 'beginning',
      options: [
        opt('t02_q2_home', '집: 내 방, 거실 등', 'opt_home', '집(내 방, 거실 등)'),
        opt('t02_q2_school', '학교: 교실, 특별활동실 등', 'opt_school', '학교(교실, 특별활동실 등)'),
        opt('t02_q2_academy', '학원: 음악학원, 미술학원 등', 'sub_favorite_activity', '학원(음악학원, 미술학원 등)'),
        opt('t02_q2_gym', '체육시설: 체육관, 수영장 등', 'opt_community', '체육시설(체육관, 수영장 등)'),
        opt('t02_q2_culture', '문화·여가시설: 도서관, 노래방, 영화관 등', 'opt_community', '문화·여가시설(도서관, 노래방, 영화관 등)'),
        opt('t02_q2_outdoor', '야외: 공원, 운동장, 산책로 등', 'opt_community', '야외(공원, 운동장, 산책로 등)'),
      ],
    },
    {
      questionId: 't02_q3',
      questionText: '왜 그 활동을 좋아하나요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: false,
      storyRole: 'emotion',
      options: [
        opt('t02_q3_fun', '재미있어요.', 'emotion_joy_dreams', '무척 재미있어서'),
        opt('t02_q3_goodmood', '기분이 좋아져요.', 'emotion_joy_dreams', '기분이 좋아져서'),
        opt('t02_q3_calm', '마음이 편안해져요.', 'emotion_joy_courage', '마음이 편안해져서'),
        opt('t02_q3_skilled', '내가 잘하는 일이에요.', 'emotion_proud_generic', '내가 잘하는 일이라서'),
        opt('t02_q3_friends', '친구와 함께할 수 있어요.', 'sub_daily_manners', '친구와 함께할 수 있어서'),
        opt('t02_q3_create', '새로운 것을 만들 수 있어요.', 'sub_favorite_activity', '새로운 것을 만들 수 있어서'),
        opt('t02_q3_achieve', '성취감을 느껴요.', 'emotion_proud_generic', '뿌듯한 성취감을 느껴서'),
        opt('t02_q3_just', '그냥 좋아요.', 'emotion_joy_dreams', '그냥 마음이 좋아서'),
        opt('t02_q3_unsure', '잘 모르겠어요.', 'emotion_worry_generic', '왜 좋은지 천천히 생각해 보며'),
      ],
    },
    {
      questionId: 't02_q4',
      questionText: '좋아하는 일로 무엇을 더 해보고 싶나요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: true,
      customInputLabel: '더 해보고 싶은 일을 적거나 아래 추천 문장을 눌러 보세요',
      customInputPlaceholder: '추천 문장을 누르면 자동으로 채워지고, 마음대로 고칠 수 있어요.',
      storyRole: 'action',
      suggestionsByParent: {
        dependsOnQuestionId: 't02_q1',
        map: {
          t02_q1_drawing: [
            '나만의 전시회를 열고 싶어요.',
            '친구에게 그림을 선물하고 싶어요.',
            '나만의 그림책을 만들고 싶어요.',
          ],
          t02_q1_music: [
            '콘서트에 가고 싶어요.',
            '새로운 음악을 찾아 듣고 싶어요.',
            '나만의 음악 목록을 만들고 싶어요.',
          ],
          t02_q1_singing: [
            '무대에서 노래하고 싶어요.',
            '친구들과 함께 노래하고 싶어요.',
            '내가 부른 노래를 녹음하고 싶어요.',
          ],
          t02_q1_dancing: [
            '무대에서 춤을 추고 싶어요.',
            '새로운 춤을 배우고 싶어요.',
            '친구와 함께 춤추고 싶어요.',
          ],
          t02_q1_gaming: [
            '게임 대회에 나가고 싶어요.',
            '친구와 함께 게임을 하고 싶어요.',
            '나만의 게임을 만들고 싶어요.',
          ],
          t02_q1_sports: [
            '운동 대회에 나가고 싶어요.',
            '새로운 운동을 배우고 싶어요.',
            '친구와 함께 운동하고 싶어요.',
          ],
          t02_q1_cooking: [
            '가족에게 맛있는 음식을 만들어 주고 싶어요.',
            '새로운 요리를 만들어 보고 싶어요.',
            '친구에게 직접 만든 음식을 선물하고 싶어요.',
          ],
          t02_q1_photo: [
            '나만의 사진집을 만들고 싶어요.',
            '멋진 풍경을 찍고 싶어요.',
            '사진 전시회를 열고 싶어요.',
          ],
          t02_q1_crafting: [
            '내가 만든 작품을 전시하고 싶어요.',
            '새로운 작품을 만들고 싶어요.',
            '직접 만든 작품을 선물하고 싶어요.',
          ],
          t02_q1_reading: [
            '나만의 책을 만들고 싶어요.',
            '새로운 책을 많이 읽고 싶어요.',
            '좋아하는 책을 소개하고 싶어요.',
          ],
          t02_q1_video: [
            '나만의 영상을 만들고 싶어요.',
            '재미있는 영상을 소개하고 싶어요.',
            '새로운 것을 영상으로 배우고 싶어요.',
          ],
          t02_q1_animals: [
            '동물 보호소에서 봉사하고 싶어요.',
            '동물을 돌보는 방법을 배우고 싶어요.',
            '동물과 즐거운 시간을 보내고 싶어요.',
          ],
          t02_q1_travel: [
            '새로운 장소에 가보고 싶어요.',
            '가족과 여행하고 싶어요.',
            '여행 사진을 모아보고 싶어요.',
          ],
          t02_q1_plants: [
            '나만의 정원을 만들고 싶어요.',
            '새로운 식물을 키우고 싶어요.',
            '직접 키운 꽃을 선물하고 싶어요.',
          ],
          t02_q1_computer: [
            '나만의 게임을 만들고 싶어요.',
            '새로운 프로그램을 배우고 싶어요.',
            '컴퓨터로 멋진 작품을 만들고 싶어요.',
          ],
          t02_q1_chatting: [
            '친구들과 즐거운 모임을 하고 싶어요.',
            '새로운 친구를 만나고 싶어요.',
            '친구와 재미있는 이야기를 나누고 싶어요.',
          ],
        },
        customFallback: [
          '새로운 방법을 배우고 싶어요.',
          '친구와 함께 해보고 싶어요.',
          '내가 좋아하는 일을 더 잘하고 싶어요.',
        ],
      },
      options: [
        opt('t02_q4_better', '지금보다 더 잘하고 싶어요.', 'emotion_determined_generic', '지금보다 더 잘하고 싶어요'),
        opt('t02_q4_learn', '새로운 방법을 배우고 싶어요.', 'opt_school', '새로운 방법을 배우고 싶어요'),
        opt('t02_q4_together', '다른 사람과 함께하고 싶어요.', 'sub_daily_manners', '다른 사람과 함께하고 싶어요'),
        opt('t02_q4_show', '내가 한 것을 다른 사람에게 보여주고 싶어요.', 'topic_favorite_activity', '내가 한 것을 다른 사람에게 보여주고 싶어요'),
        opt('t02_q4_steady', '앞으로도 꾸준히 즐기고 싶어요.', 'opt_action_step', '앞으로도 꾸준히 즐기고 싶어요'),
      ],
    },
    {
      questionId: 't02_q5',
      questionText: '누구와 함께 즐기고 싶나요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: false,
      exclusiveOptionIds: ['t02_q5_alone'],
      helperText: '최대 2개까지 고를 수 있어요. "나 혼자"를 고르면 혼자 즐기는 이야기로 정해져요.',
      storyRole: 'growth',
      options: [
        opt('t02_q5_family', '가족', 'opt_home', '사랑하는 가족과 함께'),
        opt('t02_q5_friend', '친구', 'sub_daily_manners', '마음이 잘 맞는 친구와 함께'),
        opt('t02_q5_teacher', '선생님', 'opt_school', '응원해 주시는 선생님과 함께'),
        opt('t02_q5_alone', '나 혼자', 'emotion_joy_routine', '나 혼자만의 편안한 시간으로'),
      ],
    },
    {
      questionId: 't02_q6',
      questionText: '좋아하는 일을 즐기는 미래의 나는 어떤 기분일까요?',
      selectionType: 'multi',
      minSelections: 1,
      maxSelections: 2,
      allowCustomInput: false,
      storyRole: 'ending',
      options: [
        opt('t02_q6_happy', '행복해요.', 'emotion_joy_dreams', '행복한 기분'),
        opt('t02_q6_proud', '뿌듯해요.', 'emotion_proud_generic', '뿌듯한 기분'),
        opt('t02_q6_excited', '신나요.', 'emotion_joy_dreams', '신나는 기분'),
        opt('t02_q6_confident', '자신감이 생겨요.', 'emotion_determined_generic', '자신감이 넘치는 기분'),
        opt('t02_q6_calm', '마음이 편안해요.', 'emotion_joy_courage', '마음이 편안한 기분'),
        opt('t02_q6_joyful', '정말 즐거워요.', 'emotion_joy_dreams', '정말 즐거운 기분'),
      ],
    },
  ],
};
