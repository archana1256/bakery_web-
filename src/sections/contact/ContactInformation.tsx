import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

import { contactDetails } from "@/data/contact";

export default function ContactInformation() {
  const whatsappNumber =
    contactDetails.whatsapp.replace(/\D/g, "");

  const address = [
    contactDetails.address,
    contactDetails.city,
    contactDetails.postalCode,
  ]
    .filter(Boolean)
    .join(", ");

  const items = [
    {
      icon: MapPin,
      title: "Come visit.",
      description:
        address ||
        "Find out more about visiting our little bakery.",
      action: "Find our bakery",
      href: contactDetails.mapsUrl || "#bakery-location",
      external: Boolean(contactDetails.mapsUrl),
    },
    {
      icon: Phone,
      title: "Give us a call.",
      description:
        contactDetails.phone ||
        "Let's talk about something delicious.",
      action: contactDetails.phone
        ? "Call our bakery"
        : "Send an enquiry",
      href: contactDetails.phone
        ? `tel:${contactDetails.phone}`
        : "#contact-enquiry",
      external: false,
    },
    {
      icon: Mail,
      title: "Write to us.",
      description:
        contactDetails.email ||
        "Questions, ideas or just a little hello.",
      action: "Get in touch",
      href: contactDetails.email
        ? `mailto:${contactDetails.email}`
        : "#contact-enquiry",
      external: false,
    },
    {
      icon: MessageCircle,
      title: "Let's chat.",
      description:
        "A little conversation about your sweetest plans.",
      action: whatsappNumber
        ? "Chat on WhatsApp"
        : "Prepare an enquiry",
      href: whatsappNumber
        ? `https://wa.me/${whatsappNumber}`
        : "#contact-enquiry",
      external: Boolean(whatsappNumber),
    },
  ];

  return (
    <section className="bc-information">
      <div className="bc-information-grid">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.title}
              className="bc-information-item"
            >
              <div className="bc-information-icon">
                <Icon
                  size={32}
                  strokeWidth={1.5}
                />
              </div>

              <h2>{item.title}</h2>

              <p>{item.description}</p>

              <a
                href={item.href}
                target={
                  item.external ? "_blank" : undefined
                }
                rel={
                  item.external
                    ? "noopener noreferrer"
                    : undefined
                }
              >
                {item.action}

                <ArrowUpRight size={17} />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}