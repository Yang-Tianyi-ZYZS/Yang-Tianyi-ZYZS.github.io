import { useState } from 'react';
import { Check, Copy, FileText, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useLocale } from '../i18n/LocaleContext';
import { SocialIconRow } from './SocialIcons';

interface ContactSectionProps {
  onOpenCv: () => void;
}

export function ContactSection({ onOpenCv }: ContactSectionProps) {
  const { t, pick } = useLocale();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 pt-12 pb-28 lg:pt-16 lg:pb-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-md lg:p-10 dark:border-slate-800 dark:bg-gradient-to-br dark:from-[#0b1320] dark:via-[#08101c] dark:to-[#0c1a2a]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold tracking-widest text-emerald-600 dark:text-emerald-400">
                {t.contact.eyebrow}
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 lg:text-3xl dark:text-slate-50">
                {t.contact.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 lg:text-base dark:text-slate-300">
                {t.contact.subtitle}
              </p>

              {/* Email Action Strip */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-emerald-500 sm:text-sm dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
                >
                  <Mail className="h-4 w-4" />
                  <span>{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" />
                      <span>{t.contact.emailCopied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>{t.contact.copyEmail}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onOpenCv}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-sky-500/35 bg-sky-500/10 px-3.5 py-2.5 text-xs font-semibold text-sky-700 transition-colors hover:bg-sky-500/20 dark:text-sky-300"
                >
                  <FileText className="h-4 w-4" />
                  <span>{t.contact.viewCv}</span>
                </button>
              </div>
            </div>

            {/* Social Icon Links Cluster */}
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <SocialIconRow size="lg" />
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {pick(PROFILE.shortAffiliation)} · {pick(PROFILE.location)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200/80 pt-6 text-center font-mono text-[11px] text-slate-500 sm:flex-row sm:text-left dark:border-slate-800/80 dark:text-slate-400">
          <span>
            © {new Date().getFullYear()} {pick(PROFILE.name)}
          </span>
          <span>{t.contact.footerNote}</span>
        </footer>
      </div>
    </section>
  );
}
