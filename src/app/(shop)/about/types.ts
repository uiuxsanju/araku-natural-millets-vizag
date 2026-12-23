export interface StoryContent {
  id: string;
  hero_badge: string;
  hero_heading: string;
  hero_subheading: string;
  hero_cta_text: string;
  who_heading: string;
  who_description: string;
  who_quote: string;
  who_image?: string;
  mission_text: string;
  vision_text: string;
  purpose_text: string;
  cta_heading: string;
  cta_btn1_text: string;
  cta_btn2_text: string;
  updated_at: string;
}

export interface StoryTimeline {
  id: string;
  year: string;
  title: string;
  description: string;
  icon: string;
  sort_order: number;
}

export interface StoryValues {
  id: string;
  title: string;
  description: string;
  icon: string;
  sort_order: number;
}

export interface StoryFarmers {
  id: string;
  name: string;
  village: string;
  experience: string;
  specialization: string;
  image_url: string;
  sort_order: number;
}

export interface StoryProcess {
  id: string;
  title: string;
  description: string;
  icon: string;
  sort_order: number;
}

export interface StoryQuality {
  id: string;
  title: string;
  sort_order: number;
}

export interface StoryBenefits {
  id: string;
  title: string;
  description: string;
  icon: string;
  sort_order: number;
}

export interface StoryStats {
  id: string;
  value: string;
  label: string;
  sort_order: number;
}

export interface StoryTestimonials {
  id: string;
  name: string;
  review: string;
  rating: number;
  sort_order: number;
}

export interface StoryCertifications {
  id: string;
  name: string;
  logo_url: string;
  sort_order: number;
}

export interface StoryGallery {
  id: string;
  image_url: string;
  caption: string | null;
  sort_order: number;
}

export interface StoryFaqs {
  id: string;
  question: string;
  answer: string;
  sort_order: number;
}
