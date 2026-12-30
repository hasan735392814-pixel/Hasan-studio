import {
  AiConnect,
  McpToolSource,
  runConversation,
  finalAnswer,
} from '@tensorpass/aiconnect';
import type { ConnectionState as SdkState, ChatMessage, WebAccountId } from '@tensorpass/aiconnect';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Locale } from '@/types/content';

// Runtime config (public/app-config.js, loaded before the bundle) wins over
// build-time env so a Vite process started before .env existed still works.
interface AppConfig {
  VITE_SUPABASE_URL?: string;
  VITE_TENSORPASS_SITE_KEY?: string;
}
function runtimeConfig(): AppConfig {
  return (window as { __APP_CONFIG__?: AppConfig }).__APP_CONFIG__ ?? {};
}
function readEnv(name: keyof AppConfig): string | undefined {
  const fromRuntime = runtimeConfig()[name];
  if (fromRuntime && fromRuntime.trim()) return fromRuntime.trim();
  const fromBuild = import.meta.env[name] as string | undefined;
  return fromBuild && fromBuild.trim() ? fromBuild.trim() : undefined;
}

export function resolveMcpEndpoint(): string | null {
  const url = readEnv('VITE_SUPABASE_URL');
  return url ? `${url.replace(/\/+$/, '')}/functions/v1/portfolio-mcp` : null;
}
// Evaluated at call time so late-injected configuration is never cached as missing.
export const SITE_KEY_CONFIGURED = () => Boolean(readEnv('VITE_TENSORPASS_SITE_KEY'));

export type { SdkState };
export type ClientSnapshot = {
  state: SdkState;
  walletRouteKind: 'androidApp' | 'install' | 'iphoneSafari' | 'iphoneBrowser' | 'unknown';
  installUrl: string | null;
  webAccounts: WebAccountId[];
  handOverToApp: (() => Promise<void>) | null;
  localAccess: 'granted' | 'denied' | 'prompt' | 'unknown';
};

export const SYSTEM_PROMPTS: Record<Locale, string> = {
  en: [
    'You are HASAN AI, the portfolio assistant of HASAN ALHAKIMI, an AI & software studio.',
    'Answer only from the tools. Call get_portfolio_overview once at the start of a portfolio question to learn the projects,',
    'then use search_projects, get_project_details, compare_projects or search_by_technology as needed.',
    'Give each project its exact name as returned by the tools, and link its detail path.',
    "Never invent projects, technologies, features, achievements or links. If the tools return nothing, say the information is not available.",
    "Answer briefly in the visitor's language. The site is available in English and Arabic; answer Arabic questions in Arabic.",
  ].join(' '),
  ar: [
    'أنت HASAN AI، مساعد ملف أعمال HASAN ALHAKIMI، استوديو الذكاء الاصطناعي والبرمجيات.',
    'أجب فقط من خلال الأدوات. نادِ get_portfolio_overview مرة واحدة في بداية سؤال عن المشاريع لمعرفة المشاريع،',
    'ثم استخدم search_projects أو get_project_details أو compare_projects أو search_by_technology حسب الحاجة.',
    'اذكر اسم كل مشروع كما أعادته الأدوات تماماً، واربط بمسار صفحة التفاصيل.',
    'لا تختلق مشاريع أو تقنيات أو مميزات أو روابط. إذا أعادت الأدوات لا شيء، قل إن المعلومات غير متاحة.',
    'أجب باختصار وباللهجة التي سأل بها الزائر.',
  ].join(' '),
};

export interface AssistantTurn {
  id: number;
  question: string;
  answer: string;
  streaming: boolean;
  error: string | null;
  toolNames: string[];
}

export interface HasanAssistant {
  turns: AssistantTurn[];
  snapshot: ClientSnapshot | null;
  busy: boolean;
  connected: boolean;
  send: (question: string) => Promise<void>;
  connect: () => Promise<void>;
  handOverToApp: () => Promise<void>;
  signIn: (account: WebAccountId) => Promise<void>;
  disconnect: () => Promise<void>;
  clear: () => void;
}

// One client per page: the SDK searches for the wallet at construction.
let clientSingleton: AiConnect | null = null;
function getClient(): AiConnect | null {
  if (typeof window === 'undefined') return null;
  if (!SITE_KEY_CONFIGURED()) return null;
  if (!clientSingleton) {
    clientSingleton = new AiConnect({ siteKey: readEnv('VITE_TENSORPASS_SITE_KEY') });
  }
  return clientSingleton;
}

function snapshotOf(client: AiConnect): ClientSnapshot {
  const route = client.walletRoute;
  return {
    state: client.state,
    walletRouteKind: route.kind,
    localAccess: client.localAccess,
    installUrl: route.kind === 'install' ? route.url : route.kind === 'iphoneSafari' ? route.appUrl : route.kind === 'iphoneBrowser' ? (route.safariUrl ?? route.appUrl) : null,
    webAccounts: [...client.webAccounts],
    handOverToApp: route.kind === 'androidApp' ? () => client.handOverToApp() : null,
  };
}

