export interface BlogPostMeta {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  tags: string[];
}

export const blogPosts: BlogPostMeta[] = [
  {
    id: 'designers-stop-thinking-in-screens',
    title: 'Designers Should Stop Thinking in Screens',
    subtitle: 'And other things I had to learn the hard way.',
    date: 'July 2026',
    readTime: '14 min read',
    tags: ['Systems Thinking', 'Product Design', 'AI'],
  },
];
