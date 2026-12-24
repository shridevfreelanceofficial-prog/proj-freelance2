'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { SocialPlatformLogo, SOCIAL_PLATFORM_LABELS } from './BrandLogos';

export type SocialPlatform = 'instagram' | 'facebook' | 'youtube';

const PLATFORMS: SocialPlatform[] = ['instagram', 'facebook', 'youtube'];

export function SocialPlatformSelect({
  value,
  onChange,
}: {
  value: SocialPlatform;
  onChange: (platform: SocialPlatform) => void;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative w-44 shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-2 px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-800 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
      >
        <span className="flex items-center gap-2.5">
          <SocialPlatformLogo platform={value} className="w-5 h-5 shrink-0" />
          <span>{SOCIAL_PLATFORM_LABELS[value]}</span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="absolute z-30 mt-1.5 w-full bg-white border border-slate-200 rounded-xl shadow-lg py-1 animate-scale-in">
          {PLATFORMS.map((platform) => (
            <button
              key={platform}
              type="button"
              onClick={() => {
                onChange(platform);
                setOpen(false);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm text-left transition-colors ${
                value === platform
                  ? 'bg-blue-50 text-blue-700 font-medium'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <SocialPlatformLogo platform={platform} className="w-5 h-5 shrink-0" />
              <span>{SOCIAL_PLATFORM_LABELS[platform]}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
