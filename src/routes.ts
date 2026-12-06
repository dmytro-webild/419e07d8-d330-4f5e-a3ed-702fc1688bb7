export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/about', label: 'About Us', pageFile: 'AboutPage' },
  { path: '/work', label: 'Our Work', pageFile: 'WorkPage' },
  { path: '/contact', label: 'Contact Us', pageFile: 'ContactPage' },
  { path: '/blog', label: 'Blog', pageFile: 'BlogPage' },
];
