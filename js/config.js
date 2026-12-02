/* ==========================================================================
   FRZE — store configuration
   ---------------------------------------------------------------------------
   Business details shown on the site are read from this file, so the
   header, footer, contact page, checkout and policy pages stay consistent.
   ========================================================================== */

const STORE_CONFIG = {
  name: "FRZE",
  tagline: "Find your everyday step.",
  description:
    "FRZE is a footwear brand by FY Technologies — everyday sneakers, canvas shoes, loafers and slides from ₹499 to ₹1,999, with clear UK sizing and straightforward policies.",

  /* Public site address (used for canonical links and social previews). */
  siteUrl: "https://fytechnologies.online/",

  /* Legal entity that owns and operates FRZE (shown in the footer and
     policies). Matches PAN / GST / bank KYC documents. */
  legalName: "FY Technologies",
  gstin: "06NZUPK1327J1ZQ",

  /* Customer support */
  contact: {
    email: "fytechnologies01@gmail.com",
    phoneDisplay: "+91 96679 56655",
    phoneHref: "+919667956655",
    hours: "Mon–Sat, 10:00 AM – 6:00 PM IST",
    responseTime: "within 1 business day",
    address: {
      line1: "MCF 134, East Chawla Colony",
      line2: "Ballabgarh",
      city: "Faridabad",
      state: "Haryana",
      pin: "121004",
      country: "India",
    },
  },

  /* Grievance Officer — required for Indian e-commerce entities under the
     Consumer Protection (E-Commerce) Rules, 2020. */
  grievanceOfficer: {
    name: "Sharad",
    email: "fytechnologies01@gmail.com",
  },

  /* Social profiles — only configured URLs are rendered in the footer. */
  social: {
    instagram: "https://www.instagram.com/fy.technologies?knvt=b3A0a2IwNHppdWIw&utm_source=qr",
    facebook: "",
    youtube: "",
    x: "",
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
