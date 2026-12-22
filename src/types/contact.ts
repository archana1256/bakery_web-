export type EnquiryCategory =
  | "General Enquiry"
  | "Product Enquiry"
  | "Custom Cake"
  | "Bulk Order"
  | "Delivery & Collection"
  | "Feedback"
  | "Other";

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  category: EnquiryCategory;
  message: string;
}

export interface OpeningHours {
  days: string;
  hours: string;
}

export interface ContactFAQItem {
  question: string;
  answer: string;
}