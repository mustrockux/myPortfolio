import { usePortfolioReducedMotion } from '../hooks/usePortfolioReducedMotion';
import { PortfolioActionButton } from './PortfolioActions';
import { motion } from "motion/react";
import { X, Send, Loader2, CheckCircle } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { CONTACT_LABEL } from "../../seo/config";

interface ContactFormProps {
  isOpen: boolean;
  onClose: () => void;
}

type FormStatus = "idle" | "submitting" | "success" | "error";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mnjkvdzo";

export function ContactForm({ isOpen, onClose }: ContactFormProps) {
  const [userEmail, setUserEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");

  const dialogRef = useRef<HTMLDialogElement>(null);
  const successRef = useRef<HTMLParagraphElement>(null);
  const attempt = useRef(0);
  const reduceMotion = usePortfolioReducedMotion();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    else if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  useLayoutEffect(() => {
    if (isOpen && status === "success") successRef.current?.focus();
  }, [isOpen, status]);

  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;
    const currentAttempt = ++attempt.current;
    setStatus("submitting");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: userEmail, message }),
      });

      if (currentAttempt !== attempt.current) return;
      if (res.ok) {
        setStatus("success");
        setUserEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      if (currentAttempt === attempt.current) setStatus("error");
    }
  };

  const handleClose = () => {
    attempt.current += 1;
    setStatus("idle");
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="contact-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        handleClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) handleClose();
      }}
      className="fixed inset-0 m-auto h-fit max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-[2px] border border-border bg-background p-0 shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      {/* Header */}
      <div className="px-8 py-6 border-b border-border flex justify-between items-start gap-4">
        <div>
          <h2
            id="contact-dialog-title"
            className="portfolio-section-heading"
          >
            {CONTACT_LABEL.toUpperCase()}
          </h2>
          <p className="mt-2 text-3xl leading-tight text-brand-accent" style={{ fontFamily: '"EB Garamond", Georgia, serif' }}>
            Let's work together
          </p>
        </div>
        <button
          type="button"
          onClick={handleClose}
          className="text-foreground hover:text-brand-accent-readable transition-colors duration-200"
          aria-label="Close"
        >
          <X size={24} />
        </button>
      </div>

      <p role="status" className="sr-only">{status === "submitting" ? "Sending email…" : ""}</p>
      {/* Success State */}
      {status === "success" ? (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-8 py-16 flex flex-col items-center text-center gap-4"
        >
          <CheckCircle size={48} className="text-brand-accent-readable" />
          <p
            ref={successRef}
            tabIndex={-1}
            className="text-foreground"
            style={{ fontFamily: 'var(--font-lato)', fontSize: '18px', fontWeight: 700, letterSpacing: '0.05em' }}
          >
            Message sent!
          </p>
          <p className="portfolio-body-copy text-muted-foreground">
            Thanks for reaching out — I'll get back to you soon.
          </p>
          <PortfolioActionButton
            type="button"
            onClick={handleClose}
            className="mt-4"
          >
            CLOSE
          </PortfolioActionButton>
        </motion.div>
      ) : (
        /* Form */
        <form onSubmit={handleSubmit} className="px-8 py-8">
          <div className="space-y-6">
            {/* To Field (Read-only) */}
            <div>
              <label
                htmlFor="to"
                className="block mb-2 text-foreground/60"
                style={{ fontFamily: 'var(--font-lato)', fontSize: '12px', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}
              >
                To
              </label>
              <input
                type="text"
                id="to"
                value="roxannemustafa@gmail.com"
                readOnly
                className="w-full px-4 py-3 bg-muted/30 border border-border text-foreground/60 cursor-not-allowed"
                style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '16px' }}
              />
            </div>

            {/* Subject Field (Read-only) */}
            <div>
              <label
                htmlFor="subject"
                className="block mb-2 text-foreground/60"
                style={{ fontFamily: 'var(--font-lato)', fontSize: '12px', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                value="Re: Let's Connect"
                readOnly
                className="w-full px-4 py-3 bg-muted/30 border border-border text-foreground/60 cursor-not-allowed"
                style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '16px' }}
              />
            </div>

            {/* Date Field (Read-only) */}
            <div>
              <label
                htmlFor="date"
                className="block mb-2 text-foreground/60"
                style={{ fontFamily: 'var(--font-lato)', fontSize: '12px', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}
              >
                Date
              </label>
              <input
                type="text"
                id="date"
                value={currentDate}
                readOnly
                className="w-full px-4 py-3 bg-muted/30 border border-border text-foreground/60 cursor-not-allowed"
                style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '16px' }}
              />
            </div>

            {/* From/Your Email Field */}
            <div>
              <label
                htmlFor="userEmail"
                className="block mb-2 text-foreground/80"
                style={{ fontFamily: 'var(--font-lato)', fontSize: '12px', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}
              >
                Your Email <span className="text-brand-accent-readable">*</span>
              </label>
              <input
                type="email"
                id="userEmail"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                required
                disabled={status === "submitting"}
                placeholder="your.email@example.com"
                className="w-full px-4 py-3 bg-background border border-border text-foreground focus:border-brand-accent-readable focus:outline-none transition-colors duration-200 disabled:opacity-50"
                style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '16px' }}
              />
            </div>

            {/* Message Field */}
            <div>
              <label
                htmlFor="message"
                className="block mb-2 text-foreground/80"
                style={{ fontFamily: 'var(--font-lato)', fontSize: '12px', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}
              >
                Message <span className="text-brand-accent-readable">*</span>
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                disabled={status === "submitting"}
                rows={8}
                placeholder="Share your thoughts, questions, or project ideas..."
                className="w-full px-4 py-3 bg-background border border-border text-foreground focus:border-brand-accent-readable focus:outline-none transition-colors duration-200 resize-vertical disabled:opacity-50"
                style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '16px', lineHeight: '1.6' }}
              />
            </div>

            {/* Error message */}
            {status === "error" && (
              <p
                role="alert"
                className="portfolio-body-copy break-words text-destructive"
              >
                Something went wrong — please try again or email me directly at roxannemustafa@gmail.com.
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-end gap-x-5 gap-y-2 border-t border-border pt-6">
            <PortfolioActionButton variant="secondary" type="button" onClick={handleClose}>
              Cancel
            </PortfolioActionButton>
            <PortfolioActionButton
              type="submit"
              disabled={status === "submitting"}
              className="disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 size={16} className="motion-safe:animate-spin" />
                  SENDING...
                </>
              ) : (
                <>
                  <Send size={16} />
                  SEND EMAIL
                </>
              )}
            </PortfolioActionButton>
          </div>
        </form>
      )}
    </dialog>
  );
}
