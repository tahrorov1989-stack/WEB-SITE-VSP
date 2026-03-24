export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface PricePackage {
  id: string;
  title: string;
  description: string;
  included: string[];
  price: string;
  image: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  academicStatus?: string;
  workingHours: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
}
