import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bot,
  MessageCircle,
  CircleAlert,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import type { Locale } from '@/types/content';
import { products } from '@/data/products';
import {
  resolveMcpEndpoint,
  SITE_KEY_CONFIGURED,
  useHasanAssistant,
} from '@/lib/assistant/useHasanAssistant';

interface Dict {
  panelTitle: string;
  panelSubtitle: string;
  openLabel: string;
  closeLabel: string;
  inputPlaceholder: string;
  sendLabel: string;
  greeting: string;
  clearLabel: string;
  connectLabel: string;
  connectedLabel: string;
  connectingLabel: string;
  disconnectedLabel: string;
  checkingLabel: string;
  noWalletLabel: string;
  getWalletLabel: string;
  useAppLabel: string;
  signInWith: (account: string) => string;
  retryConnection: string;
  connectionError: string;
  walletLockedNote: string;
  webSignInNote: string;
  appAccessDenied: string;
  signInFailed: (reason: string) => string;
  configRequired: string;
  configRequiredHint: string;
  endpointMissing: string;
  toolsUsed: (n: number) => string;
  retry: string;
  suggestedHeading: string;
  thinking: string;
}

const COPY: Record<Locale, Dict> = {
  en: {
    panelTitle: 'HASAN AI',
    panelSubtitle: 'Portfolio assistant — ask about any project',
    openLabel: 'Open HASAN AI assistant',
    closeLabel: 'Close assistant',
    inputPlaceholder: 'Ask about projects, stack, results…',
    sendLabel: 'Send message',
    greeting:
      'Hi! I am HASAN AI. I answer from the live project catalog only — try a question below.',
    clearLabel: 'Clear conversation',
    connectLabel: 'Connect TensorPass',
    connectedLabel: 'Connected',
    connectingLabel: 'Connecting…',
    disconnectedLabel: 'Disconnected',
    checkingLabel: 'Looking for wallet…',
    noWalletLabel: 'AI Wallet not found on this device',
    getWalletLabel: 'Get AI Wallet',
    useAppLabel: 'Use TensorPass app',
    signInWith: (a) => `Continue with ${a === 'openrouter' ? 'OpenRouter' : 'TensorPass'}`,
    retryConnection: 'Retry connection',
    connectionError: 'Connection failed',
    walletLockedNote: 'Unlock the AI Wallet extension, then retry.',
    webSignInNote: 'No app needed — sign in right here in Chrome. Your choice is remembered for next time.',
    appAccessDenied: 'Chrome is blocked from reaching the TensorPass app. Allow it in Chrome site settings, or sign in below instead.',
    signInFailed: (reason) => `Sign-in did not complete (${reason}). You can try again.`,
    configRequired: 'Assistant needs configuration',
    configRequiredHint:
      'The TensorPass site key (VITE_TENSORPASS_SITE_KEY) is not set for this deployment, so the AI provider cannot be reached. Add the key and reload to enable chatting.',
    endpointMissing: 'The MCP endpoint is not configured (VITE_SUPABASE_URL missing).',
    toolsUsed: (n) => `${n} tool call${n === 1 ? '' : 's'}`,
    retry: 'Retry last question',
    suggestedHeading: 'Suggested questions',
    thinking: 'HASAN AI is thinking…',
  },
  ar: {
    panelTitle: 'HASAN AI',
    panelSubtitle: 'مساعد ملف الأعمال — اسأل عن أي مشروع',
    openLabel: 'افتح مساعد HASAN AI',
    closeLabel: 'أغلق المساعد',
    inputPlaceholder: 'اسأل عن المشاريع، التقنيات، النتائج…',
    sendLabel: 'إرسال الرسالة',
    greeting: 'مرحباً! أنا HASAN AI. أجب من كتالوج المشاريع الحي فقط — جرّب سؤالاً أدناه.',
    clearLabel: 'مسح المحادثة',
    connectLabel: 'تشغيل TensorPass',
    connectedLabel: 'متصل',
    connectingLabel: 'جارٍ الاتصال…',
    disconnectedLabel: 'غير متصل',
    checkingLabel: 'جارٍ البحث عن المحفظة…',
    noWalletLabel: 'لم يُعثر على محفظة AI على هذا الجهاز',
    getWalletLabel: 'احصل على AI Wallet',
    useAppLabel: 'استخدم تطبيق TensorPass',
    signInWith: (a) => `المتابعة عبر ${a === 'openrouter' ? 'OpenRouter' : 'TensorPass'}`,
    retryConnection: 'إعادة المحاولة',
    connectionError: 'فشل الاتصال',
    walletLockedNote: 'افتح قفل إضافة AI Wallet ثم أعد المحاولة.',
    webSignInNote: 'لا حاجة للتطبيق — سجّل الدخول هنا في كروم مباشرة. سيُحفظ اختيارك للمرة القادمة.',
    appAccessDenied: 'كروم محجوب عن الوصول إلى تطبيق TensorPass. اسمح به من إعدادات الموقع في كروم، أو سجّل الدخول أدناه بدلاً من ذلك.',
    signInFailed: (reason) => `لم يكتمل تسجيل الدخول (${reason}). يمكنك المحاولة مرة أخرى.`,
    configRequired: 'المساعد يحتاج إلى إعداد',
    configRequiredHint:
      'مفتاح الموقع TensorPass (VITE_TENSORPASS_SITE_KEY) غير مُعدّ لهذا النشر، لذا لا يمكن الوصول إلى مزوّد الذكاء الاصطناعي. أضف المفتاح ثم أعد التحميل لتفعيل المحادثة.',
    endpointMissing: 'لم يُضبط نقطة MCP (VITE_SUPABASE_URL مفقود).',
    toolsUsed: (n) => `${n} استدعاء أداة`,
    retry: 'إعادة السؤال الأخير',
    suggestedHeading: 'أسئلة مقترحة',
    thinking: 'يفكّر HASAN AI…',
  },
};

