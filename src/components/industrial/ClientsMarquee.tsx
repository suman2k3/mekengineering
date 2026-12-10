import { OUR_CLIENTS, type ClientItem } from "@/data/industrial-storage";

function ClientLogoCard({ client }: { client: ClientItem }) {
  return (
    <div className="flex h-16 shrink-0 items-center justify-center gap-2.5 rounded-lg border border-border/80 bg-card px-5 shadow-2xs transition-colors hover:border-accent/50">
      <img
        src={client.logoUrl}
        alt={client.name}
        loading="lazy"
        className={
          client.hasWordmark ? "h-9 w-auto max-w-[140px] object-contain" : "h-7 w-7 object-contain"
        }
      />
      {!client.hasWordmark && (
        <span className="font-display text-sm font-bold tracking-tight text-foreground">
          {client.name}
        </span>
      )}
    </div>
  );
}

export function ClientsMarquee() {
  return (
    <section
      aria-label="Our Clients"
      className="border-b border-border bg-secondary/40 py-8 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="mb-6 text-center text-sm font-medium text-muted-foreground sm:text-base">
          Powering storage infrastructure for leading FMCG, automotive, retail &amp; defence
          organizations
        </p>
      </div>

      {/* Infinite sliding marquee row */}
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background/90 to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background/90 to-transparent sm:w-24" />

        <div className="animate-client-marquee flex items-center gap-4 py-1">
          <div className="flex shrink-0 items-center gap-4">
            {OUR_CLIENTS.map((client) => (
              <ClientLogoCard key={client.id} client={client} />
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-4" aria-hidden="true">
            {OUR_CLIENTS.map((client) => (
              <ClientLogoCard key={`${client.id}-dup`} client={client} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
