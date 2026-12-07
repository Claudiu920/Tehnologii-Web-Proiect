const POZE_TELEFOANE = [
  { match: ["iphone 16", "16 pro", "16 max"], src: "/telefoane/iphone-16-pro.jpg" },
  { match: ["iphone", "apple"], src: "/telefoane/iphone-15-pro.jpg" },
  { match: ["samsung", "galaxy"], src: "/telefoane/samsung-galaxy-s24.jpg" },
  { match: ["pixel", "google"], src: "/telefoane/google-pixel-8.jpg" },
  { match: ["oneplus"], src: "/telefoane/oneplus-12.jpg" },
  { match: ["xiaomi", "redmi", "poco"], src: "/telefoane/xiaomi-14.jpg" },
];

export const DEFAULT_PHONE_IMAGE = "/telefoane/default-phone.jpg";

export function getTelefonImagine(titlu = "") {
  const text = titlu.toLowerCase();
  const gasit = POZE_TELEFOANE.find((entry) =>
    entry.match.some((kw) => text.includes(kw))
  );
  return gasit ? gasit.src : DEFAULT_PHONE_IMAGE;
}
