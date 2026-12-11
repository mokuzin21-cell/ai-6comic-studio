export type StepNumber = 1 | 2 | 3 | 4 | 5 | 6;

export type MainThemeId = 'dreams' | 'digital' | 'routine' | 'courage';

export type CharacterSourceType = 'existing_character' | 'new_character';

export type GenderLookId = 'male_student' | 'female_student' | 'ai_choice';
export type StudentAgeId = 'elementary' | 'middle' | 'high';
export type GlassesOptionId = 'with_glasses' | 'no_glasses' | 'ai_choice';
export type HairstyleOptionId =
  | 'buzz_short'
  | 'short_bangs'
  | 'bob'
  | 'long'
  | 'tied'
  | 'ai_choice';

export type QuestionSelectionType = 'single' | 'multi' | 'confirm';

export type ArtStyleId =
  | '3d_animation'
  | 'webtoon'
  | 'japanese_anime'
  | 'american_comic'
  | 'watercolor_storybook'
  | 'clay_animation';

export type ComicLayoutId = 'vertical_2x3' | 'horizontal_3x2';

export type ComicTextModeId =
  | 'speech_only'
  | 'narration_only'
  | 'both'
  | 'image_only';

export type AssetCategory =
  | 'mascot'
  | 'mainTheme'
  | 'subTheme'
  | 'topic'
  | 'questionOption'
  | 'character'
  | 'emotion'
  | 'artStyle'
  | 'layoutExample'
  | 'textModeExample';

export type AssetStatus = 'registered' | 'unregistered';

export interface ImageAsset {
  id: string;
  category: AssetCategory;
  title: string;
  src?: string;
  altText: string;
  iconName?: string;
  styleTag?: string;
  themeId?: MainThemeId;
  placeholderBg?: string;
  placeholderAccent?: string;
}

export interface AssetCatalogEntry {
  assetId: string;
  category: AssetCategory;
  themeId: MainThemeId | 'common';
  materialId: string | null;
  questionId: string | null;
  optionId: string | null;
  imagePath: string | null;
  altText: string;
  imageStyle: string;
  imageDescription: string;
  assetStatus: AssetStatus;
}

export interface MainTheme {
  id: MainThemeId;
  order: number;
  title: string;
  description: string;
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  imageStyle: string;
  imageExpression: string;
  imageKey: string;
  subThemeIds: string[];
}

export interface SubTheme {
  id: string;
  mainThemeId: MainThemeId;
  order: number;
  title: string;
  description: string;
  imageKey: string;
  topicIds: string[];
}

export interface StoryTopic {
  id: string;
  mainThemeId: MainThemeId;
  subThemeId: string;
  title: string;
  description: string;
  imageKey: string;
}

export interface QuestionCondition {
  questionId: string;
  anyOfOptionIds: string[];
}

export interface QuestionOption {
  optionId: string;
  label: string;
  imageKey: string;
  altText: string;
  relatedOptionIds?: string[];
  requiredConditions?: QuestionCondition[];
  storyValue: string;
  description?: string;
  isCustomOption?: boolean;
}

export interface VisibilityRule {
  dependsOnQuestionId: string;
  requiredOptionIds: string[];
}

export interface ConditionalQuestionText {
  when: QuestionCondition[];
  text: string;
}

export interface QuestionItem {
  questionId: string;
  questionText: string;
  conditionalTexts?: ConditionalQuestionText[];
  helperText?: string;
  selectionType: QuestionSelectionType;
  minSelections: number;
  maxSelections: number;
  options: QuestionOption[];
  dependsOn?: string;
  visibilityRules?: VisibilityRule[];
  allowCustomInput: boolean;
  customInputLabel?: string;
  customInputPlaceholder?: string;
  emptyCustomInputMessage?: string;
  suggestions?: string[];
  suggestionsByParent?: {
    dependsOnQuestionId: string;
    map: Record<string, string[]>;
    customFallback?: string[];
  };
  confirmationText?: string;
  autoConfirmWhenSingleOption?: boolean;
  singleOptionConfirmationText?: string;
  exclusiveOptionIds?: string[];
  safetyNote?: string;
  storyRole?: 'beginning' | 'situation' | 'emotion' | 'action' | 'growth' | 'ending';
}

export interface QuestionAnswer {
  questionId: string;
  selectedOptionIds: string[];
  customText?: string;
  confirmed?: boolean;
}

export interface CharacterConfig {
  sourceType: CharacterSourceType | null;
  name: string;
  genderLook: GenderLookId | '';
  studentAge: StudentAgeId | '';
  glasses: GlassesOptionId | '';
  hairstyle: HairstyleOptionId | '';
}

export interface StoryPanel {
  panelNumber: 1 | 2 | 3 | 4 | 5 | 6;
  defaultTitle: string;
  panelTitle: string;
  sceneDescription: string;
  characterAction: string;
  characterEmotion: string;
  background: string;
  dialogue: string;
  narration: string;
  sourceQuestionIds: string[];
  sourceOptionIds: string[];
  isManuallyEdited?: boolean;
  sourceSignature?: string;
}

export interface ComicDesignConfig {
  artStyle: ArtStyleId | '';
  layout: ComicLayoutId;
  textMode: ComicTextModeId;
  includeTitle: boolean;
  includePanelNumbers: boolean;
}

export interface PracticeState {
  currentStep: StepNumber;
  selectedMainThemeId: MainThemeId | null;
  selectedSubThemeId: string | null;
  selectedTopicId: string | null;
  character: CharacterConfig;
  answers: Record<string, QuestionAnswer>;
  currentQuestionIndex: number;
  storyTitle: string;
  storyTitleManuallyEdited: boolean;
  panels: StoryPanel[];
  design: ComicDesignConfig;
}
