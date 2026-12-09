import { AssetCatalogEntry } from '../types/comic';
import { getImageAsset } from './assets';
import { CHARACTER_SOURCE_OPTIONS } from './characterOptions';
import {
  ART_STYLE_OPTIONS,
  COMIC_LAYOUT_OPTIONS,
  COMIC_TEXT_MODE_OPTIONS,
} from './designOptions';
import { TOPIC_QUESTION_REGISTRY } from './questions';
import { MAIN_THEMES, STORY_TOPICS, SUB_THEMES, getMainThemeById } from './themes';

/**
 * 전체 이미지 에셋 관리 카탈로그
 * - 실제 이미지 파일 등록 여부(assetStatus: 'registered' | 'unregistered')를 추적합니다.
 * - 추후 실제 이미지 파일을 일괄 교체할 때 이 목록을 기준으로 확인·갱신할 수 있습니다.
 */
export function buildAssetCatalog(): AssetCatalogEntry[] {
  const entries: AssetCatalogEntry[] = [];

  // 1. 마스코트
  const mascot = getImageAsset('mascot_spitz');
  entries.push({
    assetId: 'mascot_spitz',
    category: 'mascot',
    themeId: 'common',
    materialId: null,
    questionId: null,
    optionId: null,
    imagePath: mascot.src ?? null,
    altText: mascot.altText,
    imageStyle: mascot.styleTag ?? '부드러운 3D 애니메이션',
    imageDescription: '하늘색 헤드폰을 착용한 친근한 하얀 스피츠 강아지 안내 마스코트',
    assetStatus: mascot.src ? 'registered' : 'unregistered',
  });

  // 2. 대주제 (4개)
  for (const theme of MAIN_THEMES) {
    const asset = getImageAsset(theme.imageKey);
    entries.push({
      assetId: `theme_${theme.id}`,
      category: 'mainTheme',
      themeId: theme.id,
      materialId: null,
      questionId: null,
      optionId: null,
      imagePath: asset.src ?? null,
      altText: asset.altText,
      imageStyle: theme.imageStyle,
      imageDescription: theme.imageExpression,
      assetStatus: asset.src ? 'registered' : 'unregistered',
    });
  }

  // 3. 소주제 (9개)
  for (const sub of SUB_THEMES) {
    const theme = getMainThemeById(sub.mainThemeId);
    const asset = getImageAsset(sub.imageKey);
    entries.push({
      assetId: `sub_${sub.id}`,
      category: 'subTheme',
      themeId: sub.mainThemeId,
      materialId: null,
      questionId: null,
      optionId: null,
      imagePath: asset.src ?? null,
      altText: asset.altText,
      imageStyle: theme?.imageStyle ?? '교육 일러스트',
      imageDescription: sub.description,
      assetStatus: asset.src ? 'registered' : 'unregistered',
    });
  }

  // 4. 이야기 소재 (11개)
  for (const topic of STORY_TOPICS) {
    const theme = getMainThemeById(topic.mainThemeId);
    const asset = getImageAsset(topic.imageKey);
    entries.push({
      assetId: `topic_${topic.id}`,
      category: 'topic',
      themeId: topic.mainThemeId,
      materialId: topic.id,
      questionId: null,
      optionId: null,
      imagePath: asset.src ?? null,
      altText: asset.altText,
      imageStyle: theme?.imageStyle ?? '교육 일러스트',
      imageDescription: topic.description,
      assetStatus: asset.src ? 'registered' : 'unregistered',
    });

    // 5. 각 소재별 질문 선택지
    const questions = TOPIC_QUESTION_REGISTRY[topic.id] ?? [];
    for (const q of questions) {
      for (const opt of q.options) {
        const optAsset = getImageAsset(opt.imageKey);
        entries.push({
          assetId: `opt_${topic.id}_${opt.optionId}`,
          category: optAsset.category === 'emotion' ? 'emotion' : 'questionOption',
          themeId: topic.mainThemeId,
          materialId: topic.id,
          questionId: q.questionId,
          optionId: opt.optionId,
          imagePath: optAsset.src ?? null,
          altText: opt.altText,
          imageStyle: theme?.imageStyle ?? '교육 일러스트',
          imageDescription: opt.label,
          assetStatus: optAsset.src ? 'registered' : 'unregistered',
        });
      }
    }
  }

  // 6. 캐릭터 선택지 (STEP 2 공통 2열 시트 적용)
  const charSourceSheet = getImageAsset('character_source_sheet');
  for (const ch of CHARACTER_SOURCE_OPTIONS) {
    entries.push({
      assetId: `char_${ch.id}`,
      category: 'character',
      themeId: 'common',
      materialId: null,
      questionId: 'step2_source',
      optionId: ch.id,
      imagePath: charSourceSheet.src ?? `inline-svg://character/${ch.id}`,
      altText: ch.altText,
      imageStyle: '캐릭터 안내 일러스트',
      imageDescription: ch.description,
      assetStatus: 'registered',
    });
  }

  // 7. 그림 스타일 비교 (공통 그림 스타일 시트 적용)
  const comicStyleSheet = getImageAsset('comic_style_sheet');
  for (const st of ART_STYLE_OPTIONS) {
    entries.push({
      assetId: `art_style_${st.id}`,
      category: 'artStyle',
      themeId: 'common',
      materialId: null,
      questionId: 'step5_q1',
      optionId: st.id,
      imagePath: comicStyleSheet.src ?? `inline-svg://style/${st.id}`,
      altText: `${st.label} 스타일 비교 일러스트`,
      imageStyle: st.label,
      imageDescription: st.shortDesc,
      assetStatus: 'registered',
    });
  }

  // 8. 만화 배치 & 글자 표현 예시 (인라인 프레임/미리보기 내장 등록)
  for (const lay of COMIC_LAYOUT_OPTIONS) {
    entries.push({
      assetId: `layout_${lay.id}`,
      category: 'layoutExample',
      themeId: 'common',
      materialId: null,
      questionId: 'step5_q2',
      optionId: lay.id,
      imagePath: `inline-svg://layout/${lay.id}`,
      altText: `${lay.label} 프레임 배치 예시`,
      imageStyle: '만화 프레임 다이어그램',
      imageDescription: `${lay.gridDesc} · ${lay.orderDesc}`,
      assetStatus: 'registered',
    });
  }

  for (const tm of COMIC_TEXT_MODE_OPTIONS) {
    entries.push({
      assetId: `text_mode_${tm.id}`,
      category: 'textModeExample',
      themeId: 'common',
      materialId: null,
      questionId: 'step5_q3',
      optionId: tm.id,
      imagePath: `inline-svg://text-mode/${tm.id}`,
      altText: `${tm.label} 예시`,
      imageStyle: '글자 표현 미리보기',
      imageDescription: tm.description,
      assetStatus: 'registered',
    });
  }

  return entries;
}

export const ASSET_CATALOG: AssetCatalogEntry[] = buildAssetCatalog();

export function getAssetRegistrationSummary() {
  const total = ASSET_CATALOG.length;
  const registered = ASSET_CATALOG.filter((e) => e.assetStatus === 'registered').length;
  const unregistered = total - registered;
  return { total, registered, unregistered };
}
