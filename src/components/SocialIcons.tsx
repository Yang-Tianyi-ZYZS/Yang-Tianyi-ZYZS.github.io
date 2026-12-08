import { FlaskConical, Mail } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/profile';
import { useLocale } from '../i18n/LocaleContext';
import type { SocialIconKey, SocialLink } from '../types';

export function SocialGlyph({ icon, className = 'h-4 w-4' }: { icon: SocialIconKey; className?: string }) {
  switch (icon) {
    case 'orcid':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zM8.34 16.58H6.93V9.13h1.41v7.45zm-.7-8.46a.88.88 0 1 1 0-1.76.88.88 0 0 1 0 1.76zm8.84 4.74c0 2.53-1.75 3.72-4.18 3.72H9.95V9.13h2.4c2.58 0 4.13 1.24 4.13 3.73zm-1.46.02c0-1.69-1.01-2.51-2.74-2.51h-.92v4.97h.96c1.73 0 2.7-.84 2.7-2.46z" />
        </svg>
      );
    case 'researchgate':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19.586 0H4.414A4.414 4.414 0 0 0 0 4.414v15.172A4.414 4.414 0 0 0 4.414 24h15.172A4.414 4.414 0 0 0 24 19.586V4.414A4.414 4.414 0 0 0 19.586 0zM8.21 17.58H6.08V8.18h3.74c2.14 0 3.36 1.03 3.36 2.83 0 1.38-.75 2.34-2.05 2.66l2.36 3.91h-2.35l-2.06-3.66H8.21v3.66zm0-5.27h1.47c.94 0 1.48-.47 1.48-1.28 0-.82-.54-1.26-1.48-1.26H8.21v2.54zm8.92 5.42c-1.85 0-3.04-1.15-3.04-2.92v-.26c0-1.82 1.22-2.99 3.09-2.99 1.43 0 2.48.68 2.77 1.84h-1.66c-.19-.45-.58-.7-1.12-.7-.87 0-1.41.66-1.41 1.79v.28c0 1.13.55 1.81 1.48 1.81.77 0 1.26-.4 1.33-1.08h-1.36v-1.1h2.85v.82c0 1.56-1.16 2.51-2.93 2.51z" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case 'lab':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'email':
      return <Mail className={className} aria-hidden="true" />;
  }
}

interface SocialIconRowProps {
  size?: 'sm' | 'md' | 'lg';
  showLabels?: boolean;
  links?: SocialLink[];
}

export function SocialIconRow({ size = 'md', showLabels = false, links = SOCIAL_LINKS }: SocialIconRowProps) {
  const { pick } = useLocale();

  const sizeClass =
    size === 'sm'
      ? 'h-8 w-8 text-xs'
      : size === 'lg'
        ? 'h-11 w-11 text-sm'
        : 'h-9 w-9 text-xs';

  const iconClass = size === 'lg' ? 'h-5 w-5' : 'h-4 w-4';

  return (
    <div className="flex flex-wrap items-center gap-2">
      {links.map((link) => {
        const label = pick(link.label);
        return (
          <a
            key={link.key}
            href={link.href}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noopener noreferrer' : undefined}
            title={`${label} — ${link.value}`}
            aria-label={label}
            className={`group relative inline-flex items-center justify-center rounded-lg border border-slate-300/80 bg-white/80 text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/60 hover:text-emerald-600 hover:shadow-[0_0_16px_rgba(0,245,184,0.16)] dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-emerald-400/60 dark:hover:text-emerald-300 ${
              showLabels ? 'gap-2 px-3 py-2 text-xs font-medium' : sizeClass
            }`}
          >
            <SocialGlyph icon={link.key} className={iconClass} />
            {showLabels && <span>{label}</span>}
            {!showLabels && (
              <span className="pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-md border border-slate-700/80 bg-slate-900 px-2 py-1 text-[11px] font-medium text-slate-100 opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
                {label}
              </span>
            )}
          </a>
        );
      })}
    </div>
  );
}
