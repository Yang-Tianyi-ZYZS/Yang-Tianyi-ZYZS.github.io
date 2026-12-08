import { PROFILE } from '../data/profile';
import { useLocale } from '../i18n/LocaleContext';

interface MonogramAvatarProps {
  size?: 'sm' | 'md' | 'lg';
}

export function MonogramAvatar({ size = 'md' }: MonogramAvatarProps) {
  const { locale, pick } = useLocale();

  const dims =
    size === 'sm'
      ? 'h-12 w-12 text-sm'
      : size === 'lg'
        ? 'h-20 w-20 text-xl'
        : 'h-16 w-16 text-lg';

  if (PROFILE.avatarUrl) {
    return (
      <img
        src={PROFILE.avatarUrl}
        alt={pick(PROFILE.name)}
        className={`${dims} rounded-2xl border border-emerald-500/40 object-cover shadow-lg`}
      />
    );
  }

  return (
    <div
      className={`relative shrink-0 ${dims} flex items-center justify-center rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-slate-900 via-[#0b1829] to-slate-950 font-mono font-bold text-emerald-300 shadow-[0_0_24px_rgba(0,245,184,0.14)] dark:border-emerald-400/35`}
      aria-label={pick(PROFILE.name)}
    >
      {/* Subtle clinical calibration reticle */}
      <svg
        viewBox="0 0 80 80"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        aria-hidden="true"
      >
        <circle
          cx="40"
          cy="40"
          r="33"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="3 4"
          className="text-sky-400/70"
        />
        <path
          d="M12 52 H25 L29 48 L32 56 L37 32 L42 60 L46 46 L50 53 H68"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-emerald-400/40"
        />
      </svg>

      <span className="relative z-10 tracking-tight">
        {locale === 'zh' ? '天羿' : locale === 'ja' ? '楊' : 'TY'}
      </span>

      {/* Live indicator dot */}
      <span className="absolute -right-1 -top-1 flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
        <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-[#060b12] bg-emerald-400" />
      </span>
    </div>
  );
}
