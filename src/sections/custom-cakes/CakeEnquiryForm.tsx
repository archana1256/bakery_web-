"use client";

import { useState } from "react";

import type { FormEvent } from "react";

import {
  ArrowUpRight,
  Copy,
  Check,
} from "lucide-react";

import { cakeContact } from "@/data/custom-cakes";

import type {
  CakeConfiguration,
  CakeCustomerDetails,
} from "@/types/custom-cake";

interface CakeEnquiryFormProps {
  configuration: CakeConfiguration;
}

const initialDetails: CakeCustomerDetails = {
  name: "",
  phone: "",
  email: "",
  date: "",
  instructions: "",
};

function getLocalDate() {
  const date = new Date();

  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function CakeEnquiryForm({
  configuration,
}: CakeEnquiryFormProps) {
  const [details, setDetails] =
    useState(initialDetails);

  const [minimumDate, setMinimumDate] =
    useState("");

  const [status, setStatus] =
    useState("");

  const [generatedMessage, setGeneratedMessage] =
    useState("");

  const [copied, setCopied] =
    useState(false);

  const whatsappNumber =
    cakeContact.whatsapp.replace(/\D/g, "");

  const whatsappConfigured =
    /^\d{8,15}$/.test(whatsappNumber);

  function updateDetails(
    key: keyof CakeCustomerDetails,
    value: string
  ) {
    setDetails((previous) => ({
      ...previous,
      [key]: value,
    }));

    setStatus("");
    setCopied(false);
    setGeneratedMessage("");
  }

  function createMessage() {
    return [
      "Hello Crumbs & Berries!",
      "",
      "I would like to enquire about a custom cake.",
      "",
      "CAKE REQUIREMENTS",
      `Occasion: ${configuration.occasion}`,
      `Flavour: ${configuration.flavour}`,
      `Weight: ${configuration.weight}`,
      `Shape: ${configuration.shape}`,
      `Frosting: ${configuration.frosting}`,
      `Preference: ${configuration.preference}`,
      `Cake message: ${configuration.message || "None"}`,
      "",
      "CUSTOMER DETAILS",
      `Name: ${details.name}`,
      `Phone: ${details.phone}`,
      `Email: ${details.email || "Not provided"}`,
      `Required date: ${details.date}`,
      "",
      "ADDITIONAL REQUIREMENTS",
      details.instructions || "None",
      "",
      "Please confirm availability and provide a quotation.",
      "Thank you!",
    ].join("\n");
  }

  async function copyMessage(message: string) {
    try {
      await navigator.clipboard.writeText(message);

      setCopied(true);

      setStatus(
        "Your cake enquiry has been copied."
      );
    } catch {
      setStatus(
        "Please select and copy the enquiry text below."
      );
    }
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setCopied(false);

    if (
      !details.name.trim() ||
      !details.phone.trim()
    ) {
      setStatus(
        "Please enter your name and phone number."
      );

      return;
    }

    const phoneDigits =
      details.phone.replace(/\D/g, "");

    if (
      phoneDigits.length < 10 ||
      phoneDigits.length > 15
    ) {
      setStatus(
        "Please enter a valid phone number."
      );

      return;
    }

    if (
      !details.date ||
      details.date < getLocalDate()
    ) {
      setStatus(
        "Please select today or a future date."
      );

      return;
    }

    const message = createMessage();

    setGeneratedMessage(message);

    if (whatsappConfigured) {
      const url =
        `https://wa.me/${whatsappNumber}` +
        `?text=${encodeURIComponent(message)}`;

      window.open(
        url,
        "_blank",
        "noopener,noreferrer"
      );

      setStatus(
        "Your enquiry is ready. Send the message in WhatsApp to contact the bakery."
      );
    } else {
      void copyMessage(message);
    }
  }

  return (
    <div
      className="cc-enquiry"
      id="cake-enquiry"
    >
      <div className="cc-enquiry-summary">
        <p className="cc-eyebrow">
          YOUR CAKE AT A GLANCE
        </p>

        <h3>
          Something

          <em>beautifully yours.</em>
        </h3>

        <dl
          className="cc-summary-list"
          aria-live="polite"
        >
          <div>
            <dt>Occasion</dt>
            <dd>{configuration.occasion}</dd>
          </div>

          <div>
            <dt>Flavour</dt>
            <dd>{configuration.flavour}</dd>
          </div>

          <div>
            <dt>Weight</dt>
            <dd>{configuration.weight}</dd>
          </div>

          <div>
            <dt>Shape</dt>
            <dd>{configuration.shape}</dd>
          </div>

          <div>
            <dt>Frosting</dt>
            <dd>{configuration.frosting}</dd>
          </div>

          <div>
            <dt>Preference</dt>
            <dd>{configuration.preference}</dd>
          </div>

          <div>
            <dt>Cake message</dt>
            <dd>
              {configuration.message ||
                "Not specified"}
            </dd>
          </div>
        </dl>

        <p className="cc-handwritten">
          This is going to be sweet!
        </p>

        <p className="cc-summary-disclaimer">
          Final pricing and availability will be
          confirmed after reviewing your design.
        </p>
      </div>

      <form
        className="cc-enquiry-form"
        onSubmit={handleSubmit}
      >
        <p className="cc-eyebrow">
          LET'S MAKE IT HAPPEN
        </p>

        <h3>Tell us a little about you.</h3>

        <div className="cc-form-grid">
          <div className="cc-form-field">
            <label htmlFor="cc-name">
              Your name *
            </label>

            <input
              id="cc-name"
              type="text"
              autoComplete="name"
              required
              maxLength={100}
              value={details.name}
              placeholder="Full name"
              onChange={(event) =>
                updateDetails(
                  "name",
                  event.target.value
                )
              }
            />
          </div>

          <div className="cc-form-field">
            <label htmlFor="cc-phone">
              Phone number *
            </label>

            <input
              id="cc-phone"
              type="tel"
              autoComplete="tel"
              required
              maxLength={20}
              value={details.phone}
              placeholder="+91"
              onChange={(event) =>
                updateDetails(
                  "phone",
                  event.target.value
                )
              }
            />
          </div>

          <div className="cc-form-field">
            <label htmlFor="cc-email">
              Email address
            </label>

            <input
              id="cc-email"
              type="email"
              autoComplete="email"
              value={details.email}
              placeholder="you@example.com"
              onChange={(event) =>
                updateDetails(
                  "email",
                  event.target.value
                )
              }
            />
          </div>

          <div className="cc-form-field">
            <label htmlFor="cc-date">
              Required date *
            </label>

            <input
              id="cc-date"
              type="date"
              required
              min={minimumDate || undefined}
              value={details.date}
              onFocus={() =>
                setMinimumDate(getLocalDate())
              }
              onChange={(event) =>
                updateDetails(
                  "date",
                  event.target.value
                )
              }
            />
          </div>

          <div className="cc-form-field cc-form-full">
            <label htmlFor="cc-instructions">
              Anything else we should know?
            </label>

            <textarea
              id="cc-instructions"
              rows={5}
              maxLength={1500}
              value={details.instructions}
              placeholder="Tell us about your preferred colours, theme, decorations, allergies or any special requirements..."
              onChange={(event) =>
                updateDetails(
                  "instructions",
                  event.target.value
                )
              }
            />
          </div>
        </div>

        <p className="cc-form-note">
          You can share design reference photographs
          with our team during the consultation.
        </p>

        <button
          type="submit"
          className="cc-button cc-submit-button"
        >
          {whatsappConfigured
            ? "Enquire on WhatsApp"
            : "Prepare my cake enquiry"}

          <ArrowUpRight size={22} />
        </button>

        {status && (
          <p
            className="cc-form-status"
            role="status"
          >
            {status}
          </p>
        )}

        {generatedMessage && (
          <div className="cc-generated-message">
            <label htmlFor="cc-generated-text">
              Your prepared enquiry
            </label>

            <textarea
              id="cc-generated-text"
              rows={9}
              readOnly
              value={generatedMessage}
            />

            <button
              type="button"
              className="cc-copy-button"
              onClick={() =>
                copyMessage(generatedMessage)
              }
            >
              {copied ? (
                <Check size={18} />
              ) : (
                <Copy size={18} />
              )}

              {copied
                ? "Copied"
                : "Copy enquiry"}
            </button>
          </div>
        )}

        <p className="cc-form-disclaimer">
          Submitting an enquiry does not confirm
          an order or process a payment.
        </p>
      </form>
    </div>
  );
}