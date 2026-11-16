export default function Slide12() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-bg font-body text-text">
      <div className="absolute inset-y-0 right-0 w-[39vw] bg-[#222d3e]" />
      <main className="relative z-10 px-[7vw] py-[8vh]">
        <h1 className="max-w-[58vw] font-display text-[4.2vw] font-extrabold leading-[1.06] tracking-[-.05em]">Audit details for review</h1>
        <p className="mt-[3vh] max-w-[53vw] text-[2.1vw] leading-[1.3] text-[#526071]">Request telemetry makes outcomes traceable without exposing raw payloads.</p>
        <div className="mt-[7vh] grid max-w-[56vw] grid-cols-2 gap-x-[4vw] gap-y-[4.5vh]">
          <div className="border-t-[.3vw] border-primary pt-[1.8vh]">
            <p className="mt-[1vh] text-[2.2vw] font-semibold">Request outcomes</p>
          </div>
          <div className="border-t-[.3vw] border-primary/75 pt-[1.8vh]">
            <p className="mt-[1vh] text-[2.2vw] font-semibold">Durations</p>
          </div>
          <div className="border-t-[.3vw] border-primary/55 pt-[1.8vh]">
            <p className="mt-[1vh] text-[2.2vw] font-semibold">Summaries</p>
          </div>
          <div className="border-t-[.3vw] border-primary/35 pt-[1.8vh]">
            <p className="mt-[1vh] text-[2.2vw] font-semibold">Trace IDs</p>
          </div>
        </div>
        <p className="mt-[5vh] text-[1.9vw] font-semibold text-[#2f8063]">Audit details omit raw sensitive payloads</p>
      </main>
      <div className="absolute right-[6vw] top-[20vh] w-[27vw] text-[#d8efdf]">
        <div className="border-b border-[#78bd9e]/60 pb-[2vh] text-[1.6vw] font-semibold">REQUEST RECORD</div>
        <div className="mt-[3vh] grid gap-[2.6vh]">
          <div className="flex justify-between border-b border-[#485769] pb-[1.5vh] text-[1.7vw]"><span>Outcome</span><span className="text-[#78bd9e]">Recorded</span></div>
          <div className="flex justify-between border-b border-[#485769] pb-[1.5vh] text-[1.7vw]"><span>Duration</span><span className="text-[#78bd9e]">Recorded</span></div>
          <div className="flex justify-between border-b border-[#485769] pb-[1.5vh] text-[1.7vw]"><span>Summary</span><span className="text-[#78bd9e]">Recorded</span></div>
          <div className="flex justify-between border-b border-[#485769] pb-[1.5vh] text-[1.7vw]"><span>Trace ID</span><span className="text-[#78bd9e]">Recorded</span></div>
        </div>
        <div className="mt-[5vh] border-l-[.4vw] border-[#78bd9e] pl-[1.3vw] text-[1.7vw] leading-[1.3]">No raw sensitive payloads</div>
      </div>
    </div>
  );
}
