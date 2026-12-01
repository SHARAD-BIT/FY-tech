/* ==========================================================================
   SOLECRAFT — store configuration
   ---------------------------------------------------------------------------
   Every business detail shown on the site is read from this file, so the
   header, footer, contact page, checkout and policy pages stay consistent.

   ⚠ BEFORE LAUNCH: the contact details below are PLACEHOLDERS. Replace them
   with your verified business details (and the matching values in the
   policy pages' fallback text, which is only shown if JavaScript is off).
   ========================================================================== */

const STORE_CONFIG = {
  name: "SOLECRAFT",
  tagline: "Find your everyday step.",
  description:
    "SOLECRAFT is an online footwear store for India — a focused edit of sneakers and everyday shoes from established brands, with clear UK sizing and straightforward policies.",

  /* Legal entity that operates the store (shown in policies). PLACEHOLDER. */
  legalName: "SOLECRAFT",

  /* Customer support — PLACEHOLDERS, replace with real details. */
  contact: {
    email: "support@solecraft.in",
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
    email: "grievance@solecraft.in",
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
    freeShippingThreshold: 2999, // orders at or above this subtotal ship free
    standardFee: 99,             // flat fee below the threshold
    processingDays: [1, 2],      // business days to pack & dispatch
    deliveryDays: [3, 7],        // business days in transit after dispatch
    remoteDeliveryDays: [7, 12], // remote / north-east / island PIN codes
  },

  /* Cash on Delivery */
  cod: {
    enabled: true,
    fee: 49,          // handling fee added at checkout
    maxOrder: 10000,  // COD unavailable above this order value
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
    { text: "New arrivals are in — explore the latest pairs", href: "shop.html?sort=newest" },
    { text: "{returnDays}-day returns on unworn pairs — see our policy", href: "return-policy.html" },
  ],

  policiesLastUpdated: "1 December 2026",
};
