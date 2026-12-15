import { useEffect, useState, type FormEvent } from "react";
import { Check, Copy, Info, Mail, MessageCircle, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_RECIPIENT_EMAIL } from "@/data/industrial-storage";
import { PRODUCT_CATEGORIES_CATALOG } from "@/data/product-categories";

export interface EnquiryFormValues {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  product: string;
  requirements: string;
}

interface EnquiryFormProps {
  defaultProduct?: string | undefined;
  idPrefix: string;
  onSuccessClose?: () => void;
}

const WHATSAPP_NUMBER = "919810731193";

function buildEnquirySummary(data: EnquiryFormValues) {
  return [
    `Industrial Storage Enquiry`,
    `Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    data.company ? `Company: ${data.company}` : null,
    `System: ${data.product}`,
    data.requirements ? `Requirements: ${data.requirements}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}

export function EnquiryForm({ defaultProduct = "", idPrefix, onSuccessClose }: EnquiryFormProps) {
  const [values, setValues] = useState<EnquiryFormValues>({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    product: defaultProduct || PRODUCT_CATEGORIES_CATALOG[0]?.name || "Selective Pallet Racking",
    requirements: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<EnquiryFormValues | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (defaultProduct) {
      setValues((prev) => ({ ...prev, product: defaultProduct }));
      setSubmitted(null);
      setError(null);
    }
  }, [defaultProduct]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = values.fullName.trim();
    const trimmedEmail = values.email.trim();
    const trimmedPhone = values.phone.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone) {
      setError("Please fill in your name, work email, and phone number.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    const cleanedValues: EnquiryFormValues = {
      ...values,
      fullName: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      company: values.company.trim(),
      requirements: values.requirements.trim(),
    };

    setError(null);
    setSubmitted(cleanedValues);

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      buildEnquirySummary(cleanedValues),
    )}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopySummary = async () => {
    if (!submitted) return;
    const summary = buildEnquirySummary(submitted);

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setError(null);
    setValues((prev) => ({
      ...prev,
      fullName: "",
      email: "",
      phone: "",
      company: "",
      requirements: "",
    }));
  };

  if (submitted) {
    const summary = buildEnquirySummary(submitted);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary)}`;
    const mailtoSubject = encodeURIComponent(
      `Storage Enquiry: ${submitted.product} — ${submitted.fullName}`,
    );
    const mailtoBody = encodeURIComponent(summary);

    return (
      <div className="space-y-4 rounded-lg border border-border bg-secondary/50 p-5" role="status">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
            <Info className="h-4 w-4" />
          </span>
          <div className="space-y-1">
            <h4 className="font-display text-base font-bold text-foreground">
              Enquiry Ready to Send
            </h4>
            <p className="text-sm text-muted-foreground">
              Your enquiry details are ready. Send directly via WhatsApp (+91 98107 31193), open
              your email app (<strong className="text-foreground">{CONTACT_RECIPIENT_EMAIL}</strong>
              ), or copy the summary below.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-2 rounded-md border border-border bg-background p-3.5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium text-muted-foreground">Contact</dt>
            <dd className="font-medium text-foreground">{submitted.fullName}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted-foreground">Email</dt>
            <dd className="font-medium text-foreground">{submitted.email}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted-foreground">Phone</dt>
            <dd className="font-medium text-foreground">{submitted.phone}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted-foreground">System of Interest</dt>
            <dd className="font-medium text-accent">{submitted.product}</dd>
          </div>
          {submitted.company && (
            <div className="sm:col-span-2">
              <dt className="text-xs font-medium text-muted-foreground">Company</dt>
              <dd className="font-medium text-foreground">{submitted.company}</dd>
            </div>
          )}
          {submitted.requirements && (
            <div className="sm:col-span-2">
              <dt className="text-xs font-medium text-muted-foreground">Project Requirements</dt>
              <dd className="text-foreground/90">{submitted.requirements}</dd>
            </div>
          )}
        </dl>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button asChild size="sm" className="bg-emerald-600 text-white hover:bg-emerald-700">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" />
              Send via WhatsApp (+91 98107 31193)
            </a>
          </Button>
          <Button asChild size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <a
              href={`mailto:${CONTACT_RECIPIENT_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`}
            >
              <Mail className="h-4 w-4" />
              Send to {CONTACT_RECIPIENT_EMAIL}
            </a>
          </Button>
          <Button type="button" variant="outline" size="sm" onClick={handleCopySummary}>
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" />
                Copied Summary
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Enquiry Summary
              </>
            )}
          </Button>
          <Button type="button" variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcw className="h-4 w-4" />
            New Enquiry
          </Button>
          {onSuccessClose && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={onSuccessClose}
              className="ml-auto"
            >
              Done
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <div
          role="alert"
          className="rounded-md border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-name`}>
            Full Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id={`${idPrefix}-name`}
            required
            placeholder="Rajesh Sharma"
            value={values.fullName}
            onChange={(e) => setValues((prev) => ({ ...prev, fullName: e.target.value }))}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-email`}>
            Work Email <span className="text-destructive">*</span>
          </Label>
          <Input
            id={`${idPrefix}-email`}
            type="email"
            required
            placeholder="operations@company.com"
            value={values.email}
            onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-phone`}>
            Phone / Contact No. <span className="text-destructive">*</span>
          </Label>
          <Input
            id={`${idPrefix}-phone`}
            type="tel"
            required
            placeholder="+91 98XXX XXXXX"
            value={values.phone}
            onChange={(e) => setValues((prev) => ({ ...prev, phone: e.target.value }))}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-company`}>Company / Facility</Label>
          <Input
            id={`${idPrefix}-company`}
            placeholder="Facility or Organization"
            value={values.company}
            onChange={(e) => setValues((prev) => ({ ...prev, company: e.target.value }))}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-product`}>Storage System of Interest</Label>
        <select
          id={`${idPrefix}-product`}
          value={values.product}
          onChange={(e) => setValues((prev) => ({ ...prev, product: e.target.value }))}
          className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring"
        >
          {PRODUCT_CATEGORIES_CATALOG.map((item) => (
            <option key={item.slug} value={item.name}>
              {item.name} ({item.group})
            </option>
          ))}
          <option value="Custom Turnkey Warehouse Solution">
            Custom Turnkey Warehouse Solution
          </option>
        </select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-requirements`}>
          Load Capacity, Clear Height &amp; Area Details
        </Label>
        <Textarea
          id={`${idPrefix}-requirements`}
          rows={3}
          placeholder="e.g., 12,000 sq. ft. warehouse, 9m clear height, 1,500 kg Euro pallet load..."
          value={values.requirements}
          onChange={(e) => setValues((prev) => ({ ...prev, requirements: e.target.value }))}
        />
      </div>

      <Button
        type="submit"
        className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
      >
        Prepare Enquiry &amp; Quote Request
      </Button>
    </form>
  );
}

interface EnquiryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedProduct?: string | undefined;
}

export function EnquiryModal({ open, onOpenChange, selectedProduct }: EnquiryModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-display text-xl font-bold">
            Request Engineering Quote
          </DialogTitle>
          <DialogDescription>
            Share your warehouse dimensions and pallet load requirements. Our engineering team will
            respond promptly.
          </DialogDescription>
        </DialogHeader>
        <EnquiryForm
          idPrefix="modal-enquiry"
          defaultProduct={selectedProduct}
          onSuccessClose={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
