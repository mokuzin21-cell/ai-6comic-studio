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
  altText?: string;
  accentColor?: string;
  bgColor?: string;
  className?: string;
  aspectClass?: string;
}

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
