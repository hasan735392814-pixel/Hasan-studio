import { Clock, Globe, Landmark, Lock, Receipt, ScanFace, Trophy, Video, Wallet } from 'lucide-react';
import type { Product } from '@/types/content';

export const products: Product[] = [
  {
    slug: 'rizq-ai-payments',
    name: 'RIZQ AI PAYMENTS',
    category: 'fintech',
    status: 'available',
    featured: true,
    icon: Wallet,
    accent: 'teal',
    tagline: {
      en: 'AI-powered invoicing and payments with intelligent automation.',
      ar: 'AI-powered invoicing and payments with intelligent automation.',
    },
    description: {
      en: 'An AI-powered fintech platform that simplifies payment management, invoicing, customer workflows and financial operations through intelligent automation and analytics.',
      ar: 'An AI-powered fintech platform that simplifies payment management, invoicing, customer workflows and financial operations through intelligent automation and analytics.',
    },
    overview: {
      en: 'RIZQ AI PAYMENTS is an AI-powered financial technology platform built around intelligent invoicing. Create an invoice, let AI draft the wording, confirm the draft to lock the amounts, share a payment link, and the customer pays online — the server verifies every capture before an invoice is ever marked paid. It combines payment management, customer workflows and financial analytics in one platform.',
      ar: 'RIZQ AI PAYMENTS is an AI-powered financial technology platform built around intelligent invoicing. Create an invoice, let AI draft the wording, confirm the draft to lock the amounts, share a payment link, and the customer pays online — the server verifies every capture before an invoice is ever marked paid. It combines payment management, customer workflows and financial analytics in one platform.',
    },
    problem: {
      en: 'Invoicing and payment collection are manual, error-prone processes: wording takes time, payment status is uncertain, and confirming what was actually paid requires constant follow-up.',
      ar: 'Invoicing and payment collection are manual, error-prone processes: wording takes time, payment status is uncertain, and confirming what was actually paid requires constant follow-up.',
    },
    features: [
      { en: 'AI-assisted invoice drafting', ar: 'AI-assisted invoice drafting' },
      { en: 'Secure online payment links', ar: 'Secure online payment links' },
      { en: 'Server-verified payment capture', ar: 'Server-verified payment capture' },
      { en: 'Invoice lifecycle management', ar: 'Invoice lifecycle management' },
      { en: 'Financial operations automation', ar: 'Financial operations automation' },
      { en: 'AI business assistant', ar: 'AI business assistant' },
    ],
    technologies: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'Edge Functions', 'PayPal', 'Gemini AI'],
    links: {
      liveDemo: 'https://rizq-ai-payments-cmp4.bolt.host/',
      github: 'https://github.com/hasan735392814-pixel/rizq-ai-payments',
      licensingInquiry: true,
    },
    media: { screenshots: [] },
  },
  {
    slug: 'hackmind-ai',
    name: 'HACKMIND AI',
    category: 'artificial-intelligence',
    status: 'available',
    featured: true,
    icon: Trophy,
    accent: 'violet',
    tagline: {
      en: 'AI-powered hackathon management and transparent judging.',
      ar: 'AI-powered hackathon management and transparent judging.',
    },
    description: {
      en: 'An AI-powered hackathon management and judging platform streamlining competition organization, registration, team collaboration, submissions and transparent AI-assisted evaluation.',
      ar: 'An AI-powered hackathon management and judging platform streamlining competition organization, registration, team collaboration, submissions and transparent AI-assisted evaluation.',
    },
    overview: {
      en: 'HACKMIND AI is a bilingual platform that manages hackathons end to end: organizing participants and teams, supporting builders with AI-assisted guidance, collecting project submissions, and evaluating projects through transparent, evidence-based judging with a weighted rubric. It streamlines every stage of a competition for organizers, participants and judges alike.',
      ar: 'HACKMIND AI is a bilingual platform that manages hackathons end to end: organizing participants and teams, supporting builders with AI-assisted guidance, collecting project submissions, and evaluating projects through transparent, evidence-based judging with a weighted rubric. It streamlines every stage of a competition for organizers, participants and judges alike.',
    },
    problem: {
      en: 'Running a hackathon means juggling registration, team formation, submissions and judging across scattered tools, and scoring often lacks transparency for participants.',
      ar: 'Running a hackathon means juggling registration, team formation, submissions and judging across scattered tools, and scoring often lacks transparency for participants.',
    },
    features: [
      { en: 'Hackathon and event organization', ar: 'Hackathon and event organization' },
      { en: 'Participant registration and teams', ar: 'Participant registration and teams' },
      { en: 'AI-assisted builder guidance', ar: 'AI-assisted builder guidance' },
      { en: 'Project submission workflows', ar: 'Project submission workflows' },
      { en: 'Transparent weighted judging rubric', ar: 'Transparent weighted judging rubric' },
      { en: 'Bilingual English / Arabic experience', ar: 'Bilingual English / Arabic experience' },
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Firebase', 'Firestore', 'Hybrid AI', 'Tailwind CSS'],
    links: {
      liveDemo: 'https://hackmind-ai.ai.studio',
      github: 'https://github.com/hasan735392814-pixel/hackmind-ai-final',
      demoVideo: 'https://youtu.be/f8T0EbYzlXM',
      licensingInquiry: true,
    },
    media: { screenshots: [] },
  },
  {
    slug: 'solvora-ai',
    name: 'SOLVORA AI',
    category: 'artificial-intelligence',
    status: 'available',
    featured: true,
    icon: Landmark,
    accent: 'cyan',
    tagline: {
      en: 'AI-powered civic engagement and community issue resolution.',
      ar: 'مشاركة مجتمعية ذكية وحل القضايا المدنية بالذكاء الاصطناعي.',
    },
    description: {
      en: 'An AI-powered platform focused on civic issues and community engagement, helping citizens report and track local concerns.',
      ar: 'منصة مدعومة بالذكاء الاصطناعي تركز على القضايا المدنية ومشاركة المجتمع، وتساعد المواطنين على الإبلاغ عن القضايا المحلية وتتبعها.',
    },
    overview: {
      en: 'SOLVORA AI is a civic technology platform that uses artificial intelligence to streamline how communities report, discuss and resolve local issues. It bridges the gap between citizens and civic authorities with an accessible, transparent interface.',
      ar: 'SOLVORA AI منصة لتقنية مدنية تستخدم الذكاء الاصطناعي لتبسيط كيفية إبلاغ المجتمعات بالقضايا المحلية ومناقشتها وحلها. تربط بين المواطنين والجهات المدنية بواجهة سهلة وشفافة.',
    },
    problem: {
      en: 'Reporting and tracking civic issues is often slow, opaque and fragmented across multiple channels, leaving communities disconnected from resolution progress.',
      ar: 'الإبلاغ عن القضايا المدنية وتتبعها غالباً ما يكون بطيئاً وغير شفاف وموزعاً عبر عدة قنوات، مما يفصل المجتمعات عن مراحل الحل.',
    },
    features: [
      { en: 'AI-powered civic issues platform', ar: 'منصة قضايا مدنية مدعومة بالذكاء الاصطناعي' },
      { en: 'Community engagement focus', ar: 'التركيز على مشاركة المجتمع' },
    ],
    technologies: [],
    links: {
      liveDemo: 'https://solvora-ai-civic-iss-y3g3.bolt.host',
      licensingInquiry: true,
    },
    media: { screenshots: [] },
  },
  {
    slug: 'culturepulse-ai',
    name: 'CULTUREPULSE AI',
    category: 'artificial-intelligence',
    status: 'available',
    featured: true,
    icon: Globe,
    accent: 'emerald',
    tagline: {
      en: 'Intelligent cultural discovery and personalized recommendations.',
      ar: 'اكتشاف ثقافي ذكي وتوصيات مخصصة.',
    },
    description: {
      en: 'An intelligent cultural discovery and recommendation platform powered by AI.',
      ar: 'منصة اكتشاف ثقافي ذكية وتوصيات مخصصة مدعومة بالذكاء الاصطناعي.',
    },
    overview: {
      en: 'CULTUREPULSE AI is an intelligent cultural discovery platform that uses AI to provide personalized cultural recommendations, helping users explore events, traditions and experiences tailored to their interests.',
      ar: 'CULTUREPULSE AI منصة اكتشاف ثقافي ذكية تستخدم الذكاء الاصطناعي لتقديم توصيات ثقافية مخصصة، وتساعد المستخدمين على استكشاف الفعاليات والتقاليد والتجارب المناسبة لاهتماماتهم.',
    },
    problem: {
      en: 'Cultural content is scattered and hard to personalize, making it difficult for people to discover experiences that genuinely match their interests.',
      ar: 'المحتوى الثقافي متناثر ويصعب تخصيصه، مما يجعل من الصعب على الناس اكتشاف تجارب تطابق اهتماماتهم حقاً.',
    },
    features: [
      { en: 'AI-powered cultural recommendations', ar: 'توصيات ثقافية مدعومة بالذكاء الاصطناعي' },
      { en: 'Cultural discovery platform', ar: 'منصة اكتشاف ثقافي' },
    ],
    technologies: [],
    links: {
      liveDemo: 'https://culturepulse-ai-agen-3522.bolt.host',
      github: 'https://github.com/hasan735392814-pixel/culturepulse-ai',
      licensingInquiry: true,
    },
    media: { screenshots: [] },
  },
  {
    slug: 'rizq-ai',
    name: 'RIZQ AI',
    category: 'business-saas',
    status: 'available',
    featured: true,
    icon: Receipt,
    accent: 'teal',
    tagline: {
      en: 'Smart business management for sales, inventory and financial operations.',
      ar: 'إدارة أعمال ذكية للمبيعات والمخزون والعمليات المالية.',
    },
    description: {
      en: 'A smart business management platform for sales, inventory, invoices, expenses, and business operations.',
      ar: 'منصة ذكية لإدارة الأعمال تشمل المبيعات والمخزون والفواتير والمصروفات وعمليات الأعمال.',
    },
    overview: {
      en: 'RIZQ AI is a comprehensive business management platform that brings sales tracking, inventory management, invoicing, expense monitoring and financial reporting into a single, intuitive dashboard designed for small and growing businesses.',
      ar: 'RIZQ AI منصة شاملة لإدارة الأعمال تجمع تتبع المبيعات وإدارة المخزون والفواتير ومراقبة المصروفات والتقارير المالية في لوحة واحدة سهلة الاستخدام مصممة للأعمال الصغيرة والنامية.',
    },
    problem: {
      en: 'Small businesses juggle separate tools for sales, inventory and finance, leading to fragmented data and lost visibility into overall performance.',
      ar: 'تدير الأعمال الصغيرة أدوات منفصلة للمبيعات والمخزون والمالية، مما يؤدي إلى بيانات متناثرة وفقدان الرؤية الشاملة للأداء.',
    },
    features: [
      { en: 'Sales management', ar: 'إدارة المبيعات' },
      { en: 'Inventory management', ar: 'إدارة المخزون' },
      { en: 'Invoice management', ar: 'إدارة الفواتير' },
      { en: 'Expense tracking', ar: 'تتبع المصروفات' },
      { en: 'Financial reporting', ar: 'التقارير المالية' },
      { en: 'Business operations', ar: 'عمليات الأعمال' },
    ],
    technologies: [],
    links: {
      liveDemo: 'https://rizq-ai-business-man-i9hd.bolt.host',
      licensingInquiry: true,
    },
    media: { screenshots: [] },
  },
  {
    slug: 'skintrace-ai',
    name: 'SKINTRACE AI',
    category: 'health-beauty',
    status: 'in-development',
    featured: true,
    icon: ScanFace,
    accent: 'cyan',
    tagline: {
      en: 'AI-powered skin analysis and skincare intelligence.',
      ar: 'تحليل البشرة بالذكاء الاصطناعي وذكاء العناية بالبشرة.',
    },
    description: {
      en: 'AI-powered skin analysis and skincare intelligence platform.',
      ar: 'منصة تحليل البشرة وذكاء العناية بالبشرة المدعومة بالذكاء الاصطناعي.',
    },
    overview: {
      en: 'SKINTRACE AI focuses on skin analysis and skincare intelligence powered by artificial intelligence. A demo is available for evaluation.',
      ar: 'يركز SKINTRACE AI على تحليل البشرة وذكاء العناية بالبشرة بالاعتماد على الذكاء الاصطناعي. يتوفر عرض تجريبي للتقييم.',
    },
    problem: {
      en: 'Understanding individual skin needs requires professional consultation, which is often expensive and not easily accessible.',
      ar: 'فهم احتياجات البشرة الفردية يتطلب استشارة متخصصة غالباً ما تكون مكلفة وغير متاحة بسهولة.',
    },
    features: [
      { en: 'AI skin analysis', ar: 'تحليل البشرة بالذكاء الاصطناعي' },
      { en: 'Skincare intelligence', ar: 'ذكاء العناية بالبشرة' },
    ],
    technologies: [],
    links: {
      liveDemo: 'https://ais-dev-fmi2av4exukkt4vt77jgsh-291877706997.europe-west1.run.app',
      licensingInquiry: true,
    },
    media: { screenshots: [] },
  },
  {
    slug: 'aylul',
    name: 'AYLUL',
    category: 'social',
    status: 'in-development',
    featured: false,
    icon: Lock,
    accent: 'teal',
    tagline: {
      en: 'A privacy-focused social communication application.',
      ar: 'تطبيق تواصل اجتماعي يركز على الخصوصية.',
    },
    description: {
      en: 'A privacy-focused social communication application.',
      ar: 'تطبيق تواصل اجتماعي يركز على الخصوصية.',
    },
    overview: {
      en: 'AYLUL is a social communication application designed with privacy at its core. The project is in development and a public demo is not yet available.',
      ar: 'AYLUL تطبيق للتواصل الاجتماعي مصمم وفي صلبه الخصوصية. المشروع قيد التطوير والعرض العام غير متاح بعد.',
    },
    problem: {
      en: 'Mainstream social platforms trade user privacy for engagement, leaving people without a genuinely private alternative for everyday communication.',
      ar: 'منصات التواصل الاجتماعية السائدة تستبدل خصوصية المستخدم بالتفاعل، مما يترك الناس بدون بديل خاص فعلاً للتواصل اليومي.',
    },
    features: [
      { en: 'Privacy-focused communication', ar: 'تواصل يركز على الخصوصية' },
    ],
    technologies: [],
    links: { licensingInquiry: true },
    media: { screenshots: [] },
  },
  {
    slug: 'basmati',
    name: 'BASMATI',
    category: 'productivity',
    status: 'available',
    featured: false,
    icon: Clock,
    accent: 'cyan',
    tagline: {
      en: 'Employee attendance and workforce management.',
      ar: 'إدارة حضور الموظفين وقوى العمل.',
    },
    description: {
      en: 'Employee attendance and workforce management application.',
      ar: 'تطبيق إدارة حضور الموظفين وقوى العمل.',
    },
    overview: {
      en: 'BASMATI helps organizations manage employee attendance and their workforce with simple tracking and reporting tools. A demo is available for evaluation.',
      ar: 'يساعد BASMATI المؤسسات على إدارة حضور موظفيها وقوى عملها بأدوات تتبع وتقارير بسيطة. يتوفر عرض تجريبي للتقييم.',
    },
    problem: {
      en: 'Tracking employee attendance and workforce schedules with manual methods is error-prone and time-consuming for growing organizations.',
      ar: 'تتبع حضور الموظفين وجداول قوى العمل بطرق يدوية معرض للأخطاء ويستغرق وقتاً طويلاً للمؤسسات النامية.',
    },
    features: [
      { en: 'Employee attendance tracking', ar: 'تتبع حضور الموظفين' },
      { en: 'Workforce management', ar: 'إدارة قوى العمل' },
    ],
    technologies: [],
    links: {
      liveDemo: 'https://ais-dev-fa75l5m3p5lennmat6qtub-291877706997.europe-west1.run.app/demo/',
      licensingInquiry: true,
    },
    media: { screenshots: [] },
  },
  {
    slug: 'demoforge-ai',
    name: 'DemoForge AI',
    category: 'ai-automation',
    status: 'available',
    featured: false,
    icon: Video,
    accent: 'emerald',
    tagline: {
      en: 'Automated browser demos with voiceovers and subtitles.',
      ar: 'عروض توضيحية آلية داخل المتصفح مع تعليق صوتي وترجمة نصية.',
    },
    description: {
      en: 'An AI-powered platform that automatically explores web applications, executes real browser workflows, and creates professional demonstration videos with voiceovers and subtitles.',
      ar: 'منصة ذكية تستخدم الذكاء الاصطناعي لاستكشاف تطبيقات الويب وتنفيذ المهام داخل المتصفح الحقيقي وتسجيل عروض توضيحية احترافية بالفيديو مع التعليق الصوتي والترجمة النصية.',
    },
    overview: {
      en: 'DemoForge AI explores web applications on its own, runs real browser workflows, and turns them into professional demonstration videos with voiceovers and subtitles.',
      ar: 'يستكشف DemoForge AI تطبيقات الويب تلقائياً، وينفذ مهام حقيقية داخل المتصفح، ويحوّلها إلى عروض توضيحية احترافية بالفيديو مع تعليق صوتي وترجمة نصية.',
    },
    problem: {
      en: 'Recording and narrating product demos by hand takes time and editing skill, and it has to be repeated every time the product changes.',
      ar: 'تسجيل عروض المنتجات وتعليقها يدوياً يستغرق وقتاً ويتطلب مهارات مونتاج، ويجب تكراره في كل مرة يتغير فيها المنتج.',
    },
    features: [
      { en: 'AI-driven web application exploration', ar: 'استكشاف تطبيقات الويب بالذكاء الاصطناعي' },
      { en: 'Real browser workflow execution', ar: 'تنفيذ مهام حقيقية داخل المتصفح' },
      { en: 'Demo videos with voiceovers', ar: 'عروض فيديو توضيحية مع تعليق صوتي' },
      { en: 'Subtitles for every video', ar: 'ترجمة نصية للفيديو' },
    ],
    technologies: [],
    links: {
      liveDemo: 'https://ais-pre-ztjyqzjscxzxippsxhtwk4-962148237610.europe-west2.run.app/',
      licensingInquiry: true,
    },
    media: { screenshots: [] },
  },
];

export function findProductBySlug(slug: string | undefined): Product | undefined {
  return products.find((product) => product.slug === slug);
}
