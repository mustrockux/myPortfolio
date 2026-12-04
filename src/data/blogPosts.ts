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
    id: 'designers-should-look-at-ai-evals',
    title: 'I Built My Own AI Evals Course. Designers Should Look Here.',
    subtitle: 'Why AI evaluation is an exciting place for designers to bring their expertise.',
    date: 'December 2026',
    readTime: '5 min read',
    tags: ['AI Evals', 'Product Design', 'AI'],
  },
  {
    id: 'designers-stop-thinking-in-screens',
    title: 'Designers Have to Think Beyond Screens',
    subtitle: 'And other things I had to learn the hard way.',
    date: 'July 2026',
    readTime: '14 min read',
    tags: ['Systems Thinking', 'Product Design', 'AI'],
  },
];
