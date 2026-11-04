export default function Slide4() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-bg font-body text-text">
      <div className="absolute left-0 top-0 h-[15vh] w-[33vw] bg-[#dfece3]" />
      <div className="absolute bottom-0 right-0 h-[27vh] w-[27vw] bg-[#2f8063]" />
      <main className="relative z-10 px-[7vw] py-[7vh]">
        <h1 className="max-w-[73vw] font-display text-[4.2vw] font-extrabold leading-[1.08] tracking-[-.05em]">A practical MCP surface</h1>
        <div className="mt-[9vh] grid grid-cols-2 gap-x-[5vw] gap-y-[6vh]">
          <p className="border-t-[.3vw] border-primary pt-[2vh] text-[2vw] leading-[1.25]">Tools: PostgreSQL table metadata and bounded read-only row previews</p>
          <p className="border-t-[.3vw] border-primary/70 pt-[2vh] text-[2vw] leading-[1.25]">Tools: scoped public-repository metadata and issue listings</p>
          <p className="border-t-[.3vw] border-primary/55 pt-[2vh] text-[2vw] leading-[1.25]">Resources: contextual text available to the client</p>
          <p className="border-t-[.3vw] border-primary/40 pt-[2vh] text-[2vw] leading-[1.25]">Prompts: reusable, bounded guidance for safe data review</p>
          <p className="col-span-2 max-w-[72vw] border-t-[.3vw] border-primary/25 pt-[2vh] text-[2vw] leading-[1.25]">Inputs use structured schemas rather than arbitrary execution</p>
        </div>
      </main>
    </div>
  );
}
