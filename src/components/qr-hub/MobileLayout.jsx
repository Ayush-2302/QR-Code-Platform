import { useMobileLayout } from "./MobileLayoutContext";

export default function MobileLayout({ children }) {
  const { isEmbedded } = useMobileLayout();
  const phoneFrame = (
    <div
      className={`
        relative shrink-0 transition-all duration-500 ease-in-out
        w-[375px] h-[667px] 
        rounded-[48px] border-[12px] border-border-strong bg-border-strong
        shadow-[0_24px_48px_-12px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.05)]
        ${isEmbedded ? "scale-[0.85] origin-top" : "scale-90 md:scale-100"}
      `}
    >
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-full z-20" />
      <div className="relative h-full w-full bg-page rounded-[32px] overflow-hidden border border-border-line shadow-inner">
        <div className="h-full overflow-y-auto overflow-x-hidden scrollbar-hide flex flex-col">
          {children}
        </div>
      </div>

      {/* Hardware Accents: Symmetry check for volume/power positions can be added here */}
      <div className="absolute -left-[14px] top-24 w-[3px] h-12 bg-border-strong rounded-l-md" />
      <div className="absolute -left-[14px] top-40 w-[3px] h-12 bg-border-strong rounded-l-md" />
      <div className="absolute -right-[14px] top-32 w-[3px] h-16 bg-border-strong rounded-r-md" />
    </div>
  );

  return (
    <div
      className={`
        flex justify-center items-start w-full 
        p-0
      `}
    >
      {phoneFrame}
    </div>
  );
}
