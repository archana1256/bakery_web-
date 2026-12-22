"use client";

import {
  useState,
  useId,
} from "react";

import { Plus } from "lucide-react";

import { contactFAQs } from "@/data/contact";

export default function ContactFAQ() {
  const [activeIndex, setActiveIndex] =
    useState<number | null>(0);

  const accordionId = useId();

  function toggleFAQ(index: number) {
    setActiveIndex((previous) =>
      previous === index ? null : index
    );
  }

  return (
    <section className="bc-faq-section">
      <div className="bc-faq-layout">
        <header className="bc-faq-header">
          <p className="bc-eyebrow">
            A FEW LITTLE THINGS TO KNOW
          </p>

          <h2 className="bc-section-heading">
            Curious

            <em>about something?</em>
          </h2>

          <p className="bc-faq-intro">
            A few answers to make your experience
            with us even sweeter.
          </p>

          <span className="bc-handwritten">
            Never hesitate to ask!
          </span>
        </header>

        <div className="bc-faq-list">
          {contactFAQs.map((faq, index) => {
            const active =
              activeIndex === index;

            const buttonId =
              `${accordionId}-button-${index}`;

            const panelId =
              `${accordionId}-panel-${index}`;

            return (
              <article
                key={faq.question}
                className={`bc-faq-item ${
                  active ? "is-open" : ""
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={active}
                    aria-controls={panelId}
                    onClick={() =>
                      toggleFAQ(index)
                    }
                    className="bc-faq-question"
                  >
                    <span>{faq.question}</span>

                    <span className="bc-faq-icon">
                      <Plus size={22} />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!active}
                  className="bc-faq-answer"
                >
                  <div>
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}