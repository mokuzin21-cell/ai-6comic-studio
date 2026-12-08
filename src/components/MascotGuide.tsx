import React, { useState } from 'react';
import { getImageAsset } from '../data/assets';

interface MascotGuideProps {
  message: string;
  subMessage?: string;
  accentColor: string;
  bgColor: string;
}

export const MascotGuide: React.FC<MascotGuideProps> = ({
  message,
  subMessage,
  accentColor,
  bgColor,
}) => {
  const mascot = getImageAsset('mascot_spitz');
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <aside
      aria-label="학습 안내 도우미"
      className="flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl border p-4 sm:px-5 sm:py-4 transition-colors"
      style={{
        backgroundColor: bgColor,
        borderColor: `${accentColor}40`,
      }}
    >
      <div
        className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-2xl bg-white shadow-sm"
        style={{ border: `2px solid ${accentColor}55` }}
      >
        {mascot.src && !imgFailed ? (
          <img
            src={mascot.src}
            alt={mascot.altText}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-3xl" aria-hidden="true">
            🐶
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold tracking-wide mb-1" style={{ color: accentColor }}>
          만화 친구 도우미
        </p>
        <p className="text-base sm:text-lg font-semibold text-[#1E2430] leading-snug">
          {message}
        </p>
        {subMessage && (
          <p className="mt-1 text-sm text-[#4A5364] leading-relaxed">
            {subMessage}
          </p>
        )}
      </div>
    </aside>
  );
};
