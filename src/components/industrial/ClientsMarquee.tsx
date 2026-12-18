import { OUR_CLIENTS, type ClientItem } from "@/data/industrial-storage";

function ClientLogoCard({ client }: { client: ClientItem }) {
  return (
    <div
      title={client.name}
      className="flex h-20 w-44 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-white px-4 py-2.5 shadow-2xs transition-all hover:border-accent/50 hover:shadow-sm"
    >
      <img
        src={client.logoUrl}
        alt={client.name}
        loading="lazy"
        decoding="async"
        className="max-h-14 max-w-[144px] w-auto object-contain"
      />
    </div>
  );
}

function MarqueeTrack({
  clients,
  reverse = false,
}: {
  clients: ClientItem[];
  reverse?: boolean;
}) {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background/90 to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background/90 to-transparent sm:w-24" />

      <div
        className={`${
          reverse ? "animate-client-marquee-reverse" : "animate-client-marquee"
        } flex items-center gap-4 py-1`}
      >
        <div className="flex shrink-0 items-center gap-4">
          {clients.map((client) => (
            <ClientLogoCard key={client.id} client={client} />
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-4" aria-hidden="true">
          {clients.map((client) => (
            <ClientLogoCard key={`${client.id}-dup`} client={client} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ClientsMarquee() {
  const midpoint = Math.ceil(OUR_CLIENTS.length / 2);
  const firstRowClients = OUR_CLIENTS.slice(0, midpoint);
  const secondRowClients = OUR_CLIENTS.slice(midpoint);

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

      {/* Dual infinite sliding marquee rows showcasing the full client roster */}
      <div className="space-y-4">
        <MarqueeTrack clients={firstRowClients} />
        <MarqueeTrack clients={secondRowClients} reverse />
      </div>
    </section>
  );
}
