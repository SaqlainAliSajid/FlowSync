export const features = [
  {
    id: 1,
    icon: '⚡',
    iconBg: 'bg-violet-100 dark:bg-violet-900/30',
    iconColor: 'text-violet-600',
    title: 'Kanban Boards',
    description: 'Visualize your workflow with drag-and-drop boards. Move tasks through stages effortlessly and keep your team aligned on priorities.',
  },
  {
    id: 2,
    icon: '⏱',
    iconBg: 'bg-amber-100 dark:bg-amber-900/30',
    iconColor: 'text-amber-600',
    title: 'Time Tracking',
    description: 'Log hours with one click and generate detailed reports. Understand where your team spends time and optimize for impact.',
  },
  {
    id: 3,
    icon: '📁',
    iconBg: 'bg-blue-100 dark:bg-blue-900/30',
    iconColor: 'text-blue-600',
    title: 'File Sharing',
    description: 'Attach files, docs, and assets directly to tasks. Everything your team needs is organized in one place, always accessible.',
  },
  {
    id: 4,
    icon: '💬',
    iconBg: 'bg-green-100 dark:bg-green-900/30',
    iconColor: 'text-green-600',
    title: 'Team Chat',
    description: 'Communicate in context with threaded discussions tied to specific tasks and projects. No more context switching between apps.',
  },
  {
    id: 5,
    icon: '🎯',
    iconBg: 'bg-red-100 dark:bg-red-900/30',
    iconColor: 'text-red-500',
    title: 'Goal Tracking',
    description: 'Set OKRs and track progress in real time. Connect individual tasks to company-wide objectives for complete visibility.',
  },
  {
    id: 6,
    icon: '🔗',
    iconBg: 'bg-indigo-100 dark:bg-indigo-900/30',
    iconColor: 'text-indigo-600',
    title: 'Integrations (50+)',
    description: 'Connect Slack, GitHub, Figma, Notion, and 50+ more tools. FlowSync fits into your stack — not the other way around.',
  },
]
 
export const productOverview = [
  {
    id: 1,
    icon: '🤝',
    iconBg: 'bg-violet-600',
    title: 'Real-time Collaboration',
    description: 'Work alongside your team simultaneously. See live cursors, edits, and updates the moment they happen — no refresh needed. FlowSync turns async chaos into synchronized momentum.',
    link: '#features',
  },
  {
    id: 2,
    icon: '🤖',
    iconBg: 'bg-indigo-600',
    title: 'Smart Task Automation',
    description: 'Build powerful workflows with our no-code automation engine. Assign tasks, send reminders, and update statuses automatically based on rules your team defines.',
    link: '#features',
  },
  {
    id: 3,
    icon: '📊',
    iconBg: 'bg-amber-500',
    title: 'Advanced Analytics',
    description: 'Turn project data into decisions. Burndown charts, velocity tracking, and custom dashboards give you the visibility to ship on time, every time.',
    link: '#features',
  },
]
 
export const testimonials = [
  {
    id: 1,
    rating: 5,
    quote: "FlowSync completely transformed how our product team ships. We cut our sprint planning time by 60% and our engineers actually enjoy the standup process now. The kanban boards alone are worth it.",
    name: 'Maya Chen',
    role: 'Head of Product',
    company: 'Stacklane AI',
    initials: 'MC',
    avatarColor: 'bg-violet-600',
  },
  {
    id: 2,
    rating: 5,
    quote: "We evaluated seven tools before landing on FlowSync. Nothing else came close on integrations and UX. Our design and engineering teams finally work in the same system without fights over tooling.",
    name: 'James Okonkwo',
    role: 'CTO',
    company: 'Briidge Labs',
    initials: 'JO',
    avatarColor: 'bg-indigo-600',
  },
  {
    id: 3,
    rating: 5,
    quote: "I manage a remote team across four time zones. FlowSync's async features and notification system keep everyone in sync without drowning in Slack messages. It's become the operating system of our startup.",
    name: 'Priya Rao',
    role: 'Engineering Lead',
    company: 'Driftwave',
    initials: 'PR',
    avatarColor: 'bg-amber-500',
  },
]
 
export const pricingPlans = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: 0,
    annualPrice: 0,
    description: 'Perfect for solo founders and small experiments. Get started with the core tools you need.',
    features: [
      { text: 'Up to 3 projects', included: true },
      { text: '5 team members', included: true },
      { text: 'Kanban boards', included: true },
      { text: '1GB file storage', included: true },
      { text: 'Basic analytics', included: false },
      { text: 'Priority support', included: false },
    ],
    cta: 'Get Started Free',
    ctaVariant: 'secondary',
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: 19,
    annualPrice: 15,
    description: 'Built for growing teams that need more power, more projects, and more visibility.',
    features: [
      { text: 'Unlimited projects', included: true },
      { text: 'Up to 25 members', included: true },
      { text: 'Kanban + Timeline views', included: true },
      { text: '50GB file storage', included: true },
      { text: 'Advanced analytics', included: true },
      { text: 'Priority support', included: false },
    ],
    cta: 'Start Free Trial',
    ctaVariant: 'primary',
    popular: true,
  },
  {
    id: 'business',
    name: 'Business',
    monthlyPrice: 49,
    annualPrice: 39,
    description: 'Enterprise-grade features for scaling companies with complex workflows.',
    features: [
      { text: 'Unlimited projects', included: true },
      { text: 'Unlimited members', included: true },
      { text: 'All views + Custom fields', included: true },
      { text: '500GB file storage', included: true },
      { text: 'Advanced analytics + Reports', included: true },
      { text: 'Priority 24/7 support', included: true },
    ],
    cta: 'Contact Sales',
    ctaVariant: 'secondary',
    popular: false,
  },
]
 
