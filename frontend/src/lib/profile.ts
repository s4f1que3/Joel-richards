// Profile data drawn from the LinkedIn profile. Edit here to update the site.

export interface Role {
  title: string;
  organisation: string;
  period: string;
  location?: string;
  type?: string;
  current?: boolean;
  description?: string;
}

export interface Degree {
  qualification: string;
  institution: string;
  period: string;
  detail?: string;
}

export interface Skill {
  name: string;
  endorsements: number;
}

export const experience: Role[] = [
  {
    title: "Director, External Trade",
    organisation: "CARICOM: Caribbean Community",
    period: "Oct 2025 – Present",
    location: "Bridgetown, Barbados · On-site",
    type: "Full-time",
    current: true,
  },
  {
    title: "Advisory Board Member",
    organisation: "Shridath Ramphal Centre, UWI",
    period: "Feb 2025 – Present",
    current: true,
  },
  {
    title: "Adjunct Lecturer",
    organisation: "Shridath Ramphal Centre, UWI",
    period: "Feb 2017 – Present",
    location: "Barbados · Contract",
    current: true,
  },
  {
    title: "Officer in Charge, Economic Affairs and Regional Integration Division",
    organisation: "Organisation of Eastern Caribbean States (OECS)",
    period: "Aug 2024 – Sep 2025",
    type: "Full-time",
  },
  {
    title: "Counselor",
    organisation: "OECS Permanent Delegation, Geneva Mission",
    period: "Apr 2019 – Sep 2025",
    location: "Geneva, Switzerland",
    description:
      "Assisted the OECS Geneva Mission in representing Member States at the WTO, UNCTAD, WIPO and the International Trade Centre (ITC).",
  },
  {
    title: "Columnist",
    organisation: "Searchlight Newspaper",
    period: "Oct 2019 – Aug 2023",
    location: "Saint Vincent and the Grenadines · Freelance",
  },
  {
    title: "Technical Advisor, Investment and Private Sector",
    organisation: "CARICOM Secretariat, Office of Trade Negotiations",
    period: "Jan 2014 – May 2019",
    location: "Barbados",
    description:
      "Analysed foreign investment policy and advised CARICOM Member States, the private sector and partners. Prepared technical briefs and studies, and built the region's trade negotiating capacity.",
  },
  {
    title: "Chairman and Founder",
    organisation: "Spout Head Foundation",
    period: "Sep 2014 – Apr 2019",
    location: "Barbados",
    description:
      "A charity promoting social and economic justice through giving of money, food, medication and other support to vulnerable groups.",
  },
  {
    title: "Trade Consultant",
    organisation: "Barbados Private Sector Trade Team",
    period: "Aug 2010 – Dec 2013",
    description:
      "Led a team of researchers and advised private-sector members on market entry, export barriers and trade agreements.",
  },
  {
    title: "Trade and Research Officer",
    organisation: "Barbados Manufacturers Association",
    period: "Sep 2009 – Oct 2010",
    description: "Advised members on trade matters.",
  },
  {
    title: "Trade Research Officer",
    organisation: "Barbados Private Sector Trade Team",
    period: "Sep 2007 – Aug 2009",
  },
  {
    title: "Intern",
    organisation: "CARICOM Office of Trade Negotiations (formerly CRNM)",
    period: "2006 – 2007",
  },
];

export const education: Degree[] = [
  {
    qualification: "PhD, International Relations",
    institution: "The University of the West Indies, St. Augustine",
    period: "2015 – 2020",
    detail:
      "Thesis: a comparative assessment of China's Grand Strategy for Trinidad & Tobago and Mauritius.",
  },
  {
    qualification: "MSc, International Trade Policy",
    institution: "The University of the West Indies, Cave Hill",
    period: "2009 – 2010",
    detail: "Distinction. Courses included International Negotiations and Advocacy and Quantitative Methods for Trade Policy Analysis.",
  },
  {
    qualification: "BSc, International Relations",
    institution: "The University of the West Indies, Mona",
    period: "2004 – 2007",
    detail: "Chairman, A.Z. Preston Hall. President, UWISTAT. Group Leader, Quality Leadership Programme.",
  },
  {
    qualification: "Ordinary and Advanced Level Certificates, Arts and Social Sciences",
    institution: "St. Vincent Grammar School & St. Vincent Community College",
    period: "1996 – 2003",
    detail: "Head Boy. President, Inter-School Christian Fellowship.",
  },
];

export const skills: Skill[] = [
  { name: "International Development", endorsements: 90 },
  { name: "Economic Development", endorsements: 77 },
  { name: "International Trade", endorsements: 67 },
  { name: "Management Consulting", endorsements: 28 },
  { name: "Public Speaking", endorsements: 31 },
  { name: "Entrepreneurship", endorsements: 40 },
  { name: "Business Strategy", endorsements: 22 },
  { name: "Private Sector Development", endorsements: 19 },
  { name: "Business Planning", endorsements: 16 },
  { name: "Negotiation", endorsements: 8 },
  { name: "Africa", endorsements: 4 },
  { name: "Capacity Building", endorsements: 3 },
  { name: "Analysis", endorsements: 3 },
  { name: "Diplomacy", endorsements: 2 },
  { name: "Development Economics", endorsements: 2 },
  { name: "Policy Analysis", endorsements: 1 },
  { name: "International Relations", endorsements: 1 },
  { name: "Lecturing", endorsements: 1 },
];
