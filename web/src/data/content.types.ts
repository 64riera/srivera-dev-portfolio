export type Lang = "es" | "en";

export interface NavContent {
  about: string;
  experience: string;
  project: string;
  stack: string;
  hire: string;
}

export interface HeroContent {
  badge: string;
  greeting: string;
  role: string;
  sub: string;
  typed: string;
  cta1: string;
  cta2: string;
  loc: string;
  remote: string;
  chip: string;
  floatChip: string;
}

export interface StatsContent {
  s1: string;
  s2: string;
  s3: string;
  s4: string;
}

export interface AboutContent {
  kicker: string;
  title: string;
  p1: string;
  p2: string;
  langLabel: string;
  esLvl: string;
  enLvl: string;
}

export interface ExperienceRole {
  period: string;
  tag: string;
  role: string;
  company: string;
  bullets: string[];
}

export interface ExperienceContent {
  kicker: string;
  title: string;
  roles: ExperienceRole[];
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface ProjectLink {
  href: string;
  label: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  desc: string;
  tech: string[];
  features: string[];
  award?: string;
  image?: ProjectImage;
  gallery?: ProjectImage[];
  detail?: string[];
  link?: ProjectLink;
}

export interface ProjectContent {
  kicker: string;
  title: string;
  backLabel: string;
  viewMore: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  items: ProjectItem[];
}

export interface StackGroup {
  name: string;
  items: string[];
}

export interface StackContent {
  kicker: string;
  title: string;
  groups: StackGroup[];
}

export interface EducationItem {
  tag: string;
  degree: string;
  school: string;
}

export interface EducationContent {
  kicker: string;
  title: string;
  items: EducationItem[];
}

export interface ContactContent {
  kicker: string;
  title: string;
  subtitle: string;
  nameLabel: string;
  emailLabel: string;
  msgLabel: string;
  send: string;
  sentTitle: string;
  sentMsg: string;
}

export interface FooterContent {
  built: string;
  top: string;
}

export interface PortfolioContent {
  nav: NavContent;
  hero: HeroContent;
  stats: StatsContent;
  about: AboutContent;
  exp: ExperienceContent;
  proj: ProjectContent;
  stack: StackContent;
  edu: EducationContent;
  contact: ContactContent;
  footer: FooterContent;
}
