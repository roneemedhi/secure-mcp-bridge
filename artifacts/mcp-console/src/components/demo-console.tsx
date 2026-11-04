import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  Clock3,
  Code2,
  Database,
  Github,
  KeyRound,
  LockKeyhole,
  RotateCcw,
  ShieldCheck,
  ShieldX,
  SlidersHorizontal,
  Terminal,
  X,
} from 'lucide-react';
import { Link } from 'wouter';

type Tool = { id: string; name: string; description: string; source: 'postgres' | 'github' | 'resources'; risk: 'low' | 'guarded'; enabled: boolean };
type AuditEntry = { id: string; timestamp: string; tool: string; status: 'success' | 'blocked'; duration: number; correlation: string; input: string; output: string };
type Client = { id: string; name: string; created: string; active: boolean };
type ExampleId = 'tables' | 'customers' | 'repo' | 'issues' | 'drop' | 'resource' | 'prompt';
type Example = { id: ExampleId; title: string; tool: string; description: string; input: Record<string, unknown>; run: (scope: { owner: string; repo: string }) => unknown; resource?: boolean; prompt?: boolean };

const initialTools: Tool[] = [
  { id: 'pg.list_tables', name: 'postgres.list_tables', description: 'List tables in the approved sample schema.', source: 'postgres', risk: 'low', enabled: true },
  { id: 'pg.read_rows', name: 'postgres.read_rows', description: 'Read a bounded preview from fictional customers data.', source: 'postgres', risk: 'low', enabled: true },
  { id: 'gh.repo', name: 'github.get_repository', description: 'Read metadata for the scoped public repository.', source: 'github', risk: 'low', enabled: true },
  { id: 'gh.issues', name: 'github.list_issues', description: 'List a small sample of public repository issues.', source: 'github', risk: 'low', enabled: true },
  { id: 'gh.read_file', name: 'github.read_file', description: 'Read allowlisted documentation from the scoped repository.', source: 'github', risk: 'low', enabled: true },
  { id: 'pg.query', name: 'postgres.execute_sql', description: 'Raw SQL is guarded; destructive statements are always denied.', source: 'postgres', risk: 'guarded', enabled: false },
  { id: 'mcp.resources', name: 'resources.read', description: 'Inspect contextual resources bundled with this demo.', source: 'resources', risk: 'low', enabled: true },
];

const initialEvents: AuditEntry[] = [
  { id: 'evt-8c1a', timestamp: '10:42:18.204', tool: 'postgres.read_rows', status: 'success', duration: 38, correlation: 'tr_demo_7f2a91', input: 'table=customers · limit=3', output: '3 fictional rows returned' },
  { id: 'evt-73b0', timestamp: '10:39:05.882', tool: 'github.get_repository', status: 'success', duration: 112, correlation: 'tr_demo_4d18bc', input: 'owner=fieldworks · repo=sample-store', output: 'Public repository metadata returned' },
  { id: 'evt-2a44', timestamp: '10:37:51.019', tool: 'postgres.execute_sql', status: 'blocked', duration: 4, correlation: 'tr_demo_a98106', input: 'statement=DROP TABLE customers', output: 'Policy denied destructive operation' },
  { id: 'evt-11d9', timestamp: '10:31:22.671', tool: 'github.list_issues', status: 'success', duration: 96, correlation: 'tr_demo_034eab', input: 'state=open · limit=2', output: '2 sample issues returned' },
];

const examples: Example[] = [
  { id: 'tables', title: 'List PostgreSQL tables', tool: 'postgres.list_tables', description: 'Inspect the names in the fictional sample schema.', input: { schema: 'public' }, run: () => ({ schema: 'public', tables: ['customers', 'orders', 'products'], simulated: true }) },
  { id: 'customers', title: 'Preview customer rows', tool: 'postgres.read_rows', description: 'Read three rows from the fictional customers dataset.', input: { table: 'customers', limit: 3 }, run: () => ({ table: 'customers', rows: [{ id: 'cus_demo_014', name: 'Mira Chen', plan: 'studio', region: 'north' }, { id: 'cus_demo_027', name: 'Jonah Ellis', plan: 'team', region: 'west' }, { id: 'cus_demo_039', name: 'Ari Solis', plan: 'starter', region: 'east' }], note: 'Entirely fictional sample data', simulated: true }) },
  { id: 'repo', title: 'Get public repo metadata', tool: 'github.get_repository', description: 'Read metadata using your locally saved demo scope.', input: { visibility: 'public' }, run: (scope) => ({ full_name: `${scope.owner}/${scope.repo}`, visibility: 'public', description: 'A fictional storefront demo repository', default_branch: 'main', stars: 128, simulated: true }) },
  { id: 'issues', title: 'List repository issues', tool: 'github.list_issues', description: 'List sample open issues from the scoped public repository.', input: { state: 'open', limit: 2 }, run: (scope) => ({ repository: `${scope.owner}/${scope.repo}`, issues: [{ number: 18, title: 'Document the sample checkout flow', state: 'open' }, { number: 21, title: 'Add keyboard navigation to catalog', state: 'open' }], simulated: true }) },
  { id: 'drop', title: 'Attempt destructive SQL (blocked)', tool: 'postgres.execute_sql', description: 'A policy test: DROP TABLE is rejected before execution.', input: { statement: 'DROP TABLE customers' }, run: () => ({ policy: 'read_only_sql', decision: 'deny', reason: 'Destructive SQL statements are not permitted.', executed: false, simulated: true }) },
  { id: 'resource', title: 'Read resource: access boundary', tool: 'resources.read', description: 'Inspect a contextual MCP resource included in this demo.', input: { uri: 'fieldworks://demo/access-boundary' }, resource: true, run: () => ({ uri: 'fieldworks://demo/access-boundary', contents: 'This runtime exposes only explicitly enabled tools. GitHub examples are constrained to one public repository; database examples use fictional, read-only data.', simulated: true }) },
  { id: 'prompt', title: 'Load prompt: safe data review', tool: 'resources.read', description: 'Load a reusable prompt for bounded, read-only analysis.', input: { name: 'safe-data-review' }, prompt: true, run: () => ({ name: 'safe-data-review', arguments: ['question'], template: 'Answer using only approved read tools. State which sample source was used and do not infer access beyond the returned rows.', simulated: true }) },
];

