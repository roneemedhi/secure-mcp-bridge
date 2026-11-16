export default function Slide10() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-bg font-body text-text">
      <div className="absolute left-0 top-0 h-full w-[30vw] bg-[#dfece3]" />
      <main className="relative z-10 flex h-full items-center px-[7vw]">
        <div className="grid w-full grid-cols-[5fr_7fr] items-center gap-[5vw]">
          <div>
            <p className="mb-[2vh] text-[1.5vw] font-semibold uppercase tracking-[.12em] text-primary">GitHub</p>
            <h1 className="font-display text-[4.1vw] font-extrabold leading-[1.06] tracking-[-.05em]">One configured public repository</h1>
          </div>
          <div className="relative ml-[2vw] border-y-[.3vw] border-primary py-[5vh]">
            <p className="max-w-[48vw] text-[2.35vw] font-semibold leading-[1.25]">Public-repository metadata and issue listings</p>
            <p className="mt-[4vh] max-w-[46vw] text-[2.1vw] leading-[1.3] text-[#526071]">GitHub access is limited to a configured public repository</p>
            <div className="mt-[6vh] flex items-center gap-[1.2vw]">
              <div className="grid h-[6vw] w-[6vw] place-items-center rounded-[1.2vw] bg-[#2f8063]">
                <svg viewBox="0 0 64 64" className="h-[3.2vw] w-[3.2vw]" aria-hidden="true">
                  <path d="M20 18h24v28H20zM26 25h12M26 32h12M26 39h8" fill="none" stroke="#d8efdf" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                </svg>
              </div>
              <div className="text-[1.8vw] font-semibold leading-[1.3]">
                <p>Repository metadata</p>
                <p className="text-[#526071]">Issue listings</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
