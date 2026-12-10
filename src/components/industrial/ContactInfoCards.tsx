import { Building2, Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";

import { CONTACT_RECIPIENT_EMAIL, GMB_SHARE_URL } from "@/data/industrial-storage";

export function ContactInfoCards() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {/* Manufacturing Unit Card */}
      <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs">
        <div className="space-y-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <MapPin className="h-5 w-5" />
          </span>
          <h3 className="font-display text-lg font-bold text-foreground">Manufacturing Unit</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            F-525, Phase-2, UPSIDC, M.G. Road Industrial Area, Masuri, Ghaziabad (U.P.) - 201015
          </p>
        </div>
        <a
          href={GMB_SHARE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
        >
          View on Google Maps
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </article>

      {/* Sales Office Card */}
      <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs">
        <div className="space-y-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <Building2 className="h-5 w-5" />
          </span>
          <h3 className="font-display text-lg font-bold text-foreground">Sales Office</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            4844, Ansari Road, 24 Darya Ganj, New Delhi - 110002
          </p>
        </div>
        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <Clock className="h-3.5 w-3.5 text-accent" />
          Mon – Sat: 9:30 AM – 6:30 PM
        </span>
      </article>

      {/* Phone & Fax Card */}
      <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs">
        <div className="space-y-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <Phone className="h-5 w-5" />
          </span>
          <h3 className="font-display text-lg font-bold text-foreground">Phone &amp; Fax</h3>
          <div className="space-y-1 text-sm text-muted-foreground">
            <p>
              <strong className="text-foreground">Mob:</strong>{" "}
              <a href="tel:+919810731110" className="hover:text-accent">
                +91 98107 31110
              </a>
              ,{" "}
              <a href="tel:+919810731193" className="hover:text-accent">
                +91 98107 31193
              </a>
            </p>
            <p>
              <strong className="text-foreground">Ph:</strong> 011-23246279, 011-23273665,
              011-40107296
            </p>
            <p>
              <strong className="text-foreground">Fax:</strong> 011-23260312
            </p>
          </div>
        </div>
      </article>

      {/* Email Card */}
      <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs">
        <div className="space-y-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <Mail className="h-5 w-5" />
          </span>
          <h3 className="font-display text-lg font-bold text-foreground">Email Desk</h3>
          <p className="text-sm text-muted-foreground">
            Send your warehouse drawings, pallet specs, or RFQ directly to:
          </p>
          <a
            href={`mailto:${CONTACT_RECIPIENT_EMAIL}`}
            className="block break-all text-sm font-semibold text-accent hover:underline"
          >
            {CONTACT_RECIPIENT_EMAIL}
          </a>
        </div>
        <span className="mt-4 text-xs font-medium text-muted-foreground">
          www.mekengineering.com
        </span>
      </article>
    </div>
  );
}
