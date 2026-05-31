export interface Skill {
  title: string;
  description: string;
  icon?: string;
}

export interface Service {
  title: string;
  description: string;
}

export interface Achievement {
  label: string;
  value: string;
  suffix?: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
}

export interface InstagramPost {
  id: string;
  imageUrl: string;
  link: string;
}
