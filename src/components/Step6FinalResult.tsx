import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Image as ImageIcon,
  Palette,
  PenLine,
  RotateCcw,
} from 'lucide-react';
import {
  GENDER_LOOK_OPTIONS,
  GLASSES_OPTIONS,
  HAIRSTYLE_OPTIONS,
  STUDENT_AGE_OPTIONS,
} from '../data/characterOptions';
import {
  ART_STYLE_OPTIONS,
  COMIC_LAYOUT_OPTIONS,
  COMIC_TEXT_MODE_OPTIONS,
  KEEP_ORIGINAL_STYLE_OPTION,
} from '../data/designOptions';
import { getCharacterDisplayName } from '../data/storyTemplates';
import { getMainThemeById, getTopicById } from '../data/themes';
import { PracticeState } from '../types/comic';
import { buildFinalComicPrompt } from '../utils/promptBuilder';

interface Step6FinalResultProps {
  state: PracticeState;
  accentColor: string;
  bgColor: string;
  onEditStory: () => void;
  onEditDesign: () => void;
  onRequestReset: () => void;
}

type CopyStatus = 'idle' | 'success' | 'fallback';

export const Step6FinalResult: React.FC<Step6FinalResultProps> = ({
  state,
  accentColor,
  bgColor,
  onEditStory,
  onEditDesign,
  onRequestReset,
}) => {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const fallbackTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  const theme = getMainThemeById(state.selectedMainThemeId);
  const topic = getTopicById(state.selectedTopicId);
  const heroName = getCharacterDisplayName(state);

  const isExistingCharacter = state.character.sourceType === 'existing_character';

  const allStyles = [KEEP_ORIGINAL_STYLE_OPTION, ...ART_STYLE_OPTIONS];
  const selectedStyle =
    allStyles.find((s) => s.id === state.design.artStyle) ?? ART_STYLE_OPTIONS[0];
  const selectedLayout =
    COMIC_LAYOUT_OPTIONS.find((l) => l.id === state.design.layout) ?? COMIC_LAYOUT_OPTIONS[0];
  const selectedTextMode =
    COMIC_TEXT_MODE_OPTIONS.find((t) => t.id === state.design.textMode) ??
    COMIC_TEXT_MODE_OPTIONS[0];

  const finalPrompt = buildFinalComicPrompt(state);

  const genderLabel =
    GENDER_LOOK_OPTIONS.find((o) => o.id === state.character.genderLook)?.label ?? 'AI에게 맡기기';
  const ageLabel =
    STUDENT_AGE_OPTIONS.find((o) => o.id === state.character.studentAge)?.label ?? '고등학생';
  const glassesLabel =
    GLASSES_OPTIONS.find((o) => o.id === state.character.glasses)?.label ?? 'AI에게 맡기기';
  const hairstyleLabel = state.character.hairstyle
    ? HAIRSTYLE_OPTIONS.find((o) => o.id === state.character.hairstyle)?.label ?? 'AI에게 맡기기'
    : '선택 안 함 (AI 추천)';

  const handleCopyPrompt = async () => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(finalPrompt);
      setCopyStatus('success');
      window.setTimeout(() => setCopyStatus((prev) => (prev === 'success' ? 'idle' : prev)), 4000);
    } catch {
      // 클립보드 권한이 제한된 환경에서는 허위 성공 표시 대신 직접 선택 가능한 textarea 안내 제공
      setCopyStatus('fallback');
      window.setTimeout(() => {
        fallbackTextareaRef.current?.focus();
        fallbackTextareaRef.current?.select();
      }, 50);
    }
  };

  const handleSelectFallbackText = () => {
    fallbackTextareaRef.current?.focus();
    fallbackTextareaRef.current?.select();
  };

  const guideSteps = isExistingCharacter
    ? [
        '아래에서 ‘프롬프트 복사하기’ 버튼을 눌러 만화 프롬프트를 복사해요.',
        'ChatGPT 또는 Gemini를 열어 입력 칸에 복사한 프롬프트를 붙여넣어요.',
        '예전에 만든 내 캐릭터 그림을 함께 첨부하고 보내면 6컷 만화가 완성돼요!',
      ]
    : [
        '아래에서 ‘프롬프트 복사하기’ 버튼을 눌러 만화 프롬프트를 복사해요.',
        'ChatGPT 또는 Gemini를 열어 입력 칸에 복사한 프롬프트를 붙여넣어요.',
        '그대로 보내면 내가 고른 모습과 이야기로 6컷 만화가 그려져요!',
      ];

  const showDialogue =
    state.design.textMode === 'speech_only' || state.design.textMode === 'both';
  const showNarration =
    state.design.textMode === 'narration_only' || state.design.textMode === 'both';

  return (
    <section aria-labelledby="step6-heading" className="space-y-6">
      {/* 상단 완료 카드 */}
      <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7">
        <p className="text-sm font-bold" style={{ color: accentColor }}>
          만화 프롬프트 완성
        </p>
        <h2
          id="step6-heading"
          className="mt-1 text-2xl sm:text-3xl font-bold text-[#1E2430]"
        >
          나만의 6컷 만화 주문서가 완성되었어요!
        </h2>
        <p className="mt-2 text-base text-[#4A5364]">
          {isExistingCharacter
            ? '만화 프롬프트를 복사해서 ChatGPT 또는 Gemini에 붙여넣고, 캐릭터 그림을 함께 첨부해 보내세요.'
            : '아래 프롬프트를 복사한 뒤 ChatGPT 또는 Gemini에 붙여넣으면 내가 만든 6컷 만화를 이미지로 그려 볼 수 있어요.'}
        </p>
      </div>

      {/* ChatGPT / Gemini 사용 안내 순서 */}
      <div
        className="rounded-2xl border-2 p-5 sm:p-6 space-y-4"
        style={{ backgroundColor: bgColor, borderColor: `${accentColor}55` }}
      >
        <div className="space-y-1">
          <h3 className="text-lg sm:text-xl font-bold text-[#1E2430]">
            ChatGPT · Gemini에서 만화 만드는 순서
          </h3>
          {isExistingCharacter && (
            <p className="text-sm sm:text-base font-bold" style={{ color: accentColor }}>
              만화 프롬프트를 복사해요 → ChatGPT 또는 Gemini에 붙여넣어요 → 캐릭터 그림을 첨부하고 함께 보내요
            </p>
          )}
        </div>

        <ol className="space-y-2.5">
          {guideSteps.map((stepText, idx) => (
            <li
              key={stepText}
              className="flex items-start gap-3 rounded-xl bg-white/95 px-4 py-3 text-base font-semibold text-[#1E2430]"
            >
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white tabular-nums"
                style={{ backgroundColor: accentColor }}
              >
                {idx + 1}
              </span>
              <span className="pt-0.5">{stepText}</span>
            </li>
          ))}
        </ol>

        {isExistingCharacter && (
          <div className="flex items-start gap-3.5 rounded-2xl border border-[#D9D4C8] bg-white p-4">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              style={{ backgroundColor: bgColor, color: accentColor }}
            >
              <ImageIcon className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="text-base font-bold text-[#1E2430]">
                기존 캐릭터 그림을 꼭 함께 첨부해서 보내세요
              </p>
              <p className="text-sm sm:text-base text-[#4A5364] leading-relaxed">
                ChatGPT나 Gemini 입력 칸 옆의 첨부(‘+’ 또는 사진 추가) 버튼을 눌러 내가 만든 캐릭터 그림 파일을 올린 뒤, 복사한 프롬프트를 함께 전송하면 6컷 만화 주인공으로 나와요.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 최종 이미지 생성 프롬프트 및 주요 실행 버튼 */}
      <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-bold text-[#1E2430]">
            최종 이미지 생성 프롬프트
          </h3>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl px-5 py-2.5 text-base font-bold text-white shadow-sm hover:opacity-95"
              style={{ backgroundColor: accentColor }}
            >
              {copyStatus === 'success' ? (
                <Check className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Copy className="h-5 w-5" aria-hidden="true" />
              )}
              <span>{copyStatus === 'success' ? '프롬프트를 복사했어요!' : '프롬프트 복사하기'}</span>
            </button>

            <a
              href="https://chatgpt.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border-2 bg-white px-4 py-2.5 text-base font-bold transition-colors hover:bg-[#FAF8F4]"
              style={{ borderColor: accentColor, color: accentColor }}
            >
              <span>ChatGPT 열기</span>
              <ExternalLink className="h-5 w-5" aria-hidden="true" />
            </a>

            <a
              href="https://gemini.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border-2 bg-white px-4 py-2.5 text-base font-bold transition-colors hover:bg-[#FAF8F4]"
              style={{ borderColor: accentColor, color: accentColor }}
            >
              <span>Gemini 열기</span>
              <ExternalLink className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {copyStatus === 'success' && (
          <p
            role="status"
            className="rounded-xl border border-[#A9DCC3] bg-[#EAF7EF] px-4 py-3 text-sm sm:text-base font-bold text-[#226B51]"
          >
            {isExistingCharacter
              ? '프롬프트를 복사했어요! ChatGPT 또는 Gemini에 붙여넣고 내 캐릭터 그림도 함께 첨부해 보내세요.'
              : '프롬프트를 복사했어요! 이제 ChatGPT 또는 Gemini를 열어 입력 칸에 붙여넣기(Ctrl+V) 해 주세요.'}
          </p>
        )}

        {copyStatus === 'fallback' && (
          <div
            role="alert"
            className="rounded-2xl border-2 border-[#D28A48] bg-[#FFF7EE] p-4 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-sm sm:text-base font-bold text-[#6E3709]">
                <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>자동 복사가 제한된 브라우저 환경이에요. 아래 칸을 눌러 직접 복사(Ctrl+C)해 주세요.</span>
              </p>
              <button
                type="button"
                onClick={handleSelectFallbackText}
                className="min-h-[40px] rounded-xl bg-[#B45E16] px-4 py-1.5 text-sm font-bold text-white"
              >
                전체 선택하기
              </button>
            </div>
            <label htmlFor="prompt-manual-copy-box" className="sr-only">
              직접 복사할 수 있는 최종 프롬프트 입력 상자
            </label>
            <textarea
              id="prompt-manual-copy-box"
              ref={fallbackTextareaRef}
              readOnly
              rows={10}
              value={finalPrompt}
              onClick={handleSelectFallbackText}
              className="w-full rounded-xl border border-[#D28A48] bg-white p-3.5 text-sm sm:text-base text-[#1E2430] leading-relaxed"
            />
          </div>
        )}

        <pre className="max-h-[440px] overflow-y-auto whitespace-pre-wrap rounded-2xl border border-[#D9D4C8] bg-[#FAF8F4] p-4 sm:p-5 text-sm sm:text-base text-[#1E2430] leading-relaxed font-sans">
          {finalPrompt}
        </pre>
      </div>

      {/* 내가 선택한 내용 요약 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* 기본 정보 + 주인공 + 디자인 설정 */}
        <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-6 space-y-5">
          <h3 className="text-xl font-bold text-[#1E2430]">내가 정한 만화 설정</h3>

          <dl className="space-y-3 text-base">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-[#F0EDE6] pb-2.5">
              <dt className="font-semibold text-[#525B6C]">만화 제목</dt>
              <dd className="font-bold text-[#1E2430]">{state.storyTitle}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-[#F0EDE6] pb-2.5">
              <dt className="font-semibold text-[#525B6C]">대주제</dt>
              <dd className="font-bold text-[#1E2430]">{theme?.title}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-[#F0EDE6] pb-2.5">
              <dt className="font-semibold text-[#525B6C]">이야기 소재</dt>
              <dd className="font-bold text-[#1E2430]">{topic?.title}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-[#F0EDE6] pb-2.5">
              <dt className="font-semibold text-[#525B6C]">주인공 캐릭터</dt>
              <dd className="font-bold text-[#1E2430] sm:text-right">
                {isExistingCharacter ? (
                  <span>기존 캐릭터로 만들기 (STEP 6 그림 첨부)</span>
                ) : (
                  <span>
                    {heroName} · {genderLabel} · {ageLabel} · {glassesLabel} · {hairstyleLabel}
                  </span>
                )}
              </dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-[#F0EDE6] pb-2.5">
              <dt className="font-semibold text-[#525B6C]">그림 스타일</dt>
              <dd className="font-bold text-[#1E2430]">{selectedStyle.label}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-[#F0EDE6] pb-2.5">
              <dt className="font-semibold text-[#525B6C]">만화 배치</dt>
              <dd className="font-bold text-[#1E2430]">
                {selectedLayout.label} ({selectedLayout.gridDesc} · {selectedLayout.aspectDesc})
              </dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-[#F0EDE6] pb-2.5">
              <dt className="font-semibold text-[#525B6C]">말풍선 및 설명문</dt>
              <dd className="font-bold text-[#1E2430]">{selectedTextMode.label}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="font-semibold text-[#525B6C]">제목 / 장면 번호</dt>
              <dd className="font-bold text-[#1E2430]">
                {state.design.includeTitle ? '제목 넣기' : '제목 없음'} ·{' '}
                {state.design.includePanelNumbers ? '장면 번호 넣기' : '장면 번호 없음'}
              </dd>
            </div>
          </dl>
        </div>

        {/* 6컷 이야기 구성 요약 */}
        <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-6 space-y-4">
          <h3 className="text-xl font-bold text-[#1E2430]">6컷 이야기 구성</h3>
          <ol className="space-y-2.5">
            {state.panels.map((p) => (
              <li
                key={p.panelNumber}
                className="rounded-xl border border-[#EFECE4] bg-[#FAF8F4] p-3.5 space-y-1.5"
              >
                <p className="text-sm font-bold" style={{ color: accentColor }}>
                  {p.panelNumber}컷 · {p.panelTitle}
                </p>
                <p className="text-sm sm:text-base font-medium text-[#1E2430] leading-relaxed">
                  {p.sceneDescription}
                </p>
                {showDialogue && p.dialogue && (
                  <p className="text-xs sm:text-sm text-[#333B4A]">
                    <strong>말풍선:</strong> {p.dialogue}
                  </p>
                )}
                {showNarration && p.narration && (
                  <p className="text-xs sm:text-sm text-[#4A5364]">
                    <strong>설명문:</strong> {p.narration}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* 하단 수정 및 새 만화 만들기 버튼 */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onEditStory}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border border-[#CFCAC0] bg-white px-5 py-2.5 text-base font-bold text-[#1E2430] hover:bg-[#F4F2EC]"
          >
            <PenLine className="h-5 w-5" aria-hidden="true" />
            <span>이야기 다시 수정하기</span>
          </button>

          <button
            type="button"
            onClick={onEditDesign}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border border-[#CFCAC0] bg-white px-5 py-2.5 text-base font-bold text-[#1E2430] hover:bg-[#F4F2EC]"
          >
            <Palette className="h-5 w-5" aria-hidden="true" />
            <span>디자인 다시 수정하기</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onRequestReset}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border-2 px-5 py-2.5 text-base font-bold transition-colors hover:bg-[#FAF8F4]"
          style={{ borderColor: accentColor, color: accentColor }}
        >
          <RotateCcw className="h-5 w-5" aria-hidden="true" />
          <span>새로운 만화 만들기</span>
        </button>
      </div>
    </section>
  );
};
