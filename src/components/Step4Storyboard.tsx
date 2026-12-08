import React, { useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  PenLine,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { checkSafeInput } from '../data/safetyRules';
import { StoryPanel } from '../types/comic';

export type EditablePanelFields = Partial<
  Pick<
    StoryPanel,
    | 'panelTitle'
    | 'sceneDescription'
    | 'characterAction'
    | 'characterEmotion'
    | 'background'
    | 'dialogue'
    | 'narration'
  >
>;

interface Step4StoryboardProps {
  storyTitle: string;
  panels: StoryPanel[];
  conflictedPanelNumbers: number[];
  regeneratedNoticePanelNumbers: number[];
  accentColor: string;
  bgColor: string;
  onChangeTitle: (title: string) => void;
  onResetRecommendedTitle: () => void;
  onUpdatePanel: (panelNumber: 1 | 2 | 3 | 4 | 5 | 6, fields: EditablePanelFields) => void;
  onApplyRegeneratedPanels: (panelNumbers: number[]) => void;
  onDismissConflicts: (panelNumbers: number[]) => void;
  onRegenerateAllPanels: () => void;
  onPrevToQuestions: () => void;
  onNext: () => void;
}

function getPanelSafetyCheck(panel: StoryPanel) {
  const fieldsToCheck = [
    panel.panelTitle,
    panel.sceneDescription,
    panel.characterAction,
    panel.characterEmotion,
    panel.background,
    panel.dialogue,
    panel.narration,
  ];
  for (const val of fieldsToCheck) {
    const res = checkSafeInput(val);
    if (!res.isSafe) return res;
  }
  return { isSafe: true };
}

export const Step4Storyboard: React.FC<Step4StoryboardProps> = ({
  storyTitle,
  panels,
  conflictedPanelNumbers,
  regeneratedNoticePanelNumbers,
  accentColor,
  bgColor,
  onChangeTitle,
  onResetRecommendedTitle,
  onUpdatePanel,
  onApplyRegeneratedPanels,
  onDismissConflicts,
  onRegenerateAllPanels,
  onPrevToQuestions,
  onNext,
}) => {
  const [editingPanelNumbers, setEditingPanelNumbers] = useState<number[]>([]);
  const [showFullStoryModal, setShowFullStoryModal] = useState(false);
  const [showPrevConfirmModal, setShowPrevConfirmModal] = useState(false);
  const [showRegenerateConfirmModal, setShowRegenerateConfirmModal] = useState(false);

  const hasAnyManualEdit = panels.some((p) => p.isManuallyEdited);
  const titleSafety = checkSafeInput(storyTitle);
  const panelSafetyErrors = panels
    .map((p) => ({ num: p.panelNumber, check: getPanelSafetyCheck(p) }))
    .filter((item) => !item.check.isSafe);

  const hasEmptyPanel = panels.some((p) => !p.sceneDescription.trim());
  const canProceed = titleSafety.isSafe && panelSafetyErrors.length === 0 && !hasEmptyPanel;

  const toggleEditPanel = (panelNumber: number) => {
    setEditingPanelNumbers((prev) =>
      prev.includes(panelNumber)
        ? prev.filter((n) => n !== panelNumber)
        : [...prev, panelNumber]
    );
  };

  const handleRequestPrevToQuestions = () => {
    if (hasAnyManualEdit) {
      setShowPrevConfirmModal(true);
    } else {
      onPrevToQuestions();
    }
  };

  const handleRequestRegenerateAll = () => {
    if (hasAnyManualEdit) {
      setShowRegenerateConfirmModal(true);
    } else {
      onRegenerateAllPanels();
    }
  };

  return (
    <section aria-labelledby="step4-heading" className="space-y-6">
      {/* 상단 안내 & 만화 제목 입력 */}
      <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-bold" style={{ color: accentColor }}>
              이야기 줄거리 확인 (스토리보드)
            </p>
            <h2
              id="step4-heading"
              className="mt-1 text-2xl sm:text-3xl font-bold text-[#1E2430]"
            >
              6컷 이야기를 확인하고 다듬어 볼까요?
            </h2>
            <p className="mt-2 text-base text-[#4A5364]">
              앞에서 고른 답변으로 6컷 만화의 장면, 행동, 감정, 배경, 말풍선과 설명문을 만들었어요. 각 카드의 ‘이야기 수정’ 버튼을 눌러 원하는 대로 고칠 수 있어요.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setShowFullStoryModal(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#CFCAC0] bg-[#FAF8F4] px-4 py-2 text-sm sm:text-base font-bold text-[#1E2430] hover:bg-[#EFECE4]"
            >
              <BookOpen className="h-4 w-4" style={{ color: accentColor }} aria-hidden="true" />
              <span>전체 이야기 다시 확인하기</span>
            </button>

            <button
              type="button"
              onClick={handleRequestRegenerateAll}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#CFCAC0] bg-white px-4 py-2 text-sm sm:text-base font-semibold text-[#333B4A] hover:bg-[#F4F2EC]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>추천 이야기로 되돌리기</span>
            </button>
          </div>
        </div>

        {/* 만화 제목 */}
        <div
          className="rounded-2xl border p-4 sm:p-5"
          style={{ backgroundColor: bgColor, borderColor: `${accentColor}45` }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="comic-story-title"
              className="text-base sm:text-lg font-bold text-[#1E2430]"
            >
              만화 제목
            </label>
            <button
              type="button"
              onClick={onResetRecommendedTitle}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white px-3.5 py-1.5 text-sm font-semibold text-[#333B4A] border border-[#D9D4C8] hover:bg-[#FAF8F4]"
            >
              <Sparkles className="h-4 w-4" style={{ color: accentColor }} aria-hidden="true" />
              <span>추천 제목 다시 받기</span>
            </button>
          </div>

          <input
            id="comic-story-title"
            type="text"
            value={storyTitle}
            onChange={(e) => onChangeTitle(e.target.value)}
            placeholder="만화 제목을 적어 주세요"
            maxLength={60}
            className="mt-2.5 w-full rounded-xl border border-[#CFCAC0] bg-white px-4 py-3 text-lg font-bold text-[#1E2430]"
          />
          {!titleSafety.isSafe && (
            <p role="alert" className="mt-2 text-sm font-semibold text-[#A83232]">
              {titleSafety.warning}
            </p>
          )}
        </div>
      </div>

      {/* 답변 변경과 수동 수정 충돌 안내 */}
      {conflictedPanelNumbers.length > 0 && (
        <div
          role="region"
          aria-label="수정한 장면과 바뀐 답변 안내"
          className="rounded-2xl border-2 border-[#D28A48] bg-[#FFF7EE] p-5 space-y-3"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-6 w-6 shrink-0 text-[#B45E16] mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-[#6E3709]">
                질문 답변이 바뀌어서 확인이 필요한 장면이 있어요
              </h3>
              <p className="text-sm sm:text-base text-[#6E3709] leading-relaxed">
                직접 수정해 둔 <strong>{conflictedPanelNumbers.map((n) => `${n}컷`).join(', ')}</strong>과 연결된 질문의 답변이 바뀌었어요. 내가 고친 내용을 그대로 둘지, 바뀐 답변으로 해당 컷만 새로 만들지 골라 주세요.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => onDismissConflicts(conflictedPanelNumbers)}
              className="min-h-[44px] rounded-xl border border-[#C79A6B] bg-white px-4 py-2 text-sm sm:text-base font-bold text-[#6E3709] hover:bg-[#FFF2E5]"
            >
              내 수정 내용 그대로 유지하기
            </button>
            <button
              type="button"
              onClick={() => onApplyRegeneratedPanels(conflictedPanelNumbers)}
              className="min-h-[44px] rounded-xl bg-[#B45E16] px-4 py-2 text-sm sm:text-base font-bold text-white hover:opacity-95"
            >
              바뀐 답변으로 해당 컷만 새로 만들기
            </button>
          </div>
        </div>
      )}

      {/* 수동 수정되지 않은 컷 자동 반영 안내 */}
      {regeneratedNoticePanelNumbers.length > 0 && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-[#B8D7E8] bg-[#EEF7FC] px-4 py-3 text-sm sm:text-base font-medium text-[#1F5878]"
        >
          <Sparkles className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>
            질문에서 바뀐 답변에 맞추어{' '}
            <strong>{regeneratedNoticePanelNumbers.map((n) => `${n}컷`).join(', ')}</strong> 이야기를 새로 구성했어요.
          </span>
        </div>
      )}

      {/* PC 2열 × 3행 6컷 스토리보드 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {panels.map((panel) => {
          const isEditing = editingPanelNumbers.includes(panel.panelNumber);
          const isConflicted = conflictedPanelNumbers.includes(panel.panelNumber);
          const isAutoUpdated = regeneratedNoticePanelNumbers.includes(panel.panelNumber);
          const panelSafety = getPanelSafetyCheck(panel);

          return (
            <article
              key={panel.panelNumber}
              className="flex flex-col rounded-2xl border-2 bg-white p-5 transition-colors"
              style={{
                borderColor: isConflicted
                  ? '#D28A48'
                  : isEditing
                  ? accentColor
                  : '#E5E1D8',
              }}
            >
              {/* 카드 상단: 컷 번호 + 제목 + 상태 + 이야기 수정 버튼 */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#F0EDE6]">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex h-8 min-w-[2.75rem] items-center justify-center rounded-xl px-2.5 text-sm font-bold text-white tabular-nums"
                    style={{ backgroundColor: accentColor }}
                  >
                    {panel.panelNumber}컷
                  </span>
                  <h3 className="text-lg font-bold text-[#1E2430]">{panel.panelTitle}</h3>
                  {panel.isManuallyEdited && !isConflicted && (
                    <span className="rounded-lg border border-[#D9D4C8] bg-[#FAF8F4] px-2 py-0.5 text-xs font-bold text-[#4A5364]">
                      직접 수정됨
                    </span>
                  )}
                  {isConflicted && (
                    <span className="rounded-lg border border-[#E5B887] bg-[#FFF2E5] px-2 py-0.5 text-xs font-bold text-[#9A4E10]">
                      충돌 확인 필요
                    </span>
                  )}
                  {!panel.isManuallyEdited && isAutoUpdated && (
                    <span className="rounded-lg border border-[#B8D7E8] bg-[#EEF7FC] px-2 py-0.5 text-xs font-bold text-[#1F5878]">
                      새로 구성됨
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => toggleEditPanel(panel.panelNumber)}
                  aria-expanded={isEditing}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-sm font-bold transition-colors"
                  style={{
                    borderColor: isEditing ? accentColor : '#CFCAC0',
                    backgroundColor: isEditing ? accentColor : '#FAF8F4',
                    color: isEditing ? '#FFFFFF' : '#1E2430',
                  }}
                >
                  {isEditing ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>수정 완료</span>
                    </>
                  ) : (
                    <>
                      <PenLine className="h-4 w-4" aria-hidden="true" />
                      <span>이야기 수정</span>
                    </>
                  )}
                </button>
              </div>

              {isEditing ? (
                /* 편집 모드 */
                <div className="mt-4 space-y-3.5">
                  <div>
                    <label
                      htmlFor={`panel-title-${panel.panelNumber}`}
                      className="block text-sm font-bold text-[#333B4A]"
                    >
                      장면 제목
                    </label>
                    <input
                      id={`panel-title-${panel.panelNumber}`}
                      type="text"
                      value={panel.panelTitle}
                      onChange={(e) =>
                        onUpdatePanel(panel.panelNumber, { panelTitle: e.target.value })
                      }
                      maxLength={40}
                      className="mt-1 w-full rounded-xl border border-[#CFCAC0] bg-[#FAF8F4] px-3.5 py-2.5 text-base font-bold text-[#1E2430] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`panel-desc-${panel.panelNumber}`}
                      className="block text-sm font-bold text-[#333B4A]"
                    >
                      장면 설명 (필수)
                    </label>
                    <textarea
                      id={`panel-desc-${panel.panelNumber}`}
                      rows={3}
                      value={panel.sceneDescription}
                      onChange={(e) =>
                        onUpdatePanel(panel.panelNumber, { sceneDescription: e.target.value })
                      }
                      placeholder="이 장면에서 일어나는 이야기를 적어 주세요."
                      className="mt-1 w-full resize-y rounded-xl border border-[#CFCAC0] bg-[#FAF8F4] p-3 text-base text-[#1E2430] leading-relaxed focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor={`panel-action-${panel.panelNumber}`}
                        className="block text-sm font-bold text-[#333B4A]"
                      >
                        주인공의 행동
                      </label>
                      <input
                        id={`panel-action-${panel.panelNumber}`}
                        type="text"
                        value={panel.characterAction}
                        onChange={(e) =>
                          onUpdatePanel(panel.panelNumber, { characterAction: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-[#CFCAC0] bg-[#FAF8F4] px-3 py-2 text-sm sm:text-base text-[#1E2430] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`panel-emotion-${panel.panelNumber}`}
                        className="block text-sm font-bold text-[#333B4A]"
                      >
                        주인공의 감정
                      </label>
                      <input
                        id={`panel-emotion-${panel.panelNumber}`}
                        type="text"
                        value={panel.characterEmotion}
                        onChange={(e) =>
                          onUpdatePanel(panel.panelNumber, { characterEmotion: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-[#CFCAC0] bg-[#FAF8F4] px-3 py-2 text-sm sm:text-base text-[#1E2430] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={`panel-bg-${panel.panelNumber}`}
                      className="block text-sm font-bold text-[#333B4A]"
                    >
                      장면 배경
                    </label>
                    <input
                      id={`panel-bg-${panel.panelNumber}`}
                      type="text"
                      value={panel.background}
                      onChange={(e) =>
                        onUpdatePanel(panel.panelNumber, { background: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#CFCAC0] bg-[#FAF8F4] px-3 py-2 text-sm sm:text-base text-[#1E2430] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`panel-dialogue-${panel.panelNumber}`}
                      className="block text-sm font-bold text-[#333B4A]"
                    >
                      말풍선 문구
                    </label>
                    <input
                      id={`panel-dialogue-${panel.panelNumber}`}
                      type="text"
                      value={panel.dialogue}
                      onChange={(e) =>
                        onUpdatePanel(panel.panelNumber, { dialogue: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#CFCAC0] bg-[#FAF8F4] px-3 py-2 text-sm sm:text-base text-[#1E2430] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`panel-narration-${panel.panelNumber}`}
                      className="block text-sm font-bold text-[#333B4A]"
                    >
                      설명문
                    </label>
                    <input
                      id={`panel-narration-${panel.panelNumber}`}
                      type="text"
                      value={panel.narration}
                      onChange={(e) =>
                        onUpdatePanel(panel.panelNumber, { narration: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#CFCAC0] bg-[#FAF8F4] px-3 py-2 text-sm sm:text-base text-[#1E2430] focus:bg-white"
                    />
                  </div>
                </div>
              ) : (
                /* 읽기 모드 */
                <div className="mt-4 flex-1 space-y-3.5">
                  <p className="rounded-xl border border-[#EFECE4] bg-[#FAF8F4] p-3.5 text-base font-medium text-[#1E2430] leading-relaxed">
                    {panel.sceneDescription}
                  </p>

                  <dl className="space-y-2 text-sm sm:text-base">
                    <div className="flex gap-2">
                      <dt className="w-16 shrink-0 font-bold text-[#525B6C]">행동</dt>
                      <dd className="text-[#1E2430]">{panel.characterAction || '—'}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-16 shrink-0 font-bold text-[#525B6C]">감정</dt>
                      <dd className="text-[#1E2430]">{panel.characterEmotion || '—'}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-16 shrink-0 font-bold text-[#525B6C]">배경</dt>
                      <dd className="text-[#1E2430]">{panel.background || '—'}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-16 shrink-0 font-bold text-[#525B6C]">말풍선</dt>
                      <dd className="font-semibold text-[#1E2430]">{panel.dialogue || '—'}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-16 shrink-0 font-bold text-[#525B6C]">설명문</dt>
                      <dd className="text-[#333B4A]">{panel.narration || '—'}</dd>
                    </div>
                  </dl>
                </div>
              )}

              {!panelSafety.isSafe && (
                <p role="alert" className="mt-3 text-sm font-semibold text-[#A83232]">
                  {panelSafety.warning}
                </p>
              )}
              {!panel.sceneDescription.trim() && (
                <p role="status" className="mt-3 text-sm font-semibold text-[#A83232]">
                  {panel.panelNumber}컷 장면 설명을 비워 둘 수 없어요. 짧은 문장을 적어 주세요.
                </p>
              )}
            </article>
          );
        })}
      </div>

      {/* 안내 메시지 */}
      {!canProceed && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-xl border border-[#E5B8B8] bg-[#FFF5F5] px-4 py-3 text-sm sm:text-base font-medium text-[#A83232]"
        >
          <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>비어 있는 장면 설명을 채우거나 안전 안내를 확인한 뒤 다음 단계로 이동해 주세요.</span>
        </div>
      )}

      {/* 이전 질문 / 다음 단계 버튼 */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="button"
          onClick={handleRequestPrevToQuestions}
          className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl border border-[#CFCAC0] bg-white px-6 py-3 text-base font-bold text-[#333B4A] hover:bg-[#F4F2EC]"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>이전 질문으로 돌아가기</span>
        </button>

        <button
          type="button"
          disabled={!canProceed}
          onClick={onNext}
          className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl px-7 py-3 text-base font-bold text-white shadow-sm transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ backgroundColor: accentColor }}
        >
          <span>만화 디자인 정하러 가기</span>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* 전체 이야기 다시 확인하기 모달 */}
      {showFullStoryModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="full-story-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
        >
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 sm:p-7 shadow-xl">
            <div className="flex items-center justify-between gap-4 border-b border-[#E5E1D8] pb-4">
              <div>
                <p className="text-sm font-bold" style={{ color: accentColor }}>
                  전체 이야기 한눈에 읽기
                </p>
                <h3
                  id="full-story-modal-title"
                  className="mt-0.5 text-xl sm:text-2xl font-bold text-[#1E2430]"
                >
                  {storyTitle || '나의 6컷 만화 이야기'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowFullStoryModal(false)}
                aria-label="전체 이야기 창 닫기"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D9D4C8] bg-[#FAF8F4] text-[#1E2430] hover:bg-[#EFECE4]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <ol className="mt-5 space-y-3.5">
              {panels.map((p) => (
                <li
                  key={p.panelNumber}
                  className="rounded-2xl border border-[#E5E1D8] bg-[#FAF8F4] p-4 space-y-2"
                >
                  <p className="text-sm font-bold" style={{ color: accentColor }}>
                    {p.panelNumber}컷 · {p.panelTitle}
                  </p>
                  <p className="text-base font-medium text-[#1E2430] leading-relaxed">
                    {p.sceneDescription}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1 text-sm text-[#4A5364]">
                    <p>
                      <strong className="text-[#1E2430]">행동:</strong> {p.characterAction}
                    </p>
                    <p>
                      <strong className="text-[#1E2430]">감정:</strong> {p.characterEmotion}
                    </p>
                    <p className="sm:col-span-2">
                      <strong className="text-[#1E2430]">배경:</strong> {p.background}
                    </p>
                    <p>
                      <strong className="text-[#1E2430]">말풍선:</strong> {p.dialogue}
                    </p>
                    <p>
                      <strong className="text-[#1E2430]">설명문:</strong> {p.narration}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setShowFullStoryModal(false)}
                className="min-h-[48px] rounded-xl px-6 py-2.5 text-base font-bold text-white"
                style={{ backgroundColor: accentColor }}
              >
                확인했어요
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 이전 질문 이동 확인 모달 */}
      {showPrevConfirmModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="prev-confirm-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
        >
          <div className="w-full max-w-md rounded-3xl bg-white p-6 sm:p-7 shadow-xl">
            <h3
              id="prev-confirm-modal-title"
              className="text-xl font-bold text-[#1E2430]"
            >
              이전 질문으로 돌아갈까요?
            </h3>
            <p className="mt-2.5 text-base text-[#4A5364] leading-relaxed">
              지금 직접 수정한 장면 내용은 그대로 지켜져요. 만약 질문 답변을 바꾼 뒤 다시 돌아오면, 바뀐 답변과 연결된 컷은 유지할지 새로 만들지 선택할 수 있어요.
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowPrevConfirmModal(false)}
                className="min-h-[48px] rounded-xl border border-[#CFCAC0] bg-white px-5 py-2.5 text-base font-bold text-[#333B4A] hover:bg-[#F4F2EC]"
              >
                여기에 계속 있기
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowPrevConfirmModal(false);
                  onPrevToQuestions();
                }}
                className="min-h-[48px] rounded-xl px-5 py-2.5 text-base font-bold text-white"
                style={{ backgroundColor: accentColor }}
              >
                이전 질문으로 가기
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 전체 추천 이야기로 되돌리기 확인 모달 */}
      {showRegenerateConfirmModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="regenerate-confirm-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
        >
          <div className="w-full max-w-md rounded-3xl bg-white p-6 sm:p-7 shadow-xl">
            <h3
              id="regenerate-confirm-modal-title"
              className="text-xl font-bold text-[#1E2430]"
            >
              6컷을 모두 추천 이야기로 되돌릴까요?
            </h3>
            <p className="mt-2.5 text-base text-[#4A5364] leading-relaxed">
              직접 수정한 컷의 글이 모두 지워지고, 질문 답변으로 만든 처음 추천 이야기로 다시 채워집니다.
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowRegenerateConfirmModal(false)}
                className="min-h-[48px] rounded-xl border border-[#CFCAC0] bg-white px-5 py-2.5 text-base font-bold text-[#333B4A] hover:bg-[#F4F2EC]"
              >
                취소하기
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowRegenerateConfirmModal(false);
                  onRegenerateAllPanels();
                }}
                className="min-h-[48px] rounded-xl px-5 py-2.5 text-base font-bold text-white"
                style={{ backgroundColor: accentColor }}
              >
                네, 추천 이야기로 되돌릴게요
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