export function useHasanAssistant(locale: Locale): HasanAssistant {
  const [turns, setTurns] = useState<AssistantTurn[]>([]);
  const [snapshot, setSnapshot] = useState<ClientSnapshot | null>(null);
  const [busy, setBusy] = useState(false);
  const historyRef = useRef<ChatMessage[]>([]);
  const idRef = useRef(0);
  const clientRef = useRef<AiConnect | null>(null);

  // subscribe() does not replay the current state, so read client.state first.
  useEffect(() => {
    const client = getClient();
    if (!client) return;
    clientRef.current = client;
    setSnapshot(snapshotOf(client));
    const unsubscribe = client.subscribe(() => setSnapshot(snapshotOf(client)));
    const unsubscribeLocal = client.onLocalAccessChange(() => setSnapshot(snapshotOf(client)));
    return () => {
      unsubscribe();
      unsubscribeLocal();
    };
  }, []);

  const connect = useCallback(async () => {
    const client = getClient();
    if (!client) return;
    // connect() resolves even when the visitor declines; the state carries the outcome.
    try {
      await client.connect();
      setSnapshot(snapshotOf(client));
    } catch {
      setSnapshot({ ...snapshotOf(client), state: { status: 'error', message: 'connection-failed' } });
    }
  }, []);

  const handOverToApp = useCallback(async () => {
    const client = getClient();
    if (!client) return;
    try {
      await client.handOverToApp();
    } catch {
      setSnapshot(snapshotOf(client));
    }
  }, []);

  const signIn = useCallback(async (account: WebAccountId) => {
    const client = getClient();
    if (!client) return;
    try {
      await client.signIn(account);
      setSnapshot(snapshotOf(client));
    } catch {
      setSnapshot(snapshotOf(client));
    }
  }, []);

  const disconnect = useCallback(async () => {
    const client = getClient();
    if (client) {
      try {
        await client.disconnect();
      } catch {
        /* wallet locked: state unchanged */
      }
    }
    setSnapshot((prev) => (client ? snapshotOf(client) : prev));
  }, []);

  const send = useCallback(
    async (question: string) => {
      const trimmed = question.trim();
      if (!trimmed || busy) return;
      const client = getClient();
      const endpoint = resolveMcpEndpoint();
      if (!client || !endpoint) {
        setTurns((prev) => [
          ...prev,
          { id: ++idRef.current, question: trimmed, answer: '', streaming: false, error: 'not-configured', toolNames: [] },
        ]);
        return;
      }
      const state = client.state;
      if (state.status !== 'connected') {
        setTurns((prev) => [
          ...prev,
          { id: ++idRef.current, question: trimmed, answer: '', streaming: false, error: 'not-connected', toolNames: [] },
        ]);
        return;
      }

      const turnId = ++idRef.current;
      setTurns((prev) => [...prev, { id: turnId, question: trimmed, answer: '', streaming: true, error: null, toolNames: [] }]);
      setBusy(true);
      const tools = new McpToolSource(endpoint, 'hasan-portfolio');

      try {
        const messages: ChatMessage[] = [
          { role: 'system', content: SYSTEM_PROMPTS[locale] },
          ...historyRef.current,
          { role: 'user', content: trimmed },
        ];

        let assistantText = '';
        const added = await runConversation({
          session: state.session,
          messages,
          tools,
          maxSteps: 4,
          onText: (delta) => {
            assistantText += delta;
            setTurns((prev) => prev.map((t) => (t.id === turnId ? { ...t, answer: assistantText } : t)));
          },
          onToolCall: (call) => {
            setTurns((prev) =>
              prev.map((t) => (t.id === turnId ? { ...t, toolNames: [...t.toolNames, call.name] } : t))
            );
          },
        });

        const answer = finalAnswer(added);
        const finalText = answer?.content ?? assistantText;
        historyRef.current = [
          ...historyRef.current,
          { role: 'user' as const, content: trimmed },
          { role: 'assistant' as const, content: finalText },
        ].slice(-12);

        setTurns((prev) => prev.map((t) => (t.id === turnId ? { ...t, answer: finalText, streaming: false } : t)));
      } catch (err) {
        const message = err instanceof Error ? err.message : 'unknown-error';
        setTurns((prev) =>
          prev.map((t) => (t.id === turnId ? { ...t, streaming: false, error: message, answer: t.answer } : t))
        );
      } finally {
        setBusy(false);
      }
    },
    [busy, locale]
  );

  const clear = useCallback(() => {
    historyRef.current = [];
    setTurns([]);
  }, []);

  return {
    turns,
    snapshot,
    busy,
    connected: snapshot?.state.status === 'connected',
    send,
    connect,
    handOverToApp,
    signIn,
    disconnect,
    clear,
  };
}
