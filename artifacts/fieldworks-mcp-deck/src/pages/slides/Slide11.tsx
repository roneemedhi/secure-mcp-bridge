export default function Slide11() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-bg font-body text-text">
      <div className="absolute right-0 top-0 h-full w-[26vw] bg-[#dfece3]" />
      <main className="relative z-10 px-[7vw] py-[8vh]">
        <p className="mb-[2vh] text-[1.5vw] font-semibold uppercase tracking-[.12em] text-primary">Administration</p>
        <h1 className="max-w-[72vw] font-display text-[4.1vw] font-extrabold leading-[1.06] tracking-[-.05em]">Identity and client tokens</h1>
        <div className="mt-[9vh] grid grid-cols-2 gap-[5vw]">
          <section className="border-t-[.35vw] border-primary pt-[2.5vh]">
            <p className="font-display text-[2.5vw] font-bold leading-tight">Verified email</p>
            <p className="mt-[3vh] max-w-[34vw] text-[2.1vw] leading-[1.3]">Admin access through Clerk allowlisting</p>
          </section>
          <section className="border-t-[.35vw] border-primary/55 pt-[2.5vh]">
            <p className="font-display text-[2.5vw] font-bold leading-tight">Client tokens</p>
            <p className="mt-[3vh] max-w-[34vw] text-[2.1vw] leading-[1.3]">Issue, list, and revoke MCP client tokens</p>
            <p className="mt-[2.5vh] max-w-[34vw] text-[1.9vw] leading-[1.3] text-[#526071]">Secrets are shown once; only hashes are stored</p>
          </section>
        </div>
        <div className="mt-[8vh] flex items-center gap-[1.4vw]">
          <span className="h-[1vw] w-[1vw] rounded-full bg-primary" />
          <div className="h-[.3vw] w-[19vw] bg-[#78bd9e]" />
          <span className="h-[1vw] w-[1vw] rounded-full bg-[#2f8063]" />
          <div className="h-[.3vw] w-[19vw] bg-[#78bd9e]/55" />
          <span className="h-[1vw] w-[1vw] rounded-full bg-[#526172]" />
        </div>
      </main>
    </div>
  );
}
