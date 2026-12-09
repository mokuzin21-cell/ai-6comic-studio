import React, { useEffect } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  ART_STYLE_OPTIONS,
  COMIC_LAYOUT_OPTIONS,
  COMIC_TEXT_MODE_OPTIONS,
  isValidArtStyleId,
} from '../data/designOptions';
import { ComicDesignConfig } from '../types/comic';
import {
  ArtStyleComparisonVisual,
  ComicLayoutPreview,
  TextModePreview,
} from './StylePreviewSvg';

interface Step5DesignSettingsProps {
  design: ComicDesignConfig;
  storyTitle: string;
  selectedTopicId: string | null;
  accentColor: string;
  bgColor: string;
  onChange: (next: ComicDesignConfig) => void;
  onPrev: () => void;
  onNext: () => void;
}

export const Step5DesignSettings: React.FC<Step5DesignSettingsProps> = ({
  design,
  storyTitle,
  selectedTopicId,
  accentColor,
  bgColor,
  onChange,
  onPrev,
  onNext,
}) => {
  const hasValidArtStyle = isValidArtStyleId(design.artStyle);

  useEffect(() => {
    if (design.artStyle && !hasValidArtStyle) {
      onChange({ ...design, artStyle: '' });
    }
  }, [design, hasValidArtStyle, onChange]);

  const styleOptions = ART_STYLE_OPTIONS;

  return (
    <section aria-labelledby="step5-heading" className="space-y-6">
      <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7">
        <h2
          id="step5-heading"
          className="text-2xl sm:text-3xl font-bold text-[#1E2430]"
        >
          만화 디자인을 정해요
        </h2>
        <p className="mt-2 text-base text-[#4A5364]">
          그림 스타일과 만화 칸 모양, 글자 넣는 방법을 고르면 이제 프롬프트가 완성돼요.
        </p>
      </div>

      {/* Q1. 그림 스타일 (PC 3열 × 2행 기본) */}
      <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-[#1E2430]">
            Q1. 어떤 그림 스타일로 만들까요?
          </h3>
          <p className="mt-1 text-sm sm:text-base text-[#525B6C]">
            같은 장면이 그림 스타일에 따라 어떻게 달라지는지 보고 마음에 드는 스타일을 골라 주세요.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {styleOptions.map((style) => {
            const isSelected = design.artStyle === style.id;
            return (
              <button
                key={style.id}
                type="button"
                onClick={() => onChange({ ...design, artStyle: style.id })}
                aria-pressed={isSelected}
                className="relative flex flex-col overflow-hidden rounded-2xl border-[3px] p-4 text-left transition-colors"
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

                <ArtStyleComparisonVisual
                  styleId={style.id}
                  selectedTopicId={selectedTopicId}
                />

                <h4 className="mt-3.5 text-lg font-bold text-[#1E2430]">{style.label}</h4>
                <p className="mt-1 text-sm text-[#525B6C] leading-relaxed">
                  {style.shortDesc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Q2. 만화 배치 */}
      <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-[#1E2430]">
            Q2. 만화를 어떻게 배치할까요?
          </h3>
          <p className="mt-1 text-sm sm:text-base text-[#525B6C]">
            1컷부터 6컷까지 왼쪽에서 오른쪽, 위에서 아래 순서로 읽어요.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {COMIC_LAYOUT_OPTIONS.map((lay) => {
            const isSelected = design.layout === lay.id;
            return (
              <button
                key={lay.id}
                type="button"
                onClick={() => onChange({ ...design, layout: lay.id })}
                aria-pressed={isSelected}
                className="relative flex flex-col rounded-2xl border-[3px] p-5 text-left transition-colors"
                style={{
                  borderColor: isSelected ? accentColor : '#E5E1D8',
                  backgroundColor: isSelected ? bgColor : '#FFFFFF',
                }}
              >
                {isSelected && (
                  <span
                    className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-bold text-white"
                    style={{ backgroundColor: accentColor }}
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>선택됨</span>
                  </span>
                )}

                <ComicLayoutPreview layoutId={lay.id} accentColor={accentColor} />

                <p className="mt-4 text-sm font-bold" style={{ color: accentColor }}>
                  배치 {lay.badge} · {lay.gridDesc} · {lay.aspectDesc}
                </p>
                <h4 className="mt-1 text-xl font-bold text-[#1E2430]">{lay.label}</h4>
                <p className="mt-1.5 text-sm sm:text-base font-medium text-[#333B4A] leading-relaxed">
                  {lay.studentDesc}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#525B6C]">
                  읽는 순서: {lay.orderDesc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Q3. 글자 넣기 방식 */}
      <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-[#1E2430]">
            Q3. 만화에 글자를 어떻게 넣을까요?
          </h3>
          <p className="mt-1 text-sm sm:text-base text-[#525B6C]">
            말풍선과 설명문은 짧고 읽기 쉬운 한국어로 들어가도록 설정돼요.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {COMIC_TEXT_MODE_OPTIONS.map((mode) => {
            const isSelected = design.textMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => onChange({ ...design, textMode: mode.id })}
                aria-pressed={isSelected}
                className="relative flex flex-col rounded-2xl border-[3px] p-4 text-left transition-colors"
                style={{
                  borderColor: isSelected ? accentColor : '#E5E1D8',
                  backgroundColor: isSelected ? bgColor : '#FFFFFF',
                }}
              >
                {isSelected && (
                  <span
                    className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-bold text-white"
                    style={{ backgroundColor: accentColor }}
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>선택됨</span>
                  </span>
                )}

                <TextModePreview modeId={mode.id} accentColor={accentColor} />

                <h4 className="mt-3.5 text-lg font-bold text-[#1E2430]">{mode.label}</h4>
                <p className="mt-1 text-sm text-[#525B6C]">{mode.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Q4 & Q5: 제목 및 장면 번호 넣기 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Q4. 만화 제목 넣기 */}
        <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-6 space-y-4">
          <div>
            <h3 className="text-xl font-bold text-[#1E2430]">
              Q4. 만화 제목을 넣을까요?
            </h3>
            <p className="mt-1 text-sm text-[#525B6C]">
              만화 제목: “{storyTitle || '나의 6컷 만화'}”
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {[
              { value: true, label: '제목 넣기', desc: '만화 위쪽에 제목을 크게 표시해요.' },
              { value: false, label: '제목 없이 만들기', desc: '그림 칸만 깔끔하게 채워요.' },
            ].map((opt) => {
              const isSelected = design.includeTitle === opt.value;
              return (
                <button
                  key={String(opt.value)}
                  type="button"
                  onClick={() => onChange({ ...design, includeTitle: opt.value })}
                  aria-pressed={isSelected}
                  className="flex items-center justify-between rounded-2xl border-2 p-4 text-left transition-colors"
                  style={{
                    borderColor: isSelected ? accentColor : '#E5E1D8',
                    backgroundColor: isSelected ? bgColor : '#FFFFFF',
                  }}
                >
                  <div>
                    <p className="text-base sm:text-lg font-bold text-[#1E2430]">
                      {opt.label}
                    </p>
                    <p className="text-sm text-[#525B6C]">{opt.desc}</p>
                  </div>
                  {isSelected && (
                    <span
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: accentColor }}
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Q5. 장면 번호 넣기 */}
        <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-6 space-y-4">
          <div>
            <h3 className="text-xl font-bold text-[#1E2430]">
              Q5. 장면 번호를 넣을까요?
            </h3>
            <p className="mt-1 text-sm text-[#525B6C]">
              번호를 넣으면 1부터 6까지 순서가 한눈에 보여요.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {[
              { value: true, label: '장면 번호 넣기', desc: '각 칸에 1, 2, 3, 4, 5, 6 번호를 넣어요.' },
              { value: false, label: '장면 번호 없이 만들기', desc: '번호 없이 이야기 그림만 보여줘요.' },
            ].map((opt) => {
              const isSelected = design.includePanelNumbers === opt.value;
              return (
                <button
                  key={String(opt.value)}
                  type="button"
                  onClick={() => onChange({ ...design, includePanelNumbers: opt.value })}
                  aria-pressed={isSelected}
                  className="flex items-center justify-between rounded-2xl border-2 p-4 text-left transition-colors"
                  style={{
                    borderColor: isSelected ? accentColor : '#E5E1D8',
                    backgroundColor: isSelected ? bgColor : '#FFFFFF',
                  }}
                >
                  <div>
                    <p className="text-base sm:text-lg font-bold text-[#1E2430]">
                      {opt.label}
                    </p>
                    <p className="text-sm text-[#525B6C]">{opt.desc}</p>
                  </div>
                  {isSelected && (
                    <span
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: accentColor }}
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 그림 스타일 미선택 안내 */}
      {!hasValidArtStyle && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-[#E6D5B8] bg-[#FFF8EB] px-4 py-3 text-sm sm:text-base font-medium text-[#7A5114]"
        >
          <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>Q1. 6가지 그림 스타일 중 하나를 골라 주세요.</span>
        </div>
      )}

      {/* 이전 / 다음 버튼 */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl border border-[#CFCAC0] bg-white px-6 py-3 text-base font-bold text-[#333B4A] hover:bg-[#F4F2EC]"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>6컷 이야기 수정하기</span>
        </button>

        <button
          type="button"
          disabled={!hasValidArtStyle}
          onClick={onNext}
          className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl px-7 py-3 text-base font-bold text-white shadow-sm transition-opacity hover:opacity-95 disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ backgroundColor: accentColor }}
        >
          <span>최종 프롬프트 만들기</span>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
