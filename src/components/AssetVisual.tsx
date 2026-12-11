import React, { useState } from 'react';
import {
  Award,
  Backpack,
  Briefcase,
  CheckCircle2,
  CheckSquare,
  Clock,
  Cloud,
  Droplets,
  Flame,
  Handshake,
  Heart,
  Home,
  Image as ImageIcon,
  LifeBuoy,
  MessageCircle,
  MessageSquareHeart,
  Palette,
  Pencil,
  School,
  Shield,
  ShieldAlert,
  Smartphone,
  Smile,
  Sparkles,
  Star,
  ThumbsUp,
  Trees,
  UserCheck,
  Users,
  Wand2,
} from 'lucide-react';
import { getImageAsset } from '../data/assets';
import {
  ClayJobIllustrationSvg,
  hasClayJobIllustration,
} from './ClayJobIllustrations';
import {
  DreamJob3DIllustrationSvg,
  hasDreamJob3DIllustration,
} from './DreamJob3DIllustrations';
import {
  StepSceneIllustrationSvg,
  hasSceneIllustrationSvg,
} from './StepSceneIllustrations';

interface AssetVisualProps {
  imageKey: string;
  optionId?: string;
  altText?: string;
  accentColor?: string;
  bgColor?: string;
  className?: string;
  aspectClass?: string;
}

interface SheetCellSpec {
  sheetAssetKey:
    | 'dream_job_sheet_a'
    | 'dream_job_sheet_b'
    | 'dream_job_q2_sheet'
    | 'dream_job_q3_sheet'
    | 'dream_job_q4_sheet'
    | 'dream_job_q5_sheet'
    | 'dream_job_q6_sheet';
  position: string;
  backgroundSize?: string;
  preserveSquare?: boolean;
}

const DREAM_JOB_SHEET_BY_OPTION_ID: Record<string, SheetCellSpec> = {
  // Q1 시트 A: 제품 스케치·색상 견본으로 시작
  t01_q1_designer: { sheetAssetKey: 'dream_job_sheet_a', position: '0.6% 0.8%' },
  t01_q1_gamedev: { sheetAssetKey: 'dream_job_sheet_a', position: '50% 0.8%' },
  t01_q1_creator: { sheetAssetKey: 'dream_job_sheet_a', position: '99.4% 0.8%' },
  t01_q1_singer: { sheetAssetKey: 'dream_job_sheet_a', position: '0.6% 99.2%' },
  t01_q1_athlete: { sheetAssetKey: 'dream_job_sheet_a', position: '50% 99.2%' },
  t01_q1_animal: { sheetAssetKey: 'dream_job_sheet_a', position: '99.4% 99.2%' },
  // Q1 시트 B: 꽃다발 작업으로 시작
  t01_q1_florist: { sheetAssetKey: 'dream_job_sheet_b', position: '0.6% 0.8%' },
  t01_q1_photographer: { sheetAssetKey: 'dream_job_sheet_b', position: '50% 0.8%' },
  t01_q1_mechanic: { sheetAssetKey: 'dream_job_sheet_b', position: '99.4% 0.8%' },
  t01_q1_office: { sheetAssetKey: 'dream_job_sheet_b', position: '0.6% 99.2%' },
  t01_q1_store: { sheetAssetKey: 'dream_job_sheet_b', position: '50% 99.2%' },
  t01_q1_librarian: { sheetAssetKey: 'dream_job_sheet_b', position: '99.4% 99.2%' },
  // Q2 시트: 이 직업을 어떻게 알게 됐나요?
  t01_q2_video: { sheetAssetKey: 'dream_job_q2_sheet', position: '0.6% 0.8%' },
  t01_q2_book: { sheetAssetKey: 'dream_job_q2_sheet', position: '50% 0.8%' },
  t01_q2_heard: { sheetAssetKey: 'dream_job_q2_sheet', position: '99.4% 0.8%' },
  t01_q2_seen: { sheetAssetKey: 'dream_job_q2_sheet', position: '0.6% 99.2%' },
  t01_q2_tried: { sheetAssetKey: 'dream_job_q2_sheet', position: '50% 99.2%' },
  t01_q2_unknown: { sheetAssetKey: 'dream_job_q2_sheet', position: '99.4% 99.2%' },
  // Q3 시트: 이 일을 하고 싶은 이유는 무엇인가요?
  t01_q3_fun: { sheetAssetKey: 'dream_job_q3_sheet', position: '0.6% 0.8%' },
  t01_q3_good: { sheetAssetKey: 'dream_job_q3_sheet', position: '50% 0.8%' },
  t01_q3_cool: { sheetAssetKey: 'dream_job_q3_sheet', position: '99.4% 0.8%' },
  t01_q3_help: { sheetAssetKey: 'dream_job_q3_sheet', position: '0.6% 99.2%' },
  t01_q3_money: { sheetAssetKey: 'dream_job_q3_sheet', position: '50% 99.2%' },
  t01_q3_unsure: { sheetAssetKey: 'dream_job_q3_sheet', position: '99.4% 99.2%' },
  // Q4 시트: 어려울 때, 어떻게 다시 해 볼까요? (1:1 정사각 칸)
  t01_q4_ask: { sheetAssetKey: 'dream_job_q4_sheet', position: '0.6% 0.8%', preserveSquare: true },
  t01_q4_practice: { sheetAssetKey: 'dream_job_q4_sheet', position: '50% 0.8%', preserveSquare: true },
  t01_q4_retry_way: { sheetAssetKey: 'dream_job_q4_sheet', position: '99.4% 0.8%', preserveSquare: true },
  t01_q4_together: { sheetAssetKey: 'dream_job_q4_sheet', position: '0.6% 99.2%', preserveSquare: true },
  t01_q4_rest: { sheetAssetKey: 'dream_job_q4_sheet', position: '50% 99.2%', preserveSquare: true },
  // Q5 시트: 다시 해 볼 때, 누가 응원해 주면 좋을까요? (2x2 정밀 크롭, 4:3 칸)
  t01_q5_family: { sheetAssetKey: 'dream_job_q5_sheet', position: '0.2% 0.2%', backgroundSize: '203% 203%' },
  t01_q5_friend: { sheetAssetKey: 'dream_job_q5_sheet', position: '99.8% 0.2%', backgroundSize: '203% 203%' },
  t01_q5_teacher: { sheetAssetKey: 'dream_job_q5_sheet', position: '0.2% 99.8%', backgroundSize: '203% 203%' },
  t01_q5_myself: { sheetAssetKey: 'dream_job_q5_sheet', position: '99.8% 99.8%', backgroundSize: '203% 203%' },
  // Q6 시트: 미래의 나는 지금의 나에게 어떤 말을 해 줄까요? (3x2 정밀 크롭, 4:3 칸)
  t01_q6_line_best: { sheetAssetKey: 'dream_job_q6_sheet', position: '0.6% 0.8%' },
  t01_q6_line_start: { sheetAssetKey: 'dream_job_q6_sheet', position: '50% 0.8%' },
  t01_q6_line_proud: { sheetAssetKey: 'dream_job_q6_sheet', position: '99.4% 0.8%' },
  t01_q6_line_dream: { sheetAssetKey: 'dream_job_q6_sheet', position: '0.6% 99.2%' },
  t01_q6_line_nevergiveup: { sheetAssetKey: 'dream_job_q6_sheet', position: '50% 99.2%' },
  t01_q6_line_custom: { sheetAssetKey: 'dream_job_q6_sheet', position: '99.4% 99.2%' },
};

