import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileDown, Mail, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { MagneticButton } from './MagneticButton';

export function ContactSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [draftSent, setDraftSent] = useState(false);

  const handleSendDraft = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName || 'Visitor'}`);
    const body = encodeURIComponent(
      `Hi Tvisha,\n\n${message}\n\nFrom: ${senderName}\nReply-To: ${senderEmail}`
    );
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
    setDraftSent(true);
  };

  return (
    <section
      id="contact"
      className="-mt-8 rounded-t-[2.25rem] bg-[#080808] pt-24 pb-20 sm:-mt-10 sm:rounded-t-[3.5rem] sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 text-center sm:px-10">
        <div className="font-mono text-[11px] tracking-[0.26em] text-[#85858D]">
          GET IN TOUCH
        </div>

        <h2 className="heading-silver mt-4 font-display text-[clamp(2.8rem,8.8vw,7rem)] leading-[0.9] font-black tracking-[-0.045em] uppercase">
          LET&apos;S BUILD
          <br />
          SOMETHING.
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-[#AEB2BA] sm:text-base">
          Always curious and open to interesting engineering problems, AI/ML internships, and
          collaborative product builds.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton onClick={() => setModalOpen(true)} cursorLabel="SAY HI">
            <span className="contact-pill-glow inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-mono text-xs font-medium tracking-[0.2em] text-[#F7F7F7]">
              CONTACT ME
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </MagneticButton>

          <a
            href={PROFILE.contact.resumeUrl}
            download="Tvisha-Bansal-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 font-mono text-xs tracking-[0.18em] text-[#AEB2BA] transition hover:border-white/50 hover:text-[#F7F7F7]"
          >
            <FileDown className="h-4 w-4" />
            DOWNLOAD RESUME
          </a>
        </div>

        {/* Clean contact links row */}
        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-4 text-left sm:grid-cols-3">
          <a
            href={`mailto:${PROFILE.contact.email}`}
            className="rounded-2xl border border-white/15 bg-[#101012] p-5 transition hover:border-white/40"
          >
            <div className="flex items-center justify-between text-[#AEB2BA]">
              <Mail className="h-4 w-4" />
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </div>
            <div className="mt-3 font-mono text-[10px] tracking-widest text-[#85858D]">
              EMAIL
            </div>
            <div className="mt-1 truncate text-xs font-medium text-[#F7F7F7]">
              {PROFILE.contact.email}
            </div>
          </a>

          <a
            href={PROFILE.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-white/15 bg-[#101012] p-5 transition hover:border-white/40"
          >
            <div className="flex items-center justify-between text-[#AEB2BA]">
              <LinkedInIcon className="h-4 w-4" />
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </div>
            <div className="mt-3 font-mono text-[10px] tracking-widest text-[#85858D]">
              LINKEDIN
            </div>
            <div className="mt-1 truncate text-xs font-medium text-[#F7F7F7]">
              {PROFILE.contact.linkedinHandle}
            </div>
          </a>

          <a
            href={PROFILE.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-white/15 bg-[#101012] p-5 transition hover:border-white/40"
          >
            <div className="flex items-center justify-between text-[#AEB2BA]">
              <GitHubIcon className="h-4 w-4" />
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </div>
            <div className="mt-3 font-mono text-[10px] tracking-widest text-[#85858D]">
              GITHUB
            </div>
            <div className="mt-1 truncate text-xs font-medium text-[#F7F7F7]">
              {PROFILE.contact.githubHandle}
            </div>
          </a>
        </div>
      </div>

      {/* Contact Composer Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-[#080808]/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Send a message to Tvisha"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[2rem] border border-white/20 bg-[#080808] p-6 text-left sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#85858D]">
                  DIRECT MESSAGE // EMAIL DRAFT
                </span>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close contact dialog"
                  className="rounded-full border border-white/15 p-2 text-[#AEB2BA] hover:text-[#F7F7F7]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-[#F7F7F7]">
                Start a conversation
              </h3>
              <p className="mt-1 text-xs text-[#85858D]">
                Recipient: <span className="font-mono text-[#AEB2BA]">{PROFILE.contact.email}</span>
              </p>

              <form onSubmit={handleSendDraft} className="mt-5 space-y-4">
                <div>
                  <label className="block font-mono text-[10px] tracking-widest text-[#85858D]">
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101012] px-4 py-2.5 text-sm text-[#F7F7F7] placeholder-[#85858D]/50 focus:border-white/45 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-widest text-[#85858D]">
                    YOUR EMAIL
                  </label>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101012] px-4 py-2.5 text-sm text-[#F7F7F7] placeholder-[#85858D]/50 focus:border-white/45 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-widest text-[#85858D]">
                    MESSAGE
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Let's build something together..."
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101012] px-4 py-2.5 text-sm text-[#F7F7F7] placeholder-[#85858D]/50 focus:border-white/45 focus:outline-none"
                  />
                </div>

                {draftSent && (
                  <p className="font-mono text-xs text-[#AEB2BA]">
                    Opening your email client with the composed draft...
                  </p>
                )}

                <button
                  type="submit"
                  className="contact-pill-glow w-full rounded-full py-3 font-mono text-xs font-medium tracking-[0.18em] text-[#F7F7F7]"
                >
                  OPEN IN EMAIL CLIENT ↗
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
