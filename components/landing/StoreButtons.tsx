import Link from "next/link";
import { PLAY_STORE_URL } from "@/lib/wisdom-data";
import { cn } from "@/lib/utils";

interface StoreButtonsProps {
  className?: string;
  size?: "default" | "large";
  theme?: "light" | "dark";
}

export function GooglePlayIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3.609 1.814L13.793 12 3.61 22.186a1.95 1.95 0 01-.61-1.42V3.234c0-.555.226-1.06.61-1.42zm11.246 11.248l2.36 2.36-12.06 6.945 9.7-9.305zm0-2.124L5.155 1.633l12.06 6.946-2.36 2.359zm1.06 1.062l3.473-1.996a1.5 1.5 0 000-2.608l-3.473-1.997-2.124 2.125 2.124 2.126z" />
    </svg>
  );
}

export function AppleIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.76 1.04-1.81.93-2.87-.9.04-1.99.6-2.63 1.36-.56.65-1.06 1.71-.93 2.74 1.01.08 2.01-.48 2.63-1.23z" />
    </svg>
  );
}

export function StoreButtons({
  className = "",
  size = "default",
  theme = "light",
}: StoreButtonsProps) {
  const isLarge = size === "large";
  const isDark = theme === "dark";

  return (
    <div className={cn("flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5", className)}>
      {/* Google Play - Live */}
      <Link
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex items-center justify-center sm:justify-start gap-3.5 rounded-md font-medium transition-all border",
          isLarge ? "px-6 py-3.5" : "px-5 py-3",
          isDark
            ? "bg-brand-400 text-espresso-950 border-brand-400 hover:bg-brand-300"
            : "bg-ink-800 text-ivory-100 border-ink-800 hover:bg-espresso-950"
        )}
      >
        <GooglePlayIcon
          className={cn(
            isLarge ? "w-6 h-6" : "w-5 h-5",
            isDark ? "text-espresso-950" : "text-brand-400"
          )}
        />
        <div className="text-left leading-tight">
          <span
            className={cn(
              "block font-mono text-[9px] uppercase tracking-[0.18em]",
              isDark ? "text-espresso-800" : "text-ivory-300"
            )}
          >
            Available on
          </span>
          <span className="block text-sm font-semibold tracking-tight">
            Google Play
          </span>
        </div>
      </Link>

      {/* Apple App Store - Coming Soon */}
      <div
        aria-label="Apple App Store coming soon"
        className={cn(
          "inline-flex items-center justify-center sm:justify-start gap-3.5 rounded-md border select-none",
          isLarge ? "px-6 py-3.5" : "px-5 py-3",
          isDark
            ? "bg-espresso-900/80 text-espresso-400 border-espresso-700"
            : "bg-ivory-200/80 text-espresso-600 border-ivory-300"
        )}
      >
        <AppleIcon className={cn(isLarge ? "w-6 h-6" : "w-5 h-5", "opacity-75")} />
        <div className="text-left leading-tight">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] opacity-80">
              iOS App Store
            </span>
            <span
              className={cn(
                "font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded",
                isDark
                  ? "bg-espresso-800 text-brand-300 border border-espresso-700"
                  : "bg-brand-100 text-brand-700 border border-brand-200"
              )}
            >
              Coming Soon
            </span>
          </div>
          <span
            className={cn(
              "block text-sm font-semibold tracking-tight",
              isDark ? "text-espresso-300" : "text-espresso-700"
            )}
          >
            iPhone &amp; iPad
          </span>
        </div>
      </div>
    </div>
  );
}
