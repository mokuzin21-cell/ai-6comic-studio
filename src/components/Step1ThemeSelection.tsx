import React from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  MAIN_THEMES,
  getMainThemeById,
  getSubThemeById,
  getSubThemesByMainTheme,
  getTopicById,
  getTopicsBySubTheme,
} from '../data/themes';
import { MainThemeId } from '../types/comic';
import { AssetVisual } from './AssetVisual';

interface Step1ThemeSelectionProps {
  selectedMainThemeId: MainThemeId | null;
  selectedSubThemeId: string | null;
  selectedTopicId: string | null;
  onSelectMainTheme: (themeId: MainThemeId | null) => void;
  onSelectSubThemeAndTopic: (subThemeId: string, topicId: string | null) => void;
  onSelectTopic: (topicId: string) => void;
  onGoNext: () => void;
}

export const Step1ThemeSelection: React.FC<Step1ThemeSelectionProps> = ({
  selectedMainThemeId,
  selectedSubThemeId,
  selectedTopicId,
  onSelectMainTheme,
  onSelectSubThemeAndTopic,
  onSelectTopic,
  onGoNext,
}) => {
  const activeTheme = getMainThemeById(selectedMainThemeId);
  const activeSubTheme = getSubThemeById(selectedSubThemeId);
  const activeTopic = getTopicById(selectedTopicId);

  const subThemes = activeTheme ? getSubThemesByMainTheme(activeTheme.id) : [];
  const topicsInSubTheme = activeSubTheme ? getTopicsBySubTheme(activeSubTheme.id) : [];

  const handleMainThemeClick = (themeId: MainThemeId) => {
    onSelectMainTheme(themeId);
  };

  const handleSubThemeClick = (subThemeId: string) => {
    const topics = getTopicsBySubTheme(subThemeId);
    if (topics.length === 1) {
      // 소주제에 이야기 소재가 1개뿐이면 바로 해당 소재를 선택한 상태로 처리하고 STEP 2로 이동
      onSelectSubThemeAndTopic(subThemeId, topics[0].id);
      onGoNext();
    } else {
      onSelectSubThemeAndTopic(subThemeId, null);
    }
  };

  const handleTopicClick = (topicId: string) => {
    onSelectTopic(topicId);
    onGoNext();
  };

  return (
    <section aria-labelledby="step1-heading" className="space-y-6">
      {/* 소개 문구 및 핵심 질문 */}
      <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7">
        <p className="text-base sm:text-lg text-[#4A5364] leading-relaxed">
          나의 꿈, 즐거운 일상, 소중한 이야기를 AI와 함께 재미있는 만화로 만들어 보세요.
        </p>
        <h2
          id="step1-heading"
          className="mt-2 text-2xl sm:text-3xl font-bold text-[#1E2430] tracking-tight"
        >
          어떤 이야기를 만들고 싶나요?
        </h2>

        {/* 현재 선택한 대주제·소재 요약 바 */}
        {(activeTheme || activeTopic) && (
          <div
            className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4"
            style={{
              backgroundColor: activeTheme?.backgroundColor ?? '#F4F2EC',
              borderColor: activeTheme?.secondaryColor ?? '#D9D4C8',
            }}
          >
            <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base">
              <span className="font-semibold text-[#4A5364]">지금 고른 이야기:</span>
              {activeTheme && (
                <span className="font-bold" style={{ color: activeTheme.primaryColor }}>
                  {activeTheme.title}
                </span>
              )}
              {activeSubTheme && (
                <>
                  <span aria-hidden="true" className="text-[#6F7889]">›</span>
                  <span className="font-semibold text-[#1E2430]">{activeSubTheme.title}</span>
                </>
              )}
              {activeTopic && (
                <>
                  <span aria-hidden="true" className="text-[#6F7889]">›</span>
                  <span
                    className="inline-flex items-center gap-1 font-bold"
                    style={{ color: activeTheme?.primaryColor ?? '#1E2430' }}
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    {activeTopic.title}
                  </span>
                </>
              )}
            </div>

            {activeTopic && (
              <button
                type="button"
                onClick={onGoNext}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm sm:text-base font-bold text-white shadow-sm transition-opacity hover:opacity-95 whitespace-nowrap"
                style={{ backgroundColor: activeTheme?.primaryColor ?? '#3F5E96' }}
              >
                <span>주인공 정하러 가기</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* 1단계 뷰: 4개의 대주제 (PC 2x2) */}
      {!activeTheme && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MAIN_THEMES.map((theme) => (
            <button
              key={theme.id}
              type="button"
              onClick={() => handleMainThemeClick(theme.id)}
              className="group flex flex-col overflow-hidden rounded-3xl border-2 bg-white text-left transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none"
              style={{ borderColor: theme.secondaryColor }}
            >
              <div className="p-4 sm:p-5 pb-0">
                <AssetVisual
                  imageKey={theme.imageKey}
                  accentColor={theme.primaryColor}
                  bgColor={theme.backgroundColor}
                  aspectClass="aspect-[4/3]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: theme.primaryColor }}
                  >
                    대주제 {theme.order} · {theme.imageStyle}
                  </p>
                  <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-[#1E2430]">
                    {theme.title}
                  </h3>
                  <p className="mt-2 text-base text-[#4A5364] leading-relaxed">
                    {theme.description}
                  </p>
                </div>

                <div
                  className="mt-5 flex items-center justify-between rounded-xl px-4 py-3 text-base font-bold"
                  style={{
                    backgroundColor: theme.backgroundColor,
                    color: theme.primaryColor,
                  }}
                >
                  <span>이 주제 고르기</span>
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* 2단계 뷰: 선택한 대주제의 소주제 선택 */}
      {activeTheme && (!activeSubTheme || topicsInSubTheme.length <= 1) && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl sm:text-2xl font-bold text-[#1E2430]">
              「{activeTheme.title}」에서 어떤 이야기를 고를까요?
            </h3>
            <button
              type="button"
              onClick={() => onSelectMainTheme(null)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D9D4C8] bg-white px-4 py-2 text-sm sm:text-base font-semibold text-[#333B4A] hover:bg-[#F4F2EC]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>다른 대주제 고르기</span>
            </button>
          </div>

          <div
            className={`grid grid-cols-1 gap-5 ${
              subThemes.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
            }`}
          >
            {subThemes.map((sub) => {
              const isSelected = selectedSubThemeId === sub.id;
              const subTopics = getTopicsBySubTheme(sub.id);

              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => handleSubThemeClick(sub.id)}
                  aria-pressed={isSelected}
                  className="relative flex flex-col overflow-hidden rounded-3xl border-[3px] bg-white text-left transition-transform duration-150 hover:-translate-y-0.5"
                  style={{
                    borderColor: isSelected ? activeTheme.primaryColor : '#E5E1D8',
                    backgroundColor: isSelected ? activeTheme.backgroundColor : '#FFFFFF',
                  }}
                >
                  {isSelected && (
                    <div
                      className="absolute right-4 top-4 z-10 inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-sm font-bold text-white shadow-sm"
                      style={{ backgroundColor: activeTheme.primaryColor }}
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>선택됨</span>
                    </div>
                  )}

                  <div className="p-4 pb-0">
                    <AssetVisual
                      imageKey={sub.imageKey}
                      accentColor={activeTheme.primaryColor}
                      bgColor={activeTheme.backgroundColor}
                      aspectClass="aspect-[4/3]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-sm font-semibold" style={{ color: activeTheme.primaryColor }}>
                        {subTopics.length > 1
                          ? `이야기 소재 ${subTopics.length}개`
                          : '바로 시작하는 이야기'}
                      </p>
                      <h4 className="mt-1 text-xl font-bold text-[#1E2430]">{sub.title}</h4>
                      <p className="mt-2 text-base text-[#4A5364] leading-relaxed">
                        {sub.description}
                      </p>
                    </div>

                    <div
                      className="mt-5 flex items-center justify-between rounded-xl px-4 py-3 text-base font-bold"
                      style={{
                        backgroundColor: isSelected ? activeTheme.primaryColor : activeTheme.backgroundColor,
                        color: isSelected ? '#FFFFFF' : activeTheme.primaryColor,
                      }}
                    >
                      <span>{subTopics.length > 1 ? '소재 보기' : '이 이야기로 시작하기'}</span>
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 3단계 뷰: 소주제에 이야기 소재가 2개 이상인 경우 소재 선택 화면 */}
      {activeTheme && activeSubTheme && topicsInSubTheme.length >= 2 && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold" style={{ color: activeTheme.primaryColor }}>
                {activeTheme.title} · {activeSubTheme.title}
              </p>
              <h3 className="mt-0.5 text-xl sm:text-2xl font-bold text-[#1E2430]">
                어떤 이야기 소재로 만화를 만들까요?
              </h3>
            </div>

            <button
              type="button"
              onClick={() => onSelectMainTheme(activeTheme.id)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D9D4C8] bg-white px-4 py-2 text-sm sm:text-base font-semibold text-[#333B4A] hover:bg-[#F4F2EC]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>소주제 다시 고르기</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {topicsInSubTheme.map((topic) => {
              const isSelected = selectedTopicId === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleTopicClick(topic.id)}
                  aria-pressed={isSelected}
                  className="relative flex flex-col overflow-hidden rounded-3xl border-[3px] bg-white text-left transition-transform duration-150 hover:-translate-y-0.5"
                  style={{
                    borderColor: isSelected ? activeTheme.primaryColor : '#E5E1D8',
                    backgroundColor: isSelected ? activeTheme.backgroundColor : '#FFFFFF',
                  }}
                >
                  {isSelected && (
                    <div
                      className="absolute right-4 top-4 z-10 inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-sm font-bold text-white shadow-sm"
                      style={{ backgroundColor: activeTheme.primaryColor }}
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>선택됨</span>
                    </div>
                  )}

                  <div className="p-4 pb-0">
                    <AssetVisual
                      imageKey={topic.imageKey}
                      accentColor={activeTheme.primaryColor}
                      bgColor={activeTheme.backgroundColor}
                      aspectClass="aspect-[4/3]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h4 className="text-xl font-bold text-[#1E2430]">{topic.title}</h4>
                      <p className="mt-2 text-base text-[#4A5364] leading-relaxed">
                        {topic.description}
                      </p>
                    </div>

                    <div
                      className="mt-5 flex items-center justify-between rounded-xl px-4 py-3 text-base font-bold"
                      style={{
                        backgroundColor: isSelected ? activeTheme.primaryColor : activeTheme.backgroundColor,
                        color: isSelected ? '#FFFFFF' : activeTheme.primaryColor,
                      }}
                    >
                      <span>이 소재로 만화 만들기</span>
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
