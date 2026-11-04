export default function Slide8() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-bg font-body text-text">
      <div className="absolute inset-y-0 right-0 w-[31vw] bg-[#2f8063]" />
      <div className="absolute right-[7vw] top-[15vh] h-[54vh] w-[16vw] border-[.5vw] border-[#d8efdf]/60" />
      <div className="absolute right-[11vw] top-[21vh] h-[42vh] w-[8vw] bg-[#78bd9e]" />
      <main className="relative z-10 px-[7vw] py-[7vh]">
        <h1 className="max-w-[70vw] font-display text-[4.2vw] font-extrabold leading-[1.08] tracking-[-.05em]">Path from demo to deployment</h1>
        <div className="mt-[9vh] grid max-w-[69vw] grid-cols-2 gap-x-[4vw] gap-y-[4.5vh]">
          <p className="border-t-[.3vw] border-primary pt-[1.8vh] text-[2vw] leading-[1.22]">Configure verified administrator emails and allowed database tables</p>
          <p className="border-t-[.3vw] border-primary/80 pt-[1.8vh] text-[2vw] leading-[1.22]">Set the approved public repository scope</p>
          <p className="border-t-[.3vw] border-primary/65 pt-[1.8vh] text-[2vw] leading-[1.22]">Validate client authentication, tool permissions, and audit behavior</p>
          <p className="border-t-[.3vw] border-primary/50 pt-[1.8vh] text-[2vw] leading-[1.22]">Add regression coverage for permission and read-only boundaries</p>
          <p className="border-t-[.3vw] border-primary/35 pt-[1.8vh] text-[2vw] leading-[1.22]">Confirm production access settings before publishing</p>
          <p className="border-t-[.3vw] border-primary/20 pt-[1.8vh] text-[2vw] leading-[1.22]">The interactive demo works independently of these live settings</p>
        </div>
      </main>
    </div>
  );
}
