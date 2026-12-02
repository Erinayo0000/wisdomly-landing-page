import { cn } from "@/lib/utils";

interface PhoneFrameProps {
  children: React.ReactNode;
  className?: string;
}

export function PhoneFrame({ children, className }: PhoneFrameProps) {
  return (
    <div
      className={cn(
        "relative mx-auto bg-espresso-950 border-[11px] border-espresso-950 rounded-[2.6rem] h-[580px] w-[290px] shadow-[0_28px_60px_-15px_rgba(23,18,14,0.28)] ring-1 ring-ivory-300",
        className
      )}
    >
      <div className="w-[104px] h-[18px] bg-espresso-950 top-0 rounded-b-xl left-1/2 -translate-x-1/2 absolute z-20 flex items-center justify-center">
        <div className="w-10 h-1 rounded-full bg-espresso-800" />
      </div>
      <div className="rounded-[2rem] overflow-hidden w-full h-full bg-[#F5EEDC] relative flex flex-col">
        {children}
      </div>
    </div>
  );
}

