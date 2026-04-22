export interface Theme {
  name: string;
  desc: string;
  vars: Record<string, string>;
}

const themes: Record<string, Theme> = {
  "warm-desert-gold": {
    name: "Warm Desert Gold",
    desc: "Current theme — premium, warm, inviting",
    vars: {},
  },
  "midnight-emerald": {
    name: "Midnight Emerald",
    desc: "Deep navy with emerald green — sacred, trustworthy, calm",
    vars: {
      "--gold": "#1B8B5A",
      "--gold-light": "#E0F5EC",
      "--sage": "#2ECC71",
      "--sage-light": "#D5F5E3",
      "--midnight": "#0A1628",
    },
  },
  "clean-white-teal": {
    name: "Clean White & Teal",
    desc: "Airy and modern — like Booking.com meets Airbnb",
    vars: {
      "--gold": "#0891B2",
      "--gold-light": "#E0F7FA",
      "--sage": "#C8963E",
      "--sage-light": "#FFF8E1",
      "--midnight": "#0F172A",
      "--bg": "#FFFFFF",
      "--cream": "#F8FAFC",
    },
  },
  "soft-ivory-rosegold": {
    name: "Soft Ivory & Rose Gold",
    desc: "Elegant and gentle — welcoming for families",
    vars: {
      "--gold": "#B76E79",
      "--gold-light": "#FDE8EC",
      "--sage": "#8B6914",
      "--sage-light": "#FFF8E1",
      "--midnight": "#2D1F2F",
      "--bg": "#FFF8F5",
      "--cream": "#FFF0EB",
      "--white": "#FFFFFF",
    },
  },
  "royal-purple-gold": {
    name: "Royal Purple & Gold",
    desc: "Regal and exclusive — luxury travel feel",
    vars: {
      "--gold": "#D4A843",
      "--gold-light": "#FFF5DC",
      "--sage": "#7C3AED",
      "--sage-light": "#EDE9FE",
      "--midnight": "#1A0A2E",
      "--bg": "#FAF8FF",
      "--cream": "#F3F0F9",
    },
  },
  "earthy-terracotta": {
    name: "Earthy Terracotta",
    desc: "Warm clay tones — grounded, authentic, natural",
    vars: {
      "--gold": "#C4704B",
      "--gold-light": "#FDE8DC",
      "--sage": "#6B8F71",
      "--sage-light": "#E8F0E9",
      "--midnight": "#2C1810",
      "--bg": "#FBF7F4",
      "--cream": "#F5EDE7",
    },
  },
  "minimal-monochrome": {
    name: "Minimal Monochrome + Gold",
    desc: "Sharp black & white with gold accents — modern tech feel",
    vars: {
      "--gold": "#C8963E",
      "--gold-light": "#F5EDDF",
      "--sage": "#525252",
      "--sage-light": "#F4F4F5",
      "--midnight": "#111111",
      "--bg": "#FAFAFA",
      "--cream": "#F4F4F5",
      "--g200": "#E5E5E5",
      "--g300": "#D4D4D4",
      "--g500": "#737373",
      "--g600": "#525252",
    },
  },
};

export default themes;
