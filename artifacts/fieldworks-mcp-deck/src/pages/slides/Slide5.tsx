export default function Slide5() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-bg font-body text-text">
      <div className="absolute right-0 top-0 h-full w-[20vw] bg-[#dfece3]" />
      <main className="relative z-10 px-[7vw] py-[7vh]">
        <h1 className="max-w-[75vw] font-display text-[4vw] font-extrabold leading-[1.08] tracking-[-.05em]">Security controls are part of the path</h1>
        <div className="mt-[9vh] grid grid-cols-2 gap-x-[5vw] gap-y-[5vh]">
          <div className="flex gap-[1.2vw]"><span className="mt-[.45vw] h-[1vw] w-[1vw] shrink-0 rounded-sm bg-primary" /><p className="max-w-[36vw] text-[2vw] leading-[1.24]">Tool allowlist with per-tool enable and disable controls</p></div>
          <div className="flex gap-[1.2vw]"><span className="mt-[.45vw] h-[1vw] w-[1vw] shrink-0 rounded-sm bg-primary" /><p className="max-w-[36vw] text-[2vw] leading-[1.24]">Structured validation and parameter sanitization</p></div>
          <div className="flex gap-[1.2vw]"><span className="mt-[.45vw] h-[1vw] w-[1vw] shrink-0 rounded-sm bg-primary/80" /><p className="max-w-[36vw] text-[2vw] leading-[1.24]">No arbitrary destructive SQL execution</p></div>
          <div className="flex gap-[1.2vw]"><span className="mt-[.45vw] h-[1vw] w-[1vw] shrink-0 rounded-sm bg-primary/80" /><p className="max-w-[36vw] text-[2vw] leading-[1.24]">PostgreSQL row reads require an exact table allowlist</p></div>
          <div className="flex gap-[1.2vw]"><span className="mt-[.45vw] h-[1vw] w-[1vw] shrink-0 rounded-sm bg-primary/60" /><p className="max-w-[36vw] text-[2vw] leading-[1.24]">GitHub access is limited to a configured public repository</p></div>
          <div className="flex gap-[1.2vw]"><span className="mt-[.45vw] h-[1vw] w-[1vw] shrink-0 rounded-sm bg-primary/60" /><p className="max-w-[36vw] text-[2vw] leading-[1.24]">Client token secrets are shown once; only hashes are stored</p></div>
        </div>
      </main>
    </div>
  );
}
