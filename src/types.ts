export interface FolkloreCharacter {
  id: string;
  name: string;
  tagline: string;
  color: string;
  borderColor: string;
  bgColor: string;
  badgeBg: string;
  icon: string;
  description: string;
  element: string;
}

export interface ContentCardItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  items?: string[];
  image: string;
  iconName: string;
  highlightColor: string;
}

export interface BenefitItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  color: string;
}

export interface BonusItem {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  badgeText: string;
  value: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  city?: string;
  rating: number;
  comment: string;
  avatar: string;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
