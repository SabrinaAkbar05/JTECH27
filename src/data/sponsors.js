import nymcardLogo from '../assets/sponsors/nymcard.png';
import jubileeLogo from '../assets/sponsors/jubilee.png';
import ublLogo from '../assets/sponsors/ubl.png';
import contourLogo from '../assets/sponsors/contour.png';
import habibModarabaLogo from '../assets/sponsors/habib_modaraba.png';
import kaispeLogo from '../assets/sponsors/kaispe.png';
import bankAlfalahLogo from '../assets/sponsors/bank_alfalah.png';
import vitalTeaLogo from '../assets/sponsors/vital_tea.png';
import hakimSonsLogo from '../assets/sponsors/hakim_sons.png';
import pashaLogo from '../assets/sponsors/pasha.png';
import mlsaLogo from '../assets/sponsors/mlsa.png';
import tenPearlsLogo from '../assets/sponsors/ten_pearls.png';
import paflLogo from '../assets/sponsors/pafl.png';
import caterpillhersLogo from '../assets/sponsors/caterpillhers.png';
import muxLogo from '../assets/sponsors/mux.png';
import cwpkLogo from '../assets/sponsors/cwpk.png';

export const sponsorTiers = [
  "All Partners",
  "Title & Platinum",
  "Gold & Banking",
  "Ecosystem & Community"
];

export const sponsorsData = [
  {
    id: 1,
    name: "NymCard",
    tier: "Title & Platinum",
    subtitle: "Modern Banking as a Service",
    logo: nymcardLogo,
    website: "https://nymcard.com",
    featured: true
  },
  {
    id: 2,
    name: "Jubilee General Insurance",
    tier: "Title & Platinum",
    subtitle: "Leading InsurTech Partner",
    logo: jubileeLogo,
    website: "https://jubileegeneral.com.pk",
    featured: true
  },
  {
    id: 3,
    name: "UBL",
    tier: "Gold & Banking",
    subtitle: "Where you come first",
    logo: ublLogo,
    website: "https://ubldigital.com",
    featured: true
  },
  {
    id: 4,
    name: "Contour Software",
    tier: "Title & Platinum",
    subtitle: "A Constellation Software Co.",
    logo: contourLogo,
    website: "https://contour-software.com",
    featured: true
  },
  {
    id: 5,
    name: "First Habib Modaraba",
    tier: "Gold & Banking",
    subtitle: "An Islamic Financial Institution",
    logo: habibModarabaLogo,
    website: "https://habibmodaraba.com",
    featured: false
  },
  {
    id: 6,
    name: "KAISPE",
    tier: "Gold & Banking",
    subtitle: "Cloud & Microsoft Dynamics Gold Partner",
    logo: kaispeLogo,
    website: "https://kaispe.com",
    featured: false
  },
  {
    id: 7,
    name: "Bank Alfalah Islamic",
    tier: "Gold & Banking",
    subtitle: "The Way Forward",
    logo: bankAlfalahLogo,
    website: "https://bankalfalah.com",
    featured: true
  },
  {
    id: 8,
    name: "Vital Tea",
    tier: "Ecosystem & Community",
    subtitle: "Official Refreshment Partner",
    logo: vitalTeaLogo,
    website: "https://vitaltea.com.pk",
    featured: false
  },
  {
    id: 9,
    name: "Hakim Sons Studio",
    tier: "Ecosystem & Community",
    subtitle: "Production & Media Partner",
    logo: hakimSonsLogo,
    website: "https://hakimsons.com",
    featured: false
  },
  {
    id: 10,
    name: "P@SHA",
    tier: "Ecosystem & Community",
    subtitle: "Pakistan IT Industry Association",
    logo: pashaLogo,
    website: "https://pasha.org.pk",
    featured: true
  },
  {
    id: 11,
    name: "MLSA Karachi Chapter",
    tier: "Ecosystem & Community",
    subtitle: "Microsoft Learn Student Ambassadors",
    logo: mlsaLogo,
    website: "https://studentambassadors.microsoft.com",
    featured: true
  },
  {
    id: 12,
    name: "10Pearls",
    tier: "Title & Platinum",
    subtitle: "Global Digital Transformation",
    logo: tenPearlsLogo,
    website: "https://10pearls.com",
    featured: true
  },
  {
    id: 13,
    name: "Pakistan Freelancers Association",
    tier: "Ecosystem & Community",
    subtitle: "Empowering National Tech Talent",
    logo: paflLogo,
    website: "https://pafl.org.pk",
    featured: true
  },
  {
    id: 14,
    name: "CaterpillHERs",
    tier: "Ecosystem & Community",
    subtitle: "Women Entrepreneurship Accelerator",
    logo: caterpillhersLogo,
    website: "https://caterpillhers.com",
    featured: true
  },
  {
    id: 15,
    name: "Mux Smart Automation",
    tier: "Ecosystem & Community",
    subtitle: "Smart IoT & Home Automation",
    logo: muxLogo,
    website: "https://mux.life",
    featured: false
  },
  {
    id: 16,
    name: "CWPK",
    tier: "Ecosystem & Community",
    subtitle: "Connected Women Pakistan",
    logo: cwpkLogo,
    website: "https://cwpk.org",
    featured: false
  }
];

