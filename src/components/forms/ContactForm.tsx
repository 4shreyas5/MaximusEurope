"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { enquiryValues, type EnquiryValue } from "@/lib/site-config";

const fieldClass =
  "w-full rounded-input border border-sand bg-ivory px-4 py-3 font-body text-body font-normal text-ink";
const labelClass = "font-body text-body-sm font-normal text-ink";

export type ContactFormCopy = {
  requiredNote: string;
  name: string;
  company: string;
  email: string;
  interest: string;
  message: string;
  submit: string;
  options: Record<EnquiryValue, string>;
  validation: { required: string; invalidEmail: string };
  successTitle: string;
  successBody: string;
};

export function ContactForm({ copy }: { copy: ContactFormCopy }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  // Native browser validation, but with the page's language instead of the
  // browser's: set a translated custom message when a field is invalid, and
  // clear it again as soon as the visitor edits the field.
  function handleInvalid(event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.currentTarget;
    if (field.validity.valueMissing) field.setCustomValidity(copy.validation.required);
    else if (field.validity.typeMismatch) field.setCustomValidity(copy.validation.invalidEmail);
  }

  function handleInput(event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) {
    event.currentTarget.setCustomValidity("");
  }

  if (submitted) {
    return (
      <div className="flex flex-col gap-3">
        <h2 className="font-display text-heading-sm font-light text-ink">{copy.successTitle}</h2>
        <p className="font-body text-body font-normal text-stone">{copy.successBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <p className="font-body text-caption font-normal text-stone">{copy.requiredNote}</p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className={labelClass}>
            {copy.name}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            onInvalid={handleInvalid}
            onInput={handleInput}
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="company" className={labelClass}>
            {copy.company}
          </label>
          <input id="company" name="company" type="text" className={fieldClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelClass}>
            {copy.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            onInvalid={handleInvalid}
            onInput={handleInput}
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="interest" className={labelClass}>
            {copy.interest}
          </label>
          <select id="interest" name="interest" defaultValue={enquiryValues[0]} className={fieldClass}>
            {enquiryValues.map((value) => (
              <option key={value} value={value}>
                {copy.options[value]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className={labelClass}>
          {copy.message}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          onInvalid={handleInvalid}
          onInput={handleInput}
          className={fieldClass}
        />
      </div>

      <Button type="submit" variant="primary" className="self-start">
        {copy.submit}
      </Button>
    </form>
  );
}