const DREAM_JOB_SHEET_BY_IMAGE_KEY: Record<string, SheetCellSpec> = {
  job_3d_designer: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q1_designer,
  job_3d_gamedev: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q1_gamedev,
  job_3d_creator: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q1_creator,
  job_3d_singer: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q1_singer,
  job_3d_athlete: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q1_athlete,
  job_3d_animal: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q1_animal,
  job_3d_florist: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q1_florist,
  job_3d_photographer: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q1_photographer,
  job_3d_mechanic: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q1_mechanic,
  job_3d_office: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q1_office,
  job_3d_store: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q1_store,
  job_3d_librarian: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q1_librarian,
  t01_scene_video: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q2_video,
  t01_scene_book: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q2_book,
  t01_scene_heard: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q2_heard,
  t01_scene_seen: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q2_seen,
  t01_scene_tried: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q2_tried,
  t01_scene_q2_unknown: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q2_unknown,
  t01_scene_fun: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q3_fun,
  t01_scene_good: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q3_good,
  t01_scene_cool: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q3_cool,
  t01_scene_help: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q3_help,
  t01_scene_money: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q3_money,
  t01_scene_q3_unsure: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q3_unsure,
  t01_scene_q4_ask: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q4_ask,
  t01_scene_q4_practice: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q4_practice,
  t01_scene_q4_retry_way: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q4_retry_way,
  t01_scene_q4_together: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q4_together,
  t01_scene_q4_rest: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q4_rest,
  t01_scene_q5_family: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q5_family,
  t01_scene_q5_friend: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q5_friend,
  t01_scene_q5_teacher: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q5_teacher,
  t01_scene_q5_myself: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q5_myself,
  t01_scene_q6_best: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q6_line_best,
  t01_scene_q6_start: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q6_line_start,
  t01_scene_q6_proud: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q6_line_proud,
  t01_scene_q6_dream: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q6_line_dream,
  t01_scene_q6_nevergiveup: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q6_line_nevergiveup,
  t01_scene_q6_custom: DREAM_JOB_SHEET_BY_OPTION_ID.t01_q6_line_custom,
};

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  briefcase: Briefcase,
  palette: Palette,
  clock: Clock,
  'message-heart': MessageSquareHeart,
  sparkles: Sparkles,
  'check-square': CheckSquare,
  handshake: Handshake,
  heart: Heart,
  shield: Shield,
  star: Star,
  smartphone: Smartphone,
  'message-circle': MessageCircle,
  'thumbs-up': ThumbsUp,
  droplets: Droplets,
  backpack: Backpack,
  users: Users,
  'shield-alert': ShieldAlert,
  'user-check': UserCheck,
  wand: Wand2,
  smile: Smile,
  cloud: Cloud,
  flame: Flame,
  award: Award,
  home: Home,
  school: School,
  trees: Trees,
  'check-circle': CheckCircle2,
  'life-buoy': LifeBuoy,
  pencil: Pencil,
  image: ImageIcon,
};

