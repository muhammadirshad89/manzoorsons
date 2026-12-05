export const CATEGORIES = ["Wedding","Mehndi","Marquee","Dining","Corporate"] as const;
export type Category = (typeof CATEGORIES)[number];
export type Project = { slug: string; title: string; category: Category; summary: string; images: { file: string; alt: string }[] };
const i = (file: string, alt: string) => ({ file, alt });

// Titles describe only what is visible. Replace with real project details when confirmed.
export const projects: Project[] = [
  { slug: "orange-marquee-mehndi", title: "Mehndi under an orange marquee", category: "Mehndi",
    summary: "Orange canopy with strings of light, a tiered chandelier, dance floor, floor cushions and a swing stage.",
    images: [i("mehndi-orange-marquee","Mehndi marquee with orange canopy, truss and lounge seating"), i("mehndi-swing-stage","Aisle leading to a flower-decorated swing on a Mehndi stage"), i("mehndi-blue-chandelier","Tiered blue chandelier among hanging fairy lights")] },
  { slug: "multicolour-dance-floor", title: "Multicolour dance floor setting", category: "Mehndi",
    summary: "Striped drapes, fabric lanterns and floor seating around a central dance floor.",
    images: [i("mehndi-dance-floor","Dance floor surrounded by colourful drapes, lanterns and cushions")] },
  { slug: "light-chandelier-marquee", title: "White marquee with light chandeliers", category: "Marquee",
    summary: "Gathered white ceiling, hanging columns of light, blue uplighting and a lit walkway to the stage.",
    images: [i("marquee-light-chandeliers","White draped marquee with lit walkway leading to a wedding stage")] },
  { slug: "floral-ring-marquee", title: "Floral rings and lounge seating", category: "Marquee",
    summary: "Suspended floral rings, crystal chandeliers, patterned flooring and lounge seating.",
    images: [i("marquee-lounge-floral-rings","Large marquee with hanging floral rings and cream sofas"), i("buffet-chafing-line","Buffet line with golden chafing dishes under draped bays"), i("themed-entrance-corridor","Draped entrance corridor with attendants in royal costume")] },
  { slug: "garden-wall-stage", title: "Green wall wedding stage", category: "Wedding",
    summary: "Hedge backdrop with gilt frames, white blooms and crystal chandeliers.",
    images: [i("green-wall-wedding-stage","Wedding stage with green wall, gold frames and chandeliers"), i("silver-table-setting","Silver-framed dining table with floral centrepieces")] },
  { slug: "pastel-garden-reception", title: "Pastel garden reception", category: "Wedding",
    summary: "Pale blue drapes on truss, blossom trees and a flower-lined aisle on a lawn.",
    images: [i("garden-blossom-aisle","Garden aisle lined with flower boxes and blossom trees"), i("garden-blue-drape-truss","Lawn dining under pale blue drapes at sunset")] },
  { slug: "open-air-canopies", title: "Open-air canopy dinners", category: "Dining",
    summary: "Evening dining under floral and fabric canopies with chandeliers.",
    images: [i("floral-canopy-night-dining","Night dinner under a canopy of hanging white flowers"), i("gold-chair-canopy-dusk","Gold chairs and white tables beside a lit canopy at dusk")] },
  { slug: "table-styling", title: "Table styling", category: "Dining",
    summary: "Long banquet tables, chargers, candelabra and floral runners.",
    images: [i("banquet-gold-chargers","Banquet table with gold chargers and candelabra"), i("long-table-floral-runner","Long table with a floral runner and pink napkins"), i("outdoor-cane-chair-setting","Gold cane-back chairs on carpets in an outdoor setting")] },
  { slug: "convocation-2017", title: "Convocation 2017 stage", category: "Corporate",
    summary: "Stage with printed backdrop reading Convocation 2017, University of Karachi, with lighting truss and planting.",
    images: [i("convocation-2017-stage","Convocation 2017 stage inside a large tent"), i("convocation-2017-planting","Stage podium with tiered plants along the front")] },
];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const img = (file: string) => `/images/${file}.webp`;
export const altFor = (file: string) => projects.flatMap((p) => p.images).find((x) => x.file === file)?.alt ?? "Event setting by Manzoor Sons";
