import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  ImagePlus,
  RefreshCw,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  CHARACTER_COLOR_OPTIONS,
  CHARACTER_SOURCE_OPTIONS,
  CHARACTER_SPECIES_OPTIONS,
  CHARACTER_VIBE_OPTIONS,
} from '../data/characterOptions';
import { checkSafeInput } from '../data/safetyRules';
import { CharacterConfig, CharacterSourceType } from '../types/comic';
import { AssetVisual } from './AssetVisual';

interface Step2CharacterSelectionProps {
  character: CharacterConfig;
  accentColor: string;
  bgColor: string;
  onChange: (next: CharacterConfig) => void;
  onPrev: () => void;
  onNext: () => void;
}

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export const Step2CharacterSelection: React.FC<Step2CharacterSelectionProps> = ({
  character,
  accentColor,
  bgColor,
  onChange,
  onPrev,
  onNext,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const isUploadedMode =
    character.sourceType === 'self_lookalike' || character.sourceType === 'my_character';

  const nameSafety = checkSafeInput(character.name);
  const customSpeciesSafety = checkSafeInput(character.customSpecies);

  const handleSelectSourceType = (sourceType: CharacterSourceType) => {
    setUploadError(null);
    onChange({
      ...character,
      sourceType,
    });
  };

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    setUploadError(null);

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setUploadError('JPG, PNG, WEBP 그림 파일만 올릴 수 있어요. 다른 사진 파일을 골라 주세요.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setUploadError('파일 크기가 너무 커요. 10MB 이하의 이미지 파일을 선택해 주세요.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange({
          ...character,
          uploadedImageDataUrl: reader.result,
          uploadedFileName: file.name,
        });
      }
    };
    reader.onerror = () => {
      setUploadError('이미지를 불러오는 중에 문제가 생겼어요. 다시 시도해 주세요.');
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  };

  const handleRemoveImage = () => {
    setUploadError(null);
    onChange({
      ...character,
      uploadedImageDataUrl: null,
      uploadedFileName: null,
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleToggleColor = (colorId: string) => {
    const exists = character.colors.includes(colorId);
    if (exists) {
      onChange({
        ...character,
        aiPickColors: false,
        colors: character.colors.filter((c) => c !== colorId),
      });
    } else if (character.colors.length < 2) {
      onChange({
        ...character,
        aiPickColors: false,
        colors: [...character.colors, colorId],
      });
    }
  };

  const handleToggleAiColor = () => {
    const nextAi = !character.aiPickColors;
    onChange({
      ...character,
      aiPickColors: nextAi,
      colors: nextAi ? [] : character.colors,
    });
  };

  // 다음 단계 진행 가능 여부 검증
  const getValidationStatus = (): { valid: boolean; reason?: string } => {
    if (!character.sourceType) {
      return { valid: false, reason: '먼저 위에서 주인공 캐릭터 종류(A, B, C)를 골라 주세요.' };
    }
    if (!nameSafety.isSafe) {
      return { valid: false, reason: nameSafety.warning };
    }
    if (isUploadedMode) {
      if (!character.uploadedImageDataUrl) {
        return { valid: false, reason: '내 캐릭터 그림 파일을 올려 주세요.' };
      }
      return { valid: true };
    }

    // C. 새로운 캐릭터 검증
    if (!character.species) {
      return { valid: false, reason: 'Q1. 어떤 캐릭터를 만들고 싶은지 골라 주세요.' };
    }
    if (character.species === '직접 입력하기') {
      if (!character.customSpecies.trim()) {
        return { valid: false, reason: 'Q1. 만들고 싶은 캐릭터 모습을 직접 적어 주세요.' };
      }
      if (!customSpeciesSafety.isSafe) {
        return { valid: false, reason: customSpeciesSafety.warning };
      }
    }
    if (!character.nameUndecided && !character.name.trim()) {
      return {
        valid: false,
        reason: 'Q2. 캐릭터 이름을 입력하거나 "아직 이름을 정하지 않았어요."를 눌러 주세요.',
      };
    }
    if (!character.vibe) {
      return { valid: false, reason: 'Q3. 어떤 느낌의 캐릭터를 만들고 싶은지 골라 주세요.' };
    }
    if (!character.aiPickColors && character.colors.length === 0) {
      return {
        valid: false,
        reason: 'Q4. 사용할 색을 고르거나 "AI가 어울리는 색을 정해 주세요."를 눌러 주세요.',
      };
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
          이전에 만든 캐릭터 그림을 사용하거나, 새로운 캐릭터를 쉽게 만들 수 있어요.
        </p>

        {/* A / B / C 3가지 선택 카드 */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {CHARACTER_SOURCE_OPTIONS.map((opt) => {
            const isSelected = character.sourceType === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectSourceType(opt.id)}
                aria-pressed={isSelected}
                className="relative flex flex-col overflow-hidden rounded-2xl border-[3px] p-4 text-left transition-colors"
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

                <AssetVisual
                  imageKey={opt.imageKey}
                  altText={opt.altText}
                  accentColor={accentColor}
                  bgColor={bgColor}
                  aspectClass="aspect-[4/3]"
                />

                <div className="mt-4">
                  <p className="text-sm font-bold" style={{ color: accentColor }}>
                    선택 {opt.badge}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-[#1E2430]">{opt.title}</h3>
                  <p className="mt-1.5 text-sm sm:text-base text-[#4A5364] leading-relaxed">
                    {opt.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* A 또는 B 선택 시: 로컬 이미지 첨부 및 선택적 이름 입력 */}
      {isUploadedMode && (
        <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7 space-y-6">
          <div>
            <h3 className="text-xl font-bold text-[#1E2430]">
              내 캐릭터 이미지 올리기
            </h3>
            <p className="mt-1 text-base text-[#4A5364]">
              JPG, PNG, WEBP 형식의 그림 파일을 선택하거나 아래 네모 칸으로 끌어다 놓아 주세요.
            </p>
          </div>

          {!character.uploadedImageDataUrl ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-colors"
              style={{
                borderColor: isDragging ? accentColor : '#C9C4B8',
                backgroundColor: isDragging ? bgColor : '#FAF8F4',
              }}
            >
              <div
                className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm"
                style={{ color: accentColor }}
              >
                <ImagePlus className="h-8 w-8" aria-hidden="true" />
              </div>
              <p className="mt-4 text-lg font-bold text-[#1E2430]">
                여기에 캐릭터 그림을 끌어다 놓으세요
              </p>
              <p className="mt-1 text-sm text-[#525B6C]">
                또는 아래 버튼을 눌러 컴퓨터·태블릿에서 파일을 고르세요.
              </p>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 py-3 text-base font-bold text-white shadow-sm hover:opacity-95"
                style={{ backgroundColor: accentColor }}
              >
                <ImagePlus className="h-5 w-5" aria-hidden="true" />
                <span>그림 파일 고르기</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row items-center gap-6 rounded-2xl border border-[#E5E1D8] bg-[#FAF8F4] p-5">
              <div className="h-52 w-52 shrink-0 overflow-hidden rounded-2xl border border-[#D9D4C8] bg-white p-2">
                <img
                  src={character.uploadedImageDataUrl}
                  alt="내가 첨부한 주인공 캐릭터 미리보기"
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex-1 space-y-4 text-center sm:text-left">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-sm font-bold" style={{ color: accentColor }}>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>캐릭터 그림이 준비되었어요!</span>
                  </p>
                  {character.uploadedFileName && (
                    <p className="mt-1 text-sm text-[#525B6C] break-all">
                      파일 이름: {character.uploadedFileName}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D9D4C8] bg-white px-4 py-2 text-sm sm:text-base font-semibold text-[#1E2430] hover:bg-[#EFECE4]"
                  >
                    <RefreshCw className="h-4 w-4" aria-hidden="true" />
                    <span>다른 그림으로 바꾸기</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E5B8B8] bg-[#FFF5F5] px-4 py-2 text-sm sm:text-base font-semibold text-[#A83232] hover:bg-[#FFE8E8]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span>그림 지우기</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            onChange={(e) => handleFile(e.target.files?.[0])}
            className="sr-only"
            aria-label="캐릭터 이미지 파일 선택"
          />

          {uploadError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-[#E5B8B8] bg-[#FFF5F5] p-4 text-sm sm:text-base font-medium text-[#A83232]"
            >
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{uploadError}</span>
            </div>
          )}

          {/* 캐릭터 이름 입력 (선택 사항) */}
          <div className="pt-2">
            <label
              htmlFor="uploaded-char-name"
              className="block text-base sm:text-lg font-bold text-[#1E2430]"
            >
              캐릭터 이름 (선택 사항)
            </label>
            <p className="mt-1 text-sm text-[#525B6C]">
              이름을 쓰지 않아도 괜찮아요. 이름을 쓰면 만화 이야기 속에 이름이 들어가요.
            </p>
            <input
              id="uploaded-char-name"
              type="text"
              value={character.name}
              onChange={(e) => onChange({ ...character, name: e.target.value })}
              placeholder="예: 하람이, 별이 (비워 두어도 괜찮아요)"
              maxLength={30}
              className="mt-2.5 w-full max-w-md rounded-xl border border-[#CFCAC0] bg-white px-4 py-3 text-base text-[#1E2430] placeholder:text-[#8A92A0]"
            />
            {!nameSafety.isSafe && (
              <p role="alert" className="mt-2 text-sm font-semibold text-[#A83232]">
                {nameSafety.warning}
              </p>
            )}
          </div>

          <div className="flex items-start gap-2.5 rounded-xl bg-[#F4F2EC] p-4 text-sm text-[#4A5364]">
            <ShieldCheck className="h-5 w-5 shrink-0 mt-0.5 text-[#389B78]" aria-hidden="true" />
            <span>
              올린 그림은 지금 보고 있는 화면 안에서만 미리보기로 사용되며, 외부 서버로 저장되거나 전송되지 않아요.
            </span>
          </div>
        </div>
      )}

      {/* C 선택 시: 새로운 캐릭터 설정 Q1 ~ Q4 */}
      {character.sourceType === 'new_character' && (
        <div className="space-y-6">
          {/* Q1. 어떤 캐릭터를 만들고 싶나요? */}
          <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7">
            <h3 className="text-xl font-bold text-[#1E2430]">
              Q1. 어떤 캐릭터를 만들고 싶나요?
            </h3>
            <p className="mt-1 text-sm sm:text-base text-[#525B6C]">1가지를 골라 주세요.</p>

            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3.5">
              {CHARACTER_SPECIES_OPTIONS.map((sp) => {
                const isSelected = character.species === sp.id;
                return (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => onChange({ ...character, species: sp.id })}
                    aria-pressed={isSelected}
                    className="relative flex flex-col items-start rounded-2xl border-2 p-4 text-left transition-colors"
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
                    <span className="text-3xl" aria-hidden="true">
                      {sp.emoji}
                    </span>
                    <span className="mt-2.5 text-base sm:text-lg font-bold text-[#1E2430]">
                      {sp.label}
                    </span>
                    <span className="mt-1 text-xs sm:text-sm text-[#525B6C]">
                      {sp.description}
                    </span>
                  </button>
                );
              })}
            </div>

            {character.species === '직접 입력하기' && (
              <div className="mt-4">
                <label
                  htmlFor="custom-species-input"
                  className="block text-sm font-bold text-[#1E2430]"
                >
                  만들고 싶은 캐릭터 모습을 적어 주세요
                </label>
                <input
                  id="custom-species-input"
                  type="text"
                  value={character.customSpecies}
                  onChange={(e) => onChange({ ...character, customSpecies: e.target.value })}
                  placeholder="예: 모자를 쓴 아기 펭귄, 구름 요정"
                  maxLength={40}
                  className="mt-2 w-full max-w-md rounded-xl border border-[#CFCAC0] bg-white px-4 py-3 text-base text-[#1E2430]"
                />
                {!customSpeciesSafety.isSafe && (
                  <p role="alert" className="mt-2 text-sm font-semibold text-[#A83232]">
                    {customSpeciesSafety.warning}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Q2. 캐릭터의 이름은 무엇인가요? */}
          <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7">
            <h3 className="text-xl font-bold text-[#1E2430]">
              Q2. 캐릭터의 이름은 무엇인가요?
            </h3>
            <p className="mt-1 text-sm sm:text-base text-[#525B6C]">
              직접 이름을 지어 주거나, 아직 정하지 않았을 때는 아래 버튼을 눌러 주세요.
            </p>

            <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <input
                type="text"
                aria-label="새 캐릭터 이름 직접 입력"
                disabled={character.nameUndecided}
                value={character.nameUndecided ? '' : character.name}
                onChange={(e) =>
                  onChange({ ...character, nameUndecided: false, name: e.target.value })
                }
                placeholder="예: 두리, 코코, 민수"
                maxLength={30}
                className="flex-1 max-w-md rounded-xl border border-[#CFCAC0] bg-white px-4 py-3 text-base text-[#1E2430] disabled:bg-[#F4F2EC] disabled:text-[#8A92A0]"
              />

              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...character,
                    nameUndecided: !character.nameUndecided,
                  })
                }
                aria-pressed={character.nameUndecided}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 px-5 py-3 text-base font-bold transition-colors whitespace-nowrap"
                style={{
                  borderColor: character.nameUndecided ? accentColor : '#D9D4C8',
                  backgroundColor: character.nameUndecided ? bgColor : '#FFFFFF',
                  color: character.nameUndecided ? accentColor : '#333B4A',
                }}
              >
                {character.nameUndecided && <Check className="h-5 w-5" aria-hidden="true" />}
                <span>아직 이름을 정하지 않았어요.</span>
              </button>
            </div>
            {!nameSafety.isSafe && (
              <p role="alert" className="mt-2 text-sm font-semibold text-[#A83232]">
                {nameSafety.warning}
              </p>
            )}
          </div>

          {/* Q3. 어떤 느낌의 캐릭터를 만들고 싶나요? */}
          <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7">
            <h3 className="text-xl font-bold text-[#1E2430]">
              Q3. 어떤 느낌의 캐릭터를 만들고 싶나요?
            </h3>
            <p className="mt-1 text-sm sm:text-base text-[#525B6C]">1가지를 골라 주세요.</p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {CHARACTER_VIBE_OPTIONS.map((vb) => {
                const isSelected = character.vibe === vb.id;
                return (
                  <button
                    key={vb.id}
                    type="button"
                    onClick={() => onChange({ ...character, vibe: vb.id })}
                    aria-pressed={isSelected}
                    className="relative flex flex-col items-start rounded-2xl border-2 p-4 text-left transition-colors"
                    style={{
                      borderColor: isSelected ? accentColor : '#E5E1D8',
                      backgroundColor: isSelected ? bgColor : '#FFFFFF',
                    }}
                  >
                    {isSelected && (
                      <span
                        className="absolute right-3 top-3 inline-flex h-6 w-6 items-center justify-center rounded-full text-white"
                        style={{ backgroundColor: accentColor }}
                      >
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </span>
                    )}
                    <span className="text-base sm:text-lg font-bold text-[#1E2430]">
                      {vb.label}
                    </span>
                    <span className="mt-1 text-sm text-[#525B6C]">{vb.description}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Q4. 어떤 색을 사용하고 싶나요? (최대 2개) */}
          <div className="rounded-2xl border border-[#E5E1D8] bg-white p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-xl font-bold text-[#1E2430]">
                  Q4. 어떤 색을 사용하고 싶나요?
                </h3>
                <p className="mt-1 text-sm sm:text-base text-[#525B6C]">
                  대표색은 최대 2개까지 고를 수 있어요.
                </p>
              </div>
              <span
                className="text-sm font-bold tabular-nums"
                style={{ color: accentColor }}
              >
                {character.aiPickColors
                  ? 'AI 추천 색 선택됨'
                  : `선택한 색: ${character.colors.length} / 2개`}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3">
              {CHARACTER_COLOR_OPTIONS.map((col) => {
                const isSelected = character.colors.includes(col.id);
                const isDisabled = !isSelected && character.colors.length >= 2 && !character.aiPickColors;

                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => handleToggleColor(col.id)}
                    aria-pressed={isSelected}
                    disabled={isDisabled}
                    className={`relative flex min-h-[56px] items-center gap-3 rounded-2xl border-2 px-3.5 py-3 text-left transition-colors ${
                      isDisabled ? 'opacity-45 cursor-not-allowed' : ''
                    }`}
                    style={{
                      borderColor: isSelected ? accentColor : '#E5E1D8',
                      backgroundColor: isSelected ? bgColor : '#FFFFFF',
                    }}
                  >
                    <span
                      className="h-7 w-7 shrink-0 rounded-full border"
                      style={{ backgroundColor: col.hex, borderColor: col.borderHex }}
                      aria-hidden="true"
                    />
                    <span className="text-sm sm:text-base font-bold text-[#1E2430]">
                      {col.label}
                    </span>
                    {isSelected && (
                      <Check
                        className="ml-auto h-4 w-4 shrink-0"
                        style={{ color: accentColor }}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleToggleAiColor}
              aria-pressed={character.aiPickColors}
              className="mt-4 flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 rounded-2xl border-2 px-5 py-3 text-base font-bold transition-colors"
              style={{
                borderColor: character.aiPickColors ? accentColor : '#D9D4C8',
                backgroundColor: character.aiPickColors ? bgColor : '#FAF8F4',
                color: character.aiPickColors ? accentColor : '#1E2430',
              }}
            >
              {character.aiPickColors && <Check className="h-5 w-5" aria-hidden="true" />}
              <span>AI가 어울리는 색을 정해 주세요.</span>
            </button>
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
