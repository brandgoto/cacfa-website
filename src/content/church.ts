/**
 * Verified church content.
 *
 * Every value here was taken from the original WordPress database: the live
 * database export of 2026-12-18 (pages last edited up to 2025), checked
 * against the All-in-One WP Migration backup of 2024-07-09. The source post ID
 * is noted beside each block, so editors can trace any line to the old site.
 * Do not add facts that cannot be traced to the original site or confirmed by
 * the church office.
 */

export const site = {
  url: "https://cacfirstintheamericas.org",
  // wp_options: blogname + blogdescription; About Us page (post 33)
  name: "Christ Apostolic Church, First in the Americas",
  shortName: "CAC First in the Americas",
  motto: "One Fold, One Shepherd",
  mottoReference: "John 10:16",
  description:
    "Christ Apostolic Church, First in the Americas has proclaimed the gospel of Jesus Christ in Brooklyn, New York since 1976. Join us for worship at our Brooklyn headquarters and our campuses in Queens and Newark.",
} as const;

// Home page (post 31) and Contact page (post 44)
export const contact = {
  phoneDisplay: "(718) 284-7479",
  phoneHref: "tel:+17182847479",
  email: "church@cacfirstintheamericas.org",
  officeHours: "Monday – Friday, 9:00 AM – 5:00 PM (ET)",
  address: {
    street: "622 Cortelyou Road",
    locality: "Brooklyn",
    region: "NY",
    postalCode: "11218",
  },
} as const;

// Site-wide footer block (post 393): the church's Facebook link
export const social = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=117281631623354",
  },
] as const;

// Home page (post 31) and About Us page (post 33)
export const about = {
  founded: 1976,
  founder: "Pastor Abraham “Goke” Oyedeji",
  paragraphs: [
    "It was God Himself who founded Christ Apostolic Church, First in the Americas, through Pastor Abraham “Goke” Oyedeji, here in the U.S. in 1976. The church started out with a lot of hope and a simple dream: the propagation of the gospel of Jesus Christ.",
    "First in the Americas was the main U.S. branch of Christ Apostolic Church, Worldwide, a Nigerian-based ministry established by Apostle Joseph Ayodele Babalola, of blessed memory. Through hard work, undaunted spirit, tenacity of purpose and faith in God, the church has thrived in Brooklyn for more than four decades, and has planted campuses in Jamaica, Queens and Newark, New Jersey.",
  ],
  scripture: {
    text: "Uphold me according to Your word, that I may live; and do not let me be ashamed of my hope.",
    reference: "Psalm 119:116 (NKJV)",
  },
  // About Us page (post 33)
  registration:
    "Duly registered and incorporated in New York State under Article 10 of the Religious Corporation Law, and a 501(c)(3) charitable organization.",
  // FITA DCC Headquarters page (post 383)
  leadPastor: {
    name: "Pastor (Dr.) Oluwagbemiga Timothy Famojuro",
    title: "Assembly Pastor & DCC Superintendent",
  },
} as const;

export type ServiceTime = { name: string; time: string; note?: string };

// Home page (post 31, last edited 2025-04-14). Where older pages disagree
// (the FITA DCC Headquarters page, last edited 2024-07-17, lists a 2:00 PM
// end and a first-Friday vigil), the more recent home page wins.
export const headquartersServices: ServiceTime[] = [
  { name: "Sunday School", time: "Sundays, 10:00 – 11:00 AM" },
  {
    name: "Sunday Worship Service",
    time: "Sundays, 11:00 AM – 1:30 PM",
    note: "English & Yoruba",
  },
  { name: "Thursday Prayer Meeting", time: "Thursdays, 7:00 – 8:00 PM" },
  { name: "Friday Prayer Meeting", time: "Fridays, 7:00 – 8:00 PM" },
  {
    name: "Night Vigil",
    time: "Last Friday of each month, 10:00 PM – midnight",
  },
];

