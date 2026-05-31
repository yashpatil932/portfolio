import { Skill, Service, Achievement, Testimonial } from './types';

export const PERSONAL_INFO = {
  name: "Ishwari Lokhande",
  title: "Connecting People. Creating Growth. Building Success.",
  intro: "I help individuals grow through networking, mentorship, business opportunities, and personal development.",
  bio: "Ishwari Lokhande is a passionate entrepreneur and networking professional dedicated to helping people grow personally and financially. She believes in building strong communities, empowering women, and creating opportunities through mentorship, guidance, and business networking.",
  email: "contact@ishwari.com", // Placeholder
  instagram: "coachishwari",
  instagramLink: "https://www.instagram.com/coachishwari?igsh=MjAwbndpdWVwa2d1",
  whatsapp: "+910000000000", // Placeholder
  linkedin: "https://linkedin.com/in/ishwari-lokhande", // Placeholder
};

export const SKILLS: Skill[] = [
  { title: "Networking", description: "Building high-value professional bridges." },
  { title: "Leadership", description: "Guiding teams towards impactful goals." },
  { title: "Mentorship", description: "Empowering next-gen entrepreneurs." },
  { title: "Business Growth", description: "Strategic scaling and opportunities." },
  { title: "Community Building", description: "Creating supportive growth ecosystems." },
  { title: "Personal Branding", description: "Crafting distinct professional identities." },
  { title: "Communication Skills", description: "Articulating vision with clarity." },
  { title: "Women Empowerment", description: "Fostering female leadership and success." },
];

export const SERVICES: Service[] = [
  { title: "Business Mentorship", description: "Personalized guidance for your entrepreneurial journey." },
  { title: "Networking Guidance", description: "Master the art of connecting with industry leaders." },
  { title: "Growth Coaching", description: "Actionable strategies to scale your personal and professional life." },
  { title: "Community Support", description: "Access to a network of like-minded growth seekers." },
  { title: "Personal Development", description: "Holistic sessions focusing on mindset and skills." },
  { title: "Entrepreneur Support", description: "Resources and networking for budding business owners." },
];

export const ACHIEVEMENTS: Achievement[] = [
  { label: "People Guided", value: "1000", suffix: "+" },
  { label: "Professional Connections", value: "200", suffix: "+" },
  { label: "Business Collaborations", value: "Multiple", suffix: "" },
  { label: "Growing Community", value: "Active", suffix: "" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sneha Kapoor",
    role: "Entrepreneur",
    content: "Ishwari's guidance was a turning point for my business. Her networking skills are unmatched!",
  },
  {
    name: "Rajesh Mehra",
    role: "Business Owner",
    content: "A true mentor. She doesn't just give advice; she builds pathways to success.",
  },
  {
    name: "Priya Sharma",
    role: "Community Member",
    content: "Being part of Ishwari's community has opened so many doors for me financially and personally.",
  },
];
