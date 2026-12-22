"use client";

import {
  useState,
  useId,
} from "react";

import { Plus } from "lucide-react";

import {
  customCakeFAQs,
} from "@/data/custom-cakes";

export default function CustomCakesFAQ() {
  const [activeIndex, setActiveIndex] =
    useState<number | null>(0);

  const accordionId = useId();

  function toggleFAQ(index: number) {
    setActiveIndex((previous) =>
      previous === index ? null : index
    );
  }

  return (
    <section className="cc-faq-section">
      <div className="cc-faq-layout">
        <header className="cc-faq-header">
          <p className="cc-eyebrow">
            A LITTLE GOOD TO KNOW
          </p>

          <h2 className="cc-section-heading">
            Sweet little

            <em>questions.</em>
          </h2>

          <p>
            Everything you might be wondering
            before we make your dream cake.
          </p>

          <span className="cc-handwritten">
            We're always happy to help!
          </span>
        </header>

        <div className="cc-faq-list">
          {customCakeFAQs.map((faq, index) => {
            const active =
              activeIndex === index;

            const buttonId =
              `${accordionId}-button-${index}`;

            const panelId =
              `${accordionId}-panel-${index}`;

            return (
              <article
                key={faq.question}
                className={`cc-faq-item ${
                  active ? "is-open" : ""
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    className="cc-faq-question"
                    aria-expanded={active}
                    aria-controls={panelId}
                    onClick={() =>
                      toggleFAQ(index)
                    }
                  >
                    <span>{faq.question}</span>

                    <span className="cc-faq-icon">
                      <Plus size={22} />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!active}
                  className="cc-faq-answer"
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