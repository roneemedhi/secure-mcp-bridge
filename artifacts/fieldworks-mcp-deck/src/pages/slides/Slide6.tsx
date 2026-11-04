export default function Slide6() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-bg font-body text-text">
      <div className="absolute right-0 top-0 h-full w-[40vw] bg-[#222d3e]" />
      <main className="relative z-10 px-[7vw] py-[7vh]">
        <h1 className="max-w-[68vw] font-display text-[4vw] font-extrabold leading-[1.08] tracking-[-.05em]">Operators can inspect and control access</h1>
        <div className="mt-[8vh] grid max-w-[60vw] gap-[3vh]">
          <p className="border-b border-[#d6d8d1] pb-[2vh] text-[2vw] leading-[1.25]">Verified-email admin access through Clerk allowlisting</p>
          <p className="border-b border-[#d6d8d1] pb-[2vh] text-[2vw] leading-[1.25]">Review tool state and public repository scope</p>
          <p className="border-b border-[#d6d8d1] pb-[2vh] text-[2vw] leading-[1.25]">Issue, list, and revoke MCP client tokens</p>
          <p className="border-b border-[#d6d8d1] pb-[2vh] text-[2vw] leading-[1.25]">Inspect request outcomes, durations, summaries, and trace IDs</p>
          <p className="max-w-[54vw] text-[2vw] leading-[1.25]">Audit details omit raw sensitive payloads</p>
        </div>
      </main>
      <div className="absolute right-[7vw] top-[19vh] flex h-[57vh] w-[26vw] flex-col justify-center gap-[2.8vh]">
        <div className="h-[.8vh] w-[17vw] bg-[#78bd9e]" />
        <div className="h-[.8vh] w-[21vw] bg-[#78bd9e]/65" />
        <div className="h-[.8vh] w-[14vw] bg-[#78bd9e]/45" />
        <div className="my-[2vh] h-[.4vw] w-full bg-[#485769]" />
        <div className="h-[.8vh] w-[22vw] bg-[#78bd9e]/75" />
        <div className="h-[.8vh] w-[18vw] bg-[#78bd9e]/45" />
        <div className="h-[.8vh] w-[12vw] bg-[#78bd9e]/30" />
        <div className="mt-[2vh] flex gap-[1vw]">
          <span className="h-[3.4vw] w-[3.4vw] rounded-full bg-[#2f8063]" />
          <span className="h-[3.4vw] w-[3.4vw] rounded-full border-[.35vw] border-[#78bd9e]" />
          <span className="h-[3.4vw] w-[3.4vw] rounded-full bg-[#526172]" />
        </div>
      </div>
    </div>
  );
}
