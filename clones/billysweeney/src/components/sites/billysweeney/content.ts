// Text content of billysweeney.com, copied verbatim.
// Every digit 8 is rendered with the .numeral-8 class (see <Numerals />),
// as on the source, so plain strings are used here.

import type { IconName } from "./icon-paths";

export type NavItem =
  | "intro"
  | "work"
  | "values"
  | "background"
  | "references"
  | "about"
  | "contact";

export const NAV_ITEMS: { id: NavItem; label: string }[] = [
  { id: "intro", label: "Intro" },
  { id: "work", label: "Work" },
  { id: "values", label: "Values" },
  { id: "background", label: "Background" },
  { id: "references", label: "References" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export type IntroAudience =
  | "anyone"
  | "recruiters"
  | "design-directors"
  | "product-designers"
  | "product-managers"
  | "engineers";

export const INTRO_OPTIONS: { id: IntroAudience; label: string }[] = [
  { id: "anyone", label: "For anyone" },
  { id: "recruiters", label: "Recruiters" },
  { id: "design-directors", label: "Design Directors" },
  { id: "product-designers", label: "Product Designers" },
  { id: "product-managers", label: "Product Managers" },
  { id: "engineers", label: "Engineers" },
];

export const VALUES = ["Useful", "Considered", "Beautiful", "Well made"];

export const VALUES_DESCRIPTION =
  "These are my core design values, and I strive to imbue them in all of the work I do. I’ve always been making things and inventing ways to improve my surroundings. Solving a tangible need with a beautiful solution is a practice I love and resides in my core. Collaborating with a team to create a far better outcome than otherwise possible alone gives me energy. I like thinking big, working fast, yet carefully, holistically, long-term, sustainably, cross-functionally, zooming out on company strategy, and zooming in on details. I’m always improving, growing, and executing to the highest standard possible. All while achieving a larger mission, connecting my work to something deeper, tethered to improving the world, leaving it better than when I began.";

export const BACKGROUND_DESCRIPTION =
  "I studied visual communication design, got my start in branding, marketing, and web design, then evolved to specialize in product design. Leveraging my visual design foundation and deep user empathy, I’ve established myself as a well rounded design leader who creates human-centered platforms with cohesive throughlines at every touchpoint: from vision and strategy, to brand awareness and marketing, to product development and delightful micro interactions. Throughout my 15 years of professional experience, I’ve worked freelance, in-house, at startups, and at established public companies, developing a wide range of multi-disciplinary skills in diverse contexts. My insatiable curiosity, high craft, and adaptability, enable me to generate impact in our ever-changing environment.";

export type BackgroundItem = {
  icon: IconName;
  company: string;
  role: string;
  time: string;
  location: string;
  description: string;
};

export const BACKGROUND_ITEMS: BackgroundItem[] = [
  {
    icon: "figma",
    company: "Figma",
    role: "Product Designer",
    time: "Now",
    location: "Seattle",
    description: "Working on design systems products.",
  },
  {
    icon: "cocoon",
    company: "Cocoon",
    role: "Director of Design",
    time: "2023",
    location: "Seattle",
    description:
      "I led and executed design across product and brand, built a team from the ground up, significantly increased conversion, and directed a company rebrand, as we worked to build the leave management platform our loved ones deserve.",
  },
  {
    icon: "dropbox",
    company: "Dropbox",
    role: "Staff Product Designer",
    time: "2020–2022",
    location: "Seattle",
    description:
      "I led the design of a complete web product redesign, several emerging zero to one products, as well as global navigation systems and information architecture for the company’s multi-product strategy.",
  },
  {
    icon: "facebook",
    company: "Facebook",
    role: "Product Designer",
    time: "2018–2020",
    location: "Seattle",
    description:
      "I worked on Marketplace, leading design for the browse feed, buyer platform, vehicles category, and design systems, enabling dozens of teams to ship with consistency and performance to hundreds of millions of users.",
  },
  {
    icon: "thread",
    company: "Thread",
    role: "Head of Design",
    time: "2017–2018",
    location: "London",
    description:
      "I was brought on to both lead and individually execute design across all company initiatives as we built a deeply personalized online shopping product which blended a team of human stylists with machine learning.",
  },
  {
    icon: "squarespace",
    company: "Squarespace",
    role: "Design Lead",
    time: "2011–2017",
    location: "New York · Portland",
    description:
      "As an early design hire, I wore many hats across brand and product design during my tenure, helping to redefine web publishing and establish the company into household name.",
  },
  {
    icon: "freelance",
    company: "Freelance",
    role: "Designer and Director",
    time: "2008–2019",
    location: "New York · London · Seattle · Portland · Tempe",
    description:
      "I’ve been commissioned to create custom websites, apps, and identity systems for select clients including National Geographic photographers, Academy award-winning film-makers, and global entrepreneurs.",
  },
];

export type Reference = { quote: string; person: string; url: string; role: string };

// The opening quote mark is rendered separately with .opening-quote-mark.
export const REFERENCES: Reference[] = [
  {
    quote: "Truly one of the best design collaborators I’ve ever worked with.”",
    person: "Grace Erickson",
    url: "https://www.linkedin.com/in/ericksongrace/",
    role: "Director of Marketing",
  },
  {
    quote:
      "Billy has an exceedingly rare blend of high craft and superb strategic and systems thinking.”",
    person: "Seth Fields",
    url: "https://www.linkedin.com/in/seth-fields/",
    role: "Senior UX Program Manager",
  },
  {
    quote:
      "Billy exemplifies inspirational leadership and unwavering compassion, setting a remarkable standard for craftsmanship.”",
    person: "Dionne Ong",
    url: "https://www.linkedin.com/in/ong-dionne/",
    role: "Product Designer",
  },
  {
    quote:
      "Billy is an incredible leader, mentor, and human—a visionary and craftsperson with care for people.”",
    person: "Kait Smith Lowden",
    url: "https://www.linkedin.com/in/kaitsmithlowden/",
    role: "Director of Product Design",
  },
  {
    quote:
      "Billy’s attention to detail and work ethic are insanely diligent. He understands the capabilities and limitations of designing for the web in a way I’m not sure I’ve seen in many others.”",
    person: "Ryan Quintal",
    url: "https://www.linkedin.com/in/ryanq/",
    role: "Staff Product Designer",
  },
  {
    quote:
      "Billy is an incredibly thoughtful, meticulous, and craft-oriented designer who blew us away with his ability to think big picture and come up with creative solutions on the spot.”",
    person: "Bec Lai",
    url: "https://www.linkedin.com/in/beclai/",
    role: "Staff Product Designer",
  },
];

export type Recognition = { title: string; lines: string[]; linkLabel: string; url: string };

export const ACCOLADES: Recognition[] = [
  {
    title: "Art Directors Club (ADC)",
    lines: ["93rd Annual Awards, Interactive, Silver, 2014", "Project: Squarespace.com “Create Your Own Space”"],
    linkLabel: "View Award",
    url: "http://adcglobal.org/wp-content/uploads/2014/04/WinnersNightTwoFINAL.pdf",
  },
  {
    title: "The Webby Awards",
    lines: ["21st Annual Awards, Web Services & Applications, 2017", "Project: Squarespace"],
    linkLabel: "View Award",
    url: "http://webbyawards.com/winners/2017/websites/general-website/web-services-applications/squarespace/",
  },
  {
    title: "The Webby Awards",
    lines: ["20th Annual Awards, Web Services & Applications, 2016", "Project: Squarespace"],
    linkLabel: "View Award",
    url: "http://webbyawards.com/winners/2016/websites/general-website/web-services-applications/squarespace/",
  },
  {
    title: "The Webby Awards",
    lines: ["18th Annual Awards, Web Services & Applications, 2014", "Project: Squarespace"],
    linkLabel: "View Award",
    url: "http://webbyawards.com/winners/2014/websites/general-website/web-services-applications/squarespace/",
  },
  {
    title: "The Webby Awards",
    lines: ["18th Annual Awards, Best Visual Design - Aesthetic, 2014", "Project: Squarespace.com"],
    linkLabel: "View Award",
    url: "http://www.webbyawards.com/winners/2014/web/website-features-and-design/best-visual-design-aesthetic/squarespace",
  },
  {
    title: "The Webby Awards",
    lines: ["18th Annual Awards, Best Home/Welcome Page, 2014", "Project: Squarespace.com"],
    linkLabel: "View Award",
    url: "http://www.webbyawards.com/winners/2014/web/website-features-and-design/best-homewelcome-page/squarespace",
  },
  {
    title: "The Webby Awards",
    lines: ["17th Annual Awards, Best Home/Welcome Page, 2013", "Project: Squarespace.com"],
    linkLabel: "View Award",
    url: "http://winners.webbyawards.com/2013/web/website-features-and-design/best-homewelcome-page/squarespace",
  },
  {
    title: "Communication Arts",
    lines: ["Interactive Annual 20, Websites/Microsites, 2014", "Project: Squarespace.com “Create Your Own Space”"],
    linkLabel: "View Award",
    url: "http://www.commarts.com/gallery/interactive/all/all/2014/61938/1",
  },
  {
    title: "Communication Arts",
    lines: ["Webpick of the Day, 3 February 2014", "Project: BillySweeney.com"],
    linkLabel: "View Award",
    url: "http://www.commarts.com/webpicks/billy-sweeney",
  },
  {
    title: "AWWWARDS",
    lines: ["Site of the Day, 23 February 2014", "Project: The Official Squarespace Blog"],
    linkLabel: "View Award",
    url: "https://www.awwwards.com/sites/the-official-squarespace-blog",
  },
  {
    title: "AWWWARDS",
    lines: ["Site of the Day, 4 July 2013", "Project: Squarespace.com “Create Your Own Space”"],
    linkLabel: "View Award",
    url: "https://www.awwwards.com/sites/squarespace-create-your-own-space",
  },
  {
    title: "AWWWARDS",
    lines: ["Site of the Day, 12 September 2012", "Project: Squarespace.com"],
    linkLabel: "View Award",
    url: "https://www.awwwards.com/sites/squarespace",
  },
  {
    title: "Favourite Website Awards (FWA)",
    lines: ["Site of the Day, 5 August 2013", "Project: Squarespace.com “Create Your Own Space”"],
    linkLabel: "View Award",
    url: "https://thefwa.com/cases/squarespace-create-your-own-space",
  },
  {
    title: "Site Inspire",
    lines: ["Featured Website, April 2016", "Project: Squarespace Circle"],
    linkLabel: "View Award",
    url: "https://www.siteinspire.com/websites/6398-circle-by-squarespace",
  },
  {
    title: "Site Inspire",
    lines: ["Featured Website, January 2014", "Project: The Official Squarespace Blog"],
    linkLabel: "View Award",
    url: "https://www.siteinspire.com/websites/832-squarespace-blog",
  },
  {
    title: "Site Inspire",
    lines: ["Featured Website, November 2013", "Project: Squarespace.com — Mobile Apps"],
    linkLabel: "View Award",
    url: "https://www.siteinspire.com/websites/4128-squarespace-mobile-apps",
  },
];

export const PRESS: Recognition[] = [
  {
    title: "InVision",
    lines: ["Inside Design: Squarespace", "23 January 2017"],
    linkLabel: "View Article",
    url: "https://www.invisionapp.com/blog/inside-design-squarespace/",
  },
  {
    title: "The Dots UK",
    lines: ["The Inside Scoop on The New Squarespace Circle Branding", "18 November 2016"],
    linkLabel: "View Article",
    url: "https://the-dots.com/projects/the-inside-scoop-on-the-new-squarespace-circle-branding-145111",
  },
  {
    title: "Interface Lovers",
    lines: ["Billy Sweeney", "13 October 2016"],
    linkLabel: "View Article",
    url: "https://interfacelovers.com/interviews/billy-sweeney",
  },
  {
    title: "HOW",
    lines: ["The Rules of Exposure: Leveraging Photography As a Self-Promotion Tool", "19 September 2016"],
    linkLabel: "View Article",
    url: "http://www.howdesign.com/design-career/the-rules-of-exposure-leveraging-photography-as-a-self-promotion-tool/",
  },
  {
    title: "Design Milk",
    lines: ["Squarespace Circle + Branding Behind-the-Scenes", "29 August 2016"],
    linkLabel: "View Article",
    url: "http://design-milk.com/squarespace-circle-top-photo-shoot/",
  },
];

export const BIOGRAPHY_LINKS = {
  figma: "https://www.figma.com/",
  cocoon: "https://www.cocoon.com/",
  dropbox: "https://www.dropbox.com/",
  facebook: "https://www.facebook.com/",
  thread: "https://www.thread.com/",
  squarespace: "https://www.squarespace.com/",
};

export const CONTACT = {
  status: "No longer exploring new opportunities",
  interest: "I’ve recently joined Figma.",
  email: "billy.sweeney@gmail.com",
  emailHref: "mailto:billy.sweeney@gmail.com?subject=Enquiry%20from%20website",
  linkedin: "https://www.linkedin.com/in/billysweeney",
  photo: "/sites/billysweeney/profile/Billy-Sweeney-1600x1600.jpg",
  photoAlt: "Profile photo of Billy Sweeney",
};
