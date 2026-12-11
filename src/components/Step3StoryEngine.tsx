import React, { useEffect, useRef } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Pencil,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  getEffectiveQuestionText,
  getSuggestionsForQuestion,
  getVisibleOptionsForQuestion,
  reconcileDependentAnswers,
} from '../data/questions';
import { checkSafeInput } from '../data/safetyRules';
import { QuestionAnswer, QuestionItem } from '../types/comic';
import { AssetVisual } from './AssetVisual';

interface Step3StoryEngineProps {
  questions: QuestionItem[];
  currentQuestionIndex: number;
  answers: Record<string, QuestionAnswer>;
  accentColor: string;
  bgColor: string;
  onChangeQuestionIndex: (idx: number) => void;
  onChangeAnswers: (next: Record<string, QuestionAnswer>) => void;
  onPrevStep: () => void;
  onNextStep: () => void;
}

export const Step3StoryEngine: React.FC<Step3StoryEngineProps> = ({
  questions,
  currentQuestionIndex,
  answers,
  accentColor,
  bgColor,
  onChangeQuestionIndex,
  onChangeAnswers,
  onPrevStep,
  onNextStep,
}) => {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const safeIndex = Math.min(Math.max(currentQuestionIndex, 0), Math.max(questions.length - 1, 0));
  const currentQuestion = questions[safeIndex];

  // 다음 질문으로 이동하면 질문 제목이 보이도록 스크롤 위치 조정
  useEffect(() => {
    headingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [safeIndex]);

  if (!currentQuestion) {
    return (
      <div className="rounded-2xl border border-[#E5E1D8] bg-white p-6 text-center">
        <p className="text-lg font-semibold text-[#1E2430]">
          먼저 STEP 1에서 이야기 소재를 선택해 주세요.
        </p>
        <button
          type="button"
          onClick={onPrevStep}
          className="mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-xl px-5 py-2.5 text-base font-bold text-white"
          style={{ backgroundColor: accentColor }}
        >
          <span>이야기 고르러 가기</span>
        </button>
      </div>
    );
  }

  const visibleOptions = getVisibleOptionsForQuestion(currentQuestion, answers);
  const effectiveQuestionText = getEffectiveQuestionText(currentQuestion, answers);
  const dynamicSuggestions = getSuggestionsForQuestion(currentQuestion, answers);

  const isConfirmMode =
    currentQuestion.selectionType === 'confirm' ||
    (Boolean(currentQuestion.autoConfirmWhenSingleOption) &&
      !currentQuestion.allowCustomInput &&
      visibleOptions.length === 1);

  const confirmButtonLabel =
    currentQuestion.singleOptionConfirmationText ||
    currentQuestion.confirmationText ||
    '이해했어요!';

  const rawAnswer: QuestionAnswer = answers[currentQuestion.questionId] ?? {
    questionId: currentQuestion.questionId,
    selectedOptionIds: [],
    customText: '',
    confirmed: false,
  };

  const visibleOptionIdSet = new Set(visibleOptions.map((o) => o.optionId));
  const customOptionIdSet = new Set(
    visibleOptions.filter((o) => o.isCustomOption).map((o) => o.optionId)
  );
  const sanitizedIdsRaw = rawAnswer.selectedOptionIds.filter(
    (id) => (id === '__custom__' && currentQuestion.allowCustomInput) || visibleOptionIdSet.has(id)
  );
  const sanitizedIds =
    currentQuestion.selectionType === 'single' && sanitizedIdsRaw.length > 1
      ? sanitizedIdsRaw.slice(0, 1)
      : sanitizedIdsRaw;
  const isCustomSelected =
    sanitizedIds.includes('__custom__') ||
    sanitizedIds.some((id) => customOptionIdSet.has(id));
  const currentAnswer: QuestionAnswer = {
    ...rawAnswer,
    selectedOptionIds: sanitizedIds,
    customText: isCustomSelected ? rawAnswer.customText ?? '' : '',
  };

  // 이전 버전 저장값(삭제된 Q1/Q6 선택지 등)이 남아 있는 경우 즉시 정리해 다시 선택할 수 있게 함
  useEffect(() => {
    const reconciled = reconcileDependentAnswers(questions, answers);
    const prevKeys = Object.keys(answers);
    const nextKeys = Object.keys(reconciled);
    const changed =
      prevKeys.length !== nextKeys.length ||
      prevKeys.some((k) => {
        const a = answers[k];
        const b = reconciled[k];
        if (!a || !b) return a !== b;
        return (
          a.selectedOptionIds.join(',') !== b.selectedOptionIds.join(',') ||
          (a.customText ?? '') !== (b.customText ?? '') ||
          Boolean(a.confirmed) !== Boolean(b.confirmed)
        );
      });
    if (changed) {
      onChangeAnswers(reconciled);
    }
  }, [questions, answers, onChangeAnswers]);

  const customInputSafety = checkSafeInput(currentAnswer.customText ?? '');
  const exclusiveSet = new Set(currentQuestion.exclusiveOptionIds ?? []);

  const updateAnswerWithReconcile = (nextAnswer: QuestionAnswer) => {
    const rawNext = {
      ...answers,
      [currentQuestion.questionId]: nextAnswer,
    };
    const reconciled = reconcileDependentAnswers(questions, rawNext);
    onChangeAnswers(reconciled);
  };

  const isCustomId = (id: string) => id === '__custom__' || customOptionIdSet.has(id);

  const handleOptionClick = (optionId: string) => {
    const selected = currentAnswer.selectedOptionIds;
    const isAlready = selected.includes(optionId);

    if (currentQuestion.selectionType === 'single') {
      if (isAlready) {
        updateAnswerWithReconcile({
          ...currentAnswer,
          selectedOptionIds: [],
          customText: '',
        });
      } else {
        updateAnswerWithReconcile({
          ...currentAnswer,
          selectedOptionIds: [optionId],
          customText: isCustomId(optionId) ? currentAnswer.customText ?? '' : '',
        });
      }
      return;
    }

    if (currentQuestion.selectionType === 'multi') {
      if (isAlready) {
        const nextIds = selected.filter((id) => id !== optionId);
        const stillHasCustom = nextIds.some(isCustomId);
        updateAnswerWithReconcile({
          ...currentAnswer,
          selectedOptionIds: nextIds,
          customText: stillHasCustom ? currentAnswer.customText ?? '' : '',
        });
        return;
      }

      // 배타적 선택지(예: "나 혼자") 처리
      if (exclusiveSet.has(optionId)) {
        updateAnswerWithReconcile({
          ...currentAnswer,
          selectedOptionIds: [optionId],
          customText: isCustomId(optionId) ? currentAnswer.customText ?? '' : '',
        });
        return;
      }

      // 기존에 배타적 선택지가 선택되어 있었다면 제거하고 새 선택지 반영
      const filteredWithoutExclusive = selected.filter((id) => !exclusiveSet.has(id));
      if (filteredWithoutExclusive.length < currentQuestion.maxSelections) {
        const nextIds = [...filteredWithoutExclusive, optionId];
        const stillHasCustom = nextIds.some(isCustomId);
        updateAnswerWithReconcile({
          ...currentAnswer,
          selectedOptionIds: nextIds,
          customText: stillHasCustom ? currentAnswer.customText ?? '' : '',
        });
      }
    }
  };

  const handleConfirmClick = () => {
    const confirmOptId = visibleOptions[0]?.optionId ?? 'confirmed';
    updateAnswerWithReconcile({
      questionId: currentQuestion.questionId,
      selectedOptionIds: [confirmOptId],
      confirmed: true,
    });
  };

  const handleSuggestionClick = (suggestion: string) => {
    const selected = currentAnswer.selectedOptionIds.filter((id) => !exclusiveSet.has(id));
    let nextIds: string[];

    if (currentQuestion.selectionType === 'single') {
      nextIds = ['__custom__'];
    } else if (selected.includes('__custom__')) {
      nextIds = selected;
    } else if (selected.length < currentQuestion.maxSelections) {
      nextIds = [...selected, '__custom__'];
    } else {
      nextIds = selected;
    }

    updateAnswerWithReconcile({
      ...currentAnswer,
      selectedOptionIds: nextIds,
      customText: suggestion,
    });
  };

  const getStepValidation = (): { valid: boolean; message?: string } => {
    if (!customInputSafety.isSafe) {
      return { valid: false, message: customInputSafety.warning };
    }

    if (isConfirmMode) {
      const onlyOptId = visibleOptions[0]?.optionId;
      const isConfirmedCurrent =
        Boolean(currentAnswer.confirmed) &&
        (!onlyOptId || currentAnswer.selectedOptionIds.includes(onlyOptId));

      if (!isConfirmedCurrent) {
        return {
          valid: false,
          message: `내용을 읽고 "${confirmButtonLabel}" 버튼을 눌러 주세요.`,
        };
      }
      return { valid: true };
    }

    const count = currentAnswer.selectedOptionIds.length;
    if (count < currentQuestion.minSelections) {
      return {
        valid: false,
        message:
          currentQuestion.selectionType === 'multi'
            ? `최소 ${currentQuestion.minSelections}개 이상 선택해 주세요.`
            : '원하는 카드를 1개 선택해 주세요.',
      };
    }

    if (isCustomSelected && !currentAnswer.customText?.trim()) {
      return {
        valid: false,
        message:
          currentQuestion.emptyCustomInputMessage ||
          '직접 입력하기를 골랐어요. 빈칸에 내용을 입력해 주세요.',
      };
    }

    return { valid: true };
  };

  const validation = getStepValidation();
  const progressPercent = Math.round(((safeIndex + 1) / questions.length) * 100);

  const handlePrev = () => {
    if (safeIndex > 0) {
      onChangeQuestionIndex(safeIndex - 1);
    } else {
      onPrevStep();
    }
  };

  const handleNext = () => {
    if (!validation.valid) return;
    if (safeIndex < questions.length - 1) {
      onChangeQuestionIndex(safeIndex + 1);
    } else {
      onNextStep();
    }
  };

  const selectionLimitGuide = isConfirmMode
    ? '아래 내용을 천천히 읽고 확인 버튼을 눌러 주세요.'
    : currentQuestion.selectionType === 'multi'
    ? currentQuestion.helperText
      ? `${currentQuestion.helperText} (현재 ${currentAnswer.selectedOptionIds.length} / ${currentQuestion.maxSelections}개 선택)`
      : `최대 ${currentQuestion.maxSelections}개까지 고를 수 있어요. (현재 ${currentAnswer.selectedOptionIds.length} / ${currentQuestion.maxSelections}개 선택)`
    : currentQuestion.helperText
    ? currentQuestion.helperText
    : '1개를 골라 주세요. 다시 누르면 선택이 취소돼요.';

  const hasExclusiveSelected = currentAnswer.selectedOptionIds.some((id) =>
    exclusiveSet.has(id)
  );

  return (
    <section aria-labelledby="question-heading" className="space-y-6">
      <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7">
        {/* 질문 진행 번호 및 진행률 표시 */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span
            className="text-base sm:text-lg font-bold tabular-nums"
            style={{ color: accentColor }}
          >
            Q{safeIndex + 1} / {questions.length}
          </span>
          <span className="text-sm font-semibold text-[#525B6C] tabular-nums">
            진행률 {progressPercent}%
          </span>
        </div>

        <div
          className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#EEEAE0]"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="질문 진행률"
        >
          <div
            className="h-full rounded-full transition-all duration-200"
            style={{ width: `${progressPercent}%`, backgroundColor: accentColor }}
          />
        </div>

        {/* 질문 제목 */}
        <h2
          id="question-heading"
          ref={headingRef}
          tabIndex={-1}
          className="mt-5 text-2xl sm:text-3xl font-bold text-[#1E2430] leading-snug focus:outline-none"
        >
          {effectiveQuestionText}
        </h2>

        <p className="mt-2 text-base font-medium text-[#4A5364]">
          {selectionLimitGuide}
        </p>

        {currentQuestion.safetyNote && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#D9E6DF] bg-[#F3F8F5] p-3.5 text-sm sm:text-base text-[#235743]">
            <ShieldCheck className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{currentQuestion.safetyNote}</span>
          </div>
        )}

        {/* 단일 선택지 확인형 질문 */}
        {isConfirmMode ? (
          <div className="mt-6 space-y-5">
            {visibleOptions.map((opt) => {
              const isConfirmedThis =
                Boolean(currentAnswer.confirmed) &&
                currentAnswer.selectedOptionIds.includes(opt.optionId);
              return (
                <div
                  key={opt.optionId}
                  className="flex flex-col sm:flex-row items-center gap-5 rounded-2xl border-2 p-5 sm:p-6"
                  style={{
                    borderColor: isConfirmedThis ? accentColor : '#E5E1D8',
                    backgroundColor: isConfirmedThis ? bgColor : '#FAF8F4',
                  }}
                >
                  <div className="w-full sm:w-44 shrink-0">
                    <AssetVisual
                      imageKey={opt.imageKey}
                      altText={opt.altText}
                      accentColor={accentColor}
                      bgColor="#FFFFFF"
                      aspectClass="aspect-[4/3]"
                    />
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <p className="text-lg sm:text-xl font-bold text-[#1E2430] leading-relaxed">
                      {opt.label}
                    </p>
                    <button
                      type="button"
                      onClick={handleConfirmClick}
                      aria-pressed={isConfirmedThis}
                      className="mt-4 inline-flex min-h-[52px] items-center gap-2.5 rounded-2xl px-7 py-3 text-base sm:text-lg font-bold transition-colors"
                      style={{
                        backgroundColor: isConfirmedThis ? accentColor : '#FFFFFF',
                        color: isConfirmedThis ? '#FFFFFF' : accentColor,
                        border: `2px solid ${accentColor}`,
                      }}
                    >
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                      <span>
                        {isConfirmedThis ? `${confirmButtonLabel} (확인 완료)` : confirmButtonLabel}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* 이미지 카드 선택형 질문 */
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleOptions.map((opt) => {
              const isSelected = currentAnswer.selectedOptionIds.includes(opt.optionId);
              const isExclusiveOption = exclusiveSet.has(opt.optionId);
              const isMaxLocked =
                currentQuestion.selectionType === 'multi' &&
                !isSelected &&
                !isExclusiveOption &&
                !hasExclusiveSelected &&
                currentAnswer.selectedOptionIds.length >= currentQuestion.maxSelections;

              return (
                <button
                  key={opt.optionId}
                  type="button"
                  disabled={isMaxLocked}
                  onClick={() => handleOptionClick(opt.optionId)}
                  aria-pressed={isSelected}
                  className={`relative flex flex-col overflow-hidden rounded-2xl border-[3px] p-4 text-left transition-colors ${
                    isMaxLocked ? 'opacity-45 cursor-not-allowed' : ''
                  }`}
                  style={{
                    borderColor: isSelected ? accentColor : '#E5E1D8',
                    backgroundColor: isSelected ? bgColor : '#FFFFFF',
                  }}
                >
                  {isSelected && (
                    <span
                      className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-bold text-white shadow-sm"
                      style={{ backgroundColor: accentColor }}
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>선택됨</span>
                    </span>
                  )}

                  <AssetVisual
                    imageKey={opt.imageKey}
                    optionId={opt.optionId}
                    altText={opt.altText}
                    accentColor={accentColor}
                    bgColor={bgColor}
                    aspectClass="aspect-[4/3]"
                  />

                  <span className="mt-3.5 text-lg font-bold text-[#1E2430] leading-snug">
                    {opt.label}
                  </span>
                  {opt.description && (
                    <span className="mt-1.5 text-sm text-[#525B6C] leading-relaxed">
                      {opt.description}
                    </span>
                  )}
                </button>
              );
            })}

            {/* 직접 입력하기 카드 (명시적으로 허용된 질문에만 표시) */}
            {currentQuestion.allowCustomInput && (
              <button
                type="button"
                disabled={
                  currentQuestion.selectionType === 'multi' &&
                  !isCustomSelected &&
                  !hasExclusiveSelected &&
                  currentAnswer.selectedOptionIds.length >= currentQuestion.maxSelections
                }
                onClick={() => handleOptionClick('__custom__')}
                aria-pressed={isCustomSelected}
                className="relative flex flex-col overflow-hidden rounded-2xl border-[3px] p-4 text-left transition-colors disabled:opacity-45 disabled:cursor-not-allowed"
                style={{
                  borderColor: isCustomSelected ? accentColor : '#E5E1D8',
                  backgroundColor: isCustomSelected ? bgColor : '#FFFFFF',
                }}
              >
                {isCustomSelected && (
                  <span
                    className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-bold text-white shadow-sm"
                    style={{ backgroundColor: accentColor }}
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>선택됨</span>
                  </span>
                )}

                <div
                  className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl"
                  style={{ backgroundColor: '#F4F2EC', color: accentColor }}
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <Pencil className="h-8 w-8" aria-hidden="true" />
                  </div>
                </div>

                <span className="mt-3.5 text-lg font-bold text-[#1E2430]">
                  직접 입력하기
                </span>
                <span className="mt-1 text-sm text-[#525B6C]">
                  원하는 내용을 직접 글로 적어요.
                </span>
              </button>
            )}
          </div>
        )}

        {/* 직접 입력창 및 추천 문장 선택 */}
        {(currentQuestion.allowCustomInput || customOptionIdSet.size > 0) && isCustomSelected && (
          <div className="mt-6 rounded-2xl border border-[#D9D4C8] bg-[#FAF8F4] p-5 space-y-4">
            <div>
              <label
                htmlFor="custom-answer-input"
                className="block text-base font-bold text-[#1E2430]"
              >
                {currentQuestion.customInputLabel || '직접 쓰고 싶은 내용을 적어 주세요'}
              </label>
              <input
                id="custom-answer-input"
                type="text"
                value={currentAnswer.customText ?? ''}
                onChange={(e) =>
                  updateAnswerWithReconcile({
                    ...currentAnswer,
                    customText: e.target.value,
                  })
                }
                placeholder={
                  currentQuestion.customInputPlaceholder || '여기에 짧은 문장을 입력해 주세요.'
                }
                maxLength={100}
                className="mt-2 w-full rounded-xl border border-[#CFCAC0] bg-white px-4 py-3 text-base text-[#1E2430]"
              />
              {!customInputSafety.isSafe && (
                <p role="alert" className="mt-2 text-sm font-semibold text-[#A83232]">
                  {customInputSafety.warning}
                </p>
              )}
            </div>

            {dynamicSuggestions.length > 0 && (
              <div>
                <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[#4A5364]">
                  <Sparkles className="h-4 w-4" style={{ color: accentColor }} aria-hidden="true" />
                  <span>추천 문장을 누르면 위 입력 칸에 들어가고 자유롭게 고칠 수 있어요</span>
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {dynamicSuggestions.map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => handleSuggestionClick(sug)}
                      className="min-h-[44px] rounded-xl border border-[#D9D4C8] bg-white px-4 py-2 text-sm sm:text-base font-medium text-[#1E2430] hover:bg-[#EFECE4] text-left"
                    >
                      “{sug}”
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 안내 메시지 */}
      {!validation.valid && validation.message && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-[#E6D5B8] bg-[#FFF8EB] px-4 py-3 text-sm sm:text-base font-medium text-[#7A5114]"
        >
          <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{validation.message}</span>
        </div>
      )}

      {/* 이전 / 다음 버튼 */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          type="button"
          onClick={handlePrev}
          className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl border border-[#CFCAC0] bg-white px-6 py-3 text-base font-bold text-[#333B4A] hover:bg-[#F4F2EC]"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>{safeIndex > 0 ? '이전 질문' : '주인공 다시 정하기'}</span>
        </button>

        <button
          type="button"
          disabled={!validation.valid}
          onClick={handleNext}
          className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl px-7 py-3 text-base font-bold text-white shadow-sm transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ backgroundColor: accentColor }}
        >
          <span>{safeIndex < questions.length - 1 ? '다음 질문' : '6컷 이야기 확인하기'}</span>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
