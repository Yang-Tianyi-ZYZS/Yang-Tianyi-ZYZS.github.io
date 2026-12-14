import { FileText, Moon, Sun } from 'lucide-react';
import { BcgBeatIcon } from './SiteIcons';
import { PROFILE } from '../data/profile';
import { useLocale } from '../i18n/LocaleContext';
import { useTheme } from '../theme/ThemeContext';
import type { Locale } from '../types';

interface DesktopNavProps {
  activeSection: string;
  onOpenCv: () => void;
}

const LOCALES: { code: Locale; label: string }[] = [
  { code: 'zh', label: '中文' },
  { code: 'en', label: 'EN' },
  { code: 'ja', label: '日本語' },
];

export function DesktopNav({ activeSection, onOpenCv }: DesktopNavProps) {
  const { locale, setLocale, t, pick } = useLocale();
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { id: 'monitor', label: t.nav.monitor },
    { id: 'about', label: t.nav.about },
    { id: 'featured', label: t.nav.featured },
    { id: 'timeline', label: t.nav.timeline },
    { id: 'publications', label: t.nav.publications },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <header className="no-print fixed inset-x-0 top-0 z-40 hidden border-b border-slate-200/80 bg-white/85 backdrop-blur-md lg:block dark:border-slate-800/80 dark:bg-[#060b12]/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Brand */}
        <a href="#monitor" className="group flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/35 bg-emerald-500/10 text-emerald-600 transition-colors group-hover:bg-emerald-500/20 dark:text-emerald-300">
            <BcgBeatIcon className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <div className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {pick(PROFILE.name)}
            </div>
            <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
              BCG · CHIBA UNIV.
            </div>
          </div>
        </a>

        {/* Section Anchor Links */}
        <nav className="flex items-center gap-1" aria-label="Primary Desktop Navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Trilingual Switcher + Theme + Standalone CV */}
        <div className="flex items-center gap-2.5">
          {/* Trilingual Pill Switcher */}
          <div
            className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100/90 p-0.5 dark:border-slate-700/80 dark:bg-slate-900/90"
            role="group"
            aria-label="Language switcher"
          >
            {LOCALES.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLocale(item.code)}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold transition-all ${
                  locale === item.code
                    ? 'bg-white text-emerald-700 shadow-xs dark:bg-emerald-400/20 dark:text-emerald-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            title={theme === 'dark' ? t.theme.toLight : t.theme.toDark}
            aria-label={theme === 'dark' ? t.theme.toLight : t.theme.toDark}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-600 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Dedicated Standalone CV Page Button */}
          <button
            type="button"
            onClick={onOpenCv}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>{t.nav.cv}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
