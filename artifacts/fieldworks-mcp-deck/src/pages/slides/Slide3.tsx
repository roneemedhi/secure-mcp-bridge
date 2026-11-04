export default function Slide3() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-bg font-body text-text">
      <div className="absolute right-0 top-0 h-full w-[39vw] bg-[#222d3e]" />
      <main className="relative z-10 h-full px-[7vw] py-[7vh]">
        <h1 className="max-w-[70vw] font-display text-[4.1vw] font-extrabold leading-[1.08] tracking-[-.05em]">One protocol, explicit boundaries</h1>
        <div className="mt-[5vh] grid max-w-[61vw] gap-[2.4vh]">
          <p className="border-l-[.45vw] border-primary pl-[1.3vw] text-[2vw] leading-[1.25]">MCP clients connect over Streamable HTTP</p>
          <p className="border-l-[.45vw] border-primary/80 pl-[1.3vw] text-[2vw] leading-[1.25]">Authentication and policy checks gate each request</p>
          <p className="border-l-[.45vw] border-primary/60 pl-[1.3vw] text-[2vw] leading-[1.25]">Validated tool inputs route only to approved operations</p>
          <p className="border-l-[.45vw] border-primary/45 pl-[1.3vw] text-[2vw] leading-[1.25]">PostgreSQL and public GitHub data stay behind the server boundary</p>
          <p className="border-l-[.45vw] border-primary/30 pl-[1.3vw] text-[2vw] leading-[1.25]">Request summaries and correlation IDs support review</p>
        </div>
      </main>
      <div className="absolute right-[6vw] top-[13vh] flex h-[72vh] w-[26vw] flex-col items-center justify-center gap-[4vh]">
        <div className="grid h-[12vh] w-[12vh] place-items-center rounded-[2.2vw] border-[.45vw] border-[#78bd9e]">
          <div className="h-[4.5vh] w-[4.5vh] rounded-full bg-[#78bd9e]" />
        </div>
        <div className="h-[8vh] w-[.45vw] bg-[#78bd9e]/70" />
        <div className="grid h-[17vh] w-[17vh] place-items-center rounded-full bg-[#2f8063]">
          <div className="h-[5vh] w-[5vh] rounded-full border-[.6vw] border-[#d7eadd]" />
        </div>
        <div className="h-[8vh] w-[.45vw] bg-[#78bd9e]/70" />
        <div className="flex gap-[2vw]">
          <div className="h-[8vh] w-[8vh] rounded-[1.6vw] border-[.4vw] border-[#78bd9e]" />
          <div className="h-[8vh] w-[8vh] rounded-[1.6vw] border-[.4vw] border-[#78bd9e]" />
        </div>
      </div>
    </div>
  );
}
