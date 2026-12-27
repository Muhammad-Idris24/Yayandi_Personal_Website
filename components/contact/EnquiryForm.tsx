"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";

type FormProps = {
  types: { id: string; label: string }[];
  /** The address the prepared email is sent to. */
  email: string;
};

const field =
  "mt-1.5 block w-full rounded-[3px] border border-ink/40 bg-white px-4 text-base hover:border-ink";

/**
 * Prepares an email in the visitor's own email app (docs/DECISIONS.md, ADR-020).
 * Nothing is sent to or stored by this website.
 */
export function EnquiryForm({
  types,
  email,
  initialType = "",
}: FormProps & { initialType?: string }) {
  const [opened, setOpened] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "").trim();
    const type = types.find((item) => item.id === text("type"))?.label ?? "Enquiry";
    const organisation = text("organisation");
    const subject = `${type}: ${text("name")}${organisation ? `, ${organisation}` : ""}`;
    const body = [text("message"), "", text("name"), organisation, text("email")]
      .filter((line, index) => index < 2 || line)
      .join("\r\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <label className="block font-medium">
        Your name
        <input
          name="name"
          required
          autoComplete="name"
          maxLength={100}
          className={`${field} h-12`}
        />
      </label>
      <label className="block font-medium">
        Your email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={254}
          className={`${field} h-12`}
        />
      </label>
      <label className="block font-medium">
        Organisation (optional)
        <input
          name="organisation"
          autoComplete="organization"
          maxLength={100}
          className={`${field} h-12`}
        />
      </label>
      <label className="block font-medium">
        Type of enquiry
        <select name="type" required defaultValue={initialType} className={`${field} h-12`}>
          <option value="" disabled>
            Choose one
          </option>
          {types.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <label className="block font-medium sm:col-span-2">
        Message
        {/* The limit keeps the prepared email within what desktop email apps accept. */}
        <textarea name="message" required rows={6} maxLength={1200} className={`${field} py-3`} />
      </label>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center rounded-[3px] bg-forest px-6 py-3 text-base font-medium leading-tight text-white transition-colors duration-150 hover:bg-forest-deep"
        >
          Send
        </button>
        <p role="status" className="mt-3 text-[0.9375rem] text-[#3d4245]">
          {opened
            ? `Your email app should now show the message. If nothing opened, write to ${email}.`
            : ""}
        </p>
      </div>
    </form>
  );
}

/** Preselects the enquiry type from the address, e.g. /contact?enquiry=speaking#enquiry. */
export function EnquiryFormFromUrl(props: FormProps) {
  const requested = useSearchParams().get("enquiry");
  const match = props.types.find((item) => item.id === requested);
  return <EnquiryForm key={match?.id ?? "none"} {...props} initialType={match?.id} />;
}