function buildSuggestions(locale: Locale) {
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const featured: Array<{ slug: string; label: string }> = [];
  const push = (slug: string, label: string) => {
    if (bySlug.has(slug)) featured.push({ slug, label });
  };
  push('rizq-ai-payments', 'RIZQ AI PAYMENTS');
  push('hackmind-ai', 'HACKMIND AI');
  push('solvora-ai', 'SOLVORA AI');

  const slugs = featured.slice(0, 3);
  if (slugs.length === 0) return [];

  if (locale === 'ar') {
    return [
      {
        slug: slugs[0]?.slug,
        text: 'ما هي المشاريع المتوفرة في الموقع؟',
      },
      {
        slug: slugs[1]?.slug ?? slugs[0]?.slug,
        text: 'أخبرني عن مشروع ' + (slugs[1]?.label ?? slugs[0]?.label ?? ''),
      },
      {
        slug: slugs[2]?.slug ?? slugs[0]?.slug,
        text: 'ما التقنيات المستخدمة في ' + (slugs[2]?.label ?? slugs[0]?.label ?? '') + '؟',
      },
    ].filter((s) => s.slug);
  }
  return [
    { slug: slugs[0]?.slug, text: 'What projects are on this portfolio?' },
    { slug: slugs[1]?.slug ?? slugs[0]?.slug, text: `Tell me about ${slugs[1]?.label ?? slugs[0]?.label ?? ''}` },
    { slug: slugs[2]?.slug ?? slugs[0]?.slug, text: `What tech does ${slugs[2]?.label ?? slugs[0]?.label ?? ''} use?` },
  ].filter((s) => s.slug);
}

interface ProjectLink {
  slug: string;
  name: string;
}

const KNOWN_SLUGS = new Set(products.map((p) => p.slug));
const LINK_PATTERN = /\/applications\/([a-z0-9-]+)/g;

