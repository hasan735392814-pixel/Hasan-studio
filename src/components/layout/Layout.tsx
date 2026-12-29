import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useLanguage } from '@/i18n/useLanguage';
import { HasanAssistant } from '@/components/assistant/HasanAssistant';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

export function Layout() {
  const { dict, lang } = useLanguage();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-teal-400 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-navy-950"
      >
        {dict.nav.skipToContent}
      </a>
      <SiteHeader />
      <main id="main" className="flex-1 pt-20">
        <Suspense
          fallback={
            <div className="flex min-h-[60vh] items-center justify-center text-sm text-slate-400" role="status">
              {dict.loading}
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <SiteFooter />
      <HasanAssistant locale={lang} />
    </div>
  );
}
