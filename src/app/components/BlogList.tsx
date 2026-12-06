import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

import { IDEAS_LABEL } from '../../seo/config';
import type { BlogPostMeta } from '../../data/blogPosts';
import { IdeasTag } from './IdeasTag';

interface BlogListProps {
  posts: BlogPostMeta[];
  onPostClick: (post: BlogPostMeta) => void;
}

export function BlogList({ posts, onPostClick }: BlogListProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="portfolio-page-start min-h-screen pb-24 px-8 md:px-16"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-16 pb-8 border-b border-border"
        >
          <h1 className="portfolio-section-heading mb-4">
            {IDEAS_LABEL}
          </h1>
          <p className="portfolio-display-heading max-w-3xl md:text-5xl">
            Thinking out loud about design, systems, and the space between the two.
          </p>
        </motion.div>

        {/* Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.button
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              onClick={() => onPostClick(post)}
              className="text-left group border border-border p-8 hover:border-brand-accent-readable transition-all duration-300 flex flex-col gap-4"
              style={{ borderRadius: '2px' }}
            >
              {/* Title */}
              <h2 className="portfolio-section-heading">
                {post.title}
              </h2>

              {/* Subtitle */}
              <p
                className="portfolio-body-copy text-muted-foreground"
              >
                {post.subtitle}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <IdeasTag key={tag} label={tag} />
                ))}
              </div>

              {/* Meta + Arrow */}
              <div className="mt-auto flex items-center justify-between pt-2 border-t border-border/40">
                <span
                  className="text-muted-foreground text-xs tracking-wider uppercase"
                  style={{ fontFamily: 'var(--font-lato)', fontWeight: 700 }}
                >
                  {post.date} · {post.readTime}
                </span>
                <ArrowRight
                  size={16}
                  className="text-muted-foreground group-hover:text-brand-accent-readable group-hover:translate-x-1 transition-all duration-300"
                />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
