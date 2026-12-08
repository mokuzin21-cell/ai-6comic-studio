import { useMemo, useState } from 'react';
import { MascotGuide } from './components/MascotGuide';
import { Step1ThemeSelection } from './components/Step1ThemeSelection';
import { Step2CharacterSelection } from './components/Step2CharacterSelection';
import { Step3StoryEngine } from './components/Step3StoryEngine';
import { Step4Storyboard, EditablePanelFields } from './components/Step4Storyboard';
import { Step5DesignSettings } from './components/Step5DesignSettings';
import { Step6FinalResult } from './components/Step6FinalResult';
import { StepHeader } from './components/StepHeader';
import { getQuestionsForTopic } from './data/questions';
import {
  createEmptyPanels,
  generateDraftPanels,
  generateRecommendedTitle,
} from './data/storyTemplates';
import { getMainThemeById, getTopicById } from './data/themes';
import {
  CharacterConfig,
  ComicDesignConfig,
  MainThemeId,
  PracticeState,
  QuestionAnswer,
  StepNumber,
} from './types/comic';

function createInitialCharacter(): CharacterConfig {
  return {
    sourceType: null,
    uploadedImageDataUrl: null,
    uploadedFileName: null,
    name: '',
    nameUndecided: false,
    species: '',
    customSpecies: '',
    vibe: '',
    colors: [],
    aiPickColors: false,
  };
}

function createInitialDesign(): ComicDesignConfig {
  return {
    artStyle: '3d_animation',
    layout: 'vertical_2x3',
    textMode: 'speech_only',
    includeTitle: true,
    includePanelNumbers: true,
  };
}

function createInitialState(): PracticeState {
  return {
    currentStep: 1,
    selectedMainThemeId: null,
    selectedSubThemeId: null,
    selectedTopicId: null,
    character: createInitialCharacter(),
    answers: {},
    currentQuestionIndex: 0,
    storyTitle: '',
    storyTitleManuallyEdited: false,
    panels: createEmptyPanels(null),
    design: createInitialDesign(),
  };
}

