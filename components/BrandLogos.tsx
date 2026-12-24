import React from 'react';

export function GoogleLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export function InstagramLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <radialGradient id="ig-grad-official" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="5.5" fill="url(#ig-grad-official)" />
      <rect
        x="4.25"
        y="4.25"
        width="15.5"
        height="15.5"
        rx="4.2"
        fill="none"
        stroke="#fff"
        strokeWidth="1.75"
      />
      <circle cx="12" cy="12" r="3.6" fill="none" stroke="#fff" strokeWidth="1.75" />
      <circle cx="16.6" cy="7.4" r="1.05" fill="#fff" />
    </svg>
  );
}

export function FacebookLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path
        fill="#fff"
        d="M15.12 13.5l.53-3.46h-3.32V7.79c0-.95.46-1.87 1.95-1.87h1.51V2.97s-1.37-.23-2.68-.23c-2.74 0-4.53 1.66-4.53 4.67v2.63H5.53v3.46h3.05V22h3.75v-8.5h2.79Z"
      />
    </svg>
  );
}

export function YouTubeLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#FF0000"
        d="M23.498 6.186a2.99 2.99 0 0 0-2.106-2.117C19.535 3.57 12 3.57 12 3.57s-7.535 0-9.392.499A2.99 2.99 0 0 0 .502 6.186C0 8.055 0 12 0 12s0 3.945.502 5.814a2.99 2.99 0 0 0 2.106 2.117C4.465 20.43 12 20.43 12 20.43s7.535 0 9.392-.499a2.99 2.99 0 0 0 2.106-2.117C24 15.945 24 12 24 12s0-3.945-.502-5.814Z"
      />
      <path fill="#fff" d="M9.6 15.6V8.4L15.84 12 9.6 15.6Z" />
    </svg>
  );
}

export function SocialPlatformLogo({
  platform,
  className = 'w-5 h-5',
}: {
  platform: 'instagram' | 'facebook' | 'youtube';
  className?: string;
}) {
  switch (platform) {
    case 'instagram':
      return <InstagramLogo className={className} />;
    case 'facebook':
      return <FacebookLogo className={className} />;
    case 'youtube':
      return <YouTubeLogo className={className} />;
  }
}

export const SOCIAL_PLATFORM_LABELS: Record<'instagram' | 'facebook' | 'youtube', string> = {
  instagram: 'Instagram',
  facebook: 'Facebook',
  youtube: 'YouTube',
};