export const sponsorshipProposalPdfUrl = "/sponsorship%20form/JTECH27-Sponsorship-Proposal_c.pdf";

export const sponsorshipTiersInfo = [
  {
    tier: "Platinum Sponsorship",
    amount: "PKR 300,000",
    benefits: [
      "Exclusive recognition as the Platinum Sponsor",
      "Most prominent logo placement on main stage backdrop & welcome boards",
      "Featured placement on the event website homepage with clickable link",
      "Dedicated company profile & social media promotion",
      "Premium exhibition booth for direct engagement with participants",
      "Shield of Recognition awarded to company representative"
    ],
    highlight: true
  },
  {
    tier: "Gold Sponsorship",
    amount: "PKR 200,000",
    benefits: [
      "Recognition as the Gold Sponsor",
      "Prominent logo placement on welcome boards & main stage backdrop",
      "Featured logo and brief company profile on the event website",
      "Social media promotion before and during the event",
      "Standard exhibition/display space (subject to availability)",
      "Shield of Recognition awarded to company representative"
    ],
    highlight: false
  },
  {
    tier: "Silver Sponsorship",
    amount: "PKR 150,000",
    benefits: [
      "Recognition as the Silver Sponsor",
      "Logo placement on event backdrop, selected banners & program sheet",
      "Company logo and brief description featured on the event website",
      "Social media acknowledgement through official channels",
      "Shield of Recognition awarded to company representative"
    ],
    highlight: false
  },
  {
    tier: "Bronze Sponsorship",
    amount: "PKR 100,000",
    benefits: [
      "Recognition as the Bronze Sponsor",
      "Logo placement on selected banners, standees & program sheet",
      "Company logo featured on the event website",
      "Social media acknowledgement on official platforms",
      "Shield of Recognition awarded to company representative"
    ],
    highlight: false
  },
  {
    tier: "Industry Partners",
    amount: "Souvenirs for 50+ participants",
    benefits: [
      "Recognition as an Industry Partner",
      "Provide branded souvenirs, merchandise, or giveaways for participants",
      "Company name or logo featured under Industry Partners on website",
      "Social media acknowledgement & official event video recognition"
    ],
    highlight: false
  },
  {
    tier: "Digital Sponsorship",
    amount: "Digital Signage & Media Wall",
    benefits: [
      "Recognition as the Official Digital Partner",
      "Prominent logo placement on website with clickable company link",
      "Inclusion in email marketing campaigns & social media promotions",
      "Shield of Recognition awarded to company representative"
    ],
    highlight: false
  },
  {
    tier: "Food Sponsorship",
    amount: "Food for 50+ participants",
    benefits: [
      "Recognition as the Official Food Partner",
      "Exclusive branding at designated dining and refreshment areas",
      "Logo featured on food signage, website & program materials",
      "Shield of Recognition awarded to company representative"
    ],
    highlight: false
  },
  {
    tier: "Tea Sponsorship",
    amount: "Tea for 100+ participants",
    benefits: [
      "Recognition as the Official Tea Partner",
      "Exclusive branding at designated tea and refreshment counters",
      "Logo featured on tea signage, website & program materials",
      "Shield of Recognition awarded to company representative"
    ],
    highlight: false
  }
];

