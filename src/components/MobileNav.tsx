import { BookOpen, FileText, GraduationCap, Moon, Sun, User } from 'lucide-react';
import { BcgBeatIcon } from './SiteIcons';
import { useLocale } from '../i18n/LocaleContext';
import { useTheme } from '../theme/ThemeContext';
import type { Locale } from '../types';

const MOBILE_LOCALES: { code: Locale; short: string }[] = [
  { code: 'zh', short: '中' },
  { code: 'en', short: 'EN' },
  { code: 'ja', short: '日' },
];

export function MobileTopBar() {
  const { locale, setLocale, t } = useLocale();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="no-print fixed inset-x-0 top-0 z-40 flex h-13 items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md lg:hidden dark:border-slate-800/85 dark:bg-[#060b12]/90">
      <a href="#monitor" className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-500/35 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
          <BcgBeatIcon className="h-3.5 w-3.5" />
        </span>
        <span className="font-mono text-xs font-bold tracking-tight text-slate-900 dark:text-slate-100">
          YANG.TY // BCG
        </span>
      </a>

      <div className="flex items-center gap-2">
        <div
          className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700/80 dark:bg-slate-900"
          role="group"
          aria-label="Mobile language switcher"
        >
          {MOBILE_LOCALES.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => setLocale(item.code)}
              className={`min-w-[28px] cursor-pointer rounded-md px-2 py-1 text-[11px] font-bold transition-all ${
                locale === item.code
                  ? 'bg-white text-emerald-700 shadow-xs dark:bg-emerald-400/20 dark:text-emerald-300'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {item.short}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? t.theme.toLight : t.theme.toDark}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-300"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}

interface MobileBottomDockProps {
  activeSection: string;
  onOpenCv: () => void;
}

export function MobileBottomDock({ activeSection, onOpenCv }: MobileBottomDockProps) {
  const { t } = useLocale();

  const tabs = [
    { id: 'monitor', label: t.nav.monitor, icon: BcgBeatIcon, href: '#monitor' },
    { id: 'about', label: t.nav.about, icon: User, href: '#about' },
    { id: 'timeline', label: t.nav.timeline, icon: GraduationCap, href: '#timeline' },
    { id: 'publications', label: t.nav.publications, icon: BookOpen, href: '#publications' },
  ];

  return (
    <nav
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/85 bg-white/92 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg lg:hidden dark:border-slate-800/90 dark:bg-[#060b12]/92"
      aria-label="Mobile Bottom Dock Navigation"
    >
      <div className="mx-auto grid max-w-lg grid-cols-5 gap-1 py-1.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            activeSection === tab.id ||
            (tab.id === 'about' && activeSection === 'featured');
          return (
            <a
              key={tab.id}
              href={tab.href}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition-colors ${
                isActive
                  ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="truncate">{tab.label}</span>
            </a>
          );
        })}

        <button
          type="button"
          onClick={onOpenCv}
          className="flex cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold text-sky-600 transition-colors active:bg-sky-500/10 dark:text-sky-300"
        >
          <FileText className="h-4 w-4" />
          <span className="truncate">CV</span>
        </button>
      </div>
    </nav>
  );
}
