// Central place for things that appear on several pages.
// Edit here and every page picks it up.

export const site = {
  name: 'Alvaro Aguirre',
  role: 'Forward Deployed Engineer at ElevenLabs',
  location: 'Madrid',
  description:
    "Alvaro Aguirre's personal site. Peruvian in Madrid. Work, old blog posts, film photos, coffee, running and cycling.",
  email: 'alvaro@alvaroaguirre.com',
  cv: '/assets/docs/CV_AlvaroAguirre.pdf',
};

export const nav = [
  { href: '/', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Writing' },
  { href: '/photography', label: 'Photos' },
  { href: '/coffee', label: 'Coffee' },
  { href: '/interests', label: 'Interests' },
];

export const socials = [
  { label: 'GitHub', href: 'https://github.com/alvaroaguirre' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alvaro-aguirre/' },
  { label: 'Strava', href: 'https://www.strava.com/athletes/74627202' },
  { label: 'Instagram', href: 'https://www.instagram.com/noimportra/' },
  { label: 'Goodreads', href: 'https://www.goodreads.com/user/show/42493361-alvaro-aguirre' },
];

// Short, plain one-liners. The CV has the details.
export const experience = [
  {
    role: 'Forward Deployed Engineering',
    org: 'ElevenLabs',
    place: 'Madrid',
    dates: '2026 — now',
    blurb: 'Voice and conversational AI, working hands-on with large companies.',
  },
  {
    role: 'Deployment Lead',
    org: 'Palantir',
    place: 'London, Madrid',
    dates: '2022 — 2026',
    blurb:
      'Data and AI projects with governments across Europe, the Middle East and Latin America. Somewhere between NHS waiting lists and the Valencia floods.',
  },
  {
    role: 'Lead Data Analyst',
    org: 'Glovo',
    place: 'Barcelona',
    dates: '2021 — 2022',
    blurb: 'Promotions, globally. Lots of experiments.',
  },
  {
    role: 'Associate Consultant',
    org: 'Bain & Company',
    place: 'Madrid',
    dates: '2021',
    blurb: 'Farm mechanisation in Malawi and Mozambique, and some retail segmentation.',
  },
  {
    role: 'Quantitative Researcher',
    org: 'Systemic Risk Centre, LSE',
    place: 'London',
    dates: '2020',
    blurb: 'Asset pricing simulations, and teaching R to finance students.',
  },
  {
    role: 'Data & Project Management',
    org: 'Amazon Kindle',
    place: 'Madrid',
    dates: '2017 — 2018',
    blurb: 'Fraud detection and reporting for Kindle Direct Publishing.',
  },
];

export const education = [
  {
    school: 'London School of Economics',
    degree: 'MSc Econometrics and Mathematical Economics',
    dates: '2019 — 2020',
    note: 'Fundación Ramón Areces scholarship',
  },
  {
    school: 'UC Berkeley',
    degree: 'A year as a visiting student',
    dates: '2015 — 2016',
  },
  {
    school: 'Universidad Carlos III de Madrid',
    degree: 'BSc Economics',
    dates: '2013 — 2017',
  },
];

// "Off the clock" list on the home page.
export const offTheClock = [
  {
    title: 'Running',
    text: 'Half marathons in a bunch of different cities. Slowly working up to the full thing.',
    href: 'https://www.strava.com/athletes/74627202',
  },
  {
    title: 'Cycling',
    text: 'Road bike when the weather says yes, the trainer at home when it doesn’t. Also on Zwift.',
    href: 'https://www.strava.com/athletes/74627202',
  },
  { title: 'Guitar', text: 'Neo-soul, jazz, blues. Most days.', href: '/interests#music' },
  { title: 'Coffee', text: 'Probably too much effort for a cup.', href: '/coffee' },
  { title: 'Film', text: 'A Pentax K1000 and a Zorki 4K.', href: '/photography' },
  { title: 'Books', text: 'A few favourites.', href: '/interests#books' },
];
