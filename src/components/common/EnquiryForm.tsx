"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { ArrowRight } from "lucide-react";
import { SelectField, TextAreaField, TextField } from "@/src/components/ui/FormField";
import { CONTACT } from "@/src/data/site";
import { apiPost } from "@/src/lib/api";
import { getRecaptchaToken, loadRecaptcha } from "@/src/lib/recaptcha";
import type { Product } from "@/src/types";

type Values = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  product: string;
  message: string;
  contactConsent: boolean;
  privacyConsent: boolean;
};

type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  product: "",
  message: "",
  contactConsent: false,
  privacyConsent: false,
};

/** "Nature of enquiry" value for anything outside the product ranges. */
const GENERAL = "general";

const NAME_RE = /^[\p{L}][\p{L}\p{M} .'’-]*$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MESSAGE_MAX = 2000;
const PHONE_RE = /^\+?[\d\s()-]+$/;

/** Keeps only what a phone number can contain: digits, spaces, ( ) -, and a single leading +. */
function sanitizePhone(raw: string): string {
  const plus = raw.trimStart().startsWith("+") ? "+" : "";
  return (plus + raw.replace(/[^\d\s()-]/g, "")).slice(0, 20);
}

function validateName(value: string, label: string): string | undefined {
  const v = value.trim();
  if (!v) return `Please enter your ${label}.`;
  if (v.length < 2) return `Your ${label} is too short.`;
  if (v.length > 50) return `Your ${label} must be 50 characters or fewer.`;
  if (!NAME_RE.test(v)) return `Your ${label} can only contain letters, spaces and . ' -`;
}

function validate(v: Values): Errors {
  const e: Errors = {};
  const first = validateName(v.firstName, "first name");
  if (first) e.firstName = first;
  const last = validateName(v.lastName, "last name");
  if (last) e.lastName = last;
  const email = v.email.trim();
  if (email && (email.length > 150 || !EMAIL_RE.test(email))) e.email = "Please enter a valid email address.";
  const phone = v.phone.trim();
  const digits = phone.replace(/\D/g, "");
  if (!phone) e.phone = "Please enter your telephone number.";
  else if (!PHONE_RE.test(phone) || digits.length < 7 || digits.length > 15) {
    e.phone = "Please enter a valid phone number (7 to 15 digits).";
  }
  if (v.message.length > MESSAGE_MAX) e.message = `Please keep your message under ${MESSAGE_MAX} characters.`;
  if (!v.product) e.product = "Please choose the nature of your enquiry.";
  if (!v.contactConsent) e.contactConsent = "Please agree so we can reply to you.";
  if (!v.privacyConsent) e.privacyConsent = "Please confirm you have read the privacy policy.";
  return e;
}

interface EnquiryFormProps {
  products: Product[];
  /** Prefix for field ids, so two forms never clash on one page. */
  idPrefix?: string;
}

/**
 * Enquiry form used on the Contact page and in the band above the footer.
 * Submitting saves the enquiry through the API, where the team reads it in the
 * admin panel under "Appointment requests".
 */
export default function EnquiryForm({ products, idPrefix = "enquiry" }: EnquiryFormProps) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  // Hidden trap field: people never see it, bots fill it in. The API drops those submissions.
  const [trap, setTrap] = useState("");
  const id = (key: keyof Values) => `${idPrefix}-${key}`;

  // Preselect the range when arriving from a product page (?product=slug).
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("product");
    if (slug && products.some((p) => p.slug === slug)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off read of the URL after mount
      setValues((v) => ({ ...v, product: slug }));
    }
  }, [products]);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0] as keyof Values | undefined;
    if (firstInvalid) {
      document.getElementById(id(firstInvalid))?.focus();
      return;
    }

    const productTitle = products.find((p) => p.slug === values.product)?.title ?? "General enquiry / custom fabrication";
    // The API stores name, email, phone and one message, so the nature of the enquiry goes at the top of the message.
    const message = [`Nature of enquiry: ${productTitle}`, values.message.trim()].filter(Boolean).join("\n\n");

    setSending(true);
    try {
      // Without a reCAPTCHA site key (local development) the token is skipped; the API decides if that is allowed.
      const token = await getRecaptchaToken("enquiry").catch(() => undefined);
      await apiPost("/api/appointment-request/create", {
        token,
        name: `${values.firstName.trim()} ${values.lastName.trim()}`,
        email: values.email.trim() || undefined,
        phone_number: values.phone.trim(),
        message,
        website: trap,
      });
      toast.success("Thank you. We have received your enquiry and will be in touch soon.");
      setValues(EMPTY);
      setErrors({});
    } catch (error) {
      console.error("[enquiry] not sent:", error);
      const reason = error instanceof Error ? error.message : "";
      // Show the API's own wording for validation problems and rate limits; keep other failures generic.
      const friendly = /valid|enter|must|characters|too many|name|phone|email/i.test(reason) && reason.length < 140;
      toast.error(friendly ? reason : `We couldn't send your enquiry. Please try again, or call ${CONTACT.phone.display}.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={onSubmit} aria-busy={sending} onFocus={() => void loadRecaptcha().catch(() => {})} noValidate className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${idPrefix}-website`}>Leave this field empty</label>
        <input id={`${idPrefix}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
      </div>
      <TextField id={id("firstName")} label="First name" required maxLength={50} autoComplete="given-name" value={values.firstName} onChange={(e) => set("firstName", e.target.value)} error={errors.firstName} />
      <TextField id={id("lastName")} label="Last name" required maxLength={50} autoComplete="family-name" value={values.lastName} onChange={(e) => set("lastName", e.target.value)} error={errors.lastName} />
      <TextField id={id("email")} label="Email" type="email" maxLength={150} autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)} error={errors.email} />
      <TextField id={id("phone")} label="Telephone" type="tel" inputMode="tel" required maxLength={20} placeholder="+971 50 123 4567" autoComplete="tel" value={values.phone} onChange={(e) => set("phone", sanitizePhone(e.target.value))} error={errors.phone} />
      <SelectField
        id={id("product")}
        label="Nature of enquiry"
        required
        className="sm:col-span-2"
        placeholder="Select"
        options={[
          ...products.map((p) => ({ value: p.slug, label: p.title })),
          { value: GENERAL, label: "General enquiry / custom fabrication" },
        ]}
        value={values.product}
        onChange={(v) => set("product", v)}
        error={errors.product}
      />
      <TextAreaField
        id={id("message")}
        label="Message"
        maxLength={2000}
        rows={2}
        className="sm:col-span-2"
        value={values.message}
        onChange={(e) => set("message", e.target.value)}
        error={errors.message}
      />

      <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
      <div className="flex flex-col gap-3">
        <Checkbox
          id={id("contactConsent")}
          checked={values.contactConsent}
          onChange={(v) => set("contactConsent", v)}
          error={errors.contactConsent}
        >
          I agree to be contacted regarding my enquiry.
        </Checkbox>
        <Checkbox
          id={id("privacyConsent")}
          checked={values.privacyConsent}
          onChange={(v) => set("privacyConsent", v)}
          error={errors.privacyConsent}
        >
          I have read and agree to the{" "}
          <a href="/privacy-policy" className="text-primary underline underline-offset-2">Privacy Policy</a>.
        </Checkbox>
      </div>

      <div className="shrink-0">
        <button
          type="submit"
          disabled={sending}
          className="group type-label inline-flex items-center gap-2 border-b border-primary pb-1 text-primary transition-opacity hover:opacity-70 disabled:opacity-50"
        >
          {sending ? "Sending…" : "Submit enquiry"}
          <ArrowRight aria-hidden size={14} className="transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
      </div>
    </form>
  );
}

function Checkbox({
  id,
  checked,
  onChange,
  error,
  children,
}: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="type-body-sm flex cursor-pointer items-start gap-3 text-gray">
        <input
          id={id}
          type="checkbox"
          required
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 size-4 shrink-0 accent-primary"
        />
        <span>
          {children}
          <span aria-hidden> *</span>
        </span>
      </label>
      {error && <p id={`${id}-error`} className="type-body-sm mt-2 text-red-700">{error}</p>}
    </div>
  );
}
