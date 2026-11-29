export const event = {
  brand: "MCC",
  title: "Turn It Up",
  kicker: "EDM  ·  Music  ·  Community",
  tagline: "Your next favorite night starts here.",
  date: "Sat, June 12, 2027",
  time: "12:00 PM – 8:00 PM",
  place: "Columbus Park",
  address: "500 S Central Ave, Chicago",
  admission: "Coming soon",
  host: "Midwestern Career College",
  email: "info@mccollege.edu",
  phone: "(312) 236-9000",
  city: "Chicago, IL",
};

export const about = {
  title: "More than just music — a celebration of community",
  lead: "Welcome to the Community Music & Family Festival, hosted by Midwestern Career College. Designed to bring together 500 to 700 neighbors in a safe, welcoming, and vibrant space, this one-day festival blends local artistry, delicious food, and family-friendly entertainment.",
  note: "Because this event is powered by our community, every dollar raised through donations, sponsorships, and vendor partnerships goes directly toward supporting our community fund's mission and keeping future neighborhood events thriving.",
};

export const highlights = [
  {
    key: "stage",
    title: "Live Community Stage",
    body: "Enjoy 8 hours of continuous entertainment featuring 4 talented local bands and musicians, plus an energizing live DJ.",
  },
  {
    key: "food",
    title: "Local Food Court",
    body: "Grab a bite from 5–6 favorite local food vendors serving meals, snacks, and drinks — and supporting the community fund.",
  },
  {
    key: "kids",
    title: "Interactive Kids Zone",
    body: "Face painting, balloon artists, arts and crafts, and lawn games keep the younger crowd smiling all afternoon.",
  },
  {
    key: "finale",
    title: "Glow & Groove Finale",
    body: "From 7:00 PM to 8:00 PM, an upbeat DJ finale, LED glow lights, and a community dance party close the night.",
  },
] as const;

export const stats = [
  { value: "1", label: "Day in the park" },
  { value: "8", label: "Hours of music" },
  { value: "4+", label: "Local acts and a DJ" },
  { value: "500", label: "Neighbors, and room for more" },
];

export type AgeLabel = "suitable" | "guidance";

export const lineup = [
  {
    id: "rachel",
    name: "Rachel Bachman",
    genre: "Children's music",
    label: "suitable" as const,
    blurb: "Kid-friendly songs to open the stage while families settle in.",
    time: "12:15 – 1:15 PM",
  },
  {
    id: "jim",
    name: "Jim Snyder",
    genre: "Pop solo artist",
    label: "guidance" as const,
    blurb: "A solo Pop, Americana, and crowd favorites from a singer based in Chicago.",
    time: "1:45 – 2:45 PM",
  },
  {
    id: "grady",
    name: "The Grady Experience",
    genre: "Live cover band",
    label: "guidance" as const,
    blurb: "A 7-piece cover band playing pop, rock, R&B and modern hits.",
    time: "3:15 – 4:15 PM",
  },
  {
    id: "buford",
    name: "Buford T. Judd and the Dumptrucks",
    genre: "Live rock band",
    label: "guidance" as const,
    blurb: "Chicago's rock band with a diverse music influence.",
    time: "4:45 – 5:45 PM",
  },
  {
    id: "derrick",
    name: "Derrick Carter",
    genre: "Proposed local house DJ",
    label: "guidance" as const,
    blurb:
      "Chicago DJ and record producer, known for his dynamic underground house sound. He closes the stage with a 90-minute set, bringing the city's iconic sound to life through soulful grooves, funky rhythms, and infectious dance-floor energy.",
    time: "6:15 – 7:45 PM",
  },
];

export const schedule = [
  { time: "12:00 – 12:15 PM", title: "Welcome and opening announcements", detail: "Festival host" },
  { time: "12:15 – 1:15 PM", title: "Rachel Bachman", detail: "Children's music", label: "suitable" as const },
  { time: "1:45 – 2:45 PM", title: "Jim Snyder", detail: "Pop solo artist", label: "guidance" as const },
  { time: "3:15 – 4:15 PM", title: "The Grady Experience", detail: "Live cover band", label: "guidance" as const },
  { time: "4:45 – 5:45 PM", title: "Buford T. Judd and the Dumptrucks", detail: "Live rock band", label: "guidance" as const },
  { time: "6:15 – 7:45 PM", title: "Derrick Carter", detail: "Proposed local house DJ", label: "guidance" as const },
  { time: "7:45 – 8:00 PM", title: "Closing announcements and thank-yous", detail: "Festival host" },
];

export const kidsZone = [
  { name: "Red, Yellow and Blue Modular", detail: "Inflatable bouncer" },
  { name: "Corners Ring Toss", detail: "Ring toss game" },
  { name: "Giant Connect Four", detail: "Oversized Connect Four game" },
];

export const mapZones = [
  { name: "Stage & main entrance", color: "#c026d3" },
  { name: "Food court (5 vendors)", color: "#fb7185" },
  { name: "Kids zone", color: "#34d399" },
  { name: "21+ area, fenced", color: "#fbbf24" },
  { name: "First aid & info", color: "#60a5fa" },
  { name: "Restrooms", color: "#67e8f9" },
  { name: "Emergency exits", color: "#f87171" },
  { name: "Security checkpoints", color: "#e2e8f0" },
];
