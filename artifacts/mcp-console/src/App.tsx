import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider, useQueryClient } from '@tanstack/react-query';
import { ClerkProvider, SignIn, SignUp, useAuth, useClerk } from '@clerk/react';
import { publishableKeyFromHost } from '@clerk/shared/keys';
import { shadcn } from '@clerk/themes';
import {
  useGetMcpSummary,
  useListMcpTools,
  useUpdateMcpTool,
  useListMcpAuditEvents,
  useGetMcpConfig,
  useUpdateMcpConfig,
  useHealthCheck,
  useListMcpAccessTokens,
  useCreateMcpAccessToken,
  useRevokeMcpAccessToken,
  getGetMcpSummaryQueryKey,
  getListMcpToolsQueryKey,
  getListMcpAuditEventsQueryKey,
  getGetMcpConfigQueryKey,
  getListMcpAccessTokensQueryKey,
} from '@workspace/api-client-react';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  Clock3,
  Code2,
  Copy,
  Database,
  ExternalLink,
  Github,
  LockKeyhole,
  KeyRound,
  Menu,
  RefreshCw,
  ShieldCheck,
  ShieldX,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Link, Redirect, Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { ErrorBoundary } from '@/components/error-boundary';
import DemoConsole from '@/components/demo-console';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient();
const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
const clerkPubKey = publishableKeyFromHost(window.location.hostname, import.meta.env.VITE_CLERK_PUBLISHABLE_KEY);
const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL;

if (!clerkPubKey) throw new Error('Missing VITE_CLERK_PUBLISHABLE_KEY in .env file');

function stripBase(path: string) {
  return basePath && path.startsWith(basePath) ? path.slice(basePath.length) || '/' : path;
}

const clerkAppearance = {
  theme: shadcn,
  cssLayerName: 'clerk',
  options: {
    logoPlacement: 'inside' as const,
    logoLinkUrl: basePath || '/',
    logoImageUrl: `${window.location.origin}${basePath}/logo.svg`,
  },
  variables: {
    colorPrimary: '#28785b',
    colorForeground: '#253044',
    colorMutedForeground: '#697486',
    colorDanger: '#b74c42',
    colorBackground: '#fbfaf6',
    colorInput: '#fbfaf6',
    colorInputForeground: '#253044',
    colorNeutral: '#d8d8cf',
    fontFamily: 'DM Sans, sans-serif',
    borderRadius: '0.7rem',
  },
  elements: {
    rootBox: 'w-full flex justify-center',
    cardBox: 'bg-[#fbfaf6] rounded-2xl w-[440px] max-w-full overflow-hidden border border-[#deded5]',
    card: '!shadow-none !border-0 !bg-transparent !rounded-none',
    footer: '!shadow-none !border-0 !bg-transparent !rounded-none',
    headerTitle: 'text-[#253044] font-semibold tracking-tight',
    headerSubtitle: 'text-[#697486]',
    socialButtonsBlockButtonText: 'text-[#253044] font-medium',
    formFieldLabel: 'text-[#39465a] font-medium',
    footerActionLink: 'text-[#28785b] font-semibold',
    footerActionText: 'text-[#697486]',
    dividerText: 'text-[#697486]',
    identityPreviewEditButton: 'text-[#28785b]',
    formFieldSuccessText: 'text-[#28785b]',
    alertText: 'text-[#8e3f38]',
    logoBox: 'rounded-lg',
    logoImage: 'rounded-lg',
    socialButtonsBlockButton: 'border-[#deded5] bg-[#fbfaf6] hover:bg-[#f0efe8]',
    formButtonPrimary: 'bg-[#28785b] hover:bg-[#1d6249] text-white',
    formFieldInput: 'bg-[#fbfaf6] border-[#d8d8cf] text-[#253044]',
    footerAction: 'border-t border-[#e5e3da]',
    dividerLine: 'bg-[#deded5]',
    alert: 'bg-[#f9e9e5] border-[#e8c5be]',
    otpCodeFieldInput: 'bg-[#fbfaf6] border-[#d8d8cf] text-[#253044]',
    formFieldRow: 'gap-1.5',
    main: 'gap-5',
  },
};

function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-3" data-testid="link-brand">
      <span className={`grid h-9 w-9 place-items-center rounded-[11px] ${light ? 'bg-[#7ec3a3] text-[#18241f]' : 'bg-[#2f8063] text-[#f7f5ed]'}`}>
        <Code2 size={19} strokeWidth={2.2} />
      </span>
      <span className={`font-display text-[16px] font-bold tracking-[-.04em] ${light ? 'text-[#f2f1e9]' : 'text-[#263044]'}`}>
        field<span className={light ? 'text-[#7ec3a3]' : 'text-[#2f8063]'}>.works</span>
      </span>
    </Link>
  );
}

