export default function Slide2() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-bg font-body text-text">
      <div className="absolute right-0 top-0 h-full w-[24vw] bg-[#dfece3]" />
      <div className="absolute right-[5vw] top-[12vh] h-[68vh] w-[14vw] border-[.7vw] border-[#78bd9e]">
        <div className="absolute left-[-3vw] top-[12vh] h-[1.2vw] w-[20vw] bg-[#2f8063]" />
        <div className="absolute left-[-3vw] top-[31vh] h-[1.2vw] w-[20vw] bg-[#2f8063]/65" />
        <div className="absolute left-[-3vw] top-[50vh] h-[1.2vw] w-[20vw] bg-[#2f8063]/35" />
      </div>
      <main className="relative z-10 h-full px-[7vw] py-[8vh]">
        <h1 className="max-w-[64vw] font-display text-[4.3vw] font-extrabold leading-[1.08] tracking-[-.05em]">Agents need context—and boundaries</h1>
        <div className="mt-[9vh] grid max-w-[70vw] gap-[4vh]">
          <div className="flex items-start gap-[1.6vw]">
            <span className="mt-[.6vw] h-[1.15vw] w-[1.15vw] shrink-0 rounded-full bg-primary" />
            <p className="max-w-[62vw] text-[2.25vw] leading-[1.3]">Agents need structured access to tools, resources, and prompts</p>
          </div>
          <div className="flex items-start gap-[1.6vw]">
            <span className="mt-[.6vw] h-[1.15vw] w-[1.15vw] shrink-0 rounded-full bg-primary/70" />
            <p className="max-w-[62vw] text-[2.25vw] leading-[1.3]">Unrestricted data access makes behavior difficult to review</p>
          </div>
          <div className="flex items-start gap-[1.6vw]">
            <span className="mt-[.6vw] h-[1.15vw] w-[1.15vw] shrink-0 rounded-full bg-primary/40" />
            <p className="max-w-[62vw] text-[2.25vw] leading-[1.3]">Operators need clear permissions and traceable outcomes</p>
          </div>
        </div>
      </main>
    </div>
  );
}
