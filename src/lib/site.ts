// Single source for the cafe's public details, so every page shows the same facts.
export const site = {
  name: "Hi Chai",
  tagline: "Chai that Connects",
  phoneDisplay: "902-812-0005",
  phoneHref: "tel:+19028120005",
  addressLine: "47A Beach Grove Rd",
  cityLine: "Charlottetown, PE C1E 1K5",
  hours: "12 pm – 8 pm",
  hoursDays: "Every day",
  instagramHandle: "@hi_chai_charlottetown",
  instagramUrl: "https://www.instagram.com/hi_chai_charlottetown/",
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Hi+Chai+47A+Beach+Grove+Rd+Charlottetown+PE",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Hi+Chai+47A+Beach+Grove+Rd+Charlottetown+PE&output=embed",
  services: ["Pickup", "Takeout", "Delivery", "Catering"],
} as const;
