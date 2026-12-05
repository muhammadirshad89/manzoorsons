export const site = {
  name: "Manzoor Sons Caterers Decorators & Tent Manufacturers",
  short: "Manzoor Sons",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  years: 80,
  street: "Khayaban-e-Jami, Block 9, Clifton",
  city: "Karachi",
  postalCode: "75500",
  country: "Pakistan",
  phoneDisplay: "0308 2821474",
  phoneIntl: "+923082821474",
  whatsapp: process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP || "",
  hours: "Monday – Sunday: 9:00 AM – 7:00 PM",
  instagram: "https://www.instagram.com/manzoor.sons/",
  facebook: "https://www.facebook.com/ManzoorSons",
  google: "https://www.google.com/search?q=manzoor+sons+decoration",
};
export const address = `${site.street}, ${site.city}, ${site.postalCode}, ${site.country}.`;
export const mapQuery = encodeURIComponent(`${site.street}, ${site.city} ${site.postalCode}, ${site.country}`);
