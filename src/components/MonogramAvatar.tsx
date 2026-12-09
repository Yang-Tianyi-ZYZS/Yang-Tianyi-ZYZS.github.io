import { PROFILE } from '../data/profile';
import { useLocale } from '../i18n/LocaleContext';

interface MonogramAvatarProps {
  size?: 'sm' | 'md' | 'lg' | 'cv';
}

export function MonogramAvatar({ size = 'md' }: MonogramAvatarProps) {
  const { locale, pick } = useLocale();

  const dims =
    size === 'sm'
      ? 'h-13 w-13 text-sm'
      : size === 'lg'
        ? 'h-22 w-22 text-xl'
        : size === 'cv'
          ? 'h-20 w-20 text-lg'
          : 'h-16 w-16 text-lg';

  if (PROFILE.avatarUrl) {
    return (
      <div
        className={`relative shrink-0 ${dims} overflow-hidden rounded-2xl border border-emerald-500/40 bg-slate-100 shadow-md ring-2 ring-emerald-500/15 dark:border-emerald-400/45 dark:bg-slate-900 dark:shadow-[0_0_24px_rgba(0,245,184,0.16)] dark:ring-emerald-400/20`}
      >
        <img
          src={PROFILE.avatarUrl}
          alt={pick(PROFILE.name)}
          className="h-full w-full object-cover object-[50%_18%]"
          loading="eager"
          decoding="async"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative shrink-0 ${dims} flex items-center justify-center rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-slate-900 via-[#0b1829] to-slate-950 font-mono font-bold text-emerald-300 shadow-[0_0_24px_rgba(0,245,184,0.14)] dark:border-emerald-400/35`}
      aria-label={pick(PROFILE.name)}
    >
      <span className="relative z-10 tracking-tight">
        {locale === 'zh' ? '天羿' : locale === 'ja' ? '楊' : 'TY'}
      </span>
    </div>
  );
}
