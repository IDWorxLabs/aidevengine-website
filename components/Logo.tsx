import Image from "next/image";

const ICON_ASPECT = 718 / 451;

interface LogoProps {
  className?: string;
  /** Icon height in pixels */
  size?: number;
  showWordmark?: boolean;
  variant?: "icon" | "hero";
}

export default function Logo({
  className = "",
  size,
  showWordmark = false,
  variant = "icon",
}: LogoProps) {
  const iconHeight = size ?? (variant === "hero" ? 240 : 40);
  const iconWidth = Math.round(iconHeight * ICON_ASPECT);
  const src =
    variant === "hero"
      ? "/assets/logo/aidevengine-logo-hero.png"
      : "/assets/logo/aidevengine-logo-icon.png";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Image
        src={src}
        alt=""
        width={iconWidth}
        height={iconHeight}
        aria-hidden={!showWordmark}
        className="shrink-0 object-contain"
        priority={variant === "hero"}
      />

      {showWordmark && (
        <span className="text-lg font-semibold tracking-tight text-white">
          AiDev<span className="text-primary">Engine</span>
        </span>
      )}
    </div>
  );
}
