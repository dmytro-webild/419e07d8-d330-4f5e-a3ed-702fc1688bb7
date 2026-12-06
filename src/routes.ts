export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/services', label: 'Services Hub', pageFile: 'ServicesPage' },
  { path: '/services/performance-ads', label: 'Performance Ads', pageFile: 'PerformanceAdsPage' },
  { path: '/services/seo', label: 'SEO & Search', pageFile: 'SeoPage' },
  { path: '/services/web-design', label: 'Web Design', pageFile: 'WebDesignPage' },
  { path: '/services/social-media', label: 'Social Media', pageFile: 'SocialMediaPage' },
  { path: '/about', label: 'About Us', pageFile: 'AboutPage' },
  { path: '/work', label: 'Our Work', pageFile: 'WorkPage' },
  { path: '/contact', label: 'Contact Us', pageFile: 'ContactPage' },
  { path: '/blog', label: 'Blog', pageFile: 'BlogPage' },
];
