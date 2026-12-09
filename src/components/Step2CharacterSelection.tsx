import React from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Image as ImageIcon,
  ShieldCheck,
} from 'lucide-react';
import {
  CHARACTER_SOURCE_OPTIONS,
  GENDER_LOOK_OPTIONS,
  GLASSES_OPTIONS,
  HAIRSTYLE_OPTIONS,
  STUDENT_AGE_OPTIONS,
} from '../data/characterOptions';
import { checkSafeInput } from '../data/safetyRules';
import { CharacterConfig, CharacterSourceType } from '../types/comic';
import { AssetVisual } from './AssetVisual';
import { HairstylePreviewSvg } from './StepSceneIllustrations';

interface Step2CharacterSelectionProps {
  character: CharacterConfig;
  accentColor: string;
  bgColor: string;
  onChange: (next: CharacterConfig) => void;
  onPrev: () => void;
  onNext: () => void;
}

export const Step2CharacterSelection: React.FC<Step2CharacterSelectionProps> = ({
  character,
  accentColor,
  bgColor,
  onChange,
  onPrev,
  onNext,
}) => {
  const isExistingMode = character.sourceType === 'existing_character';
  const isNewMode = character.sourceType === 'new_character';

  const nameSafety = checkSafeInput(character.name);

  const handleSelectSourceType = (sourceType: CharacterSourceType) => {
    onChange({
      ...character,
      sourceType,
    });
  };

  // 다음 단계 진행 가능 여부 검증
  const getValidationStatus = (): { valid: boolean; reason?: string } => {
    if (!character.sourceType) {
      return { valid: false, reason: '먼저 위에서 2가지 방법 중 하나를 골라 주세요.' };
    }
    if (isExistingMode) {
      return { valid: true };
    }

    // 새 캐릭터 만들기 검증 (Q1, Q5는 선택 사항; Q2, Q3, Q4는 필수)
    if (!nameSafety.isSafe) {
      return { valid: false, reason: nameSafety.warning };
    }
    if (!character.genderLook) {
      return { valid: false, reason: 'Q2. 만화 속 나는 어떤 모습인지 골라 주세요.' };
    }
    if (!character.studentAge) {
      return { valid: false, reason: 'Q3. 이야기 시작에서 나는 어떤 학생인지 골라 주세요.' };
    }
    if (!character.glasses) {
      return { valid: false, reason: 'Q4. 만화 속 나는 안경을 쓰는지 골라 주세요.' };
    }
    return { valid: true };
  };

  const validation = getValidationStatus();

  return (
    <section aria-labelledby="step2-heading" className="space-y-6">
      <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7">
        <h2
          id="step2-heading"
          className="text-2xl sm:text-3xl font-bold text-[#1E2430] tracking-tight"
        >
          어떤 캐릭터를 주인공으로 만들까요?
        </h2>
        <p className="mt-2 text-base text-[#4A5364]">
          예전에 만든 캐릭터 그림을 쓰거나, 만화 속 내 모습을 골라 주인공을 정할 수 있어요.
        </p>

        {/* 2가지 선택 카드 */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {CHARACTER_SOURCE_OPTIONS.map((opt) => {
            const isSelected = character.sourceType === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectSourceType(opt.id)}
                aria-pressed={isSelected}
                className="relative flex flex-col overflow-hidden rounded-2xl border-[3px] p-4 sm:p-5 text-left transition-colors"
                style={{
                  borderColor: isSelected ? accentColor : '#E5E1D8',
                  backgroundColor: isSelected ? bgColor : '#FFFFFF',
                }}
              >
                {isSelected && (
                  <span
                    className="absolute right-4 top-4 z-10 inline-flex items-center gap-1 rounded-xl px-3 py-1 text-xs sm:text-sm font-bold text-white shadow-sm"
                    style={{ backgroundColor: accentColor }}
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>선택됨</span>
                  </span>
                )}

                <AssetVisual
                  imageKey={opt.imageKey}
                  altText={opt.altText}
                  accentColor={accentColor}
                  bgColor={bgColor}
                  aspectClass="aspect-[4/3]"
                />

                <div className="mt-4">
                  <p className="text-sm font-bold" style={{ color: accentColor }}>
                    방법 {opt.badge}
                  </p>
                  <h3 className="mt-1 text-xl sm:text-2xl font-bold text-[#1E2430]">{opt.title}</h3>
                  <p className="mt-1.5 text-base text-[#4A5364] leading-relaxed">
                    {opt.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. 기존 캐릭터로 만들기 선택 시 안내 */}
      {isExistingMode && (
        <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7 space-y-4">
          <div className="flex items-start gap-3.5">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
              style={{ backgroundColor: bgColor, color: accentColor }}
            >
              <ImageIcon className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#1E2430]">
                기존 캐릭터로 만들기 선택 완료!
              </h3>
              <p className="mt-1.5 text-base text-[#4A5364] leading-relaxed">
                이전 시간에 만든 ‘나를 닮은 캐릭터’나 ‘내가 만든 굿즈 캐릭터’ 그림을 그대로 주인공으로 쓸 수 있어요.
              </p>
            </div>
          </div>

          <div
            className="rounded-2xl border p-4 sm:p-5 space-y-2"
            style={{ backgroundColor: bgColor, borderColor: `${accentColor}45` }}
          >
            <p className="text-base font-bold text-[#1E2430]">
              그림 파일은 지금 올리지 않아도 괜찮아요
            </p>
            <p className="text-sm sm:text-base text-[#333B4A] leading-relaxed">
              이야기와 디자인을 모두 정한 뒤 마지막 <strong>STEP 6</strong>에서 프롬프트를 복사하고,{' '}
              <strong>ChatGPT 또는 Gemini 대화창에 내 캐릭터 그림을 함께 첨부해서 보내면</strong>{' '}
              멋진 6컷 만화가 만들어져요.
            </p>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl bg-[#F4F2EC] p-4 text-sm text-[#4A5364]">
            <ShieldCheck className="h-5 w-5 shrink-0 mt-0.5 text-[#389B78]" aria-hidden="true" />
            <span>
              이 사이트는 학생의 그림이나 사진을 따로 저장하거나 서버로 보내지 않아 안전해요.
            </span>
          </div>
        </div>
      )}

      {/* 2. 새 캐릭터 만들기 선택 시: Q1 ~ Q5 인간 중심 캐릭터 질문 */}
      {isNewMode && (
        <div className="space-y-6">
          {/* Q1. 주인공 이름은 무엇인가요? (선택 사항) */}
          <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="new-char-name-input"
                className="text-xl font-bold text-[#1E2430]"
              >
                Q1. 주인공 이름은 무엇인가요?
              </label>
              <span className="rounded-lg bg-[#F4F2EC] px-2.5 py-1 text-xs font-bold text-[#525B6C]">
                선택 사항 · 비워도 괜찮아요
              </span>
            </div>
            <p className="mt-1.5 text-sm sm:text-base text-[#525B6C]">
              별명이나 지어낸 이름도 좋아요. 적지 않고 비워 두면 만화 이야기 속에서 ‘나’로 표현돼요.
            </p>

            <input
              id="new-char-name-input"
              type="text"
              value={character.name}
              onChange={(e) => onChange({ ...character, name: e.target.value })}
              placeholder="예: 민수, 별이, 해피 (비워 두면 '나'로 나와요)"
              maxLength={30}
              className="mt-4 w-full max-w-md rounded-xl border border-[#CFCAC0] bg-white px-4 py-3 text-base text-[#1E2430] placeholder:text-[#8A92A0]"
            />
            {!nameSafety.isSafe && (
              <p role="alert" className="mt-2 text-sm font-semibold text-[#A83232]">
                {nameSafety.warning}
              </p>
            )}
          </div>

          {/* Q2. 만화 속 나는 어떤 모습인가요? */}
          <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7">
            <h3 className="text-xl font-bold text-[#1E2430]">
              Q2. 만화 속 나는 어떤 모습인가요?
            </h3>
            <p className="mt-1 text-sm sm:text-base text-[#525B6C]">1가지를 골라 주세요.</p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {GENDER_LOOK_OPTIONS.map((opt) => {
                const isSelected = character.genderLook === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange({ ...character, genderLook: opt.id })}
                    aria-pressed={isSelected}
                    className="relative flex flex-col items-start rounded-2xl border-2 p-4 sm:p-5 text-left transition-colors"
                    style={{
                      borderColor: isSelected ? accentColor : '#E5E1D8',
                      backgroundColor: isSelected ? bgColor : '#FFFFFF',
                    }}
                  >
                    {isSelected && (
                      <span
                        className="absolute right-3 top-3 inline-flex h-6 w-6 items-center justify-center rounded-full text-white"
                        style={{ backgroundColor: accentColor }}
                        aria-label="선택됨"
                      >
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </span>
                    )}
                    <span className="text-lg font-bold text-[#1E2430]">{opt.label}</span>
                    <span className="mt-1 text-sm text-[#525B6C]">{opt.description}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Q3. 이야기 시작에서 나는 어떤 학생인가요? */}
          <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7">
            <h3 className="text-xl font-bold text-[#1E2430]">
              Q3. 이야기 시작에서 나는 어떤 학생인가요?
            </h3>
            <p className="mt-1 text-sm sm:text-base text-[#525B6C]">1가지를 골라 주세요.</p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {STUDENT_AGE_OPTIONS.map((opt) => {
                const isSelected = character.studentAge === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange({ ...character, studentAge: opt.id })}
                    aria-pressed={isSelected}
                    className="relative flex flex-col items-start rounded-2xl border-2 p-4 sm:p-5 text-left transition-colors"
                    style={{
                      borderColor: isSelected ? accentColor : '#E5E1D8',
                      backgroundColor: isSelected ? bgColor : '#FFFFFF',
                    }}
                  >
                    {isSelected && (
                      <span
                        className="absolute right-3 top-3 inline-flex h-6 w-6 items-center justify-center rounded-full text-white"
                        style={{ backgroundColor: accentColor }}
                        aria-label="선택됨"
                      >
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </span>
                    )}
                    <span className="text-lg font-bold text-[#1E2430]">{opt.label}</span>
                    <span className="mt-1 text-sm text-[#525B6C]">{opt.description}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Q4. 만화 속 나는 안경을 쓰나요? */}
          <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7">
            <h3 className="text-xl font-bold text-[#1E2430]">
              Q4. 만화 속 나는 안경을 쓰나요?
            </h3>
            <p className="mt-1 text-sm sm:text-base text-[#525B6C]">1가지를 골라 주세요.</p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {GLASSES_OPTIONS.map((opt) => {
                const isSelected = character.glasses === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange({ ...character, glasses: opt.id })}
                    aria-pressed={isSelected}
                    className="relative flex flex-col items-start rounded-2xl border-2 p-4 sm:p-5 text-left transition-colors"
                    style={{
                      borderColor: isSelected ? accentColor : '#E5E1D8',
                      backgroundColor: isSelected ? bgColor : '#FFFFFF',
                    }}
                  >
                    {isSelected && (
                      <span
                        className="absolute right-3 top-3 inline-flex h-6 w-6 items-center justify-center rounded-full text-white"
                        style={{ backgroundColor: accentColor }}
                        aria-label="선택됨"
                      >
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </span>
                    )}
                    <span className="text-lg font-bold text-[#1E2430]">{opt.label}</span>
                    <span className="mt-1 text-sm text-[#525B6C]">{opt.description}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Q5. 만화 속 나는 어떤 머리 모양인가요? (선택 사항) */}
          <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-bold text-[#1E2430]">
                Q5. 만화 속 나는 어떤 머리 모양인가요?
              </h3>
              <span className="rounded-lg bg-[#F4F2EC] px-2.5 py-1 text-xs font-bold text-[#525B6C]">
                선택 사항 · 건너뛰어도 괜찮아요
              </span>
            </div>
            <p className="mt-1 text-sm sm:text-base text-[#525B6C]">
              그림을 보고 1가지를 고르거나, 고르지 않고 넘어가도 괜찮아요. 다시 누르면 선택을 취소할 수 있어요.
            </p>

            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {HAIRSTYLE_OPTIONS.map((opt) => {
                const isSelected = character.hairstyle === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      onChange({
                        ...character,
                        hairstyle: isSelected ? '' : opt.id,
                      })
                    }
                    aria-pressed={isSelected}
                    className="relative flex flex-col overflow-hidden rounded-2xl border-2 p-3.5 text-left transition-colors"
                    style={{
                      borderColor: isSelected ? accentColor : '#E5E1D8',
                      backgroundColor: isSelected ? bgColor : '#FFFFFF',
                    }}
                  >
                    {isSelected && (
                      <span
                        className="absolute right-3 top-3 z-10 inline-flex h-6 w-6 items-center justify-center rounded-full text-white shadow-sm"
                        style={{ backgroundColor: accentColor }}
                        aria-label="선택됨"
                      >
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </span>
                    )}

                    <HairstylePreviewSvg
                      hairstyleId={opt.id}
                      accentColor={accentColor}
                    />

                    <span className="mt-3 text-base sm:text-lg font-bold text-[#1E2430]">
                      {opt.label}
                    </span>
                    <span className="mt-1 text-xs sm:text-sm text-[#525B6C] leading-snug">
                      {opt.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 하단 안내 및 이전/다음 버튼 */}
      {!validation.valid && validation.reason && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-[#E6D5B8] bg-[#FFF8EB] px-4 py-3 text-sm sm:text-base font-medium text-[#7A5114]"
        >
          <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{validation.reason}</span>
        </div>
      )}

      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl border border-[#CFCAC0] bg-white px-6 py-3 text-base font-bold text-[#333B4A] hover:bg-[#F4F2EC]"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>이전 단계</span>
        </button>

        <button
          type="button"
          disabled={!validation.valid}
          onClick={onNext}
          className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl px-7 py-3 text-base font-bold text-white shadow-sm transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ backgroundColor: accentColor }}
        >
          <span>이야기 만들러 가기</span>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
