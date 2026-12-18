// All contact details come from env vars. Empty = shown as "not configured yet".
export const site = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "SMART SEVA",
  tagline: "LOCAL MARKETPLACE & ONLINE SERVICES",
  whatsapp: process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || "",
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "",
  social: [
    { label: "Instagram", url: process.env.NEXT_PUBLIC_INSTAGRAM || "" },
    { label: "Facebook", url: process.env.NEXT_PUBLIC_FACEBOOK || "" },
    { label: "YouTube", url: process.env.NEXT_PUBLIC_YOUTUBE || "" },
    { label: "X", url: process.env.NEXT_PUBLIC_X || "" },
  ],
};
// Delivery rules (configurable later from admin / site_settings table)
export const rules = { freeDeliveryThreshold: 399, deliveryFee: 30, platformFee: 5 };