// Home page (post 31)
export const prayerLine = {
  name: "Good Morning Jesus Prayer Line",
  schedule: "Every morning, 5:45 – 6:30 AM",
  dialIn: "(716) 293-9624",
  dialInHref: "tel:+17162939624",
  meetingId: "6677701530#",
  accessCode: "441460#",
} as const;

export type Campus = {
  name: string;
  area: string;
  street: string;
  cityLine: string;
  pastor?: { name: string; title: string };
  services: ServiceTime[];
};

export const campuses: Campus[] = [
  {
    // FITA DCC Headquarters page (post 383)
    name: "FITA DCC Headquarters",
    area: "Brooklyn, New York",
    street: "622 Cortelyou Road",
    cityLine: "Brooklyn, NY 11218",
    pastor: {
      name: "Pastor (Dr.) Oluwagbemiga Timothy Famojuro",
      title: "Assembly Pastor",
    },
    services: headquartersServices.slice(0, 2),
  },
  {
    // Mountain of Blessing page (post 404); Contact page (post 44)
    name: "Mountain of Blessing",
    area: "Jamaica, Queens",
    street: "112-17 Francis Lewis Blvd",
    cityLine: "Jamaica, NY 11429",
    pastor: { name: "Pastor Paul Adeyinka", title: "Assembly Pastor" },
    services: [
      { name: "Sunday School", time: "Sundays, 10:00 – 11:00 AM" },
      { name: "Sunday Worship Service", time: "Sundays, 11:00 AM – 1:00 PM" },
      { name: "Bible Study", time: "Wednesdays, 7:00 – 8:00 PM" },
      { name: "Friday Prayer Meeting", time: "Fridays, 7:00 – 8:00 PM" },
    ],
  },
  {
    // Mountain of Joy page (post 406, updated 2024-05-31), District Churches
    // page (post 408) and the June 2024 dedication flyer, which agree on 07106.
    name: "Mountain of Joy",
    area: "Newark, New Jersey",
    street: "1097–1099 South Orange Avenue",
    cityLine: "Newark, NJ 07106",
    pastor: { name: "Pastor Taiwo Ayoola", title: "Assembly Pastor" },
    services: [
      { name: "Sunday School", time: "Sundays, 10:00 – 11:00 AM" },
      { name: "Sunday Worship Service", time: "Sundays, 11:00 AM – 1:00 PM" },
      { name: "Bible Study", time: "Wednesdays, 7:00 – 8:00 PM" },
      { name: "Friday Prayer Meeting", time: "Fridays, 7:00 – 8:00 PM" },
    ],
  },
];

// District Churches page (post 408) and About Us page (post 33). Pastor names
// differ between those pages, so only names and addresses are shown.
export const districtChurches = [
  {
    name: "CAC – Living Hope Chapel",
    street: "1759A Westchester Avenue",
    cityLine: "Bronx, NY 10472",
  },
  {
    name: "CAC – Mountain of Blessing",
    street: "5802 Baltimore Avenue",
    cityLine: "Philadelphia, PA 19143",
  },
] as const;

// Give page (post 367)
export const giving = {
  scripture:
    "God is the source of everything we own and possess. When we give, we are offering Him a small portion of the richness He has already bestowed upon us. Giving is a way of expressing our gratitude and admiration to God.",
  cashApp: "$CAC1STUSA",
  cashAppHref: "https://cash.app/$CAC1stUSA",
  cashAppNotes: [
    "Your full name",
    "Location: Brooklyn, Queens or Newark, NJ",
    "Type of contribution: tithes, offering or other",
  ],
  checkPayableTo: "CAC – First in the Americas",
  mailingLines: [
    "CAC First in the Americas",
    "ATTN: Contributions",
    "622 Cortelyou Road",
    "Brooklyn, NY 11218",
  ],
} as const;

export function mapsHref(street: string, cityLine: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${street}, ${cityLine}`,
  )}`;
}
