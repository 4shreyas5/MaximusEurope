"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { enquiryOptions } from "@/lib/site-config";

const fieldClass =
  "w-full rounded-input border border-border bg-cream px-4 py-3 font-body text-body font-normal text-ink";
const labelClass = "font-body text-body-sm font-normal text-ink";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col gap-3">
        <h2 className="font-display text-heading-sm font-light text-ink">Thank you.</h2>
        <p className="font-body text-body font-normal text-stone">
          This form isn&rsquo;t yet connected to a mailbox, so nothing has been sent on
          to the Maximus team. Submission handling will be wired up before this page
          goes live — in the meantime, your details have not been recorded anywhere.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <p className="font-body text-caption font-normal text-ash">Fields marked * are required.</p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className={labelClass}>
            Name *
          </label>
          <input id="name" name="name" type="text" required className={fieldClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="company" className={labelClass}>
            Company
          </label>
          <input id="company" name="company" type="text" className={fieldClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelClass}>
            Email *
          </label>
          <input id="email" name="email" type="email" required className={fieldClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="interest" className={labelClass}>
            Service interest
          </label>
          <select id="interest" name="interest" defaultValue={enquiryOptions[0]} className={fieldClass}>
            {enquiryOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className={labelClass}>
          Message *
        </label>
        <textarea id="message" name="message" required rows={6} className={fieldClass} />
      </div>

      <Button type="submit" variant="primary" className="self-start">
        Send message
      </Button>
    </form>
  );
}
