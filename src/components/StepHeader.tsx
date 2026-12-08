import React from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { MainTheme, StepNumber, StoryTopic } from '../types/comic';

interface StepHeaderProps {
  currentStep: StepNumber;
  maxReachedStep: StepNumber;
  onSelectStep: (step: StepNumber) => void;
  onRequestReset: () => void;
  activeTheme?: MainTheme;
  activeTopic?: StoryTopic;
  accentColor: string;
}

const STEP_LABELS: { step: StepNumber; shortLabel: string; fullTitle: string }[] = [
  { step: 1, shortLabel: '이야기 고르기', fullTitle: 'STEP 1. 어떤 이야기를 만들까요?' },
  { step: 2, shortLabel: '주인공 정하기', fullTitle: 'STEP 2. 주인공을 정해요.' },
  { step: 3, shortLabel: '이야기 만들기', fullTitle: 'STEP 3. 나의 이야기를 만들어요.' },
  { step: 4, shortLabel: '6컷 확인하기', fullTitle: 'STEP 4. 6컷 이야기를 확인해요.' },
  { step: 5, shortLabel: '디자인 정하기', fullTitle: 'STEP 5. 만화 디자인을 정해요.' },
  { step: 6, shortLabel: 'AI로 만들기', fullTitle: 'STEP 6. AI로 만화를 만들어요.' },
];

export const StepHeader: React.FC<StepHeaderProps> = ({
  currentStep,
  maxReachedStep,
  onSelectStep,
  onRequestReset,
  activeTheme,
  activeTopic,
  accentColor,
}) => {
  const currentMeta = STEP_LABELS.find((s) => s.step === currentStep) ?? STEP_LABELS[0];
  const hasProgress = Boolean(activeTheme || currentStep > 1);

  return (
    <header className="border-b border-[#E5E1D8] bg-white">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        {/* 상단 사이트 타이틀 바 */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1E2430]">
                AI로 만드는 나만의 6컷 만화
              </h1>
              <span className="text-sm sm:text-base font-medium text-[#525B6C]">
                나의 이야기를 특별한 만화로!
              </span>
            </div>
            {(activeTheme || activeTopic) && (
              <p className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-[#4A5364]">
                {activeTheme && (
                  <span className="font-semibold" style={{ color: activeTheme.primaryColor }}>
                    {activeTheme.title}
                  </span>
                )}
                {activeTheme && activeTopic && <span aria-hidden="true">·</span>}
                {activeTopic && <span className="font-medium text-[#1E2430]">{activeTopic.title}</span>}
              </p>
            )}
          </div>

          {hasProgress && (
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D9D4C8] bg-[#FAF8F4] px-4 py-2 text-sm font-semibold text-[#333B4A] transition-colors hover:bg-[#EFECE4] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>처음부터 다시</span>
            </button>
          )}
        </div>

        {/* 6단계 진행 표시줄 */}
        <nav aria-label="실습 단계" className="mt-4 pt-4 border-t border-[#F0EDE6]">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <p className="text-sm sm:text-base font-bold" style={{ color: accentColor }}>
              {currentMeta.fullTitle}
            </p>
            <span className="text-sm font-semibold text-[#525B6C] tabular-nums whitespace-nowrap">
              {currentStep} / 6 단계
            </span>
          </div>

          <ol className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {STEP_LABELS.map((item) => {
              const isCurrent = item.step === currentStep;
              const isCompleted = item.step < currentStep;
              const isReachable = item.step <= maxReachedStep;

              return (
                <li key={item.step}>
                  <button
                    type="button"
                    disabled={!isReachable}
                    onClick={() => isReachable && onSelectStep(item.step)}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`flex w-full min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                      isReachable ? 'cursor-pointer' : 'cursor-not-allowed opacity-55'
                    }`}
                    style={{
                      backgroundColor: isCurrent
                        ? accentColor
                        : isCompleted
                        ? `${accentColor}16`
                        : '#FAF8F4',
                      borderColor: isCurrent || isCompleted ? accentColor : '#E5E1D8',
                      color: isCurrent ? '#FFFFFF' : isCompleted ? accentColor : '#525B6C',
                    }}
                  >
                    {isCompleted ? (
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <span className="tabular-nums shrink-0">{item.step}.</span>
                    )}
                    <span className="truncate">{item.shortLabel}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </header>
  );
};