const startingClients: Client[] = [
  { id: 'cli-01', name: 'Local analyst', created: 'Today, 09:14', active: true },
  { id: 'cli-02', name: 'Playground session', created: 'Today, 09:08', active: true },
];

function makeInitialAudit(): AuditEntry[] {
  return initialEvents.map((event) => ({ ...event }));
}

function readSavedScope() {
  try {
    const saved = window.localStorage.getItem('fieldworks-demo-scope');
    if (saved) {
      const parsed = JSON.parse(saved) as { owner?: string; repo?: string };
      if (parsed.owner && parsed.repo) return { owner: parsed.owner, repo: parsed.repo };
    }
  } catch { /* use the seeded values when storage is unavailable or malformed */ }
  return { owner: 'fieldworks', repo: 'sample-store' };
}

function Metric({ label, value, detail, icon, tone = 'normal' }: { label: string; value: string | number; detail: string; icon: ReactNode; tone?: 'normal' | 'warn' }) {
  return <article className="rounded-xl border border-[#deddd4] bg-[#fbfaf6] p-4 md:p-5">
    <div className="flex items-center justify-between text-[#758091]"><span className="font-mono text-[9px] uppercase tracking-[.14em]">{label}</span><span className="text-[#397f60]">{icon}</span></div>
    <p className={`mt-4 font-display text-[29px] font-bold leading-none tracking-[-.06em] ${tone === 'warn' ? 'text-[#a34f42]' : 'text-[#283449]'}`}>{value}</p>
    <p className="mt-2 text-[10px] text-[#7b8592]">{detail}</p>
  </article>;
}

function SectionTitle({ eyebrow, title, copy, side }: { eyebrow: string; title: string; copy: string; side?: ReactNode }) {
  return <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
    <div><p className="font-mono text-[9px] uppercase tracking-[.16em] text-[#397f60]">{eyebrow}</p><h2 className="mt-2 font-display text-[23px] font-bold tracking-[-.05em] text-[#283449]">{title}</h2><p className="mt-1 text-[11px] leading-5 text-[#718092]">{copy}</p></div>
    {side}
  </div>;
}

