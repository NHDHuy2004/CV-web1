export const CV_PATH = "/cv/Nguyen-Ho-Duc-Huy-CV.pdf";
export const PORTRAIT_PATH = "/images/portrait.jpg";

export const PHONE_DISPLAY = "0947910052";
export const PHONE_HREF = "tel:+84947910052";

export const EMAIL = "nhdhuy1109@gmail.com";
export const EMAIL_HREF = `mailto:${EMAIL}`;

export const NAV_ITEMS = [
  { id: "about", labelKey: "about" },
  { id: "experience", labelKey: "experience" },
  { id: "skills", labelKey: "skills" },
  { id: "education", labelKey: "education" },
  { id: "contact", labelKey: "contact" },
] as const;

export type NavId = (typeof NAV_ITEMS)[number]["id"];
export type NavLabelKey = (typeof NAV_ITEMS)[number]["labelKey"];