export default function App() {
  const [state, setState] = useState<PracticeState>(createInitialState);
  const [maxReachedStep, setMaxReachedStep] = useState<StepNumber>(1);
  const [showResetModal, setShowResetModal] = useState(false);
  const [conflictedPanelNumbers, setConflictedPanelNumbers] = useState<number[]>([]);
  const [regeneratedNoticePanelNumbers, setRegeneratedNoticePanelNumbers] = useState<number[]>([]);

  const activeTheme = getMainThemeById(state.selectedMainThemeId);
  const activeTopic = getTopicById(state.selectedTopicId);

  const accentColor = activeTheme?.primaryColor ?? '#3F5E96';
  const themeBgColor = activeTheme?.backgroundColor ?? '#F0F4FA';

  const currentQuestions = useMemo(
    () => getQuestionsForTopic(state.selectedTopicId, state.selectedMainThemeId),
    [state.selectedTopicId, state.selectedMainThemeId]
  );

  const goToStep = (nextStep: StepNumber) => {
    let nextConflicts: number[] = [];
    let nextUpdatedNotice: number[] = [];

    setState((prev) => {
      let nextState: PracticeState = { ...prev, currentStep: nextStep };

      // STEP 4 진입 시 수동 편집되지 않은 컷만 최신 답변으로 재구성하고,
      // 직접 수정된 컷 중 연결 질문 답변이 바뀐 컷은 충돌 안내 대상으로 기록
      if (nextStep === 4) {
        const questions = getQuestionsForTopic(prev.selectedTopicId, prev.selectedMainThemeId);
        const autoPanels = generateDraftPanels(prev, questions);
        const mergedPanels = autoPanels.map((autoPanel) => {
          const existing = prev.panels.find((p) => p.panelNumber === autoPanel.panelNumber);
          if (existing?.isManuallyEdited && existing.sceneDescription.trim()) {
            if (existing.sourceSignature !== autoPanel.sourceSignature) {
              nextConflicts.push(autoPanel.panelNumber);
            }
            return existing;
          }
          if (
            existing &&
            existing.sceneDescription.trim() &&
            existing.sourceSignature &&
            existing.sourceSignature !== autoPanel.sourceSignature
          ) {
            nextUpdatedNotice.push(autoPanel.panelNumber);
          }
          return autoPanel;
        });

        const nextTitle =
          prev.storyTitleManuallyEdited && prev.storyTitle.trim()
            ? prev.storyTitle
            : generateRecommendedTitle(prev);

        nextState = {
          ...nextState,
          panels: mergedPanels,
          storyTitle: nextTitle,
        };
      }

      return nextState;
    });

    if (nextStep === 4) {
      setConflictedPanelNumbers(nextConflicts);
      setRegeneratedNoticePanelNumbers(nextUpdatedNotice);
    }

    setMaxReachedStep((prevMax) => (nextStep > prevMax ? nextStep : prevMax));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectMainTheme = (themeId: MainThemeId | null) => {
    const isChangingTheme = state.selectedMainThemeId !== themeId;
    if (isChangingTheme) {
      setMaxReachedStep(1);
      setConflictedPanelNumbers([]);
      setRegeneratedNoticePanelNumbers([]);
    }
    setState((prev) => {
      const changing = prev.selectedMainThemeId !== themeId;
      return {
        ...prev,
        selectedMainThemeId: themeId,
        selectedSubThemeId: changing ? null : prev.selectedSubThemeId,
        selectedTopicId: changing ? null : prev.selectedTopicId,
        answers: changing ? {} : prev.answers,
        currentQuestionIndex: changing ? 0 : prev.currentQuestionIndex,
        storyTitle: changing ? '' : prev.storyTitle,
        storyTitleManuallyEdited: changing ? false : prev.storyTitleManuallyEdited,
        panels: changing ? createEmptyPanels(null) : prev.panels,
      };
    });
  };

  const handleSelectSubThemeAndTopic = (subThemeId: string, topicId: string | null) => {
    const topicChanged = topicId !== null && state.selectedTopicId !== topicId;
    if (topicChanged) {
      setMaxReachedStep(2);
      setConflictedPanelNumbers([]);
      setRegeneratedNoticePanelNumbers([]);
    }
    setState((prev) => {
      const changed = topicId !== null && prev.selectedTopicId !== topicId;
      return {
        ...prev,
        selectedSubThemeId: subThemeId,
        selectedTopicId: topicId,
        answers: changed ? {} : prev.answers,
        currentQuestionIndex: changed ? 0 : prev.currentQuestionIndex,
        storyTitle: changed ? '' : prev.storyTitle,
        storyTitleManuallyEdited: changed ? false : prev.storyTitleManuallyEdited,
        panels: changed ? createEmptyPanels(topicId) : prev.panels,
      };
    });
  };

  const handleSelectTopic = (topicId: string) => {
    const topicChanged = state.selectedTopicId !== topicId;
    if (topicChanged) {
      setMaxReachedStep(2);
      setConflictedPanelNumbers([]);
      setRegeneratedNoticePanelNumbers([]);
    }
    setState((prev) => {
      const changed = prev.selectedTopicId !== topicId;
      return {
        ...prev,
        selectedTopicId: topicId,
        answers: changed ? {} : prev.answers,
        currentQuestionIndex: changed ? 0 : prev.currentQuestionIndex,
        storyTitle: changed ? '' : prev.storyTitle,
        storyTitleManuallyEdited: changed ? false : prev.storyTitleManuallyEdited,
        panels: changed ? createEmptyPanels(topicId) : prev.panels,
      };
    });
  };

  const handleCharacterChange = (nextChar: CharacterConfig) => {
    setState((prev) => {
      const wasUploaded =
        prev.character.sourceType === 'self_lookalike' ||
        prev.character.sourceType === 'my_character';
      const isNowUploaded =
        nextChar.sourceType === 'self_lookalike' ||
        nextChar.sourceType === 'my_character';

      let nextArtStyle = prev.design.artStyle;
      if (!wasUploaded && isNowUploaded) {
        nextArtStyle = 'keep_original';
      } else if (wasUploaded && !isNowUploaded && nextArtStyle === 'keep_original') {
        nextArtStyle = '3d_animation';
      }

      return {
        ...prev,
        character: nextChar,
        design: { ...prev.design, artStyle: nextArtStyle },
      };
    });
  };

  const handleAnswersChange = (nextAnswers: Record<string, QuestionAnswer>) => {
    setState((prev) => ({
      ...prev,
      answers: nextAnswers,
    }));
  };

  const handleConfirmReset = () => {
    setState(createInitialState());
    setMaxReachedStep(1);
    setConflictedPanelNumbers([]);
    setRegeneratedNoticePanelNumbers([]);
    setShowResetModal(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdatePanel = (
    panelNum: 1 | 2 | 3 | 4 | 5 | 6,
    fields: EditablePanelFields
  ) => {
    setState((prev) => ({
      ...prev,
      panels: prev.panels.map((p) =>
        p.panelNumber === panelNum
          ? { ...p, ...fields, isManuallyEdited: true }
          : p
      ),
    }));
  };

  const handleApplyRegeneratedPanels = (panelNumbers: number[]) => {
    setState((prev) => {
      const questions = getQuestionsForTopic(prev.selectedTopicId, prev.selectedMainThemeId);
      const autoPanels = generateDraftPanels(prev, questions);
      return {
        ...prev,
        panels: prev.panels.map((p) => {
          if (!panelNumbers.includes(p.panelNumber)) return p;
          return autoPanels.find((a) => a.panelNumber === p.panelNumber) ?? p;
        }),
      };
    });
    setConflictedPanelNumbers((prev) => prev.filter((n) => !panelNumbers.includes(n)));
    setRegeneratedNoticePanelNumbers((prev) =>
      Array.from(new Set([...prev, ...panelNumbers]))
    );
  };

  const handleDismissConflicts = (panelNumbers: number[]) => {
    setState((prev) => {
      const questions = getQuestionsForTopic(prev.selectedTopicId, prev.selectedMainThemeId);
      const autoPanels = generateDraftPanels(prev, questions);
      return {
        ...prev,
        panels: prev.panels.map((p) => {
          if (!panelNumbers.includes(p.panelNumber)) return p;
          const auto = autoPanels.find((a) => a.panelNumber === p.panelNumber);
          return auto ? { ...p, sourceSignature: auto.sourceSignature } : p;
        }),
      };
    });
    setConflictedPanelNumbers((prev) => prev.filter((n) => !panelNumbers.includes(n)));
  };

  const getMascotMessage = (): { message: string; subMessage?: string } => {
    switch (state.currentStep) {
      case 1:
        if (!activeTheme) {
          return {
            message: '안녕! 내가 6컷 만화 만들기를 도와줄게. 먼저 4가지 이야기 중 하나를 골라 볼까?',
            subMessage: '그림을 보고 마음이 끌리는 카드를 눌러 보세요.',
          };
        }
        return {
          message: `멋진 선택이야! 「${activeTheme.title}」 안에서 어떤 이야기를 만들지 골라 보자.`,
          subMessage: '소재 선택이 끝나면 바로 주인공을 정하는 단계로 넘어가요.',
        };
      case 2:
        return {
          message: '이번에는 우리 만화의 주인공을 정할 차례야!',
          subMessage: '내 캐릭터 그림을 올리거나, 쉬운 카드로 새로운 캐릭터를 만들 수 있어요.',
        };
      case 3:
        return {
          message: `「${activeTopic?.title ?? '나의 이야기'}」를 차근차근 만들어 보자. 어렵지 않아!`,
          subMessage: '마음에 드는 그림 카드를 고르면 멋진 6컷 줄거리가 완성돼요.',
        };
      case 4:
        return {
          message: '우와, 6컷 이야기가 완성되었어! 내가 원하는 말로 조금씩 고쳐도 좋아요.',
          subMessage: '아직 그림이 만들어지기 전 단계니 편하게 이야기를 다듬어 보세요.',
        };
      case 5:
        return {
          message: '거의 다 왔어! 어떤 그림 스타일과 모양으로 만화를 꾸밀지 골라 보자.',
          subMessage: '글자를 넣을지, 장면 번호를 넣을지도 쉽게 정할 수 있어요.',
        };
      case 6:
        return {
          message: '정말 잘했어! 이제 프롬프트를 복사해서 ChatGPT에 붙여넣어 보자.',
          subMessage: '기존 캐릭터를 골랐다면 내 캐릭터 그림도 함께 올리는 걸 잊지 마!',
        };
    }
  };

  const mascotCopy = getMascotMessage();
  const hasUploadedCharacter =
    state.character.sourceType === 'self_lookalike' ||
    state.character.sourceType === 'my_character';

  return (
    <div
      className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1E2430]"
      style={
        {
          '--theme-primary': accentColor,
          '--theme-secondary': activeTheme?.secondaryColor ?? '#C7D6EF',
          '--theme-bg': themeBgColor,
        } as React.CSSProperties
      }
    >
      <StepHeader
        currentStep={state.currentStep}
        maxReachedStep={maxReachedStep}
        onSelectStep={goToStep}
        onRequestReset={() => setShowResetModal(true)}
        activeTheme={activeTheme}
        activeTopic={activeTopic}
        accentColor={accentColor}
      />

      <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        <MascotGuide
          message={mascotCopy.message}
          subMessage={mascotCopy.subMessage}
          accentColor={accentColor}
          bgColor={themeBgColor}
        />

        {state.currentStep === 1 && (
          <Step1ThemeSelection
            selectedMainThemeId={state.selectedMainThemeId}
            selectedSubThemeId={state.selectedSubThemeId}
            selectedTopicId={state.selectedTopicId}
            onSelectMainTheme={handleSelectMainTheme}
            onSelectSubThemeAndTopic={handleSelectSubThemeAndTopic}
            onSelectTopic={handleSelectTopic}
            onGoNext={() => goToStep(2)}
          />
        )}

        {state.currentStep === 2 && (
          <Step2CharacterSelection
            character={state.character}
            accentColor={accentColor}
            bgColor={themeBgColor}
            onChange={handleCharacterChange}
            onPrev={() => goToStep(1)}
            onNext={() => goToStep(3)}
          />
        )}

        {state.currentStep === 3 && (
          <Step3StoryEngine
            questions={currentQuestions}
            currentQuestionIndex={state.currentQuestionIndex}
            answers={state.answers}
            accentColor={accentColor}
            bgColor={themeBgColor}
            onChangeQuestionIndex={(idx) =>
              setState((prev) => ({ ...prev, currentQuestionIndex: idx }))
            }
            onChangeAnswers={handleAnswersChange}
            onPrevStep={() => goToStep(2)}
            onNextStep={() => goToStep(4)}
          />
        )}

        {state.currentStep === 4 && (
          <Step4Storyboard
            storyTitle={state.storyTitle}
            panels={state.panels}
            conflictedPanelNumbers={conflictedPanelNumbers}
            regeneratedNoticePanelNumbers={regeneratedNoticePanelNumbers}
            accentColor={accentColor}
            bgColor={themeBgColor}
            onChangeTitle={(title) =>
              setState((prev) => ({
                ...prev,
                storyTitle: title,
                storyTitleManuallyEdited: true,
              }))
            }
            onResetRecommendedTitle={() =>
              setState((prev) => ({
                ...prev,
                storyTitle: generateRecommendedTitle(prev),
                storyTitleManuallyEdited: false,
              }))
            }
            onUpdatePanel={handleUpdatePanel}
            onApplyRegeneratedPanels={handleApplyRegeneratedPanels}
            onDismissConflicts={handleDismissConflicts}
            onRegenerateAllPanels={() => {
              setConflictedPanelNumbers([]);
              setRegeneratedNoticePanelNumbers([]);
              setState((prev) => ({
                ...prev,
                panels: generateDraftPanels(prev, currentQuestions),
              }));
            }}
            onPrevToQuestions={() => goToStep(3)}
            onNext={() => goToStep(5)}
          />
        )}

        {state.currentStep === 5 && (
          <Step5DesignSettings
            design={state.design}
            storyTitle={state.storyTitle}
            hasUploadedCharacter={hasUploadedCharacter}
            uploadedPreviewUrl={state.character.uploadedImageDataUrl}
            accentColor={accentColor}
            bgColor={themeBgColor}
            onChange={(nextDesign) =>
              setState((prev) => ({ ...prev, design: nextDesign }))
            }
            onPrev={() => goToStep(4)}
            onNext={() => goToStep(6)}
          />
        )}

        {state.currentStep === 6 && (
          <Step6FinalResult
            state={state}
            accentColor={accentColor}
            bgColor={themeBgColor}
            onEditStory={() => goToStep(4)}
            onEditDesign={() => goToStep(5)}
            onRequestReset={() => setShowResetModal(true)}
          />
        )}
      </main>

      <footer className="border-t border-[#E5E1D8] bg-white py-5 text-center text-sm text-[#525B6C]">
        <p>AI로 만드는 나만의 6컷 만화 V1.0 · 나의 이야기를 특별한 만화로!</p>
      </footer>

      {/* 초기화 확인 모달 */}
      {showResetModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
        >
          <div className="w-full max-w-md rounded-3xl bg-white p-6 sm:p-7 shadow-xl">
            <h3
              id="reset-modal-title"
              className="text-xl sm:text-2xl font-bold text-[#1E2430]"
            >
              새로운 만화를 만들까요?
            </h3>
            <p className="mt-2.5 text-base text-[#4A5364] leading-relaxed">
              지금까지 고른 주제, 캐릭터, 이야기 내용이 모두 지워지고 STEP 1부터 다시 시작해요.
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="min-h-[48px] rounded-xl border border-[#CFCAC0] bg-white px-5 py-2.5 text-base font-bold text-[#333B4A] hover:bg-[#F4F2EC]"
              >
                계속 만들기
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="min-h-[48px] rounded-xl px-5 py-2.5 text-base font-bold text-white"
                style={{ backgroundColor: accentColor }}
              >
                네, 새로 만들래요
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
