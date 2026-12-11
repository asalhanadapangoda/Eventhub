export const STARTUP_INDUSTRIES = [
  { id: 'information-technology', label: 'Information Technology & Computer Science' },
  { id: 'engineering', label: 'Engineering and Technology' },
  { id: 'healthcare', label: 'Medical & Healthcare Science' },
  { id: 'traditional-medicine', label: 'Ayurveda & Traditional Medicine' },
  { id: 'agriculture', label: 'Agriculture & Agritech' },
  { id: 'biotechnology', label: 'Biotechnology & Life Sciences' },
  { id: 'environment', label: 'Environmental Science & Sustainability' },
  { id: 'food-science', label: 'Food Science & Technology' },
  { id: 'business', label: 'Business, Management & Economics' },
  { id: 'social-sciences', label: 'Social Sciences & Humanities' },
  { id: 'natural-sciences', label: 'Natural & Physical Sciences' },
  { id: 'construction', label: 'Construction & Built Environment' },
  { id: 'transport', label: 'Transport & Automotive Technology' },
  { id: 'other', label: 'Other' },
] as const;

export type StartupIndustry = (typeof STARTUP_INDUSTRIES)[number]['id'];
