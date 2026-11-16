export default function Slide9() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-bg font-body text-text">
      <div className="absolute inset-y-0 right-0 w-[34vw] bg-[#222d3e]" />
      <main className="relative z-10 px-[7vw] py-[8vh]">
        <p className="mb-[2vh] text-[1.5vw] font-semibold uppercase tracking-[.12em] text-primary">PostgreSQL</p>
        <h1 className="max-w-[58vw] font-display text-[4.2vw] font-extrabold leading-[1.06] tracking-[-.05em]">Bounded, read-only data access</h1>
        <div className="mt-[9vh] grid max-w-[57vw] gap-[4vh]">
          <p className="border-l-[.45vw] border-primary pl-[1.5vw] text-[2.15vw] leading-[1.28]">Table metadata and bounded read-only row previews</p>
          <p className="border-l-[.45vw] border-primary/65 pl-[1.5vw] text-[2.15vw] leading-[1.28]">Row reads require an exact table allowlist</p>
          <p className="border-l-[.45vw] border-primary/35 pl-[1.5vw] text-[2.15vw] leading-[1.28]">No arbitrary destructive SQL execution</p>
        </div>
      </main>
      <div className="absolute right-[5vw] top-[19vh] w-[28vw]">
        <div className="border-b-[.25vw] border-[#78bd9e] pb-[1.5vh] text-[1.65vw] font-semibold text-[#d8efdf]">READ-ONLY SURFACE</div>
        <div className="mt-[4vh] grid grid-cols-[1fr_auto] gap-x-[2vw] gap-y-[2.8vh] text-[1.7vw] text-[#d8efdf]">
          <span>Table metadata</span><span className="text-[#78bd9e]">ALLOWLISTED</span>
          <span>Row preview</span><span className="text-[#78bd9e]">BOUNDED</span>
          <span>Destructive SQL</span><span className="text-[#a9b3bd]">NOT EXPOSED</span>
        </div>
        <div className="mt-[6vh] h-[.5vh] w-full bg-[#485769]" />
        <div className="mt-[2vh] h-[.5vh] w-[72%] bg-[#78bd9e]/65" />
      </div>
    </div>
  );
}