export const AssetVisual: React.FC<AssetVisualProps> = ({
  imageKey,
  optionId,
  altText,
  accentColor,
  bgColor,
  className = '',
  aspectClass = 'aspect-[4/3]',
}) => {
  const asset = getImageAsset(imageKey);
  const [imgFailed, setImgFailed] = useState(false);

  const resolvedBg = bgColor || asset.placeholderBg || '#F4F2EC';
  const resolvedAccent = accentColor || asset.placeholderAccent || '#4A5E8A';
  const IconComp = ICON_MAP[asset.iconName || 'image'] || ImageIcon;
  const resolvedAlt = altText || asset.altText || asset.title;

  const sheetCell =
    (optionId ? DREAM_JOB_SHEET_BY_OPTION_ID[optionId] : undefined) ??
    DREAM_JOB_SHEET_BY_IMAGE_KEY[imageKey];
  const sheetAsset = sheetCell ? getImageAsset(sheetCell.sheetAssetKey) : null;

  if (sheetCell && sheetAsset?.src && !imgFailed) {
    if (sheetCell.preserveSquare) {
      return (
        <div
          className={`relative flex w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F4F2EC] ${aspectClass} ${className}`}
        >
          <div
            role="img"
            aria-label={resolvedAlt}
            className="aspect-square h-full max-w-full overflow-hidden rounded-xl"
            style={{
              backgroundImage: `url("${sheetAsset.src}")`,
              backgroundSize: sheetCell.backgroundSize ?? '306% 204%',
              backgroundPosition: sheetCell.position,
              backgroundRepeat: 'no-repeat',
            }}
          />
          <img
            src={sheetAsset.src}
            alt=""
            aria-hidden="true"
            className="hidden"
            onError={() => setImgFailed(true)}
          />
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={resolvedAlt}
        className={`relative w-full overflow-hidden rounded-2xl bg-[#F4F2EC] ${aspectClass} ${className}`}
        style={{
          backgroundImage: `url("${sheetAsset.src}")`,
          backgroundSize: sheetCell.backgroundSize ?? '306% 204%',
          backgroundPosition: sheetCell.position,
          backgroundRepeat: 'no-repeat',
        }}
      >
        <img
          src={sheetAsset.src}
          alt=""
          aria-hidden="true"
          className="hidden"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  if (asset.src && !imgFailed) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl bg-[#F4F2EC] ${aspectClass} ${className}`}
      >
        <img
          src={asset.src}
          alt={resolvedAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (hasDreamJob3DIllustration(imageKey)) {
    return (
      <div className={className}>
        <DreamJob3DIllustrationSvg imageKey={imageKey} altText={resolvedAlt} />
      </div>
    );
  }

  if (hasClayJobIllustration(imageKey)) {
    return (
      <div className={className}>
        <ClayJobIllustrationSvg imageKey={imageKey} altText={resolvedAlt} />
      </div>
    );
  }

  if (hasSceneIllustrationSvg(imageKey)) {
    return (
      <div className={className}>
        <StepSceneIllustrationSvg imageKey={imageKey} altText={resolvedAlt} />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={resolvedAlt}
      className={`relative flex flex-col items-center justify-center overflow-hidden rounded-2xl p-4 text-center ${aspectClass} ${className}`}
      style={{
        backgroundColor: resolvedBg,
        border: `1px solid ${resolvedAccent}26`,
      }}
    >
      <div
        className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/90 shadow-sm"
        style={{ color: resolvedAccent }}
      >
        <IconComp className="h-8 w-8" />
      </div>
      {asset.styleTag && (
        <span
          className="mt-3 text-xs font-medium opacity-85"
          style={{ color: resolvedAccent }}
        >
          {asset.styleTag}
        </span>
      )}
    </div>
  );
};
