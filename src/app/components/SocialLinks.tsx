import { motion } from 'motion/react';
import { Mail } from 'lucide-react';
import { LINKEDIN_URL } from '../../seo/config';

const iconClass = "flex h-8 w-8 items-center sm:h-9 sm:w-9 justify-center rounded-full border-2 border-foreground transition-colors hover:border-brand-accent-readable hover:text-brand-accent-readable focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent-readable";

export function SocialLinks({ onEmail }: { onEmail: () => void }) {
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <button type="button" onClick={onEmail} className={iconClass} aria-label="Email">
        <Mail size={16} aria-hidden="true" />
      </button>
      <motion.a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={iconClass} aria-label="LinkedIn">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      </motion.a>
    </div>
  );
}