export default function DemoConsole() {
  const [initialScope] = useState(readSavedScope);
  const [tools, setTools] = useState<Tool[]>(() => initialTools.map((tool) => ({ ...tool })));
  const [events, setEvents] = useState<AuditEntry[]>(makeInitialAudit);
  const [clients, setClients] = useState<Client[]>(() => startingClients.map((client) => ({ ...client })));
  const [owner, setOwner] = useState(initialScope.owner);
  const [repo, setRepo] = useState(initialScope.repo);
  const [ownerDraft, setOwnerDraft] = useState(initialScope.owner);
  const [repoDraft, setRepoDraft] = useState(initialScope.repo);
  const [exampleId, setExampleId] = useState<ExampleId>('customers');
  const [response, setResponse] = useState<unknown>(() => examples[1].run(initialScope));
  const [runStatus, setRunStatus] = useState<'success' | 'blocked'>('success');
  const [latency, setLatency] = useState(38);
  const [traceId, setTraceId] = useState('tr_demo_7f2a91');
  const [filter, setFilter] = useState<'all' | 'success' | 'blocked'>('all');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [clientName, setClientName] = useState('');
  const [feedback, setFeedback] = useState('');
  const [activeSection, setActiveSection] = useState('overview');

  const activeExample = examples.find((example) => example.id === exampleId) ?? examples[1];
  const enabledCount = tools.filter((tool) => tool.enabled).length;
  const callCount = useMemo(() => 1284 + events.length - initialEvents.length, [events.length]);
  const blockedCount = useMemo(() => 3 + events.filter((event) => event.status === 'blocked').length - initialEvents.filter((event) => event.status === 'blocked').length, [events]);
  const visibleEvents = events.filter((event) => filter === 'all' || event.status === filter);

  function toggleTool(id: string) {
    setTools((current) => current.map((tool) => tool.id === id ? { ...tool, enabled: !tool.enabled } : tool));
    setFeedback('Demo tool access updated locally.');
  }

  function runExample() {
    const tool = tools.find((item) => item.name === activeExample.tool);
    const blocked = activeExample.id === 'drop' || !tool?.enabled;
    const duration = blocked ? (activeExample.id === 'drop' ? 4 : 2) : 31 + ((events.length * 17) % 89);
    const trace = `tr_demo_${Math.random().toString(16).slice(2, 8).padEnd(6, '0')}`;
    const result = blocked && activeExample.id !== 'drop'
      ? { error: 'tool_disabled', message: `${activeExample.tool} is disabled in this demo. No operation was run.`, executed: false, simulated: true }
      : activeExample.run({ owner, repo });
    const nextStatus = blocked ? 'blocked' : 'success';
    const now = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const entry: AuditEntry = {
      id: `evt-${trace.slice(-6)}`,
      timestamp: `${now}.${String(Date.now() % 1000).padStart(3, '0')}`,
      tool: activeExample.tool,
      status: nextStatus,
      duration,
      correlation: trace,
      input: Object.entries(activeExample.input).map(([key, value]) => `${key}=${value}`).join(' · '),
      output: blocked ? (activeExample.id === 'drop' ? 'Policy denied destructive operation; not executed' : 'Blocked because tool is disabled') : activeExample.resource ? 'Sample resource returned' : activeExample.prompt ? 'Sample prompt returned' : 'Simulated result returned',
    };
    setResponse(result);
    setRunStatus(nextStatus);
    setLatency(duration);
    setTraceId(trace);
    setEvents((current) => [entry, ...current]);
    setExpanded(entry.id);
    setFeedback(blocked ? 'Simulation blocked by policy. No code was executed.' : 'Simulation complete. Sample result added to the audit trail.');
  }

  function saveScope(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const safe = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,38}[a-zA-Z0-9])?$/;
    if (!safe.test(ownerDraft.trim()) || !safe.test(repoDraft.trim())) {
      setFeedback('Use a valid GitHub owner and repository name (letters, numbers, and hyphens only).');
      return;
    }
    setOwner(ownerDraft.trim());
    setRepo(repoDraft.trim());
    try { window.localStorage.setItem('fieldworks-demo-scope', JSON.stringify({ owner: ownerDraft.trim(), repo: repoDraft.trim() })); } catch { /* browser storage may be unavailable */ }
    setFeedback('Demo repository scope saved in this browser.');
  }

  function addClient(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = clientName.trim();
    if (!name) return;
    setClients((current) => [{ id: `cli-${Date.now().toString(36)}`, name, created: 'Just now', active: true }, ...current]);
    setClientName('');
    setFeedback('Local demo client added. No credential was created.');
  }

  function resetDemo() {
    setTools(initialTools.map((tool) => ({ ...tool })));
    setEvents(makeInitialAudit());
    setClients(startingClients.map((client) => ({ ...client })));
    setOwner('fieldworks');
    setRepo('sample-store');
    setOwnerDraft('fieldworks');
    setRepoDraft('sample-store');
    setExampleId('customers');
    setResponse(examples[1].run({ owner: 'fieldworks', repo: 'sample-store' }));
    setRunStatus('success');
    setLatency(38);
    setTraceId('tr_demo_7f2a91');
    setFilter('all');
    setExpanded(null);
    setFeedback('Demo reset to its original sample state.');
    try { window.localStorage.removeItem('fieldworks-demo-scope'); } catch { /* browser storage may be unavailable */ }
  }

  function jumpTo(id: string) {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const nav = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'tools', label: 'Tool access', icon: SlidersHorizontal },
    { id: 'playground', label: 'Request playground', icon: Terminal },
    { id: 'scope', label: 'Source scope', icon: Github },
    { id: 'clients', label: 'Demo clients', icon: KeyRound },
    { id: 'audit', label: 'Audit trail', icon: ShieldCheck },
  ];

  return <div className="min-h-[100dvh] bg-[#f3f2ec] text-[#263044]">
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-[238px] flex-col bg-[#222d3e] text-[#d8dee2] lg:flex">
      <div className="flex h-[72px] items-center border-b border-[#3c4858] px-6">
        <div className="inline-flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-[11px] bg-[#7ec3a3] text-[#18241f]"><Code2 size={19} /></span><span className="font-display text-[16px] font-bold tracking-[-.04em] text-[#f2f1e9]">field<span className="text-[#7ec3a3]">.works</span></span></div>
      </div>
      <div className="px-4 pt-7">
        <p className="px-3 font-mono text-[9px] uppercase tracking-[.17em] text-[#8392a1]">Public simulator</p>
        <nav className="mt-3 space-y-1" aria-label="Demo sections">
          {nav.map(({ id, label, icon: Icon }) => <button key={id} type="button" onClick={() => jumpTo(id)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[12px] font-semibold transition ${activeSection === id ? 'bg-[#354356] text-[#f0f1e8]' : 'text-[#acb7c1] hover:bg-white/5 hover:text-white'}`}><Icon size={15} className={activeSection === id ? 'text-[#85c4a5]' : 'text-[#8e9ba9]'} />{label}{id === 'audit' && <span className="ml-auto rounded-full bg-[#445164] px-2 py-0.5 font-mono text-[9px]">{events.length}</span>}</button>)}
        </nav>
      </div>
      <div className="mt-auto p-5">
        <div className="rounded-xl border border-[#3e4b5d] bg-[#293547] p-4">
          <div className="flex items-center gap-2 text-[11px] font-semibold text-[#e1e4df]"><ShieldCheck size={14} className="text-[#83c4a4]" /> Isolated by design</div>
          <p className="mt-2 text-[10px] leading-4 text-[#9eabb7]">Every action on this page stays in your browser. No live services are connected.</p>
          <div className="mt-3 flex items-center gap-2 border-t border-[#414e60] pt-3 font-mono text-[9px] uppercase tracking-[.1em] text-[#a9cdbb]"><span className="h-1.5 w-1.5 rounded-full bg-[#d4b673]" /> simulation mode</div>
        </div>
      </div>
    </aside>
    <div className="lg:pl-[238px]">
      <header className="sticky top-0 z-10 flex min-h-[68px] items-center justify-between border-b border-[#deddd4] bg-[#f8f7f2]/95 px-4 backdrop-blur-md sm:px-7">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#2f8063] text-[#f7f5ed] lg:hidden"><Code2 size={16} /></span>
          <div><p className="font-mono text-[9px] uppercase tracking-[.15em] text-[#808a97]">Field.works / MCP</p><p className="mt-0.5 text-[13px] font-bold text-[#283347]">Interactive demo</p></div>
          <span className="hidden rounded-full border border-[#e4d4ad] bg-[#f5efdf] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[.12em] text-[#856a32] sm:inline-flex">sample environment</span>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/" className="rounded-md px-3 py-2 text-[10px] font-semibold text-[#596679] transition hover:bg-[#eeede6]" data-testid="link-demo-home">Home</Link>
          <Link href="/sign-in" className="hidden rounded-md px-3 py-2 text-[10px] font-semibold text-[#596679] transition hover:bg-[#eeede6] sm:inline-flex" data-testid="link-demo-sign-in">Sign in</Link>
          <button type="button" onClick={resetDemo} className="inline-flex items-center gap-2 rounded-md border border-[#d8d8cf] bg-[#fbfaf6] px-3 py-2 text-[10px] font-semibold text-[#596679] transition hover:bg-white" data-testid="button-reset-demo"><RotateCcw size={13} /> <span className="hidden sm:inline">Reset demo</span></button>
        </div>
      </header>
      <nav className="sticky top-[68px] z-[9] flex gap-1 overflow-x-auto border-b border-[#deddd4] bg-[#f8f7f2] px-3 py-2 lg:hidden" aria-label="Demo sections">
        {nav.map(({ id, label }) => <button key={id} type="button" onClick={() => jumpTo(id)} aria-current={activeSection === id ? 'location' : undefined} className={`shrink-0 rounded-md px-3 py-2 text-[10px] font-semibold transition ${activeSection === id ? 'bg-[#2d394b] text-white' : 'text-[#667386] hover:bg-[#eeede6]'}`}>{label}</button>)}
      </nav>
      <main className="mx-auto max-w-[1440px] space-y-10 px-4 pb-16 pt-6 sm:px-7 md:pt-8">
        <section id="overview" className="scroll-mt-24">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div><div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[.16em] text-[#818c9a]"><span>Workspace</span><span className="text-[#bbc0c3]">/</span><span className="text-[#347a5c]">Sandbox runtime</span></div><h1 className="mt-3 font-display text-[30px] font-bold tracking-[-.06em] text-[#273247] md:text-[35px]">Explore the boundary.</h1><p className="mt-1.5 max-w-xl text-[12px] leading-5 text-[#687486]">See what an agent can reach, run safe sample requests, and inspect the policy trail. Nothing here connects to a live system.</p></div>
            <div className="flex items-center gap-2 rounded-md border border-[#deddd4] bg-[#faf9f4] px-3 py-2"><Activity size={13} className="text-[#397f60]" /><span className="text-[10px] font-semibold text-[#596679]">Runtime status</span><span className="mx-1 h-3 w-px bg-[#d9d9d0]" /><span className="inline-flex items-center gap-1.5 text-[10px] text-[#667386]"><i className="h-1.5 w-1.5 rounded-full bg-[#c49b4f]" /> Simulated</span></div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
            <Metric label="Enabled tools" value={`${enabledCount}/${tools.length}`} detail="Local allowlist state" icon={<SlidersHorizontal size={15} />} />
            <Metric label="Calls today" value={callCount.toLocaleString()} detail="Seeded + simulated requests" icon={<Activity size={15} />} />
            <Metric label="Blocked calls" value={blockedCount} detail="Policy and disabled-tool denials" icon={<ShieldX size={15} />} tone={blockedCount > 0 ? 'warn' : 'normal'} />
            <Metric label="Audit events" value={events.length} detail="Includes sample history" icon={<Clock3 size={15} />} />
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
            <div className="rounded-xl border border-[#deddd4] bg-[#fbfaf6] p-4 md:p-5">
              <div className="flex items-center justify-between"><div><h2 className="text-[12px] font-bold text-[#303c50]">Sample source readiness</h2><p className="mt-1 text-[10px] text-[#7b8592]">Illustrative connections; not real service health</p></div><span className="font-mono text-[9px] uppercase tracking-[.12em] text-[#87919c]">2 sources</span></div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="flex items-center justify-between rounded-lg border border-[#e5e4dc] bg-[#f8f7f2] p-3"><div className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#e6ede9] text-[#337453]"><Database size={15} /></span><div><p className="text-[11px] font-bold">PostgreSQL</p><p className="mt-0.5 text-[9px] text-[#7d8792]">Fictional read-only dataset</p></div></div><span className="inline-flex items-center gap-1.5 rounded-full bg-[#e7f0e8] px-2 py-1 text-[9px] font-semibold text-[#397253]"><CircleCheck size={11} /> Ready · sample</span></div>
                <div className="flex items-center justify-between rounded-lg border border-[#e5e4dc] bg-[#f8f7f2] p-3"><div className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#eceee9] text-[#4d665b]"><Github size={15} /></span><div><p className="text-[11px] font-bold">GitHub</p><p className="mt-0.5 text-[9px] text-[#7d8792]">{owner}/{repo} · public sample</p></div></div><span className="inline-flex items-center gap-1.5 rounded-full bg-[#e7f0e8] px-2 py-1 text-[9px] font-semibold text-[#397253]"><CircleCheck size={11} /> Ready · sample</span></div>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-xl bg-[#2b3748] p-5 text-[#e8e9e3]">
              <div className="flex items-start justify-between"><div><p className="font-mono text-[9px] uppercase tracking-[.15em] text-[#9bb9a8]">Trust boundary</p><h2 className="mt-2 text-[14px] font-bold tracking-[-.02em]">No hidden side effects.</h2></div><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#394a51] text-[#98c8ac]"><LockKeyhole size={16} /></span></div>
              <p className="mt-3 max-w-sm text-[11px] leading-5 text-[#b5bec7]">Requests resolve against hard-coded sample responses. Even the destructive SQL example is denied before execution.</p>
              <button type="button" onClick={() => jumpTo('playground')} className="mt-4 inline-flex w-fit items-center gap-2 text-[10px] font-semibold text-[#9dd0b2] hover:text-[#c3e4d0]">Try a sample request <ArrowRight size={13} /></button>
            </div>
          </div>
        </section>

        <section id="tools" className="scroll-mt-24">
          <SectionTitle eyebrow="Permission surface" title="Tool access" copy="Switches change only this demo session. Disabled capabilities are blocked in the playground." side={<span className="rounded-full border border-[#dadbd2] bg-[#fbfaf6] px-2.5 py-1 font-mono text-[9px] text-[#687486]">{tools.length} SAMPLE TOOLS</span>} />
          <div className="mt-4 overflow-hidden rounded-xl border border-[#deddd4] bg-[#fbfaf6]">
            <div className="hidden grid-cols-[minmax(220px,1.5fr)_110px_90px_1fr_76px] gap-4 border-b border-[#e5e4dc] bg-[#f7f6f0] px-5 py-3 font-mono text-[9px] uppercase tracking-[.12em] text-[#87909b] md:grid"><span>Capability</span><span>Source</span><span>Risk</span><span>Access state</span><span className="text-right">Enabled</span></div>
            {tools.map((tool) => <div key={tool.id} className="grid gap-3 border-b border-[#e9e8e1] px-4 py-4 last:border-0 md:grid-cols-[minmax(220px,1.5fr)_110px_90px_1fr_76px] md:items-center md:gap-4 md:px-5" data-testid={`row-demo-tool-${tool.id}`}>
              <div className="flex min-w-0 items-start gap-3"><span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg ${tool.source === 'github' ? 'bg-[#eceee9] text-[#4d665b]' : tool.source === 'postgres' ? 'bg-[#e6ede9] text-[#337453]' : 'bg-[#efede5] text-[#786d52]'}`}>{tool.source === 'github' ? <Github size={15} /> : tool.source === 'postgres' ? <Database size={15} /> : <BookOpen size={15} />}</span><div className="min-w-0"><p className="truncate text-[11px] font-bold text-[#2f3c50]">{tool.name}</p><p className="mt-1 text-[10px] leading-4 text-[#7b8592]">{tool.description}</p></div></div>
              <div className="text-[10px] text-[#667386]"><span className="mr-1 font-mono text-[8px] uppercase text-[#98a0a8] md:hidden">Source ·</span>{tool.source}</div>
              <div><span className={`rounded-full px-2 py-1 font-mono text-[8px] uppercase tracking-[.08em] ${tool.risk === 'guarded' ? 'bg-[#f7eee2] text-[#986c30]' : 'bg-[#e7f0e8] text-[#397253]'}`}>{tool.risk}</span></div>
              <div className="flex items-center gap-2 text-[10px] text-[#6f7b8a]"><span className={`h-1.5 w-1.5 rounded-full ${tool.enabled ? 'bg-[#39805e]' : 'bg-[#b56d55]'}`} />{tool.enabled ? 'Available in simulation' : 'Disabled · requests blocked'}</div>
              <div className="flex items-center justify-between md:justify-end"><span className="font-mono text-[8px] uppercase text-[#98a0a8] md:hidden">Enabled</span><button type="button" role="switch" aria-checked={tool.enabled} aria-label={`${tool.enabled ? 'Disable' : 'Enable'} ${tool.name}`} onClick={() => toggleTool(tool.id)} className={`relative h-6 w-11 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#397f60] focus-visible:ring-offset-2 ${tool.enabled ? 'bg-[#39805e]' : 'bg-[#c6c9c4]'}`} data-testid={`switch-demo-tool-${tool.id}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${tool.enabled ? 'translate-x-6' : 'translate-x-1'}`} /></button></div>
            </div>)}
          </div>
        </section>

        <section id="playground" className="scroll-mt-24">
          <SectionTitle eyebrow="Safe request lab" title="Request playground" copy="Choose an allowlisted sample. Inputs are fixed to mock options; no SQL, network, or service calls are made." side={<span className="inline-flex items-center gap-1.5 rounded-full border border-[#e4d4ad] bg-[#f5efdf] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[.1em] text-[#856a32]"><CircleAlert size={11} /> Simulated only</span>} />
          <div className="mt-4 grid gap-4 xl:grid-cols-[.82fr_1.18fr]">
            <div className="rounded-xl border border-[#deddd4] bg-[#fbfaf6] p-4 md:p-5">
              <label htmlFor="demo-example" className="block font-mono text-[9px] uppercase tracking-[.12em] text-[#7e8995]">Sample operation</label>
              <div className="relative mt-2"><select id="demo-example" value={exampleId} onChange={(event) => setExampleId(event.target.value as ExampleId)} className="w-full appearance-none rounded-lg border border-[#d8d8cf] bg-[#f8f7f2] px-3 py-3 pr-9 text-[11px] font-semibold text-[#344154] outline-none focus:border-[#39805e] focus:ring-2 focus:ring-[#39805e]/15" data-testid="select-demo-example">{examples.map((example) => <option key={example.id} value={example.id}>{example.title}</option>)}</select><ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#7b8592]" /></div>
              <p className="mt-2 text-[10px] leading-4 text-[#7b8592]">{activeExample.description}</p>
              {activeExample.id === 'repo' || activeExample.id === 'issues' ? <div className="mt-4 rounded-lg border border-[#e6e5dd] bg-[#f8f7f2] p-3"><p className="font-mono text-[8px] uppercase tracking-[.12em] text-[#87909b]">Resolved scope</p><p className="mt-1 text-[11px] font-semibold text-[#334154]">{owner}/{repo} <span className="font-normal text-[#778391]">· public only</span></p></div> : null}
              <div className="mt-4 rounded-lg border border-[#e6e5dd] bg-[#f8f7f2] p-3"><div className="mb-2 flex items-center justify-between"><p className="font-mono text-[8px] uppercase tracking-[.12em] text-[#87909b]">Validated mock input</p><span className="text-[8px] text-[#9099a3]">read-only</span></div><pre className="overflow-x-auto whitespace-pre-wrap font-mono text-[10px] leading-5 text-[#4a5868]">{JSON.stringify(activeExample.input, null, 2)}</pre></div>
              {(activeExample.resource || activeExample.prompt) && <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#d8e5da] bg-[#eef4ed] p-3 text-[10px] leading-4 text-[#526b57]"><BookOpen size={13} className="mt-0.5 shrink-0" />{activeExample.resource ? 'Demo resource: fieldworks://demo/access-boundary' : 'Demo prompt: safe-data-review'} · bundled sample content, not fetched.</div>}
              <button type="button" onClick={runExample} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2f8063] px-4 py-3 text-[11px] font-bold text-[#f7f5ed] transition hover:bg-[#286d54] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#397f60] focus-visible:ring-offset-2" data-testid="button-run-demo-request"><Terminal size={14} /> Run simulation <ArrowRight size={14} /></button>
              {feedback && <p role="status" aria-live="polite" className="mt-3 text-[10px] leading-4 text-[#397253]" data-testid="status-demo-feedback">{feedback}</p>}
            </div>
            <div className="overflow-hidden rounded-xl border border-[#354355] bg-[#202b3b] text-[#e7e9e3]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3a4659] px-4 py-3 md:px-5">
                <div className="flex items-center gap-2 text-[11px] font-semibold"><Code2 size={14} className="text-[#85c4a5]" /> Structured response <span className="font-mono text-[8px] font-normal uppercase tracking-[.1em] text-[#8997a5]">sample</span></div>
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[8px] uppercase tracking-[.1em] ${runStatus === 'success' ? 'border-[#456354] bg-[#294338] text-[#a3d2b8]' : 'border-[#714b48] bg-[#493332] text-[#e0a396]'}`}>{runStatus === 'success' ? <Check size={10} /> : <ShieldX size={10} />}{runStatus === 'success' ? '200 · simulated' : '403 · simulated'}</span>
              </div>
              <div className="grid grid-cols-2 gap-px bg-[#3a4659] sm:grid-cols-3"><div className="bg-[#202b3b] px-4 py-3"><p className="font-mono text-[8px] uppercase tracking-[.12em] text-[#8795a4]">Latency</p><p className="mt-1 font-mono text-[10px]">{latency} ms</p></div><div className="bg-[#202b3b] px-4 py-3"><p className="font-mono text-[8px] uppercase tracking-[.12em] text-[#8795a4]">Trace ID</p><p className="mt-1 truncate font-mono text-[9px] text-[#b8c7c2]">{traceId}</p></div><div className="col-span-2 bg-[#202b3b] px-4 py-3 sm:col-span-1"><p className="font-mono text-[8px] uppercase tracking-[.12em] text-[#8795a4]">Disposition</p><p className="mt-1 font-mono text-[9px]">{runStatus === 'success' ? 'sample response' : 'policy block'}</p></div></div>
              <pre className="max-h-[330px] min-h-[250px] overflow-auto p-4 font-mono text-[10px] leading-[1.7] text-[#c5d3cd] md:p-5" aria-label="Simulated JSON response" data-testid="text-demo-response">{JSON.stringify(response, null, 2)}</pre>
              <div className="flex items-center gap-2 border-t border-[#3a4659] px-4 py-3 text-[9px] leading-4 text-[#93a2af]"><ShieldCheck size={12} className="shrink-0 text-[#85c4a5]" /> Demo result only. No database, GitHub, credentials, or external service touched.</div>
            </div>
          </div>
        </section>

        <section id="scope" className="scroll-mt-24">
          <SectionTitle eyebrow="Source boundary" title="Public repository scope" copy="Edit the simulated GitHub owner and repository. Updated values are used by demo GitHub responses." />
          <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_.8fr]">
            <form onSubmit={saveScope} className="rounded-xl border border-[#deddd4] bg-[#fbfaf6] p-4 md:p-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div><label htmlFor="demo-owner" className="mb-1.5 block text-[10px] font-semibold text-[#596679]">Sample owner</label><input id="demo-owner" value={ownerDraft} onChange={(event) => setOwnerDraft(event.target.value)} maxLength={40} autoComplete="off" className="w-full rounded-lg border border-[#d8d8cf] bg-[#f8f7f2] px-3 py-2.5 text-[11px] text-[#344154] outline-none focus:border-[#39805e] focus:ring-2 focus:ring-[#39805e]/15" data-testid="input-demo-owner" /></div>
                <div><label htmlFor="demo-repo" className="mb-1.5 block text-[10px] font-semibold text-[#596679]">Sample repository</label><input id="demo-repo" value={repoDraft} onChange={(event) => setRepoDraft(event.target.value)} maxLength={40} autoComplete="off" className="w-full rounded-lg border border-[#d8d8cf] bg-[#f8f7f2] px-3 py-2.5 text-[11px] text-[#344154] outline-none focus:border-[#39805e] focus:ring-2 focus:ring-[#39805e]/15" data-testid="input-demo-repo" /></div>
              </div>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p className="text-[9px] leading-4 text-[#7b8592]">Letters, numbers, and hyphens only. Scope is saved in this browser and used only in sample responses.</p><button type="submit" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#2f8063] px-4 py-2.5 text-[10px] font-bold text-white hover:bg-[#286d54]" data-testid="button-save-demo-scope"><Check size={13} /> Save scope</button></div>
            </form>
            <div className="rounded-xl border border-[#deddd4] bg-[#fbfaf6] p-4 md:p-5"><div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-lg bg-[#eceee9] text-[#4d665b]"><Github size={17} /></span><div><p className="text-[11px] font-bold text-[#344154]">GitHub · simulated public source</p><p className="mt-1 font-mono text-[10px] text-[#397253]">{owner}/{repo}</p></div></div><div className="mt-4 flex items-start gap-2 border-t border-[#e8e7df] pt-3 text-[10px] leading-4 text-[#768191]"><LockKeyhole size={12} className="mt-0.5 shrink-0 text-[#687c6c]" />This editor changes a local label only. No repository is looked up and no private source can be accessed.</div></div>
          </div>
        </section>

        <section id="clients" className="scroll-mt-24">
          <SectionTitle eyebrow="Local session" title="Demo clients" copy="Add or revoke example clients to explore the UI. These entries have no tokens and cannot authenticate." side={<span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5efdf] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[.1em] text-[#856a32]"><KeyRound size={11} /> No secrets issued</span>} />
          <div className="mt-4 grid gap-4 lg:grid-cols-[.75fr_1.25fr]">
            <form onSubmit={addClient} className="rounded-xl border border-[#deddd4] bg-[#fbfaf6] p-4 md:p-5">
              <label htmlFor="demo-client-name" className="block text-[10px] font-semibold text-[#596679]">Client display name</label>
              <input id="demo-client-name" value={clientName} onChange={(event) => setClientName(event.target.value)} maxLength={48} placeholder="e.g. Research sandbox" className="mt-2 w-full rounded-lg border border-[#d8d8cf] bg-[#f8f7f2] px-3 py-2.5 text-[11px] text-[#344154] outline-none focus:border-[#39805e] focus:ring-2 focus:ring-[#39805e]/15" data-testid="input-demo-client-name" />
              <button type="submit" disabled={!clientName.trim()} className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#d4d8cf] bg-[#f4f5ef] px-3 py-2.5 text-[10px] font-bold text-[#3e6951] transition hover:bg-[#eaf0e9] disabled:cursor-not-allowed disabled:opacity-45" data-testid="button-add-demo-client"><KeyRound size={13} /> Add local client</button>
              <p className="mt-3 text-[9px] leading-4 text-[#7b8592]">For the demo, clients are labels and active states only. A real secret is never displayed or generated.</p>
            </form>
            <div className="overflow-hidden rounded-xl border border-[#deddd4] bg-[#fbfaf6]">
              <div className="grid grid-cols-[1fr_100px_90px] border-b border-[#e5e4dc] bg-[#f7f6f0] px-4 py-3 font-mono text-[8px] uppercase tracking-[.12em] text-[#87909b]"><span>Client</span><span>State</span><span className="text-right">Action</span></div>
              {clients.length === 0 ? <div className="px-5 py-8 text-center"><p className="text-[11px] font-semibold text-[#475467]">No demo clients</p><p className="mt-1 text-[10px] text-[#7b8592]">Add a local client label to see it here.</p></div> : clients.map((client) => <div key={client.id} className="grid grid-cols-[1fr_100px_90px] items-center border-b border-[#e9e8e1] px-4 py-3.5 last:border-0" data-testid={`row-demo-client-${client.id}`}><div className="flex min-w-0 items-center gap-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#e8ece6] font-display text-[10px] font-bold text-[#526b57]">{client.name.slice(0, 1).toUpperCase()}</span><div className="min-w-0"><p className="truncate text-[10px] font-bold text-[#354255]">{client.name}</p><p className="mt-0.5 text-[9px] text-[#87909b]">{client.created} · local</p></div></div><span className={`inline-flex items-center gap-1.5 text-[9px] ${client.active ? 'text-[#397253]' : 'text-[#9a6256]'}`}><i className={`h-1.5 w-1.5 rounded-full ${client.active ? 'bg-[#39805e]' : 'bg-[#b56d55]'}`} />{client.active ? 'Active' : 'Revoked'}</span><button type="button" disabled={!client.active} onClick={() => setClients((current) => current.map((item) => item.id === client.id ? { ...item, active: false } : item))} className="justify-self-end rounded-md px-2 py-1.5 text-[9px] font-semibold text-[#8c5148] hover:bg-[#f8ebe7] disabled:cursor-default disabled:text-[#aab0b5] disabled:hover:bg-transparent" data-testid={`button-revoke-demo-client-${client.id}`}>{client.active ? 'Revoke' : 'Revoked'}</button></div>)}
            </div>
          </div>
        </section>

        <section id="audit" className="scroll-mt-24">
          <SectionTitle eyebrow="Traceable activity" title="Audit trail" copy="Seeded context plus locally generated simulations. Expand any row for its correlation ID and structured summaries." side={<div className="flex rounded-lg border border-[#deddd4] bg-[#fbfaf6] p-1" role="group" aria-label="Filter audit events">{(['all', 'success', 'blocked'] as const).map((value) => <button key={value} type="button" onClick={() => setFilter(value)} aria-pressed={filter === value} className={`rounded-md px-3 py-1.5 font-mono text-[8px] uppercase tracking-[.08em] transition ${filter === value ? 'bg-[#2d394b] text-white' : 'text-[#6d7988] hover:bg-[#f0efe8]'}`} data-testid={`button-audit-filter-${value}`}>{value}</button>)}</div>} />
          <div className="mt-4 overflow-hidden rounded-xl border border-[#deddd4] bg-[#fbfaf6]">
            <div className="hidden grid-cols-[135px_minmax(160px,1fr)_100px_90px_20px] gap-4 border-b border-[#e5e4dc] bg-[#f7f6f0] px-5 py-3 font-mono text-[9px] uppercase tracking-[.12em] text-[#87909b] md:grid"><span>Timestamp</span><span>Tool / input</span><span>Decision</span><span>Duration</span><span /></div>
            {visibleEvents.length === 0 ? <div className="px-5 py-10 text-center"><span className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-[#f0efe8] text-[#798493]"><ShieldCheck size={16} /></span><p className="mt-3 text-[11px] font-bold text-[#465366]">No matching events</p><p className="mt-1 text-[10px] text-[#7b8592]">Run a sample request to add a simulated entry.</p></div> : visibleEvents.map((event) => <div key={event.id} className="border-b border-[#e9e8e1] last:border-0" data-testid={`row-demo-audit-${event.id}`}>
              <button type="button" onClick={() => setExpanded(expanded === event.id ? null : event.id)} aria-expanded={expanded === event.id} className="grid w-full grid-cols-[1fr_auto] gap-3 px-4 py-3.5 text-left transition hover:bg-[#f8f7f2] md:grid-cols-[135px_minmax(160px,1fr)_100px_90px_20px] md:items-center md:gap-4 md:px-5">
                <span className="font-mono text-[9px] text-[#768191]">{event.timestamp}</span>
                <span className="min-w-0"><span className="block truncate text-[10px] font-bold text-[#344154]">{event.tool}</span><span className="mt-1 block truncate text-[9px] text-[#87909b]">{event.input}</span></span>
                <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2 py-1 font-mono text-[8px] uppercase tracking-[.07em] ${event.status === 'success' ? 'bg-[#e7f0e8] text-[#397253]' : 'bg-[#f8ebe7] text-[#9b5147]'}`}>{event.status === 'success' ? <Check size={10} /> : <X size={10} />}{event.status}</span>
                <span className="hidden font-mono text-[9px] text-[#687486] md:inline">{event.duration} ms</span>
                <span className="justify-self-end text-[#8a95a0]">{expanded === event.id ? <ChevronDown size={14} /> : <ChevronRight size={14} />}</span>
              </button>
              {expanded === event.id && <div className="grid gap-3 bg-[#f7f6f0] px-4 py-4 md:grid-cols-3 md:px-5">
                <div><p className="font-mono text-[8px] uppercase tracking-[.11em] text-[#8a939d]">Correlation ID</p><p className="mt-1 break-all font-mono text-[9px] text-[#526071]">{event.correlation}</p></div>
                <div><p className="font-mono text-[8px] uppercase tracking-[.11em] text-[#8a939d]">Request summary</p><p className="mt-1 text-[9px] leading-4 text-[#526071]">{event.input}</p></div>
                <div><p className="font-mono text-[8px] uppercase tracking-[.11em] text-[#8a939d]">Outcome summary</p><p className="mt-1 text-[9px] leading-4 text-[#526071]">{event.output} · {event.duration} ms</p></div>
              </div>}
            </div>)}
          </div>
          <p className="mt-3 flex items-center gap-2 text-[9px] text-[#87909b]"><CircleAlert size={12} /> All timestamps, durations, IDs, and outcomes shown here are illustrative sample values.</p>
        </section>
        <footer className="flex flex-col gap-2 border-t border-[#deddd4] pt-5 text-[9px] text-[#87909b] sm:flex-row sm:items-center sm:justify-between"><span>field.works · MCP Control Plane demo</span><span className="inline-flex items-center gap-1.5"><ShieldCheck size={11} /> Browser-local simulation · no live requests</span></footer>
      </main>
    </div>
  </div>;
}
