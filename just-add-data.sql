-- Just Add Sample Data - Skip schema creation
-- Use this if tables already exist and you just want sample data

-- Add or update settings
INSERT INTO settings (
  id,
  hero_headline,
  about_me_text,
  linkedin_url,
  instagram_url,
  behance_url,
  email,
  color_primary,
  color_background,
  color_accent
) VALUES (
  'site',
  'Crafting Digital Experiences That Matter',
  'I''m a passionate UI/UX designer with 8+ years of experience creating user-centered digital products. My work spans fintech, healthcare, e-commerce, and education, always focusing on the intersection of beautiful design and meaningful user experiences.

I believe great design is invisible – it empowers users to achieve their goals effortlessly while delighting them along the way. My approach combines thorough research, iterative design, and close collaboration with development teams to bring ideas to life.

Currently accepting select projects. Let''s create something amazing together.',
  'https://linkedin.com/in/yourprofile',
  'https://instagram.com/yourdesigns',
  'https://behance.net/yourportfolio',
  'hello@yourportfolio.com',
  '#0F172A',
  '#FFFFFF',
  '#3B82F6'
) ON CONFLICT (id) DO UPDATE SET
  hero_headline = EXCLUDED.hero_headline,
  about_me_text = EXCLUDED.about_me_text,
  updated_at = now();

-- Add sample projects (skip if they exist)
INSERT INTO projects (slug, title, role, summary, description, cover_image_url, additional_image_urls, tags, year, featured) VALUES 
(
  'modern-banking-app',
  'Modern Banking App Redesign',
  'UX/UI Designer',
  'Complete redesign of a digital banking application focusing on accessibility and user experience.',
  'Led the redesign of a major banking application serving over 2 million users. The project involved extensive user research, creating a new design system, and implementing accessibility standards (WCAG 2.1 AA). 

Key achievements:
- Increased user satisfaction scores by 45%
- Reduced customer support tickets by 30%
- Improved task completion rate from 65% to 89%
- Created comprehensive design system with 200+ components

The redesign focused on simplifying complex financial tasks, improving navigation, and creating a more personalized experience for users across different age groups and technical abilities.',
  'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=1200&h=800&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1560472355-536de3962603?w=1200&h=800&fit=crop'
  ],
  ARRAY['UX Design', 'UI Design', 'Mobile App', 'Design System', 'Banking', 'Fintech'],
  2024,
  true
),
(
  'eco-marketplace',
  'EcoMarket - Sustainable Shopping Platform',
  'Product Designer',
  'Designed an e-commerce platform connecting conscious consumers with sustainable brands.',
  'EcoMarket is a revolutionary e-commerce platform that makes sustainable shopping accessible and enjoyable. As the lead product designer, I was responsible for the entire user experience from concept to launch.

The platform features:
- Advanced filtering system for sustainability certifications
- Carbon footprint calculator for each purchase
- Community features for sharing eco-friendly tips
- Gamification elements to encourage sustainable choices
- Mobile-first responsive design

Research phase included interviews with 50+ eco-conscious consumers and partnerships with 20 sustainable brands. The design process involved multiple iterations based on user testing and feedback.

Results after 6 months:
- 100,000+ active users
- 4.8/5 app store rating
- 85% user retention rate
- Featured in "Best New Apps" by Apple',
  'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200&h=800&fit=crop'
  ],
  ARRAY['Product Design', 'E-commerce', 'Sustainability', 'Mobile Design', 'UX Research'],
  2024,
  true
),
(
  'health-wellness-app',
  'MindfulLife - Mental Health Companion',
  'UI/UX Designer',
  'Created a mental health app that makes therapy techniques accessible to everyone.',
  'MindfulLife is a comprehensive mental health application designed to make professional therapy techniques accessible to users worldwide. The app combines evidence-based practices with beautiful, calming design.

Key features designed:
- Daily mood tracking with insightful analytics
- Guided meditation library with custom animations
- Crisis support with immediate access to resources
- Progress tracking and achievement system
- Integration with health apps and wearables

Design challenges:
- Creating a safe, non-judgmental interface
- Balancing clinical accuracy with approachability
- Designing for users in various emotional states
- Ensuring privacy and data security

The design process included collaboration with licensed therapists, extensive user testing with diverse groups, and iterative improvements based on user feedback. Special attention was paid to accessibility features and crisis intervention flows.',
  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=800&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200&h=800&fit=crop'
  ],
  ARRAY['Healthcare', 'Mobile App', 'UI Design', 'Mental Health', 'Wellness'],
  2023,
  true
),
(
  'smart-home-dashboard',
  'HomeSphere - Smart Home Control Center',
  'Interaction Designer',
  'Designed an intuitive dashboard for managing all smart home devices from one place.',
  'HomeSphere represents a breakthrough in smart home management, offering users a unified interface to control all their connected devices. The project challenged traditional approaches to IoT interfaces by prioritizing simplicity and visual clarity.

Design highlights:
- Real-time 3D home visualization
- Gesture-based controls for common actions
- Predictive automation suggestions using AI
- Multi-user support with customized dashboards
- Energy consumption tracking and optimization

The design process involved:
- Ethnographic research in 20 smart homes
- Prototyping with various interaction models
- Testing with users aged 25-70
- Iterating based on real-world usage data

Technical considerations included designing for various screen sizes (mobile, tablet, TV, wall-mounted displays) and ensuring responsiveness for real-time data updates. The interface needed to handle 50+ different device types while maintaining consistency.',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1565608087341-404b25492fee?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1558002038-1055907df827?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1585128903994-9788298932a8?w=1200&h=800&fit=crop'
  ],
  ARRAY['IoT', 'Dashboard Design', 'Smart Home', 'Interaction Design', 'Data Visualization'],
  2023,
  false
),
(
  'education-platform',
  'LearnFlow - Adaptive Learning Platform',
  'Lead Designer',
  'Revolutionized online education with an AI-powered personalized learning experience.',
  'LearnFlow is an innovative education platform that adapts to each student''s learning style and pace. As lead designer, I created an engaging interface that makes complex educational content accessible and enjoyable.

Project scope:
- Complete design system for web and mobile
- Gamification elements to increase engagement
- Real-time collaboration tools for group projects
- AI-powered content recommendations
- Progress tracking and parent dashboard
- Accessibility features for diverse learners

Research and validation:
- Conducted studies with 200+ students and 50+ educators
- A/B tested various learning interfaces
- Collaborated with education psychologists
- Iterated based on classroom pilot programs

The platform now serves over 500,000 students globally and has been recognized for its innovative approach to personalized education. The design successfully balances educational rigor with engaging, age-appropriate interfaces.',
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=800&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&h=800&fit=crop'
  ],
  ARRAY['EdTech', 'Web Design', 'Mobile Design', 'AI/ML', 'Education'],
  2023,
  false
) ON CONFLICT (slug) DO NOTHING;

-- Show what was added
SELECT 'Data insertion complete!' as status;
SELECT COUNT(*) as total_projects FROM projects;
SELECT COUNT(*) as total_messages FROM messages;
SELECT hero_headline as site_headline FROM settings WHERE id = 'site';