const TRUST_BADGES = [
  {
    src: "/images/badges/iso-9001.png",
    alt: "ISO 9001 Certified",
  },
  {
    src: "/images/badges/make-in-india.png",
    alt: "Make in India",
  },
  {
    src: "/images/badges/jas-anz.png",
    alt: "JAS-ANZ Accredited",
  },
];

interface TrustBadgesProps {
  imgClassName?: string;
  onDark?: boolean;
}

export function TrustBadges({ imgClassName = "h-7 w-auto", onDark = false }: TrustBadgesProps) {
  return (
    <div
      className={
        onDark
          ? "inline-flex items-center gap-3.5 rounded-md bg-white px-3.5 py-2 shadow-xs"
          : "inline-flex items-center gap-3.5 sm:gap-4"
      }
    >
      {TRUST_BADGES.map((badge) => (
        <img
          key={badge.alt}
          src={badge.src}
          alt={badge.alt}
          className={`${imgClassName} object-contain`}
        />
      ))}
    </div>
  );
}
