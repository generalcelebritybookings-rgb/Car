import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  variant?: "default" | "white"
  showText?: boolean
}

export function Logo({ className, variant = "default", showText = true }: LogoProps) {
  const isWhite = variant === "white"

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {/* Shield Logo Mark */}
      <div className="relative">
        <svg
          width="40"
          height="46"
          viewBox="0 0 40 46"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-auto"
          aria-hidden="true"
        >
          {/* Shield shape */}
          <path
            d="M20 0L40 8V20C40 32 30 42 20 46C10 42 0 32 0 20V8L20 0Z"
            className={isWhite ? "fill-white" : "fill-primary"}
          />
          {/* Inner shield highlight */}
          <path
            d="M20 4L36 10.5V20C36 30 28 38 20 42C12 38 4 30 4 20V10.5L20 4Z"
            className={isWhite ? "fill-white/20" : "fill-primary-foreground/10"}
          />
          {/* Checkmark / Recovery symbol */}
          <path
            d="M16 24L19 27L26 18"
            stroke={isWhite ? "#1e3a8a" : "white"}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Dollar symbol hint */}
          <circle
            cx="20"
            cy="22"
            r="8"
            stroke={isWhite ? "#1e3a8a" : "white"}
            strokeWidth="2"
            fill="none"
            opacity="0.3"
          />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col">
          <span
            className={cn(
              "font-serif text-lg font-bold leading-tight tracking-tight",
              isWhite ? "text-white" : "text-foreground",
            )}
          >
            CONSUMER RECOVERY
          </span>
          <span
            className={cn(
              "text-xs font-semibold uppercase tracking-[0.2em]",
              isWhite ? "text-white/80" : "text-primary",
            )}
          >
            AGENCY
          </span>
        </div>
      )}
    </div>
  )
}
