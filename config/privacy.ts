/* ===================================================
   AUREX — Privacy Policy Content
   =================================================== */

export type PrivacySection = {
  id: string;
  num: string;
  title: string;
  paragraphs: readonly string[];
  list?: readonly string[];
  closing?: string;
  contact?: boolean;
};

export const PRIVACY_PAGE = {
  meta: {
    title: "Privacy Policy",
    description:
      "How AUREX Automotive Studio collects, uses and protects your personal information.",
  },

  header: {
    eyebrow: "Legal",
    title: {
      prefix: "Privacy",
      accent: "policy",
      suffix: ".",
    },
    lede:
      "We take your privacy seriously. This policy explains what information we collect, how we use it, and the choices you have — written in plain English, not legalese.",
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
      id: "overview",
      num: "01",
      title: "Overview",
      paragraphs: [
        'AUREX Automotive Studio ("AUREX", "we", "us" or "our") respects your privacy. This policy explains how we collect, use, and protect your personal information when you visit our website, contact us, or book a service.',
        "By using our website or services, you agree to the practices described here. If you don't agree, please don't use the site.",
      ],
    },
    {
      id: "information-we-collect",
      num: "02",
      title: "Information we collect",
      paragraphs: [
        "We collect only the information we actually need to deliver our services. That typically includes:",
      ],
      list: [
        "Contact details you provide — name, phone number, email address.",
        "Vehicle details — make, model, year, registration (when you book).",
        "Booking details — preferred dates, service type, and notes you submit.",
        "Payment information — processed securely via our payment partners; we don't store card details.",
        "Usage data — pages viewed, device type, and IP address (only if analytics is enabled).",
      ],
    },
    {
      id: "how-we-use",
      num: "03",
      title: "How we use your information",
      paragraphs: [
        "Your information is used only for the purposes you'd expect:",
      ],
      list: [
        "Responding to your enquiries and booking requests.",
        "Confirming appointments and communicating about your vehicle's service.",
        "Issuing invoices, warranties, and care documentation.",
        "Improving our website and services (using aggregated, anonymous data).",
        "Sending occasional updates — only if you've opted in to our newsletter.",
      ],
    },
    {
      id: "sharing",
      num: "04",
      title: "Sharing your information",
      paragraphs: [
        "We never sell your personal information. We only share it with trusted third parties who help us deliver our services — under strict confidentiality.",
      ],
      list: [
        "Payment processors — to securely handle transactions.",
        "Booking and CRM tools — to manage appointments.",
        "Email delivery services — to send transactional and (if opted-in) marketing emails.",
        "Legal obligations — if required by law or to protect our rights.",
      ],
    },
    {
      id: "cookies",
      num: "05",
      title: "Cookies & similar technologies",
      paragraphs: [
        "Our website uses minimal cookies to remember your theme preference (light or dark) and, if enabled, to measure anonymous traffic.",
        "You can disable cookies in your browser settings at any time. This may affect certain site features but won't prevent you from contacting us or booking a service.",
      ],
    },
    {
      id: "retention",
      num: "06",
      title: "How long we keep your information",
      paragraphs: ["We keep your information only as long as we need it:"],
      list: [
        "Booking and service records — retained for the duration of your warranty (up to 10 years).",
        "Invoices and tax records — retained as required by law.",
        "Newsletter subscriptions — until you unsubscribe.",
        "Website analytics — automatically deleted per the provider's retention policy (typically 14–26 months).",
      ],
    },
    {
      id: "rights",
      num: "07",
      title: "Your rights",
      paragraphs: ["Depending on where you live, you may have the right to:"],
      list: [
        "Access the personal information we hold about you.",
        "Correct any information that's inaccurate or incomplete.",
        "Request deletion of your personal information (subject to legal retention requirements).",
        "Opt out of marketing emails at any time.",
        "Object to certain processing or request a copy of your data.",
      ],
      closing:
        "To exercise any of these rights, contact us using the details below.",
    },
    {
      id: "security",
      num: "08",
      title: "How we protect your information",
      paragraphs: [
        "We use industry-standard measures to protect your information — encrypted connections (HTTPS), access controls, and secure third-party tools. No system is 100% secure, but we take your data seriously and review our practices regularly.",
      ],
    },
    {
      id: "children",
      num: "09",
      title: "Children's privacy",
      paragraphs: [
        "Our website and services are not directed to children under 16. We do not knowingly collect information from children. If you believe a child has provided us with personal information, please contact us and we'll remove it.",
      ],
    },
    {
      id: "changes",
      num: "10",
      title: "Changes to this policy",
      paragraphs: [
        'We may update this policy from time to time. The "Last updated" date at the top of this page reflects the latest revision. Significant changes will be highlighted on our website.',
      ],
    },
    {
      id: "contact",
      num: "11",
      title: "Contact us",
      paragraphs: [
        "If you have any questions about this policy or how we handle your information, get in touch:",
      ],
      contact: true,
    },
  ] satisfies readonly PrivacySection[],
} as const;