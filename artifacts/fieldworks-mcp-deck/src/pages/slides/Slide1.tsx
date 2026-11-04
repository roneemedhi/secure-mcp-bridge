export default function Slide1() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-bg font-body text-text">
      <div className="absolute inset-y-0 right-0 w-[41vw] bg-[#222d3e]" />
      <div className="absolute right-[8vw] top-[15vh] h-[58vh] w-[30vw] rounded-[48%] border-[1.4vw] border-[#78bd9e]/25" />
      <div className="absolute right-[13vw] top-[23vh] h-[42vh] w-[20vw] rounded-[48%] border-[.8vw] border-[#78bd9e]/45" />
      <div className="absolute right-[18vw] top-[31vh] grid h-[26vh] w-[10vw] place-items-center rounded-[2.2vw] bg-[#2f8063] shadow-2xl">
        <svg viewBox="0 0 120 120" className="h-[10vw] w-[10vw]" aria-hidden="true">
          <path d="M60 13 99 29v27c0 25-16 42-39 54C37 98 21 81 21 56V29L60 13Z" fill="none" stroke="#d8efdf" strokeWidth="5" />
          <path d="m43 61 12 12 24-27" fill="none" stroke="#d8efdf" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6" />
        </svg>
      </div>
      <div className="absolute bottom-[13vh] right-[9vw] h-[.35vw] w-[22vw] bg-[#78bd9e]" />
      <div className="absolute bottom-[10vh] right-[9vw] h-[.35vw] w-[13vw] bg-[#78bd9e]/50" />
      <main className="relative z-10 flex h-full flex-col justify-center pl-[7vw] pr-[4vw]">
        <h1 className="max-w-[54vw] font-display text-[5.6vw] font-extrabold leading-[1.02] tracking-[-.055em]">
          <span className="block">field.works</span>
          <span className="mt-[1vh] block text-[4.35vw] font-bold text-primary">MCP Control Plane</span>
        </h1>
        <p className="mt-[4vh] max-w-[42vw] text-[2.3vw] font-medium leading-[1.35] text-[#526071]">A controlled data layer for AI agents</p>
        <p className="mt-[1.4vh] text-[1.7vw] text-[#758091]">Interactive demo · Browser-local simulation</p>
      </main>
    </div>
  );
}