export const faqs = [
  {
    id: 1,
    question: 'Is there a free trial for the paid plans?',
    answer: 'Yes! Every paid plan comes with a 14-day free trial, no credit card required. You get full access to all features in your chosen plan so you can evaluate FlowSync with your real team and real projects.',
  },
  {
    id: 2,
    question: 'Do I need a credit card to sign up?',
    answer: 'Not at all. You can sign up and use the Starter plan forever without entering any payment information. A card is only required when you decide to upgrade to a paid plan, and you can cancel before your trial ends without any charge.',
  },
  {
    id: 3,
    question: 'Is there a limit on team size?',
    answer: 'The Starter plan supports up to 5 members, Pro supports up to 25, and Business supports unlimited members. If you have a large team on the Pro plan, our sales team can work out a custom arrangement to fit your needs.',
  },
  {
    id: 4,
    question: 'How does FlowSync handle data security?',
    answer: 'Security is our top priority. All data is encrypted in transit (TLS 1.3) and at rest (AES-256). We are SOC 2 Type II certified and GDPR compliant. Your data is backed up daily across multiple regions, and we offer two-factor authentication on all plans.',
  },
  {
    id: 5,
    question: 'Can I cancel my subscription at any time?',
    answer: 'Absolutely. You can cancel your subscription at any time from your account settings — no questions asked, no cancellation fees. Your account will remain active until the end of your current billing period, and you can export all your data at any time.',
  },
  {
    id: 6,
    question: 'What integrations does FlowSync support?',
    answer: 'FlowSync integrates with over 50 tools including Slack, GitHub, GitLab, Figma, Notion, Google Workspace, Microsoft Teams, Jira, Zapier, and many more. Our REST API and webhooks let you build custom integrations for anything not on our list.',
  },
]
 
export const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]
 
export const footerLinks = {
  product: [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Changelog', href: '#' },
    { label: 'Roadmap', href: '#' },
    { label: 'API Docs', href: '#' },
  ],
  company: [
    { label: 'About', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press Kit', href: '#' },
    { label: 'Contact', href: '#contact' },
  ],
}
 
export const dashboardActivity = [
  { id: 1, initials: 'AL', color: 'bg-violet-600', action: 'completed', task: 'Design review', project: 'Brand Refresh', time: '2 min ago' },
  { id: 2, initials: 'SR', color: 'bg-indigo-600', action: 'created', task: 'Q3 Report draft', project: 'Growth Analytics', time: '18 min ago' },
  { id: 3, initials: 'MK', color: 'bg-amber-500', action: 'commented on', task: 'API rate limiting', project: 'Backend v2', time: '1 hr ago' },
  { id: 4, initials: 'JL', color: 'bg-green-500', action: 'moved', task: 'Homepage redesign', project: 'Website 2.0', time: '3 hr ago' },
  { id: 5, initials: 'PR', color: 'bg-rose-500', action: 'assigned', task: 'Mobile onboarding', project: 'iOS App', time: '5 hr ago' },
]
 
export const kpiCards = [
  {
    id: 1,
    label: 'Total Projects',
    value: '24',
    trend: '+3 this month',
    trendUp: true,
    icon: '📁',
    iconBg: 'bg-violet-100 dark:bg-violet-900/30',
    iconColor: 'text-violet-600',
  },
  {
    id: 2,
    label: 'Active Tasks',
    value: '142',
    trend: '-5 today',
    trendUp: false,
    icon: '✓',
    iconBg: 'bg-indigo-100 dark:bg-indigo-900/30',
    iconColor: 'text-indigo-600',
  },
  {
    id: 3,
    label: 'Team Members',
    value: '18',
    trend: 'No change',
    trendUp: null,
    icon: '👥',
    iconBg: 'bg-amber-100 dark:bg-amber-900/30',
    iconColor: 'text-amber-600',
  },
  {
    id: 4,
    label: 'Done This Week',
    value: '37',
    trend: '+12% vs last week',
    trendUp: true,
    icon: '🎯',
    iconBg: 'bg-green-100 dark:bg-green-900/30',
    iconColor: 'text-green-600',
  },
]
 
export const taskCompletionData = [
  { day: 'Mon', completed: 8 },
  { day: 'Tue', completed: 14 },
  { day: 'Wed', completed: 11 },
  { day: 'Thu', completed: 19 },
  { day: 'Fri', completed: 16 },
  { day: 'Sat', completed: 7 },
  { day: 'Sun', completed: 4 },
]
 
export const taskStatusData = [
  { name: 'Done', value: 45, color: '#10B981' },
  { name: 'In Progress', value: 30, color: '#6C63FF' },
  { name: 'To Do', value: 18, color: '#94A3B8' },
  { name: 'Blocked', value: 7, color: '#EF4444' },
]
 