function Home() {
  return (
    <main className="min-h-[100dvh] bg-[#202a3a] text-[#f4f2e9]">
      <header className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-6 md:px-10">
        <Brand light />
        <div className="flex items-center gap-3">
          <Link href="/sign-in" className="rounded-lg px-4 py-2.5 text-sm font-semibold text-[#d7dce0] transition hover:bg-white/5" data-testid="link-sign-in">Sign in</Link>
          <Link href="/sign-up" className="inline-flex items-center gap-2 rounded-lg bg-[#78bd9e] px-4 py-2.5 text-sm font-bold text-[#18251f] transition hover:bg-[#91cfb0]" data-testid="link-sign-up">Create account <ArrowRight size={15} /></Link>
        </div>
      </header>
      <section className="mx-auto grid max-w-[1240px] items-center gap-14 px-6 pb-20 pt-12 md:grid-cols-[1.1fr_.9fr] md:px-10 md:pb-28 md:pt-20">
        <div className="enter">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#445064] bg-[#2a3547] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[.14em] text-[#a9cdbb]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#79c09f]" /> CONTROL PLANE / MCP
          </div>
          <h1 className="max-w-[680px] font-display text-[clamp(3rem,7.3vw,6.25rem)] font-semibold leading-[.98] tracking-[-.075em]">
            Know what your agents can <span className="text-[#7ec3a3]">touch.</span>
          </h1>
          <p className="mt-7 max-w-[480px] text-[16px] leading-7 text-[#b9c1cb] md:text-[18px]">
            A clear line of sight across active MCP tools, approved public sources, and every request that crossed the boundary.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/demo" className="inline-flex items-center gap-2 rounded-lg bg-[#78bd9e] px-5 py-3.5 text-sm font-bold text-[#18251f] transition hover:bg-[#91cfb0]" data-testid="link-landing-demo">Try the interactive demo <ArrowRight size={16} /></Link>
            <Link href="/sign-up" className="rounded-lg border border-[#536074] px-5 py-3.5 text-sm font-semibold text-[#e1e4e3] transition hover:bg-white/5" data-testid="link-landing-start">Create account</Link>
          </div>
          <div className="mt-12 flex items-center gap-3 text-[12px] text-[#a9b2bf]">
            <LockKeyhole size={14} className="text-[#7ec3a3]" />
            Session-cookie auth · Public-source scope · Traceable by correlation ID
          </div>
        </div>
        <div className="enter-late relative">
          <div className="absolute -inset-5 rounded-[28px] border border-[#667487]/25" />
          <div className="relative overflow-hidden rounded-[22px] border border-[#4a586b] bg-[#263244] shadow-[0_28px_80px_rgba(8,15,27,.34)]">
              <div className="flex items-center justify-between border-b border-[#3a4659] px-5 py-4">
              <div className="flex items-center gap-2 text-[12px] font-semibold text-[#e1e5e4]"><Activity size={15} className="text-[#80c4a4]" /> Illustrative runtime view</div>
              <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[.12em] text-[#c6b384]"><i className="h-1.5 w-1.5 rounded-full bg-[#d7ba78]" /> sample data</span>
            </div>
            <div className="grid grid-cols-2 gap-px bg-[#3b475a]">
              {[['TOOLS ACTIVE', '08', 'of 12 allowed'], ['CALLS TODAY', '1,284', 'across 3 sources'], ['BLOCKED', '03', 'policy enforced'], ['AUDIT TRAIL', 'LIVE', 'last event 2s ago']].map(([label, value, note], i) => (
                <div key={label} className="bg-[#263244] px-5 py-5">
                  <p className="font-mono text-[9px] tracking-[.14em] text-[#8c9aab]">{label}</p>
                  <p className={`mt-3 font-display text-[28px] font-semibold tracking-[-.05em] ${i === 2 ? 'text-[#e3a18f]' : 'text-[#f3f2e9]'}`}>{value}</p>
                  <p className="mt-1 text-[11px] text-[#9ca7b4]">{note}</p>
                </div>
              ))}
            </div>
            <div className="px-5 py-4">
              <div className="mb-3 flex items-center justify-between text-[10px] font-medium text-[#a7b0bb]"><span>Example request</span><span className="font-mono">sample trace</span></div>
              <div className="flex items-center justify-between rounded-lg border border-[#3e4b5d] bg-[#202b3b] p-3">
                <div className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-md bg-[#304d44] text-[#95ceb0]"><Database size={15} /></span><div><p className="text-[11px] font-semibold text-[#e6e7e1]">postgres.query</p><p className="mt-1 font-mono text-[9px] text-[#8b99a9]">SELECT · 42ms</p></div></div>
                <span className="rounded-full border border-[#456354] bg-[#294338] px-2.5 py-1 font-mono text-[9px] uppercase tracking-wide text-[#a3d2b8]">allowed</span>
              </div>
              <div className="mt-3 flex items-center gap-2 font-mono text-[9px] text-[#92a0ae]"><ShieldCheck size={12} className="text-[#8fc6a8]" /> Policy decision and execution are in the same record.</div>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-[#4a586b] bg-[#2a3547] px-4 py-3 shadow-xl sm:block">
            <p className="font-mono text-[9px] uppercase tracking-widest text-[#8fa0b0]">source scope</p>
            <p className="mt-1.5 flex items-center gap-2 text-[11px] font-semibold text-[#e6e7e1]"><Github size={13} className="text-[#9cbaa9]" /> example / public-repo <span className="text-[#84c5a4]">only</span></p>
          </div>
        </div>
      </section>
      <section id="overview" className="border-y border-[#414c5d] bg-[#263244]">
        <div className="mx-auto grid max-w-[1240px] gap-9 px-6 py-12 md:grid-cols-[.8fr_1.2fr] md:px-10 md:py-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[.16em] text-[#8cc5a6]">A narrower control surface</p>
            <h2 className="mt-4 max-w-sm font-display text-3xl font-semibold leading-tight tracking-[-.055em]">Less guesswork between an agent and production.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { n: '01', title: 'See what is live', copy: 'One allowlist. Clear source and risk labels. Changes take effect with a deliberate switch.' },
              { n: '02', title: 'Set the boundary', copy: 'Scope GitHub access to a single public repository. Private content stays out of reach.' },
              { n: '03', title: 'Follow the trail', copy: 'Inspect outcomes, timings, summaries, and stable correlation IDs for every request.' },
            ].map((item) => <article key={item.n} className="border-t border-[#556174] pt-4"><p className="font-mono text-[10px] text-[#84c3a1]">{item.n}</p><h3 className="mt-4 text-[13px] font-bold text-[#eef0e9]">{item.title}</h3><p className="mt-2 text-[12px] leading-5 text-[#acb6c1]">{item.copy}</p></article>)}
          </div>
        </div>
      </section>
      <footer className="mx-auto flex max-w-[1240px] flex-col gap-4 px-6 py-7 text-[11px] text-[#93a0ae] sm:flex-row sm:items-center sm:justify-between md:px-10">
        <Brand light />
        <span>Operational clarity for agent infrastructure.</span>
        <Link href="/sign-in" className="inline-flex items-center gap-1.5 text-[#c6d0d1] transition hover:text-white" data-testid="link-footer-sign-in">Console sign in <ArrowUpRight size={13} /></Link>
      </footer>
    </main>
  );
}

function HomeRedirect() {
  const { isLoaded, isSignedIn } = useAuth();
  if (!isLoaded) return <AuthPage><p className="text-xs text-[#c6d0d1]">Checking secure session…</p></AuthPage>;
  return isSignedIn ? <Redirect to="/console" /> : <Home />;
}

function ProtectedConsole() {
  const { isLoaded, isSignedIn } = useAuth();
  if (!isLoaded) return <AuthPage><p className="text-xs text-[#c6d0d1]">Checking secure session…</p></AuthPage>;
  return isSignedIn ? <ConsolePage /> : <Redirect to="/" />;
}

function SignInPage() {
  return <AuthPage><SignIn routing="path" path={`${basePath}/sign-in`} signUpUrl={`${basePath}/sign-up`} /></AuthPage>;
}

function SignUpPage() {
  return <AuthPage><SignUp routing="path" path={`${basePath}/sign-up`} signInUrl={`${basePath}/sign-in`} /></AuthPage>;
}

function AuthPage({ children }: { children: ReactNode }) {
  return (
    <main className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#202a3a] px-4 py-12">
      <div className="absolute left-[-100px] top-[-100px] h-[360px] w-[360px] rounded-full border border-[#526176]/25" />
      <div className="absolute bottom-[-150px] right-[-100px] h-[420px] w-[420px] rounded-full border border-[#526176]/25" />
      <div className="relative z-10 mb-7"><Brand light /></div>
      <div className="relative z-10">{children}</div>
      <p className="relative z-10 mt-6 font-mono text-[9px] uppercase tracking-[.17em] text-[#9aa6b2]">Secure access · MCP Control Plane</p>
      <p className="relative z-10 mt-2 max-w-sm text-center text-[10px] leading-4 text-[#9aa6b2]">Console access requires a verified email address on the server’s admin allowlist.</p>
    </main>
  );
}

function StatusDot({ ready, label }: { ready?: boolean; label: string }) {
  return <span className="inline-flex items-center gap-2 text-[11px] text-[#677386]" data-testid={`status-${label.toLowerCase().replaceAll(' ', '-')}`}><i className={`h-1.5 w-1.5 rounded-full ${ready ? 'bg-[#388362]' : 'bg-[#c58156]'}`} />{label}</span>;
}

function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-[#e8e7df] ${className}`} />;
}

function ConsolePage() {
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();
  const { signOut, user } = useClerk();
  const summary = useGetMcpSummary();
  const tools = useListMcpTools();
  const audit = useListMcpAuditEvents({ limit: 20 }, { query: { refetchInterval: 5000 } });
  const config = useGetMcpConfig();
  const health = useHealthCheck();
  const accessTokens = useListMcpAccessTokens();
  const toggleTool = useUpdateMcpTool();
  const saveConfig = useUpdateMcpConfig();
  const createAccessToken = useCreateMcpAccessToken();
  const revokeAccessToken = useRevokeMcpAccessToken();
  const [activeSection, setActiveSection] = useState('overview');
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);
  const [owner, setOwner] = useState('');
  const [repo, setRepo] = useState('');
  const [feedback, setFeedback] = useState('');
  const [tokenName, setTokenName] = useState('');
  const [newToken, setNewToken] = useState<string | null>(null);
  const [mobileNav, setMobileNav] = useState(false);
  const initializedConfig = useRef(false);

  useEffect(() => {
    if (config.data && !initializedConfig.current) {
      initializedConfig.current = true;
      setOwner(config.data.githubOwner);
      setRepo(config.data.githubRepo);
    }
  }, [config.data]);

  const toolNames = useMemo(() => new Map((tools.data ?? []).map((tool) => [tool.id, tool.name])), [tools.data]);
  const summaryData = summary.data;
  const events = audit.data ?? [];
  const navItems = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'tools', label: 'Tool access', icon: SlidersHorizontal },
    { id: 'sources', label: 'Source scope', icon: Github },
    { id: 'clients', label: 'MCP clients', icon: KeyRound },
    { id: 'audit', label: 'Request audit', icon: ShieldCheck },
  ];

  function invalidateControlData() {
    void queryClient.invalidateQueries({ queryKey: getGetMcpSummaryQueryKey() });
    void queryClient.invalidateQueries({ queryKey: getListMcpToolsQueryKey() });
    void queryClient.invalidateQueries({ queryKey: getListMcpAuditEventsQueryKey({ limit: 20 }) });
  }

  function submitScope(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback('');
    saveConfig.mutate({ data: { githubOwner: owner.trim(), githubRepo: repo.trim() } }, {
      onSuccess: (result) => {
        queryClient.setQueryData(getGetMcpConfigQueryKey(), result);
        setFeedback('Repository scope updated.');
        void queryClient.invalidateQueries({ queryKey: getGetMcpConfigQueryKey() });
        invalidateControlData();
      },
      onError: () => setFeedback('Could not update the repository scope. Check the values and try again.'),
    });
  }

  function switchTool(toolId: string, enabled: boolean) {
    toggleTool.mutate({ toolId, data: { enabled } }, {
      onSuccess: () => {
        invalidateControlData();
        setFeedback(enabled ? 'Tool enabled.' : 'Tool disabled.');
      },
      onError: () => setFeedback('Change not applied. The previous tool state is unchanged.'),
    });
  }

  function createClientToken(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNewToken(null);
    createAccessToken.mutate({ data: { name: tokenName.trim() } }, {
      onSuccess: (result) => {
        setNewToken(result.token);
        setTokenName('');
        void queryClient.invalidateQueries({ queryKey: getListMcpAccessTokensQueryKey() });
      },
    });
  }

  function revokeClientToken(id: string) {
    revokeAccessToken.mutate({ id }, {
      onSuccess: () => {
        void queryClient.invalidateQueries({ queryKey: getListMcpAccessTokensQueryKey() });
        setFeedback('MCP client token revoked.');
      },
      onError: () => setFeedback('Token could not be revoked. Its current state is unchanged.'),
    });
  }

  const loading = summary.isLoading && tools.isLoading;
  const hasError = summary.isError || tools.isError;
  const latest = events[0];

  return (
    <div className="min-h-[100dvh] bg-[#f3f2ec] text-[#263044]">
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[250px] flex-col bg-[#222d3e] text-[#d8dee2] transition-transform duration-200 lg:translate-x-0 ${mobileNav ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-[72px] items-center justify-between border-b border-[#3c4858] px-6">
          <Brand light />
          <button type="button" className="rounded-md p-2 text-[#aab5bd] hover:bg-white/5 lg:hidden" onClick={() => setMobileNav(false)} aria-label="Close navigation" data-testid="button-close-navigation"><X size={17} /></button>
        </div>
        <div className="px-4 pt-7">
          <p className="px-3 font-mono text-[9px] uppercase tracking-[.17em] text-[#8392a1]">Control plane</p>
          <nav className="mt-3 space-y-1" aria-label="Console sections">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button key={id} type="button" onClick={() => { setActiveSection(id); setMobileNav(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[12px] font-semibold transition ${activeSection === id ? 'bg-[#354356] text-[#f0f1e8]' : 'text-[#acb7c1] hover:bg-white/5 hover:text-white'}`} data-testid={`nav-${id}`}>
                <Icon size={15} className={activeSection === id ? 'text-[#85c4a5]' : 'text-[#8e9ba9]'} />{label}
                {id === 'audit' && <span className="ml-auto rounded-full bg-[#445164] px-2 py-0.5 font-mono text-[9px] text-[#c8d0d2]">{events.length}</span>}
              </button>
            ))}
          </nav>
        </div>
        <div className="mt-auto px-5 pb-5">
          <div className="mb-4 rounded-xl border border-[#3e4b5d] bg-[#293547] p-4">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-[#e1e4df]"><ShieldCheck size={14} className="text-[#83c4a4]" /> Boundary status</div>
            <p className="mt-2 text-[10px] leading-4 text-[#9eabb7]">Only approved tools and public source scope are available to agents.</p>
            <div className="mt-3 border-t border-[#414e60] pt-3"><StatusDot ready={health.data?.status === 'ok'} label={health.data?.status === 'ok' ? 'Control plane healthy' : health.isLoading ? 'Checking health' : 'Health unavailable'} /></div>
          </div>
          <div className="flex items-center gap-3 border-t border-[#3c4858] pt-4">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#425063] font-display text-[11px] font-bold text-[#d9e8df]">{user?.firstName?.slice(0, 1) ?? 'O'}</div>
            <div className="min-w-0 flex-1"><p className="truncate text-[11px] font-semibold text-[#e1e5e3]">{user?.fullName ?? 'Operations user'}</p><p className="mt-0.5 truncate text-[9px] text-[#95a2ae]">Infrastructure team</p></div>
            <button type="button" onClick={() => signOut({ redirectUrl: basePath || '/' })} className="rounded-md px-2 py-1.5 text-[10px] font-semibold text-[#a9b4bf] hover:bg-white/5 hover:text-white" data-testid="button-sign-out">Sign out</button>
          </div>
        </div>
      </aside>
      {mobileNav && <button type="button" aria-label="Close navigation overlay" className="fixed inset-0 z-30 bg-[#16202d]/45 lg:hidden" onClick={() => setMobileNav(false)} data-testid="button-navigation-overlay" />}

      <div className="lg:pl-[250px]">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-[#deddd4] bg-[#f8f7f2]/95 px-5 backdrop-blur-md md:px-9">
          <div className="flex items-center gap-3">
            <button type="button" className="rounded-md p-2 text-[#5b6878] hover:bg-[#eae9e1] lg:hidden" onClick={() => setMobileNav(true)} aria-label="Open navigation" data-testid="button-open-navigation"><Menu size={18} /></button>
            <div><p className="font-mono text-[9px] uppercase tracking-[.16em] text-[#808a97]">Infrastructure / MCP</p><h1 className="mt-1 text-[14px] font-bold tracking-[-.02em] text-[#283347]">Control plane</h1></div>
          </div>
          <div className="flex items-center gap-3 md:gap-5">
            <span className="hidden items-center gap-2 border-r border-[#deddd4] pr-5 text-[11px] text-[#6c7787] sm:inline-flex"><span className="h-1.5 w-1.5 rounded-full bg-[#3c8a66]" /> Live environment</span>
            <button type="button" onClick={() => { void Promise.all([summary.refetch(), tools.refetch(), audit.refetch(), config.refetch(), health.refetch()]); }} className="inline-flex items-center gap-2 rounded-md border border-[#d8d8cf] bg-[#fbfaf6] px-3 py-2 text-[10px] font-semibold text-[#505d6f] transition hover:bg-white" data-testid="button-refresh"><RefreshCw size={13} /> <span className="hidden sm:inline">Refresh</span></button>
          </div>
        </header>

        <main className="mx-auto max-w-[1440px] px-5 pb-16 pt-7 md:px-9 md:pt-9">
          {hasError && <div role="alert" className="mb-5 flex items-center justify-between rounded-lg border border-[#e8c5be] bg-[#fbefec] px-4 py-3 text-[12px] text-[#8d4039]" data-testid="status-load-error"><span className="flex items-center gap-2"><CircleAlert size={15} />Some control-plane data could not be loaded.</span><button type="button" onClick={() => { void Promise.all([summary.refetch(), tools.refetch(), audit.refetch(), config.refetch()]); }} className="font-semibold underline underline-offset-2">Retry</button></div>}
          <section id="overview" className="scroll-mt-24 enter">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div><div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[.16em] text-[#818c9a]"><span>Workspace</span><span className="text-[#bbc0c3]">/</span><span className="text-[#347a5c]">Agent runtime</span></div><h2 className="mt-3 font-display text-[29px] font-bold tracking-[-.055em] text-[#273247] md:text-[34px]">Good to see you, {user?.firstName ?? 'operator'}.</h2><p className="mt-1.5 text-[12px] text-[#687486]">A live view of your MCP access boundary and recent activity.</p></div>
              <div className="flex items-center gap-2 rounded-md border border-[#deddd4] bg-[#faf9f4] px-3 py-2"><Activity size={13} className="text-[#397f60]" /><span className="text-[10px] font-semibold text-[#596679]">Operational status</span><span className="mx-1 h-3 w-px bg-[#d9d9d0]" /><StatusDot ready={health.data?.status === 'ok'} label={health.data?.status === 'ok' ? 'Healthy' : health.isLoading ? 'Checking' : 'Unavailable'} /></div>
            </div>
            <div className="mt-7 grid grid-cols-2 gap-3 xl:grid-cols-4">
              <MetricCard label="Enabled tools" value={summaryData ? `${summaryData.enabledTools}` : undefined} hint={summaryData ? `of ${summaryData.totalTools} allowlisted` : 'Active tool access'} icon={<SlidersHorizontal size={15} />} trend={summaryData ? `${summaryData.totalTools - summaryData.enabledTools} disabled` : undefined} />
              <MetricCard label="Calls today" value={summaryData ? summaryData.callsToday.toLocaleString() : undefined} hint="Requests across all sources" icon={<Activity size={15} />} />
              <MetricCard label="Blocked calls" value={summaryData ? summaryData.blockedCalls.toLocaleString() : undefined} hint="Policy prevented execution" icon={<ShieldX size={15} />} warning={(summaryData?.blockedCalls ?? 0) > 0} />
              <MetricCard label="Last request" value={latest ? formatRelative(latest.timestamp) : audit.isLoading ? undefined : 'No events'} hint={latest ? toolNames.get(latest.toolId) ?? latest.toolId : 'Waiting for first request'} icon={<Clock3 size={15} />} />
            </div>
            <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
              <div className="rounded-xl border border-[#deddd4] bg-[#fbfaf6] p-4 md:p-5">
                <div className="flex items-center justify-between">
                  <div><h3 className="text-[12px] font-bold text-[#303c50]">Source readiness</h3><p className="mt-1 text-[10px] text-[#7b8592]">Connected services available to the runtime</p></div>
                  <span className="font-mono text-[9px] uppercase tracking-[.12em] text-[#87919c]">2 sources</span>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <SourceReady icon={<Database size={15} />} label="PostgreSQL" description="Database connection" ready={summaryData?.postgresReady} loading={summary.isLoading} />
                  <SourceReady icon={<Github size={15} />} label="GitHub" description="Public repository only" ready={summaryData?.githubReady} loading={summary.isLoading} />
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-xl bg-[#2b3748] p-5 text-[#e8e9e3]">
                <div className="flex items-start justify-between"><div><p className="font-mono text-[9px] uppercase tracking-[.15em] text-[#9bb9a8]">Security posture</p><h3 className="mt-2 text-[14px] font-bold tracking-[-.02em]">Bounded by design.</h3></div><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#394a51] text-[#98c8ac]"><ShieldCheck size={17} /></span></div>
                <p className="mt-3 max-w-sm text-[11px] leading-5 text-[#b5bec7]">Tool access is explicitly allowlisted. GitHub scope is limited to public source content.</p>
                <button type="button" onClick={() => { setActiveSection('sources'); document.getElementById('sources')?.scrollIntoView({ behavior: 'smooth' }); }} className="mt-4 inline-flex w-fit items-center gap-2 text-[10px] font-semibold text-[#9dd0b2] hover:text-[#c3e4d0]" data-testid="button-review-scope">Review source scope <ArrowRight size={13} /></button>
              </div>
            </div>
          </section>

          <section id="tools" className="scroll-mt-24 mt-9 enter-late">
            <SectionHeading eyebrow="Permission surface" title="Tool access" description="Each capability is individually controlled. High-impact operations are marked guarded." trailing={<span className="rounded-full border border-[#dadbd2] bg-[#fbfaf6] px-2.5 py-1 font-mono text-[9px] text-[#687486]">{tools.data?.length ?? '—'} TOOLS</span>} />
            <div className="mt-4 overflow-hidden rounded-xl border border-[#deddd4] bg-[#fbfaf6]">
              <div className="hidden grid-cols-[minmax(240px,1.5fr)_130px_100px_1fr_100px] gap-4 border-b border-[#e5e4dc] bg-[#f7f6f0] px-5 py-3 font-mono text-[9px] uppercase tracking-[.12em] text-[#87909b] md:grid">
                <span>Capability</span><span>Source</span><span>Risk</span><span>Access state</span><span className="text-right">Enabled</span>
              </div>
              {tools.isLoading ? <div className="space-y-3 p-5" aria-label="Loading tools">{[0, 1, 2].map((item) => <Skeleton key={item} className="h-[58px] w-full" />)}</div> : tools.isError ? <InlineError onRetry={() => void tools.refetch()} label="Tool access could not be loaded." /> : !tools.data?.length ? <EmptyState title="No tools are allowlisted" copy="When tools are configured for this runtime, their permissions will appear here." /> : tools.data.map((tool) => (
                <div key={tool.id} className="grid gap-3 border-b border-[#e9e8e1] px-4 py-4 last:border-0 md:grid-cols-[minmax(240px,1.5fr)_130px_100px_1fr_100px] md:items-center md:gap-4 md:px-5" data-testid={`row-tool-${tool.id}`}>
                  <div className="flex min-w-0 items-start gap-3"><span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg ${tool.source === 'github' ? 'bg-[#eceee9] text-[#4d665b]' : 'bg-[#e6ede9] text-[#337453]'}`}>{tool.source === 'github' ? <Github size={15} /> : <Database size={15} />}</span><div className="min-w-0"><p className="truncate text-[12px] font-bold text-[#2f3c50]" data-testid={`text-tool-name-${tool.id}`}>{tool.name}</p><p className="mt-1 line-clamp-2 text-[10px] leading-4 text-[#7b8592]">{tool.description}</p></div></div>
                  <div className="flex items-center gap-1.5 text-[10px] text-[#667386] md:block"><span className="font-mono text-[8px] uppercase text-[#98a0a8] md:hidden">Source · </span>{tool.source}</div>
                  <div><span className={`inline-flex rounded-md px-2 py-1 font-mono text-[9px] uppercase tracking-wide ${tool.riskLevel === 'guarded' ? 'bg-[#f5e9dd] text-[#996039]' : 'bg-[#e8eee8] text-[#4a765e]'}`}>{tool.riskLevel}</span></div>
                  <div className="flex items-center gap-2 text-[10px] text-[#727d8c]"><span className={`h-1.5 w-1.5 rounded-full ${tool.enabled ? 'bg-[#438460]' : 'bg-[#b5b7b4]'}`} />{tool.enabled ? 'Available to agents' : 'Unavailable'}</div>
                  <div className="flex items-center justify-between md:justify-end"><span className="font-mono text-[8px] uppercase text-[#98a0a8] md:hidden">Enable tool</span><button type="button" role="switch" aria-checked={tool.enabled} disabled={toggleTool.isPending} onClick={() => switchTool(tool.id, !tool.enabled)} className={`relative h-[22px] w-[39px] shrink-0 rounded-full transition disabled:cursor-wait disabled:opacity-60 ${tool.enabled ? 'bg-[#347b5b]' : 'bg-[#c7c9c4]'}`} data-testid={`switch-tool-${tool.id}`} aria-label={`${tool.enabled ? 'Disable' : 'Enable'} ${tool.name}`}><span className={`absolute top-[3px] h-4 w-4 rounded-full bg-[#fffefa] shadow-sm transition-transform ${tool.enabled ? 'translate-x-[20px]' : 'translate-x-[3px]'}`} /></button></div>
                </div>
              ))}
            </div>
            {feedback && <p className={`mt-2 text-[10px] ${feedback.includes('not applied') || feedback.includes('Could not') ? 'text-[#a34f43]' : 'text-[#397b5c]'}`} role="status" data-testid="status-action-feedback">{feedback}</p>}
          </section>

          <section id="sources" className="scroll-mt-24 mt-10">
            <SectionHeading eyebrow="Public-source policy" title="GitHub repository scope" description="Keep agent discovery narrow. Only public repositories are supported by this control plane." />
            <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_280px]">
              <form onSubmit={submitScope} className="rounded-xl border border-[#deddd4] bg-[#fbfaf6] p-5 md:p-6">
                <div className="flex items-start gap-3 border-b border-[#e6e5dd] pb-4"><span className="grid h-9 w-9 place-items-center rounded-lg bg-[#edf0ea] text-[#526759]"><Github size={17} /></span><div><h3 className="text-[12px] font-bold text-[#303c50]">Approved public repository</h3><p className="mt-1 text-[10px] text-[#7b8592]">Requests outside this repository scope are not available.</p></div></div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <label className="block"><span className="mb-1.5 block text-[10px] font-semibold text-[#596679]">Owner or organization</span><input value={owner} onChange={(event) => setOwner(event.target.value)} required maxLength={39} pattern="[A-Za-z0-9-]+" placeholder="e.g. fieldworks" className="h-10 w-full rounded-md border border-[#d8d8cf] bg-[#fdfcf8] px-3 text-[12px] text-[#283347] outline-none transition placeholder:text-[#a6abb1] focus:border-[#549274] focus:ring-2 focus:ring-[#72aa8d]/20" data-testid="input-github-owner" /></label>
                  <label className="block"><span className="mb-1.5 block text-[10px] font-semibold text-[#596679]">Repository</span><input value={repo} onChange={(event) => setRepo(event.target.value)} required maxLength={100} pattern="[A-Za-z0-9._-]+" placeholder="e.g. public-docs" className="h-10 w-full rounded-md border border-[#d8d8cf] bg-[#fdfcf8] px-3 text-[12px] text-[#283347] outline-none transition placeholder:text-[#a6abb1] focus:border-[#549274] focus:ring-2 focus:ring-[#72aa8d]/20" data-testid="input-github-repo" /></label>
                </div>
                <div className="mt-4 flex flex-col justify-between gap-3 border-t border-[#e6e5dd] pt-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-2 text-[10px] leading-4 text-[#798391]"><LockKeyhole size={13} className="mt-0.5 shrink-0 text-[#4a8063]" /><span>Public-only access. Private repository contents are never requested.</span></div>
                  <button type="submit" disabled={saveConfig.isPending || !owner.trim() || !repo.trim()} className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-[#2f7959] px-4 text-[10px] font-bold text-white transition hover:bg-[#26664b] disabled:cursor-not-allowed disabled:opacity-55" data-testid="button-save-scope">{saveConfig.isPending ? <RefreshCw size={13} className="animate-spin" /> : <Check size={13} />}{saveConfig.isPending ? 'Saving scope' : 'Save scope'}</button>
                </div>
                {feedback && <p className={`mt-3 text-[10px] ${feedback.includes('Could not') ? 'text-[#a34f43]' : 'text-[#397b5c]'}`} role="status" data-testid="status-scope-feedback">{feedback}</p>}
              </form>
              <aside className="rounded-xl border border-[#deddd4] bg-[#f8f7f1] p-5">
                <div className="flex items-center justify-between"><p className="font-mono text-[9px] uppercase tracking-[.15em] text-[#858f9a]">Current scope</p><span className="rounded-full bg-[#e5eee7] px-2 py-1 font-mono text-[8px] uppercase tracking-wider text-[#447456]">public only</span></div>
                {config.isLoading ? <div className="mt-4 space-y-2"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-3 w-1/2" /></div> : config.isError ? <p className="mt-4 text-[10px] text-[#a34f43]">Scope details unavailable.</p> : <><p className="mt-4 break-all font-mono text-[13px] font-medium text-[#2c3b4d]" data-testid="text-current-scope">{config.data?.githubOwner || '—'} / {config.data?.githubRepo || '—'}</p><div className="mt-4 flex items-center gap-2 border-t border-[#e2e1d9] pt-3 text-[10px] text-[#6f7a89]"><CircleCheck size={13} className="text-[#498565]" /> GitHub mode: <span className="font-mono text-[#4d5d6d]">{config.data?.githubMode ?? 'public_only'}</span></div></>}
                <a href={owner && repo ? `https://github.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}` : 'https://github.com'} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#39785d] hover:text-[#245b44]" data-testid="link-github-repo">Open repository <ExternalLink size={12} /></a>
              </aside>
            </div>
          </section>

          <section id="clients" className="scroll-mt-24 mt-10">
            <SectionHeading eyebrow="Client authentication" title="MCP clients" description="Issue scoped bearer credentials for MCP clients. Secrets are shown once and stored only as hashes." trailing={<span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-[#7b8795]"><KeyRound size={12} /> Streamable HTTP</span>} />
            <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
              <div className="rounded-xl border border-[#deddd4] bg-[#fbfaf6] p-5 md:p-6">
                <div className="flex items-start gap-3 border-b border-[#e6e5dd] pb-4">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#edf0ea] text-[#526759]"><KeyRound size={16} /></span>
                  <div><h3 className="text-[12px] font-bold text-[#303c50]">Access tokens</h3><p className="mt-1 text-[10px] leading-4 text-[#7b8592]">Use one token per client. Revoke credentials immediately when a client is retired.</p></div>
                </div>
                {newToken && <div className="mt-4 rounded-lg border border-[#d7e2d9] bg-[#edf4ee] p-4" role="alert" data-testid="panel-new-token">
                  <div className="flex items-start justify-between gap-3"><div><p className="text-[11px] font-bold text-[#355f48]">Copy this secret now</p><p className="mt-1 text-[10px] leading-4 text-[#607766]">It will not be shown again. Store it in your MCP client’s secret manager.</p></div><button type="button" onClick={() => setNewToken(null)} className="rounded p-1 text-[#66806d] hover:bg-[#dfeae0]" aria-label="Dismiss token secret" data-testid="button-dismiss-token"><X size={14} /></button></div>
                  <div className="mt-3 flex flex-col gap-2 sm:flex-row"><code className="min-w-0 flex-1 break-all rounded-md border border-[#d5dfd5] bg-[#fbfcf8] px-3 py-2 font-mono text-[10px] text-[#354a3c]" data-testid="text-new-token">{newToken}</code><button type="button" onClick={() => void navigator.clipboard.writeText(newToken)} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#347b5b] px-3 py-2 text-[10px] font-bold text-white hover:bg-[#286449]" data-testid="button-copy-token"><Copy size={12} /> Copy secret</button></div>
                </div>}
                <form onSubmit={createClientToken} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
                  <label className="block flex-1"><span className="mb-1.5 block text-[10px] font-semibold text-[#596679]">Client label</span><input value={tokenName} onChange={(event) => setTokenName(event.target.value)} required minLength={1} maxLength={60} placeholder="e.g. Internal research assistant" className="h-10 w-full rounded-md border border-[#d8d8cf] bg-[#fdfcf8] px-3 text-[12px] text-[#283347] outline-none transition placeholder:text-[#a6abb1] focus:border-[#549274] focus:ring-2 focus:ring-[#72aa8d]/20" data-testid="input-token-name" /></label>
                  <button type="submit" disabled={createAccessToken.isPending || !tokenName.trim()} className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#2f7959] px-4 text-[10px] font-bold text-white transition hover:bg-[#26664b] disabled:cursor-not-allowed disabled:opacity-55" data-testid="button-create-token">{createAccessToken.isPending ? <RefreshCw size={13} className="animate-spin" /> : <KeyRound size={13} />}{createAccessToken.isPending ? 'Creating token' : 'Create token'}</button>
                </form>
                {createAccessToken.isError && <p className="mt-2 text-[10px] text-[#a34f43]" role="alert">Token was not created. Check your session and try again.</p>}
                <div className="mt-6 overflow-hidden rounded-lg border border-[#e4e3dc]">
                  <div className="grid grid-cols-[minmax(120px,1fr)_110px_100px] gap-3 border-b border-[#e5e4dc] bg-[#f7f6f0] px-4 py-2.5 font-mono text-[8px] uppercase tracking-[.12em] text-[#87909b]"><span>Client</span><span>Last used</span><span className="text-right">State</span></div>
                  {accessTokens.isLoading ? <div className="space-y-2 p-4"><Skeleton className="h-9 w-full" /><Skeleton className="h-9 w-full" /></div> : accessTokens.isError ? <InlineError label="Access tokens could not be loaded." onRetry={() => void accessTokens.refetch()} /> : !accessTokens.data?.length ? <EmptyState title="No client tokens" copy="Create a token to connect an MCP client to this server." /> : accessTokens.data.map((item) => {
                    const active = item.revokedAt == null;
                    return <div key={item.id} className="grid grid-cols-[minmax(120px,1fr)_110px_100px] items-center gap-3 border-b border-[#e9e8e1] px-4 py-3 last:border-0" data-testid={`row-token-${item.id}`}>
                      <div className="min-w-0"><p className="truncate text-[10px] font-semibold text-[#354155]">{item.name}</p><p className="mt-1 font-mono text-[9px] text-[#87909b]">{item.prefix}••••••</p></div>
                      <span className="text-[9px] text-[#7b8592]">{item.lastUsedAt ? formatRelative(String(item.lastUsedAt)) : 'Never'}</span>
                      <div className="flex items-center justify-end gap-2"><span className={`rounded px-1.5 py-1 font-mono text-[8px] uppercase ${active ? 'bg-[#e8eee8] text-[#4a765e]' : 'bg-[#eeede8] text-[#858b91]'}`}>{active ? 'Active' : 'Revoked'}</span>{active && <button type="button" aria-label={`Revoke ${item.name}`} disabled={revokeAccessToken.isPending} onClick={() => revokeClientToken(item.id)} className="rounded p-1 text-[#9a5b4e] transition hover:bg-[#f7e7e3] disabled:opacity-50" data-testid={`button-revoke-token-${item.id}`}><X size={13} /></button>}</div>
                    </div>;
                  })}
                </div>
              </div>
              <aside className="rounded-xl bg-[#2b3748] p-5 text-[#e8e9e3]">
                <p className="font-mono text-[9px] uppercase tracking-[.15em] text-[#9bb9a8]">Connection details</p>
                <h3 className="mt-2 text-[13px] font-bold tracking-[-.02em]">Streamable HTTP endpoint</h3>
                <code className="mt-3 block rounded-md border border-[#465365] bg-[#253143] px-3 py-2 font-mono text-[10px] text-[#d5dfd9]">/api/mcp</code>
                <ul className="mt-4 space-y-2 text-[10px] leading-4 text-[#b5bec7]">
                  <li>Send the token as an Authorization Bearer credential.</li>
                  <li>Each client token is stored as a SHA-256 hash; the secret is only returned at creation.</li>
                  <li>All tools are read-only. Database row reads require an explicit server-side table allowlist.</li>
                </ul>
              </aside>
            </div>
          </section>

          <section id="audit" className="scroll-mt-24 mt-10">
            <SectionHeading eyebrow="Trustworthy request history" title="Request audit" description="Inspect policy outcomes and execution summaries. Select a record to reveal request context." trailing={<span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-[#7b8795]"><span className="h-1.5 w-1.5 rounded-full bg-[#438460]" /> Recent 20</span>} />
            <div className="mt-4 overflow-hidden rounded-xl border border-[#deddd4] bg-[#fbfaf6]">
              <div className="hidden grid-cols-[minmax(130px,1.1fr)_minmax(150px,1.2fr)_100px_90px_90px_28px] gap-3 border-b border-[#e5e4dc] bg-[#f7f6f0] px-5 py-3 font-mono text-[9px] uppercase tracking-[.12em] text-[#87909b] md:grid"><span>Timestamp</span><span>Tool</span><span>Outcome</span><span>Duration</span><span>Correlation</span><span /></div>
              {audit.isLoading ? <div className="space-y-3 p-5" aria-label="Loading request history">{[0, 1, 2, 3].map((item) => <Skeleton key={item} className="h-[48px] w-full" />)}</div> : audit.isError ? <InlineError onRetry={() => void audit.refetch()} label="Request history could not be loaded." /> : !events.length ? <EmptyState title="No requests recorded yet" copy="When an agent invokes an MCP tool, its outcome and trace details will appear here." /> : events.map((event) => {
                const expanded = expandedEvent === event.id;
                const resultColor = event.status === 'success' ? 'bg-[#e7eee8] text-[#477458]' : event.status === 'blocked' ? 'bg-[#f4e9dc] text-[#99643e]' : 'bg-[#f7e7e3] text-[#a04e43]';
                return <div key={event.id} className="border-b border-[#e9e8e1] last:border-0" data-testid={`row-audit-${event.id}`}>
                  <button type="button" onClick={() => setExpandedEvent(expanded ? null : event.id)} aria-expanded={expanded} className="grid w-full gap-2 px-4 py-3.5 text-left transition hover:bg-[#f7f6f0] md:grid-cols-[minmax(130px,1.1fr)_minmax(150px,1.2fr)_100px_90px_90px_28px] md:items-center md:gap-3 md:px-5" data-testid={`button-expand-audit-${event.id}`}>
                    <span className="text-[10px] text-[#667386]">{formatTimestamp(event.timestamp)}</span>
                    <span className="truncate text-[11px] font-semibold text-[#354155]">{toolNames.get(event.toolId) ?? event.toolId}</span>
                    <span className={`w-fit rounded-md px-2 py-1 font-mono text-[9px] uppercase tracking-wide ${resultColor}`}>{event.status}</span>
                    <span className="font-mono text-[10px] text-[#657184]">{event.durationMs == null ? '—' : `${event.durationMs} ms`}</span>
                    <span className="truncate font-mono text-[9px] text-[#818b97]" title={event.correlationId}>{event.correlationId.slice(0, 9)}…</span>
                    <ChevronDown size={14} className={`ml-auto text-[#8b95a0] transition-transform ${expanded ? 'rotate-180' : ''}`} />
                  </button>
                  {expanded && <div className="grid gap-3 bg-[#f7f6f0] px-4 pb-4 pt-1 md:grid-cols-2 md:px-5">
                    <AuditDetail title="Input summary" content={event.inputSummary} />
                    <AuditDetail title="Output summary" content={event.outputSummary} />
                    <div className="flex items-center gap-2 font-mono text-[9px] text-[#778392] md:col-span-2"><span className="uppercase tracking-wider">Correlation ID</span><code className="break-all text-[#47566a]">{event.correlationId}</code><CopyCorrelation value={event.correlationId} /></div>
                  </div>}
                </div>;
              })}
            </div>
            <div className="mt-3 flex items-start gap-2 text-[10px] leading-4 text-[#818b96]"><LockKeyhole size={12} className="mt-0.5 shrink-0" />Audit summaries are operational context; use the correlation ID when tracing a request across services.</div>
          </section>
          <footer className="mt-10 flex flex-col gap-2 border-t border-[#deddd4] pt-5 text-[9px] text-[#8a929d] sm:flex-row sm:items-center sm:justify-between"><span>field.works · MCP Control Plane</span><span className="font-mono">Secure session · Request history retained by service policy</span></footer>
        </main>
      </div>
    </div>
  );
}

function MetricCard({ label, value, hint, icon, trend, warning }: { label: string; value?: string; hint: string; icon: ReactNode; trend?: string; warning?: boolean }) {
  return <article className="rounded-xl border border-[#deddd4] bg-[#fbfaf6] p-4 md:p-5" data-testid={`metric-${label.toLowerCase().replaceAll(' ', '-')}`}>
    <div className="flex items-center justify-between"><span className="text-[10px] font-semibold text-[#697586]">{label}</span><span className="text-[#819181]">{icon}</span></div>
    {value === undefined ? <Skeleton className="mt-3 h-8 w-20" /> : <p className={`mt-2 font-display text-[27px] font-semibold tracking-[-.06em] ${warning ? 'text-[#a25748]' : 'text-[#28364b]'}`}>{value}</p>}
    <div className="mt-1 flex items-center justify-between gap-2"><span className="truncate text-[9px] text-[#8a929d]">{hint}</span>{trend && <span className="shrink-0 rounded bg-[#efeee8] px-1.5 py-1 font-mono text-[8px] text-[#7d8792]">{trend}</span>}</div>
  </article>;
}

function SourceReady({ icon, label, description, ready, loading }: { icon: ReactNode; label: string; description: string; ready?: boolean; loading: boolean }) {
  return <div className="flex items-center gap-3 rounded-lg border border-[#e6e5dd] bg-[#f9f8f3] px-3 py-3" data-testid={`source-${label.toLowerCase()}`}>
    <span className="grid h-8 w-8 place-items-center rounded-md bg-[#e9eee8] text-[#4d6c57]">{icon}</span>
    <div className="min-w-0 flex-1"><p className="text-[11px] font-semibold text-[#384559]">{label}</p><p className="mt-0.5 text-[9px] text-[#8a929d]">{description}</p></div>
    {loading ? <Skeleton className="h-4 w-12" /> : <StatusDot ready={ready} label={ready ? 'Ready' : 'Offline'} />}
  </div>;
}

function SectionHeading({ eyebrow, title, description, trailing }: { eyebrow: string; title: string; description: string; trailing?: ReactNode }) {
  return <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end"><div><p className="font-mono text-[9px] uppercase tracking-[.16em] text-[#7e8a97]">{eyebrow}</p><div className="mt-1.5 flex items-center gap-3"><h2 className="font-display text-[21px] font-bold tracking-[-.045em] text-[#2b384c]">{title}</h2></div><p className="mt-1 text-[10px] text-[#788392]">{description}</p></div>{trailing && <div className="self-start sm:self-auto">{trailing}</div>}</div>;
}

function InlineError({ label, onRetry }: { label: string; onRetry: () => void }) {
  return <div className="flex flex-col items-center px-6 py-10 text-center" role="alert"><CircleAlert size={21} className="text-[#a95c4f]" /><p className="mt-3 text-[12px] font-semibold text-[#485468]">{label}</p><button type="button" onClick={onRetry} className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#337956] hover:underline" data-testid="button-retry-section"><RefreshCw size={12} />Try again</button></div>;
}

function EmptyState({ title, copy }: { title: string; copy: string }) {
  return <div className="flex flex-col items-center px-6 py-10 text-center" data-testid="state-empty"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#eeeee8] text-[#768293]"><Activity size={17} /></span><p className="mt-3 text-[12px] font-semibold text-[#485468]">{title}</p><p className="mt-1 max-w-sm text-[10px] leading-5 text-[#89929d]">{copy}</p></div>;
}

function AuditDetail({ title, content }: { title: string; content: string }) {
  return <div className="rounded-md border border-[#e2e1d8] bg-[#fbfaf6] p-3"><p className="font-mono text-[8px] uppercase tracking-[.12em] text-[#89919c]">{title}</p><p className="mt-2 break-words text-[10px] leading-5 text-[#566275]">{content || 'No summary provided.'}</p></div>;
}

function CopyCorrelation({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  }
  return <button type="button" onClick={() => void copy()} className="ml-auto inline-flex shrink-0 items-center gap-1 rounded px-2 py-1 text-[9px] font-semibold text-[#47775d] hover:bg-[#e8eee8]" data-testid={`button-copy-correlation-${value}`} aria-label="Copy correlation ID">{copied ? <><Check size={11} />Copied</> : <><Copy size={11} />Copy</>}</button>;
}

function formatTimestamp(timestamp: string) {
  const date = new Date(timestamp);
  return Number.isNaN(date.getTime()) ? timestamp : new Intl.DateTimeFormat(undefined, { month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(date);
}

function formatRelative(timestamp: string) {
  const time = new Date(timestamp).getTime();
  if (Number.isNaN(time)) return '—';
  const seconds = Math.max(0, Math.floor((Date.now() - time) / 1000));
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  return `${Math.floor(seconds / 3600)}h ago`;
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function ClerkRoutes() {
  const [, setLocation] = useLocation();
  return <ClerkProvider
    publishableKey={clerkPubKey}
    proxyUrl={clerkProxyUrl}
    appearance={clerkAppearance}
    signInUrl={`${basePath}/sign-in`}
    signUpUrl={`${basePath}/sign-up`}
    localization={{ signIn: { start: { title: 'Welcome back', subtitle: 'Sign in to your operations console' } }, signUp: { start: { title: 'Create your account', subtitle: 'Request access to your MCP control plane' } } }}
    routerPush={(to: string) => setLocation(stripBase(to))}
    routerReplace={(to: string) => setLocation(stripBase(to), { replace: true })}
  >
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <RoutedErrorBoundary>
          <Switch>
            <Route path="/" component={HomeRedirect} />
            <Route path="/demo" component={DemoConsole} />
            <Route path="/console" component={ProtectedConsole} />
            <Route path="/sign-in/*?" component={SignInPage} />
            <Route path="/sign-up/*?" component={SignUpPage} />
            <Route component={NotFound} />
          </Switch>
        </RoutedErrorBoundary>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  </ClerkProvider>;
}

function App() {
  return <WouterRouter base={basePath}><ClerkRoutes /></WouterRouter>;
}

export default App;
