"use client";

import Image from "next/image";

import {
  useState,
  useRef,
} from "react";

import type { FormEvent } from "react";

import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Copy,
  Check,
} from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

import { images } from "@/data/images";

import {
  contactDetails,
  enquiryCategories,
  initialContactForm,
} from "@/data/contact";

import type {
  ContactFormValues,
  EnquiryCategory,
} from "@/types/contact";

export default function ContactForm() {
  const sectionRef = useRef<HTMLElement>(null);

  const [form, setForm] =
    useState<ContactFormValues>(
      initialContactForm
    );

  const [status, setStatus] = useState("");

  const [preparedMessage, setPreparedMessage] =
    useState("");

  const [copied, setCopied] = useState(false);

  const whatsappNumber =
    contactDetails.whatsapp.replace(/\D/g, "");

  const hasWhatsApp =
    /^\d{8,15}$/.test(whatsappNumber);

  const hasEmail =
    Boolean(contactDetails.email.trim());

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".bc-form-image-mask",
            {
              clipPath: "inset(100% 0% 0% 0%)",
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.4,
              ease: "power4.inOut",

              scrollTrigger: {
                trigger: ".bc-form-visual",
                start: "top 85%",
                once: true,
              },
            }
          );

          gsap.fromTo(
            ".bc-form-reveal",
            {
              y: 30,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.12,
              ease: "power3.out",

              scrollTrigger: {
                trigger: ".bc-form-content",
                start: "top 85%",
                once: true,
              },
            }
          );
        }
      );

      return () => media.revert();
    },
    {
      scope: sectionRef,
    }
  );

  function updateField<
    K extends keyof ContactFormValues
  >(
    key: K,
    value: ContactFormValues[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));

    setStatus("");
    setPreparedMessage("");
    setCopied(false);
  }

  function createMessage() {
    return [
      "Hello Crumbs & Berries!",
      "",
      `Enquiry: ${form.category}`,
      "",
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim() || "Not provided"}`,
      "",
      "Message:",
      form.message.trim(),
      "",
      "Thank you!",
    ].join("\n");
  }
function handleSubmit(
  event: FormEvent<HTMLFormElement>
) {
  event.preventDefault();

  if (
    !form.name.trim() ||
    !form.email.trim() ||
    !form.message.trim()
  ) {
    setStatus("Please complete all required fields.");
    return;
  }

  if (form.phone.trim()) {
    const digits = form.phone.replace(/\D/g, "");

    if (digits.length < 10 || digits.length > 15) {
      setStatus("Please enter a valid phone number.");
      return;
    }
  }

  const recipient = contactDetails.email.trim();

  if (!recipient) {
    setStatus("The bakery email is not configured.");
    return;
  }

  const subject = `Crumbs & Berries - ${form.category}`;

  const body = [
    "Hello Crumbs & Berries!",
    "",
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Phone: ${form.phone || "Not provided"}`,
    `Enquiry Category: ${form.category}`,
    "",
    "Message:",
    form.message,
    "",
    "Thank you!",
  ].join("\n");

  const gmailUrl =
    "https://mail.google.com/mail/?view=cm&fs=1" +
    `&to=${encodeURIComponent(recipient)}` +
    `&su=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  window.location.href = gmailUrl;
}

  async function copyEnquiry() {
    try {
      await navigator.clipboard.writeText(
        preparedMessage
      );

      setCopied(true);

      setStatus(
        "Your enquiry has been copied successfully."
      );
    } catch {
      setStatus(
        "Please select and copy the enquiry text manually."
      );
    }
  }

  const emailHref =
    `mailto:${contactDetails.email}` +
    `?subject=${encodeURIComponent(
      `Crumbs & Berries — ${form.category}`
    )}` +
    `&body=${encodeURIComponent(preparedMessage)}`;

  const whatsappHref =
    `https://wa.me/${whatsappNumber}` +
    `?text=${encodeURIComponent(preparedMessage)}`;

  return (
    <section
      ref={sectionRef}
      id="contact-enquiry"
      className="bc-form-section"
    >
      <div className="bc-form-layout">
        {/* Editorial photograph */}

        <div className="bc-form-visual">
          <div
            className="bc-form-image-outline"
            aria-hidden="true"
          />

          <div className="bc-form-image-mask">
            <Image
              src={images.contact.service}
              alt="A warm and welcoming bakery customer service experience"
              width={1024}
              height={1365}
              unoptimized
            />
          </div>

          <p className="bc-handwritten">
            A little hello goes a long way.
          </p>
        </div>

        {/* Contact form */}

        <div className="bc-form-content">
          <p className="bc-eyebrow bc-form-reveal">
            GOOD CONVERSATIONS BEGIN HERE
          </p>

          <h2 className="bc-section-heading bc-form-reveal">
            We'd love to

            <em>hear from you.</em>
          </h2>

          <p className="bc-form-intro bc-form-reveal">
            Planning something special? Have a
            question about our desserts? Or just
            want to say hello? We're all ears.
          </p>

          <form
            className="bc-contact-form"
            onSubmit={handleSubmit}
          >
            <div className="bc-form-grid">
              <div className="bc-field">
                <label htmlFor="bc-name">
                  Your name *
                </label>

                <input
                  id="bc-name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  placeholder="Full name"
                  value={form.name}
                  onChange={(event) =>
                    updateField(
                      "name",
                      event.target.value
                    )
                  }
                />
              </div>

              <div className="bc-field">
                <label htmlFor="bc-email">
                  Email address *
                </label>

                <input
                  id="bc-email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(event) =>
                    updateField(
                      "email",
                      event.target.value
                    )
                  }
                />
              </div>

              <div className="bc-field">
                <label htmlFor="bc-phone">
                  Phone number
                </label>

                <input
                  id="bc-phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={20}
                  placeholder="+91"
                  value={form.phone}
                  onChange={(event) =>
                    updateField(
                      "phone",
                      event.target.value
                    )
                  }
                />
              </div>

              <div className="bc-field">
                <label htmlFor="bc-category">
                  What's it about?
                </label>

                <select
                  id="bc-category"
                  value={form.category}
                  onChange={(event) =>
                    updateField(
                      "category",
                      event.target.value as EnquiryCategory
                    )
                  }
                >
                  {enquiryCategories.map(
                    (category) => (
                      <option
                        key={category}
                        value={category}
                      >
                        {category}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div className="bc-field bc-field-full">
                <label htmlFor="bc-message">
                  What's on your mind? *
                </label>

                <textarea
                  id="bc-message"
                  rows={6}
                  required
                  maxLength={2000}
                  placeholder="Tell us a little about what you're looking for..."
                  value={form.message}
                  onChange={(event) =>
                    updateField(
                      "message",
                      event.target.value
                    )
                  }
                />

                <span className="bc-character-count">
                  {form.message.length}/2000
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="bc-button bc-submit-button"
            >
              Send Enquiry

              <ArrowUpRight size={22} />
            </button>

            {status && (
              <p
                className="bc-form-status"
                role="status"
              >
                {status}
              </p>
            )}

            {preparedMessage && (
              <div className="bc-prepared-message">
                <label htmlFor="bc-prepared">
                  Your prepared enquiry
                </label>

                <textarea
                  id="bc-prepared"
                  readOnly
                  rows={8}
                  value={preparedMessage}
                />

                <div className="bc-message-actions">
                  {hasEmail && (
                    <a
                      href={emailHref}
                      className="bc-message-button"
                    >
                      <Mail size={18} />

                      Email enquiry
                    </a>
                  )}

                  {hasWhatsApp && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bc-message-button"
                    >
                      <MessageCircle size={18} />

                      WhatsApp
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={copyEnquiry}
                    className="bc-message-button"
                  >
                    {copied ? (
                      <Check size={18} />
                    ) : (
                      <Copy size={18} />
                    )}

                    {copied
                      ? "Copied"
                      : "Copy message"}
                  </button>
                </div>
              </div>
            )}

           <p className="bc-form-disclaimer">
  You will be redirected to Gmail to send
  your enquiry directly to our bakery.</p>
          </form>
        </div>
      </div>
    </section>
  );
}