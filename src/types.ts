export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
  icon: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  category: string;
  features: string[];
}

export interface ProgramItem {
  id: string;
  title: string;
  category: string;
  description: string;
  target: string;
  iconName: string;
  badge: string;
  image: string;
}

export interface TimelineStep {
  id: string;
  phase: string;
  title: string;
  date: string;
  status: 'completed' | 'current' | 'upcoming';
  description: string;
  details: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  division: string;
  nikKoperasi: string;
  quote: string;
  photo: string;
  contact?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  date: string;
  image: string;
  description: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  content: string;
  author: string;
  image: string;
  featured?: boolean;
}

export interface AgendaItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  description: string;
  status: 'Akan Datang' | 'Selesai' | 'Berlangsung';
}

export interface VillagePotential {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  stats: string;
  iconName: string;
  badge?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface MemberRegistration {
  fullName: string;
  nik: string;
  phone: string;
  email: string;
  address: string;
  rtRw: string;
  dusun: string;
  job: string;
  ktpFileName?: string;
  kkFileName?: string;
  agreed: boolean;
}
