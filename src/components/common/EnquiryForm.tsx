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

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.firstName.trim()) e.firstName = "Please enter your first name.";
  if (!v.lastName.trim()) e.lastName = "Please enter your last name.";
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Please enter a valid email address.";
  if (!v.phone.trim()) e.phone = "Please enter your telephone number.";
  else if (!/^[+\d][\d\s()-]{6,}$/.test(v.phone)) e.phone = "Please enter a valid phone number.";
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
      const token = await getRecaptchaToken("enquiry");
      await apiPost("/api/appointment-request/create", {
        token,
        name: `${values.firstName.trim()} ${values.lastName.trim()}`,
        email: values.email.trim() || undefined,
        phone_number: values.phone.trim(),
        message,
      });
      toast.success("Thank you. We have received your enquiry and will be in touch soon.");
      setValues(EMPTY);
    } catch (error) {
      console.error("[enquiry] not sent:", error);
      toast.error(`We couldn't send your enquiry. Please try again, or call ${CONTACT.phone.display}.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={onSubmit} onFocus={() => void loadRecaptcha().catch(() => {})} noValidate className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
      <TextField id={id("firstName")} label="First name" required autoComplete="given-name" value={values.firstName} onChange={(e) => set("firstName", e.target.value)} error={errors.firstName} />
      <TextField id={id("lastName")} label="Last name" required autoComplete="family-name" value={values.lastName} onChange={(e) => set("lastName", e.target.value)} error={errors.lastName} />
      <TextField id={id("email")} label="Email" type="email" autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)} error={errors.email} />
      <TextField id={id("phone")} label="Telephone" type="tel" required autoComplete="tel" value={values.phone} onChange={(e) => set("phone", e.target.value)} error={errors.phone} />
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
        onChange={(e) => set("product", e.target.value)}
        error={errors.product}
      />
      <TextAreaField
        id={id("message")}
        label="Message"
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
