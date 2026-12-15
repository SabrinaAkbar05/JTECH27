export const mainNavLinks = [
  { name: 'Home', to: '/' },
  { name: 'Our Team', to: '/team' },
  { name: 'Sponsors', to: '/sponsors' },
  { name: 'Gallery', to: '/gallery' },
  { name: 'Projects', to: '/projects' },
  { name: 'Testimonials', to: '/testimonials' },
  { name: 'Contact', href: '#contact' },
];

export const eventData = {
  title: "JTECH’26",
  edition: "2026",
  theme: "Inspiring Women in Technology",
  presentedBy: "Department of Computer Science and Software Engineering",
  institution: "Jinnah University for Women, Karachi",
  introDescription:
    "The flagship annual technology extravaganza organized by the Department of Computer Science and Software Engineering.",

  // Event start date: 15th January 2027, 09:00 AM PKT
  targetDate: "2027-01-15T09:00:00+05:00",
  displayDate: "JTECH’26 | 15th & 16th January 2027",
  shortDate: "15th & 16th January 2027",
  venue: "Jinnah University for Women, Karachi",

  // Registration and sponsorship links
  registrationUrl: "https://forms.gle/jtech27-registration-demo",

  // Optional Formspree endpoint (fallback opens direct email to csse@juw.edu.pk)
  sponsorshipEndpoint: "https://formspree.io/f/YOUR_FORMSPREE_ENDPOINT_HERE",

  contact: {
    email: "csse@juw.edu.pk",
    phone: "0335-7774601",
    coordinatorName: "Ms. Soomaiya Hamid",
    coordinatorPhone: "0341-2571898",
    address: "5C, Block 5 Nazimabad, Karachi, Pakistan",
    timings: "Mon - Fri: 8:30 AM - 4:00 PM",
  },

  socials: [
    { name: "Facebook", href: "https://facebook.com/juwofficial", icon: "Facebook" },
    { name: "X (Twitter)", href: "https://twitter.com/juwofficial", icon: "Twitter" },
    { name: "Instagram", href: "https://instagram.com/juwofficial", icon: "Instagram" },
    { name: "LinkedIn", href: "https://linkedin.com/school/jinnah-university-for-women", icon: "Linkedin" }
  ],

  stats: [
    { label: "Expected Visitors", value: "7,000+" },
    { label: "Industry Experts", value: "50+" },
    { label: "Universities", value: "20+" },
    { label: "Organizations", value: "50+" }
  ]
};
