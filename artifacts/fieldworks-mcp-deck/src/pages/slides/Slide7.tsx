const base = import.meta.env.BASE_URL;

export default function Slide7() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-bg font-body text-text">
      <div className="absolute inset-y-0 right-0 w-[40vw] bg-[#222d3e]" />
      <main className="relative z-10 flex h-full items-center gap-[3vw] px-[5.5vw] py-[7vh]">
        <div className="w-[52vw]">
          <h1 className="max-w-[50vw] font-display text-[3.8vw] font-extrabold leading-[1.08] tracking-[-.05em]">Try the system without connecting services</h1>
          <div className="mt-[4vh] grid gap-[1.8vh]">
            <p className="border-l-[.35vw] border-primary pl-[1vw] text-[2vw] leading-[1.2]">Seven sample tools with locally changeable states</p>
            <p className="border-l-[.35vw] border-primary pl-[1vw] text-[2vw] leading-[1.2]">Fictional PostgreSQL rows and sample public-repository responses</p>
            <p className="border-l-[.35vw] border-primary pl-[1vw] text-[2vw] leading-[1.2]">Run simulations to view structured results and trace details</p>
            <p className="border-l-[.35vw] border-primary pl-[1vw] text-[2vw] leading-[1.2]">Disabled tools and destructive SQL produce simulated policy blocks</p>
            <p className="border-l-[.35vw] border-primary pl-[1vw] text-[2vw] leading-[1.2]">Resources, prompts, client labels, and audit filters are interactive</p>
            <p className="border-l-[.35vw] border-primary pl-[1vw] text-[2vw] leading-[1.2]">All demo data and outcomes are browser-local—not live service results</p>
          </div>
        </div>
        <div className="relative flex min-h-[56vh] flex-1 items-center justify-center">
          <div className="absolute h-[71vh] w-[35vw] rounded-[1.2vw] border-[.45vw] border-[#78bd9e]/50" />
          <img src={`${base}console-demo.jpg`} crossOrigin="anonymous" alt="Interactive demo console showing simulated sample data" className="relative z-10 max-h-[66vh] w-full rounded-[.6vw] object-contain shadow-2xl" />
        </div>
      </main>
    </div>
  );
}
