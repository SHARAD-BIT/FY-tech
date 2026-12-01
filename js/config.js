/* ==========================================================================
   FRZE — store configuration
   ---------------------------------------------------------------------------
   Every business detail shown on the site is read from this file, so the
   header, footer, contact page, checkout and policy pages stay consistent.

   ⚠ BEFORE LAUNCH / RAZORPAY: the email, phone, address and Grievance
   Officer below are PLACEHOLDERS. Replace them with FY Technologies' real,
   verified details — payment gateways check that the website matches the
   business on your KYC documents. Also update the matching fallback text in
   the policy pages (only shown if JavaScript is off).
   ========================================================================== */

const STORE_CONFIG = {
  name: "FRZE",
  tagline: "Find your everyday step.",
  description:
    "FRZE is a footwear brand by FY Technologies — everyday sneakers, canvas shoes, loafers and slides from ₹499 to ₹1,999, with clear UK sizing and straightforward policies.",

  /* Public site address (used for canonical links and social previews). */
  siteUrl: "https://fytechnologies.online/",

  /* Legal entity that owns and operates FRZE (shown in the footer and
     policies). Use the exact name on your PAN / GST / incorporation
     documents, e.g. "FY Technologies Private Limited" if it's a company. */
  legalName: "FY Technologies",

  /* Customer support — PLACEHOLDERS, replace with real details. */
  contact: {
    email: "support@fytechnologies.online",
    phoneDisplay: "+91 00000 00000",
    phoneHref: "+910000000000",
    hours: "Mon–Sat, 10:00 AM – 6:00 PM IST",
    responseTime: "within 1 business day",
    address: {
      line1: "[Building / Street]",
      line2: "[Area / Locality]",
      city: "Bengaluru",
      state: "Karnataka",
      pin: "560001",
      country: "India",
    },
  },

  /* Grievance Officer — required for Indian e-commerce entities under the
     Consumer Protection (E-Commerce) Rules, 2020. PLACEHOLDER. */
  grievanceOfficer: {
    name: "[Grievance Officer name]",
    email: "grievance@fytechnologies.online",
  },

  /* Social profiles — point these at your real accounts. */
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/",
    x: "https://x.com/",
  },

  currency: "INR",
  locale: "en-IN",

  /* Shipping rules (used by cart, checkout and shipping policy). */
  shipping: {
    freeShippingThreshold: 999,  // orders at or above this subtotal ship free
    standardFee: 79,             // flat fee below the threshold
    processingDays: [1, 2],      // business days to pack & dispatch
    deliveryDays: [3, 7],        // business days in transit after dispatch
    remoteDeliveryDays: [7, 12], // remote / north-east / island PIN codes
  },

  /* Cash on Delivery */
  cod: {
    enabled: true,
    fee: 49,          // handling fee added at checkout
    maxOrder: 5000,   // COD unavailable above this order value
  },

  /* Returns & refunds */
  returns: {
    windowDays: 7,           // days from delivery to request a return/exchange
    refundDays: "5–7",       // business days to refund after the return passes inspection
    exchangeEnabled: true,
  },

  maxQtyPerItem: 5,

  /* Payments: no gateway is connected in this static build. Checkout
     validates the order and then explains that payment is not live.
     See README.md → "Connecting payments" for the integration steps. */
  payments: {
    enabled: false,
    provider: null, // e.g. "razorpay" | "cashfree" | "payu" once integrated
  },

  /* Form endpoints: null = not connected (forms validate but don't submit). */
  newsletterEndpoint: null,
  contactEndpoint: null,

  /* Announcement bar. {freeShipping} and {returnDays} are filled in from the
     values above so the messages can never contradict the policies. */
  announcements: [
    { text: "Free shipping on orders of {freeShipping} and above", href: "shipping-policy.html" },
    { text: "Every pair from ₹499 to ₹1,999 — prices include GST", href: "shop.html" },
    { text: "{returnDays}-day returns on unworn pairs — see our policy", href: "return-policy.html" },
  ],

  policiesLastUpdated: "1 December 2026",
};
