interface MekLogoProps {
  className?: string;
  showSubtitle?: boolean;
  subtitleClassName?: string;
  onDark?: boolean;
}

/**
 * Official MEK wordmark using the uploaded brand logo image.
 */
export function MekLogo({
  className = "h-8 w-auto",
  showSubtitle = false,
  subtitleClassName = "text-muted-foreground",
  onDark = false,
}: MekLogoProps) {
  return (
    <div className="inline-flex items-center gap-2.5">
      <img
        src="/images/mek-logo.png"
        alt="MEK"
        className={
          onDark
            ? `${className} rounded-md bg-white px-2 py-1 object-contain shadow-xs`
            : `${className} object-contain`
        }
      />
      {showSubtitle && (
        <div className="flex flex-col leading-tight">
          <span className="font-display text-xs font-bold uppercase tracking-wider text-current sm:text-sm">
            Structural Engineering Pvt. Ltd.
          </span>
          <span
            className={`text-[10px] font-medium uppercase tracking-widest ${subtitleClassName}`}
          >
            Where Quality Is Commitment
          </span>
        </div>
      )}
    </div>
  );
}
