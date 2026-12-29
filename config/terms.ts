/* ===================================================
   AUREX — Terms of Service Content
   =================================================== */

export type TermsSection = {
  id: string;
  num: string;
  title: string;
  paragraphs: readonly string[];
  list?: readonly string[];
  closing?: string;
  contact?: boolean;
};

export const TERMS_PAGE = {
  meta: {
    title: "Terms of Service",
    description:
      "The terms and conditions that govern your use of AUREX Automotive Studio's website and services.",
  },

  header: {
    eyebrow: "Legal",
    title: {
      prefix: "Terms of",
      accent: "service",
      suffix: ".",
    },
    lede:
      "These terms explain the rules for using our website and booking our services. Please read them carefully — they cover pricing, warranties, liability and your rights.",
  },

  meta_info: {
    label: "Last updated",
    value: "January 2025",
  },

  toc: {
    label: "On this page",
  },

  sections: [
    {
      id: "acceptance",
      num: "01",
      title: "Acceptance of terms",
      paragraphs: [
        'By accessing or using the AUREX Automotive Studio ("AUREX", "we", "us") website or booking any of our services, you agree to be bound by these Terms of Service.',
        "If you do not agree with any part of these terms, please do not use our website or services.",
      ],
    },
    {
      id: "services",
      num: "02",
      title: "Our services",
      paragraphs: [
        "AUREX provides automotive services including Paint Protection Film (PPF), ceramic coating, paint correction, interior detailing, window tinting and maintenance washes.",
        "Every service is delivered by hand, documented and backed by a written warranty. The exact scope of work is confirmed during consultation before booking.",
      ],
    },
    {
      id: "bookings",
      num: "03",
      title: "Bookings & appointments",
      paragraphs: [
        "Submitting a booking request through our website or by phone is a request — not a confirmed appointment.",
        "We will contact you within 3 working hours to confirm your slot, final pricing and timeline. Your appointment is only confirmed once you have received our written confirmation.",
      ],
      list: [
        "No deposit is required to submit a booking request.",
        "Final pricing and terms are confirmed before the day of your appointment.",
        "Rescheduling is free with at least 24 hours' notice.",
        "No-shows may require a new booking to be made.",
      ],
    },
    {
      id: "pricing",
      num: "04",
      title: "Pricing & payment",
      paragraphs: [
        "All prices shown on our website or quoted over the phone are starting estimates — final pricing depends on your vehicle's make, model, paint condition and the scope of work.",
        "Final pricing is always confirmed in writing before any work begins. We do not charge for consultations or quotes.",
      ],
      list: [
        "Payment is due on the day of your appointment unless otherwise agreed in writing.",
        "We accept cash, bank transfer and card payments via our payment partners.",
        "Invoices and receipts are issued for every paid service.",
      ],
    },
    {
      id: "warranty",
      num: "05",
      title: "Warranty",
      paragraphs: [
        "Our PPF and ceramic coating services are backed by manufacturer-supported warranties of up to 10 years — issued in writing on handover.",
        "Warranty covers manufacturing defects, film lifting, yellowing and delamination under normal use and proper care.",
      ],
      closing:
        "Warranty does not cover damage from accidents, improper washing, machine polishing, road hazards, or damage caused by third parties.",
    },
    {
      id: "care",
      num: "06",
      title: "Care & maintenance",
      paragraphs: [
        "To keep your PPF or ceramic coating performing as designed, we recommend:",
      ],
      list: [
        "Hand-wash every 2–3 weeks with pH-neutral shampoo.",
        "Avoid automatic car washes and brushes.",
        "Use film-safe sealants and avoid abrasive compounds.",
        "Bring your car in periodically for maintenance inspection.",
      ],
      closing:
        "Every install includes a written care guide. Failure to follow recommended care may affect your warranty coverage.",
    },
    {
      id: "liability",
      num: "07",
      title: "Liability",
      paragraphs: [
        "AUREX takes every precaution to protect your vehicle while it is in our care — including secure storage, careful handling and documented intake.",
        "To the maximum extent permitted by law, our liability for any damage to your vehicle is limited to the value of the service you booked.",
      ],
      closing:
        "We are not liable for pre-existing paint damage, mechanical issues, or damage caused by third parties while the vehicle is stored on our premises.",
    },
    {
      id: "insurance",
      num: "08",
      title: "Insurance",
      paragraphs: [
        "AUREX maintains business insurance for our studio operations and vehicle handling. However, insurance coverage is subject to the terms of our policy and may not cover every scenario.",
        "We recommend ensuring your vehicle is covered by your own insurance while in our care.",
      ],
    },
    {
      id: "cancellations",
      num: "09",
      title: "Cancellations & rescheduling",
      paragraphs: [
        "We understand plans change. To help us manage our calendar fairly:",
      ],
      list: [
        "Cancellations with 24+ hours' notice: free.",
        "Cancellations with less than 24 hours' notice: we may request a new booking for the same slot.",
        "Rescheduling is free with at least 24 hours' notice.",
      ],
    },
    {
      id: "intellectual-property",
      num: "10",
      title: "Intellectual property",
      paragraphs: [
        "All content on this website — including text, images, graphics, logos and design — is owned by AUREX or used under license. You may not copy, reproduce or redistribute it without our written permission.",
      ],
    },
    {
      id: "changes",
      num: "11",
      title: "Changes to these terms",
      paragraphs: [
        'We may update these Terms of Service from time to time. The "Last updated" date reflects the latest revision. Continued use of our website after changes means you accept the updated terms.',
      ],
    },
    {
      id: "contact",
      num: "12",
      title: "Contact us",
      paragraphs: [
        "If you have any questions about these terms, get in touch:",
      ],
      contact: true,
    },
  ] satisfies readonly TermsSection[],
} as const;
