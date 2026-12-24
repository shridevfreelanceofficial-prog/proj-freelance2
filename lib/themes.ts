export interface ThemeConfig {
  id: string;
  name: string;
  swatch: string;
  pageBg: string;
  cardBg: string;
  cardBorder: string;
  textPrimary: string;
  textSecondary: string;
  accentBg: string;
  accentHover: string;
  accentText: string;
  pillBg: string;
  pillText: string;
}

export const THEMES: Record<string, ThemeConfig> = {
  ocean: {
    id: 'ocean',
    name: 'Ocean Blue',
    swatch: '#2563eb',
    pageBg: 'bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100',
    cardBg: 'bg-white/95 backdrop-blur-md',
    cardBorder: 'border-blue-100',
    textPrimary: 'text-slate-900',
    textSecondary: 'text-slate-600',
    accentBg: 'bg-blue-600',
    accentHover: 'hover:bg-blue-700',
    accentText: 'text-white',
    pillBg: 'bg-blue-50',
    pillText: 'text-blue-700',
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald',
    swatch: '#059669',
    pageBg: 'bg-gradient-to-br from-emerald-50 via-teal-50 to-green-100',
    cardBg: 'bg-white/95 backdrop-blur-md',
    cardBorder: 'border-emerald-100',
    textPrimary: 'text-slate-900',
    textSecondary: 'text-slate-600',
    accentBg: 'bg-emerald-600',
    accentHover: 'hover:bg-emerald-700',
    accentText: 'text-white',
    pillBg: 'bg-emerald-50',
    pillText: 'text-emerald-700',
  },
  sunset: {
    id: 'sunset',
    name: 'Sunset Coral',
    swatch: '#e11d48',
    pageBg: 'bg-gradient-to-br from-rose-50 via-orange-50 to-amber-100',
    cardBg: 'bg-white/95 backdrop-blur-md',
    cardBorder: 'border-rose-100',
    textPrimary: 'text-slate-900',
    textSecondary: 'text-slate-600',
    accentBg: 'bg-rose-600',
    accentHover: 'hover:bg-rose-700',
    accentText: 'text-white',
    pillBg: 'bg-rose-50',
    pillText: 'text-rose-700',
  },
  royal: {
    id: 'royal',
    name: 'Royal Purple',
    swatch: '#7c3aed',
    pageBg: 'bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-100',
    cardBg: 'bg-white/95 backdrop-blur-md',
    cardBorder: 'border-violet-100',
    textPrimary: 'text-slate-900',
    textSecondary: 'text-slate-600',
    accentBg: 'bg-violet-600',
    accentHover: 'hover:bg-violet-700',
    accentText: 'text-white',
    pillBg: 'bg-violet-50',
    pillText: 'text-violet-700',
  },
  midnight: {
    id: 'midnight',
    name: 'Midnight Dark',
    swatch: '#0f172a',
    pageBg: 'bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950',
    cardBg: 'bg-slate-900/90 backdrop-blur-md',
    cardBorder: 'border-slate-800',
    textPrimary: 'text-white',
    textSecondary: 'text-slate-300',
    accentBg: 'bg-indigo-500',
    accentHover: 'hover:bg-indigo-600',
    accentText: 'text-white',
    pillBg: 'bg-slate-800',
    pillText: 'text-indigo-300',
  },
};

export function getTheme(id: string): ThemeConfig {
  if (id && id.startsWith('#')) {
    return {
      id,
      name: 'Custom',
      swatch: id,
      pageBg: 'bg-slate-50',
      cardBg: 'bg-white/95 backdrop-blur-md',
      cardBorder: 'border-slate-200',
      textPrimary: 'text-slate-900',
      textSecondary: 'text-slate-600',
      accentBg: '',
      accentHover: 'hover:opacity-90',
      accentText: 'text-white',
      pillBg: 'bg-slate-100',
      pillText: 'text-slate-800',
    };
  }
  return THEMES[id] ?? THEMES.ocean;
}
