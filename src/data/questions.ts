import { MainThemeId, QuestionAnswer, QuestionCondition, QuestionItem } from '../types/comic';
import { THEME1_QUESTIONS } from './content/theme1Dreams';
import { THEME2_QUESTIONS } from './content/theme2Digital';
import { THEME3_QUESTIONS } from './content/theme3Routine';
import { THEME4_QUESTIONS } from './content/theme4Courage';

/**
 * 11개 이야기 소재, 총 65개 실제 교육 질문 데이터 레지스트리
 * (소재 06은 5문항, 나머지 10개 소재는 각 6문항)
 */
export const TOPIC_QUESTION_REGISTRY: Record<string, QuestionItem[]> = {
  ...THEME1_QUESTIONS,
  ...THEME2_QUESTIONS,
  ...THEME3_QUESTIONS,
  ...THEME4_QUESTIONS,
};

export function getQuestionsForTopic(
  topicId: string | null,
  _mainThemeId?: MainThemeId | null
): QuestionItem[] {
  if (!topicId) return [];
  return TOPIC_QUESTION_REGISTRY[topicId] ?? [];
}

export function matchesConditions(
  conditions: QuestionCondition[] | undefined,
  answers: Record<string, QuestionAnswer>
): boolean {
  if (!conditions || conditions.length === 0) return true;
  return conditions.every((cond) => {
    const ans = answers[cond.questionId];
    if (!ans) return false;
    return ans.selectedOptionIds.some((id) => cond.anyOfOptionIds.includes(id));
  });
}

export function getEffectiveQuestionText(
  question: QuestionItem,
  answers: Record<string, QuestionAnswer>
): string {
  if (question.conditionalTexts) {
    for (const ct of question.conditionalTexts) {
      if (matchesConditions(ct.when, answers)) {
        return ct.text;
      }
    }
  }
  return question.questionText;
}

/**
 * 질문 연동 규칙(requiredConditions, dependsOn, relatedOptionIds)에 따라
 * 현재 표시 가능한 선택지 목록을 계산합니다.
 */
export function getVisibleOptionsForQuestion(
  question: QuestionItem,
  answers: Record<string, QuestionAnswer>
): QuestionItem['options'] {
  // 1) 명시적 복합 조건(requiredConditions)이 있는 선택지가 포함된 경우 우선 평가
  const hasExplicitConditions = question.options.some(
    (opt) => opt.requiredConditions && opt.requiredConditions.length > 0
  );

  if (hasExplicitConditions) {
    const matched = question.options.filter((opt) => {
      if (opt.requiredConditions && opt.requiredConditions.length > 0) {
        return matchesConditions(opt.requiredConditions, answers);
      }
      if (opt.relatedOptionIds && opt.relatedOptionIds.length > 0 && question.dependsOn) {
        const parentSelected = answers[question.dependsOn]?.selectedOptionIds ?? [];
        if (parentSelected.includes('__custom__')) return true;
        return opt.relatedOptionIds.some((reqId) => parentSelected.includes(reqId));
      }
      return true;
    });

    if (matched.length > 0) return matched;
  }

  // 2) 단일 부모 질문(dependsOn) + relatedOptionIds 필터링
  if (!question.dependsOn) {
    return question.options;
  }

  const parentAnswer = answers[question.dependsOn];
  const parentSelected = parentAnswer?.selectedOptionIds ?? [];

  if (parentSelected.includes('__custom__') || parentSelected.length === 0) {
    return question.options;
  }

  const filtered = question.options.filter((opt) => {
    if (!opt.relatedOptionIds || opt.relatedOptionIds.length === 0) {
      return true;
    }
    return opt.relatedOptionIds.some((reqId) => parentSelected.includes(reqId));
  });

  return filtered.length > 0 ? filtered : question.options;
}

export function getSuggestionsForQuestion(
  question: QuestionItem,
  answers: Record<string, QuestionAnswer>
): string[] {
  if (question.suggestionsByParent) {
    const { dependsOnQuestionId, map, customFallback } = question.suggestionsByParent;
    const parentAns = answers[dependsOnQuestionId];
    const selectedId = parentAns?.selectedOptionIds[0];
    if (selectedId && selectedId !== '__custom__' && map[selectedId]) {
      return map[selectedId];
    }
    return customFallback ?? [];
  }
  return question.suggestions ?? [];
}

/**
 * 앞선 질문(Q1, Q2 등)의 답변이 변경되었을 때, 후속 질문의 기존 답변 중
 * 새로운 조건과 맞지 않는 선택만 정리하고 유효한 답변은 유지합니다.
 */
export function reconcileDependentAnswers(
  questions: QuestionItem[],
  updatedAnswers: Record<string, QuestionAnswer>
): Record<string, QuestionAnswer> {
  const nextAnswers: Record<string, QuestionAnswer> = { ...updatedAnswers };

  // 연쇄 연동(Q1 -> Q2 -> Q3/Q4 -> Q5)을 안정적으로 정리하기 위해 순서대로 재검증
  for (const q of questions) {
    const existing = nextAnswers[q.questionId];
    if (!existing) continue;

    if (q.visibilityRules && q.visibilityRules.length > 0) {
      const visibleByRules = q.visibilityRules.every((rule) => {
        const dep = nextAnswers[rule.dependsOnQuestionId];
        if (!dep) return false;
        if (dep.selectedOptionIds.includes('__custom__')) return true;
        return dep.selectedOptionIds.some((id) => rule.requiredOptionIds.includes(id));
      });
      if (!visibleByRules) {
        delete nextAnswers[q.questionId];
        continue;
      }
    }

    const visibleOptions = getVisibleOptionsForQuestion(q, nextAnswers);
    const validIds = new Set(visibleOptions.map((o) => o.optionId));
    const customOptIds = new Set(
      visibleOptions.filter((o) => o.isCustomOption).map((o) => o.optionId)
    );

    let retainedIds = existing.selectedOptionIds.filter(
      (id) => (id === '__custom__' && q.allowCustomInput) || validIds.has(id)
    );
    if (q.selectionType === 'single' && retainedIds.length > 1) {
      retainedIds = retainedIds.slice(0, 1);
    }

    const hasCustomSelected = retainedIds.some(
      (id) => id === '__custom__' || customOptIds.has(id)
    );
    const nextCustomText = hasCustomSelected ? existing.customText ?? '' : '';

    const isSingleConfirmMode =
      q.selectionType === 'confirm' ||
      (Boolean(q.autoConfirmWhenSingleOption) && !q.allowCustomInput && visibleOptions.length === 1);

    if (
      retainedIds.length !== existing.selectedOptionIds.length ||
      nextCustomText !== (existing.customText ?? '')
    ) {
      if (retainedIds.length === 0) {
        delete nextAnswers[q.questionId];
      } else {
        nextAnswers[q.questionId] = {
          ...existing,
          selectedOptionIds: retainedIds,
          customText: nextCustomText,
          confirmed: isSingleConfirmMode ? retainedIds.length > 0 && Boolean(existing.confirmed) : false,
        };
      }
    } else if (isSingleConfirmMode && existing.confirmed) {
      // 확인 버튼으로 저장된 단일 선택지가 바뀐 경우 다시 확인하도록 초기화
      const onlyOptId = visibleOptions[0]?.optionId;
      if (onlyOptId && !retainedIds.includes(onlyOptId)) {
        delete nextAnswers[q.questionId];
      }
    }
  }

  return nextAnswers;
}
