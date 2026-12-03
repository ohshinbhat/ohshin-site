export const layout = {
  pageContainer:
    "mx-auto min-h-screen w-full max-w-[1460px] px-4 py-6 pb-[calc(var(--site-nav-height)+2rem+env(safe-area-inset-bottom))] sm:px-8 sm:py-8 lg:px-10 lg:py-10",
  homeContainer:
    "mx-auto min-h-screen-nav w-full max-w-[1460px] px-4 py-6 pb-[calc(var(--site-nav-height)+2rem+env(safe-area-inset-bottom))] sm:px-8 sm:py-8 lg:px-10 lg:py-10",
};

export const textStyles = {
  displayTitleStandalone:
    "font-doto text-[clamp(4.2rem,21vw,19rem)] font-black uppercase leading-[0.72] tracking-section text-white sm:text-[clamp(5.8rem,21vw,19rem)]",
  panelTitle:
    "font-doto text-[clamp(2rem,4.5vw,3.6rem)] font-black uppercase leading-none tracking-section text-stone-100",
  shelfTitle:
    "font-doto text-[2rem] font-black uppercase leading-none tracking-section text-white sm:text-[3.4rem]",
  heroTitle:
    "font-doto text-[2.25rem] leading-[1.04] font-semibold tracking-normal text-white sm:text-[3.5rem] md:text-[4.75rem] lg:text-[6rem]",
  heroSubtitle:
    "mt-5 font-doto text-[13px] font-bold tracking-[0.1em] text-white/90 sm:mt-6 sm:text-[18px] sm:tracking-[0.14em] md:text-[24px]",
};

export const surfaces = {
  aboutHeader:
    "relative isolate overflow-hidden rounded-[2rem] bg-white/[0.075] p-5 shadow-[0_30px_120px_rgba(0,0,0,0.42),0_0_74px_rgba(211,23,10,0.16),inset_0_1px_0_rgba(255,255,255,0.14)] ring-1 ring-white/12 backdrop-blur-2xl motion-safe:animate-glass-breathe sm:p-7 lg:rounded-[2.5rem] lg:p-9",
  workHeader:
    "relative isolate flex flex-wrap items-end justify-between gap-x-8 gap-y-4 overflow-hidden rounded-[1.75rem] bg-[#191414] px-5 py-5 ring-1 ring-inset ring-white/12 sm:px-7 lg:rounded-[2rem] lg:px-8 lg:py-6",
  aboutFooterCard:
    "relative isolate min-w-0 overflow-hidden rounded-[2rem] bg-white/[0.075] p-5 shadow-[0_18px_70px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(255,255,255,0.10)] ring-1 ring-white/10 motion-safe:animate-glass-breathe [contain:paint] sm:p-6",
  workPanel:
    "relative isolate min-w-0 overflow-hidden rounded-[1.75rem] bg-[#111112] p-4 ring-1 ring-inset ring-white/12 sm:p-6 lg:p-7",
  reachPanel:
    "grid items-center gap-3 rounded-[1.5rem] bg-[#141415] p-4 ring-1 ring-inset ring-white/12 sm:px-6 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-8",
  reachOutPanel:
    "relative isolate overflow-hidden rounded-[1.75rem] bg-[#111112] p-4 ring-1 ring-inset ring-white/12 sm:p-6 lg:p-7",
};

export const effects = {
  glassSheen:
    "pointer-events-none absolute inset-y-0 -z-10 w-1/2 motion-safe:animate-glass-sheen",
};

export function styleUnlessReduced<T extends object>(
  reducedMotion: boolean | null,
  style: T,
) {
  return reducedMotion ? undefined : style;
}