function extractProjectLinks(text: string): ProjectLink[] {
  const found = new Map<string, string>();
  for (const match of text.matchAll(LINK_PATTERN)) {
    const slug = match[1];
    if (KNOWN_SLUGS.has(slug) && !found.has(slug)) {
      found.set(slug, slug);
    }
  }
  return Array.from(found.entries()).map(([slug]) => {
    const product = products.find((p) => p.slug === slug);
    return { slug, name: product?.name ?? slug };
  });
}

interface ChatTurnViewProps {
  question: string;
  answer: string;
  streaming: boolean;
  error: string | null;
  toolNames: string[];
  dict: Dict;
}

function ChatTurnView({ question, answer, streaming, error, toolNames, dict }: ChatTurnViewProps) {
  const links = useMemo(() => extractProjectLinks(answer), [answer]);
  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-mint px-3.5 py-2.5 text-sm leading-relaxed font-medium text-navy-950">
          {question}
        </p>
      </div>
      <div className="flex justify-start">
        <div className="max-w-[90%] space-y-2">
          {toolNames.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-mint/80">
              <Wrench className="h-3 w-3" aria-hidden />
              {toolNames.map((tool, i) => (
                <span key={`${tool}-${i}`} className="rounded-full border border-mint/30 bg-navy-800/80 px-2 py-0.5">
                  {tool}
                </span>
              ))}
            </div>
          )}
          {answer && (
            <p className="rounded-2xl rounded-bl-sm border border-navy-600/60 bg-navy-800/70 px-3.5 py-2.5 text-sm leading-relaxed text-slate-100 whitespace-pre-wrap">
              {answer}
            </p>
          )}
          {streaming && !answer && (
            <p className="flex items-center gap-2 text-xs text-slate-400">
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
              {dict.thinking}
            </p>
          )}
          {links.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {links.map((link) => (
                <Link
                  key={link.slug}
                  to={`/applications/${link.slug}`}
                  className="rounded-full bg-mint/15 px-2.5 py-1 text-[11px] font-medium text-mint transition-colors hover:bg-mint/25"
                >
                  {link.name} →
                </Link>
              ))}
            </div>
          )}
          {error && (
            <p className="flex items-center gap-1.5 text-xs text-rose-300">
              <CircleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

interface HasanAssistantProps {
  locale: Locale;
}

export function HasanAssistant({ locale }: HasanAssistantProps) {
  const dict = COPY[locale];
  const isRtl = locale === 'ar';
  const assistant = useHasanAssistant(locale);
  const { turns, snapshot, busy } = assistant;
  const state = snapshot?.state;
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const lastQuestionRef = useRef<string | null>(null);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [turns, open]);

  const suggestions = useMemo(() => buildSuggestions(locale), [locale]);

  const statusPill = (() => {
    if (!resolveMcpEndpoint()) return { label: dict.endpointMissing, tone: 'bg-rose-500/15 text-rose-300 border-rose-500/30' };
    if (!SITE_KEY_CONFIGURED()) return { label: dict.configRequired, tone: 'bg-amber-500/15 text-amber-300 border-amber-500/30' };
    switch (state?.status) {
      case 'connected':
        return {
          label: state.providerName ? `${dict.connectedLabel} · ${state.providerName}` : dict.connectedLabel,
          tone: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
        };
      case 'connecting':
      case 'signingIn':
        return { label: dict.connectingLabel, tone: 'bg-mint/15 text-mint border-mint/30' };
      case 'error':
        return { label: dict.connectionError, tone: 'bg-rose-500/15 text-rose-300 border-rose-500/30' };
      case 'noWallet':
        return { label: dict.noWalletLabel, tone: 'bg-amber-500/15 text-amber-300 border-amber-500/30' };
      case 'checking':
        return { label: dict.checkingLabel, tone: 'bg-slate-500/15 text-slate-400 border-slate-500/30' };
      default:
        return { label: dict.disconnectedLabel, tone: 'bg-slate-500/15 text-slate-400 border-slate-500/30' };
    }
  })();

  const needsConnection =
    state?.status === 'disconnected' || state?.status === 'error' || state?.status === 'noWallet';
  const showWalletLocked = state?.status === 'error' && state.code === 'wallet_locked';

  const handleSend = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    lastQuestionRef.current = trimmed;
    setDraft('');
    await assistant.send(trimmed);
  };

  const handleRetry = async () => {
    const last = lastQuestionRef.current;
    if (last) await handleSend(last);
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={dict.openLabel}
          className="fixed bottom-5 right-5 z-50 flex h-14 items-center gap-2 rounded-full bg-mint px-5 text-sm font-semibold text-navy-950 shadow-lg shadow-mint/25 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          <span className="hidden sm:inline">HASAN AI</span>
        </button>
      )}

      {open && (
        <aside
          dir={isRtl ? 'rtl' : 'ltr'}
          aria-label={dict.panelTitle}
          className="fixed inset-x-3 bottom-3 z-50 flex max-h-[80vh] flex-col overflow-hidden rounded-2xl border border-navy-600/60 bg-navy-900/95 shadow-2xl shadow-navy-950/60 backdrop-blur sm:inset-x-auto sm:bottom-5 sm:right-5 sm:h-[600px] sm:max-h-[80vh] sm:w-[400px]"
        >
          <header className="flex items-center gap-3 border-b border-navy-600/60 bg-navy-800/60 px-4 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint/15 text-mint">
              <Bot className="h-5 w-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-white">
                {dict.panelTitle}
                <Sparkles className="h-3.5 w-3.5 text-mint" aria-hidden />
              </p>
              <p className="truncate text-[11px] text-slate-400">{dict.panelSubtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={dict.closeLabel}
              className="rounded-full p-1.5 text-slate-400 transition-colors hover:bg-navy-700 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </header>

          <div className="flex items-center justify-between gap-2 border-b border-navy-600/40 px-4 py-2">
            <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${statusPill.tone}`}>
              {statusPill.label}
            </span>
            {turns.length > 0 && (
              <button
                type="button"
                onClick={assistant.clear}
                className="text-[11px] text-slate-400 underline-offset-2 transition-colors hover:text-white hover:underline"
              >
                {dict.clearLabel}
              </button>
            )}
          </div>

          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {!SITE_KEY_CONFIGURED() ? (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5">
                <p className="flex items-center gap-1.5 text-sm font-medium text-amber-200">
                  <CircleAlert className="h-4 w-4 shrink-0" aria-hidden />
                  {dict.configRequired}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-amber-100/80">{dict.configRequiredHint}</p>
              </div>
            ) : !state || state.status === 'checking' ? (
              <p className="flex items-center gap-2 text-xs text-slate-400">
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
                {dict.checkingLabel}
              </p>
            ) : (
              <>
                {needsConnection && (
                  <div className="space-y-2.5 rounded-xl border border-navy-600/50 bg-navy-800/60 p-3.5">
                    {state.status === 'noWallet' && state.signInFailure && (
                      <p className="text-xs text-rose-300">{dict.signInFailed(state.signInFailure.message)}</p>
                    )}
                    {state.status === 'noWallet' && !state.signInFailure && (
                      <p className="text-xs text-amber-200">{dict.noWalletLabel}</p>
                    )}
                    {state.status === 'error' && (
                      <p className="text-xs text-rose-300">
                        {dict.connectionError}
                        {state.message ? `: ${state.message}` : ''}
                      </p>
                    )}
                    {showWalletLocked && <p className="text-xs text-amber-200">{dict.walletLockedNote}</p>}
                    {snapshot.handOverToApp ? (
                      <>
                        <button
                          type="button"
                          onClick={() => void assistant.handOverToApp()}
                          className="flex w-full items-center justify-center gap-2 rounded-xl bg-mint px-3 py-2.5 text-sm font-semibold text-navy-950 transition-transform hover:scale-[1.02]"
                        >
                          <Sparkles className="h-4 w-4" aria-hidden />
                          {dict.useAppLabel}
                        </button>
                        {snapshot.localAccess === 'denied' && (
                          <p className="text-xs text-amber-200">{dict.appAccessDenied}</p>
                        )}
                      </>
                    ) : snapshot.installUrl ? (
                      <a
                        href={snapshot.installUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-mint px-3 py-2.5 text-sm font-semibold text-navy-950 transition-transform hover:scale-[1.02]"
                      >
                        <Sparkles className="h-4 w-4" aria-hidden />
                        {dict.getWalletLabel}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => void assistant.connect()}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-mint px-3 py-2.5 text-sm font-semibold text-navy-950 transition-transform hover:scale-[1.02]"
                      >
                        <Sparkles className="h-4 w-4" aria-hidden />
                        {state.status === 'error' ? dict.retryConnection : dict.connectLabel}
                      </button>
                    )}
                    {snapshot.webAccounts.length > 0 && (
                      <div className="space-y-1.5 border-t border-navy-600/40 pt-2.5">
                        <p className="text-[11px] leading-relaxed text-slate-400">{dict.webSignInNote}</p>
                        {snapshot.webAccounts.map((account) => (
                          <button
                            key={account}
                            type="button"
                            onClick={() => void assistant.signIn(account)}
                            className="block w-full rounded-lg border border-navy-600/50 px-3 py-2 text-xs text-slate-200 transition-colors hover:border-mint/40 hover:text-mint"
                          >
                            {dict.signInWith(account)}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                {turns.length === 0 && !needsConnection && (
                  <div className="space-y-4">
                    <p className="rounded-2xl rounded-bl-sm border border-navy-600/60 bg-navy-800/70 px-3.5 py-2.5 text-sm leading-relaxed text-slate-100">
                      {dict.greeting}
                    </p>
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                        {dict.suggestedHeading}
                      </p>
                      {suggestions.map((s, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => handleSend(s.text)}
                          className="block w-full rounded-xl border border-navy-600/50 bg-navy-800/50 px-3 py-2 text-start text-xs leading-relaxed text-slate-200 transition-colors hover:border-mint/40 hover:bg-navy-800 hover:text-mint"
                        >
                          {s.text}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {turns.map((turn) => (
                  <ChatTurnView
                    key={turn.id}
                    question={turn.question}
                    answer={turn.answer}
                    streaming={turn.streaming}
                    error={turn.error}
                    toolNames={turn.toolNames}
                    dict={dict}
                  />
                ))}
                {turns.length > 0 && !busy && turns.some((t) => t.error) && (
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="flex items-center gap-1.5 text-xs text-mint underline-offset-2 hover:underline"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                    {dict.retry}
                  </button>
                )}
              </>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(draft);
            }}
            className="border-t border-navy-600/60 bg-navy-800/60 p-3"
          >
            <div className="flex items-end gap-2">
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend(draft);
                  }
                }}
                rows={1}
                disabled={!SITE_KEY_CONFIGURED() || busy || state?.status !== 'connected'}
                placeholder={dict.inputPlaceholder}
                aria-label={dict.inputPlaceholder}
                className="max-h-28 flex-1 resize-none rounded-xl border border-navy-600/60 bg-navy-900/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-mint/50 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!SITE_KEY_CONFIGURED() || busy || draft.trim().length === 0 || state?.status !== 'connected'}
                aria-label={dict.sendLabel}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-navy-950 transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
              >
                {busy ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                ) : (
                  <Send className={`h-4 w-4 ${isRtl ? '-scale-x-100' : ''}`} aria-hidden />
                )}
              </button>
            </div>
          </form>
        </aside>
      )}
    </>
  );
}
