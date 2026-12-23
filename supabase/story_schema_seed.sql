-- Table: story_content (Singleton for static text sections)
create table if not exists public.story_content (
  id uuid default uuid_generate_v4() primary key,
  hero_badge text,
  hero_heading text,
  hero_subheading text,
  hero_cta_text text,
  who_heading text,
  who_description text,
  who_quote text,
  who_image text,
  mission_text text,
  vision_text text,
  purpose_text text,
  cta_heading text,
  cta_btn1_text text,
  cta_btn2_text text,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.story_content enable row level security;
create policy "Story content is viewable by everyone" on public.story_content for select using (true);

-- Table: story_timeline
create table if not exists public.story_timeline (
  id uuid default uuid_generate_v4() primary key,
  year text not null,
  title text not null,
  description text not null,
  icon text not null,
  sort_order integer default 0
);
alter table public.story_timeline enable row level security;
create policy "Story timeline is viewable by everyone" on public.story_timeline for select using (true);

-- Table: story_values
create table if not exists public.story_values (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text not null,
  icon text not null,
  sort_order integer default 0
);
alter table public.story_values enable row level security;
create policy "Story values is viewable by everyone" on public.story_values for select using (true);

-- Table: story_farmers
create table if not exists public.story_farmers (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  village text not null,
  experience text not null,
  specialization text not null,
  image_url text not null,
  sort_order integer default 0
);
alter table public.story_farmers enable row level security;
create policy "Story farmers is viewable by everyone" on public.story_farmers for select using (true);

-- Table: story_process
create table if not exists public.story_process (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text not null,
  icon text not null,
  sort_order integer default 0
);
alter table public.story_process enable row level security;
create policy "Story process is viewable by everyone" on public.story_process for select using (true);

-- Table: story_quality
create table if not exists public.story_quality (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  sort_order integer default 0
);
alter table public.story_quality enable row level security;
create policy "Story quality is viewable by everyone" on public.story_quality for select using (true);

-- Table: story_benefits
create table if not exists public.story_benefits (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text not null,
  icon text not null,
  sort_order integer default 0
);
alter table public.story_benefits enable row level security;
create policy "Story benefits is viewable by everyone" on public.story_benefits for select using (true);

-- Table: story_stats
create table if not exists public.story_stats (
  id uuid default uuid_generate_v4() primary key,
  value text not null,
  label text not null,
  sort_order integer default 0
);
alter table public.story_stats enable row level security;
create policy "Story stats is viewable by everyone" on public.story_stats for select using (true);

-- Table: story_testimonials
create table if not exists public.story_testimonials (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  review text not null,
  rating integer default 5,
  sort_order integer default 0
);
alter table public.story_testimonials enable row level security;
create policy "Story testimonials is viewable by everyone" on public.story_testimonials for select using (true);

-- Table: story_certifications
create table if not exists public.story_certifications (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  logo_url text not null,
  sort_order integer default 0
);
alter table public.story_certifications enable row level security;
create policy "Story certifications is viewable by everyone" on public.story_certifications for select using (true);

-- Table: story_gallery
create table if not exists public.story_gallery (
  id uuid default uuid_generate_v4() primary key,
  image_url text not null,
  caption text,
  sort_order integer default 0
);
alter table public.story_gallery enable row level security;
create policy "Story gallery is viewable by everyone" on public.story_gallery for select using (true);

-- Table: story_faqs
create table if not exists public.story_faqs (
  id uuid default uuid_generate_v4() primary key,
  question text not null,
  answer text not null,
  sort_order integer default 0
);
alter table public.story_faqs enable row level security;
create policy "Story faqs is viewable by everyone" on public.story_faqs for select using (true);


-- --------------------------------------------------------------------------------
-- SEED DATA
-- --------------------------------------------------------------------------------

-- Clear existing if any (useful for re-runs)
truncate table public.story_content;
truncate table public.story_timeline;
truncate table public.story_values;
truncate table public.story_farmers;
truncate table public.story_process;
truncate table public.story_quality;
truncate table public.story_benefits;
truncate table public.story_stats;
truncate table public.story_testimonials;
truncate table public.story_certifications;
truncate table public.story_gallery;
truncate table public.story_faqs;

-- Seed: story_content
insert into public.story_content (
  hero_badge, hero_heading, hero_subheading, hero_cta_text,
  who_heading, who_description, who_quote, who_image,
  mission_text, vision_text, purpose_text,
  cta_heading, cta_btn1_text, cta_btn2_text
) values (
  'Our Journey', 
  'Growing Health, Preserving Tradition.', 
  'Every grain tells a story of nature, tradition, and the hardworking farmers of Araku Valley.', 
  'Explore Our Products',
  
  'Who We Are', 
  'Aruku Natural Millets is dedicated to bringing authentic, naturally grown millet products directly from the farmers of Araku Valley. Our goal is not just selling food. We are preserving traditional farming methods while promoting healthier lifestyles.', 
  '"Healthy food begins with healthy soil."',
  'https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&q=80',
  
  'To make healthy traditional foods accessible while empowering local farmers through sustainable agriculture.', 
  'To be the most trusted global brand for authentic and organic traditional Indian millets.', 
  'Reconnecting people with nature and tradition for a healthier tomorrow.',
  
  'Become a Part of Our Healthy Living Journey.', 
  'Shop Products', 
  'Contact Us'
);

-- Seed: story_timeline
insert into public.story_timeline (year, title, description, icon, sort_order) values
('2018', 'The Idea', 'Realizing the problems farmers face and why traditional millets are disappearing due to modern unhealthy food habits.', 'Lightbulb', 1),
('2019', 'Meeting Farmers', 'Traveling to the heart of Araku Valley to understand their struggles and traditional farming methods.', 'Users', 2),
('2020', 'Building Relationships', 'Creating a sustainable model that ensures fair pricing and respect for the land.', 'Handshake', 3),
('2021', 'Launching Products', 'Introducing our first batch of naturally cultivated millets to the local market.', 'Rocket', 4),
('2023', 'Serving Customers', 'Expanding our reach to deliver healthy, traditional foods to thousands of happy families.', 'Heart', 5);

-- Seed: story_values
insert into public.story_values (title, description, icon, sort_order) values
('Nature First', 'We prioritize organic, pesticide-free cultivation.', 'Leaf', 1),
('Quality', 'Uncompromising standards from farm to packaging.', 'ShieldCheck', 2),
('Transparency', 'You know exactly where your food comes from.', 'Search', 3),
('Farmer Empowerment', 'Ensuring fair pricing and community support.', 'Users', 4),
('Traditional Processing', 'Preserving nutrients with time-tested methods.', 'Sun', 5),
('Customer Health', 'Promoting well-being with natural, nutritious food.', 'Heart', 6),
('Sustainability', 'Eco-friendly practices that protect the earth.', 'Globe', 7),
('Innovation', 'Combining traditional wisdom with modern delivery.', 'Sparkles', 8);

-- Seed: story_farmers
insert into public.story_farmers (name, village, experience, specialization, image_url, sort_order) values
('Ramu Dora', 'Paderu Village', '25+ Years', 'Foxtail & Finger Millets', 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&q=80', 1),
('Sita Devi', 'Araku Township', '15+ Years', 'Traditional Harvesting', 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80', 2),
('Konda Babu', 'Chintapalli', '30+ Years', 'Natural Soil Enrichment', 'https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&q=80', 3);

-- Seed: story_process
insert into public.story_process (title, description, icon, sort_order) values
('Farm Preparation', 'Preparing the soil using natural compost and traditional wisdom.', 'Sprout', 1),
('Natural Cultivation', 'Growing crops without harmful chemicals or pesticides.', 'Droplets', 2),
('Harvesting', 'Hand-harvesting to preserve crop integrity.', 'Tractor', 3),
('Cleaning', 'Thorough natural cleaning to remove impurities.', 'Wind', 4),
('Traditional Processing', 'Stone grinding and cold pressing to retain nutrients.', 'Cog', 5),
('Quality Testing', 'Strict checks for purity and safety.', 'Microscope', 6),
('Packaging', 'Eco-friendly packaging to lock in freshness.', 'Package', 7),
('Delivered to Customer', 'Directly to your doorstep.', 'Truck', 8);

-- Seed: story_quality
insert into public.story_quality (title, sort_order) values
('No Preservatives', 1),
('No Artificial Colors', 2),
('Stone Ground Processing', 3),
('Cold Pressed Oils', 4),
('Natural Ingredients', 5),
('Fresh Packaging', 6),
('Strict Quality Checks', 7);

-- Seed: story_benefits
insert into public.story_benefits (title, description, icon, sort_order) values
('Rich in Fiber', 'Promotes healthy digestion and gut health.', 'Wheat', 1),
('High Protein', 'Essential building blocks for your body.', 'Dumbbell', 2),
('Low Glycemic Index', 'Releases energy slowly, keeping you active.', 'Activity', 3),
('Naturally Gluten Free', 'Safe and healthy for gluten-sensitive individuals.', 'Shield', 4),
('Good for Heart', 'Helps lower bad cholesterol levels.', 'HeartPulse', 5),
('Good for Diabetes', 'Regulates blood sugar levels naturally.', 'Syringe', 6),
('Weight Management', 'Keeps you full longer, reducing cravings.', 'Scale', 7),
('Immune Support', 'Packed with essential vitamins and minerals.', 'ShieldPlus', 8);

-- Seed: story_stats
insert into public.story_stats (value, label, sort_order) values
('50+', 'Products', 1),
('20+', 'Farmer Families', 2),
('1000+', 'Happy Customers', 3),
('100%', 'Natural Products', 4),
('5000+', 'Orders Delivered', 5);

-- Seed: story_testimonials
insert into public.story_testimonials (name, review, rating, sort_order) values
('Priya Sharma', 'The quality of millets is outstanding! It feels great to eat healthy and support traditional farmers.', 5, 1),
('Rahul Verma', 'Authentic taste. I have completely switched my family to Araku Millets.', 5, 2),
('Anita Reddy', 'Highly recommend! The story behind the brand makes the food taste even better.', 5, 3);

-- Seed: story_certifications
insert into public.story_certifications (name, logo_url, sort_order) values
('Organic Certified', 'https://upload.wikimedia.org/wikipedia/commons/4/4b/India_Organic_Logo.svg', 1),
('FSSAI Approved', 'https://upload.wikimedia.org/wikipedia/commons/1/15/FSSAI_logo.svg', 2),
('100% Natural', 'https://images.unsplash.com/photo-1611078713253-9a3d42bc1177?auto=format&fit=crop&q=80&w=200&h=200', 3);

-- Seed: story_gallery
insert into public.story_gallery (image_url, caption, sort_order) values
('https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&q=80', 'Morning at Araku Farms', 1),
('https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&q=80', 'Harvesting Millets', 2),
('https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80', 'Traditional Processing', 3),
('https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80', 'Happy Farmers', 4),
('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80', 'Fresh Packaging', 5),
('https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80', 'Green Valley', 6);

-- Seed: story_faqs
insert into public.story_faqs (question, answer, sort_order) values
('Where are your products sourced?', 'All our products are directly sourced from the organic farms of Araku Valley, working closely with local tribal farmers.', 1),
('Are products organic?', 'Yes, our farmers use traditional, natural cultivation methods without any synthetic pesticides or fertilizers.', 2),
('How are products processed?', 'We use traditional methods like stone grinding and cold pressing to ensure maximum nutrient retention.', 3),
('Do you use preservatives?', 'No, our products are 100% natural with absolutely zero artificial colors, flavors, or preservatives.', 4),
('How do you ensure freshness?', 'We process in small batches and use high-quality eco-friendly packaging that seals in freshness until it reaches your kitchen.', 5);
