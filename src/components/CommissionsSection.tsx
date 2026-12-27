import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PORTFOLIO_ASSETS,
  PORTFOLIO_LINKS,
  SOCIAL_PROFILES,
} from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

const COMMISSION_TIERS = [
  {
    id: 'standard-site',
    kicker: 'Base Package',
    title: 'Standard Portfolio / Simple Concept Website',
    price: '₹349',
    description:
      'Clean, responsive portfolio or easy-concept site crafted from scratch for fast loading and sharp presentation across mobile and desktop.',
    highlights: [
      'Responsive single-page or multi-section layout',
      'Clean typography & smooth scroll interactions',
      'Optimized for mobile (375px) & desktop (1440px)',
    ],
    accent: 'blue' as const,
  },
  {
    id: 'ai-seo-addon',
    kicker: 'Visibility Add-On',
    title: 'AI & Search Keyword Optimization Add-On',
    price: '₹399',
    description:
      'Includes targeted keywords & structured discoverability so Google, ChatGPT, and AI tools recognize and surface your site faster.',
    highlights: [
      'Targeted SEO titles, meta descriptions & social tags',
      'JSON-LD structured data for Google & AI crawlers',
      'Search-ready headings & semantic HTML structure',
    ],
    accent: 'gold' as const,
  },
];

export function CommissionsSection() {
  const [copied, setCopied] = useState(false);
  const instagramProfile = SOCIAL_PROFILES.find((p) => p.id === 'instagram');

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_LINKS.email);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PORTFOLIO_LINKS.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  return (
    <>
      <section
        id="commissions"
        className="scroll-mt-20 overflow-x-clip border-b border-white/[0.08] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal y={20}>
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#11131D]/90 p-6 sm:p-10 lg:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-[#F5C451]/[0.07] blur-[110px]"
              />

              {/* Header */}
              <div className="relative flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
                <div>
                  <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#F5C451]">
                    Limited-Time Offer — Valid Till 10th Jan 2027
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    Custom Website Commissions
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B2BCD2] sm:text-base">
                    Need a clean personal portfolio, showcase, or simple concept
                    website built solo with attention to detail? Book a custom
                    build at special limited-time rates.
                  </p>
                </div>

                <p className="shrink-0 font-mono text-xs font-medium text-[#CBD3E3] sm:text-sm">
                  Prices may increase after 10th Jan 2027.
                </p>
              </div>

              {/* Pricing Tiers */}
              <div className="relative mt-8 grid gap-6 md:grid-cols-2">
                {COMMISSION_TIERS.map((tier) => {
                  const isGold = tier.accent === 'gold';
                  return (
                    <div
                      key={tier.id}
                      className={`flex flex-col justify-between rounded-xl border border-white/[0.09] bg-[#0B0D14]/85 p-6 transition-all duration-200 sm:p-7 ${
                        isGold
                          ? 'hover:border-[#F5C451]/45 hover:bg-[#0E111B]'
                          : 'hover:border-[#00A8FF]/45 hover:bg-[#0E111B]'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p
                              className={`font-mono text-xs font-medium tracking-[0.1em] ${
                                isGold ? 'text-[#F5C451]' : 'text-[#00A8FF]'
                              }`}
                            >
                              {tier.kicker}
                            </p>
                            <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-white sm:text-xl">
                              {tier.title}
                            </h3>
                          </div>

                          <span
                            className={`shrink-0 font-display text-2xl font-extrabold tracking-tight tabular-nums sm:text-3xl ${
                              isGold ? 'text-[#F5C451]' : 'text-white'
                            }`}
                          >
                            {tier.price}
                          </span>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-[#AEB7CC] sm:text-[15px]">
                          {tier.description}
                        </p>
                      </div>

                      <ul className="mt-6 space-y-2.5 border-t border-white/[0.07] pt-5">
                        {tier.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#E5EAF5]"
                          >
                            <Check
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isGold ? 'text-[#F5C451]' : 'text-[#00A8FF]'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              {/* Direct Booking & Contact Bar */}
              <div className="relative mt-8 flex flex-col justify-between gap-5 border-t border-white/[0.08] pt-7 lg:flex-row lg:items-center">
                <div className="space-y-1">
                  <p className="font-display text-base font-semibold text-white">
                    Ready to start your website?
                  </p>
                  <p className="text-sm text-[#9CA3B8]">
                    Reach out via email at{' '}
                    <a
                      href={`mailto:${PORTFOLIO_LINKS.email}?subject=Custom%20Website%20Commission`}
                      className="font-medium text-[#00A8FF] underline-offset-4 hover:underline"
                    >
                      {PORTFOLIO_LINKS.email}
                    </a>{' '}
                    or send a DM on Instagram.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PORTFOLIO_LINKS.email}?subject=Custom%20Website%20Commission`}
                    className="inline-flex min-h-[46px] flex-1 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#00A8FF] px-5 py-2.5 text-sm font-semibold text-[#05070B] shadow-[0_0_24px_rgba(0,168,255,0.28)] transition-all duration-150 hover:bg-[#33BAFF] hover:shadow-[0_0_32px_rgba(0,168,255,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8FF] sm:flex-initial"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email for Commission</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={`Copy ${PORTFOLIO_LINKS.email}`}
                    className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#00A8FF]/50 hover:bg-white/[0.1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8FF]"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-4 w-4 text-[#00A8FF]"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  {instagramProfile && (
                    <a
                      href={instagramProfile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] flex-1 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-[#0B0D14]/90 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:border-[#F5C451]/60 hover:bg-[#151826] hover:text-[#F5C451] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C451] sm:flex-initial"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                        <ResilientImage
                          src={instagramProfile.logo}
                          alt="Instagram"
                          fallbackTitle="IG"
                          className="h-full w-full rounded object-contain"
                        />
                      </span>
                      <span>DM on Instagram</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Toast Notification for Copy Email */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-xl border border-[#00A8FF]/40 bg-[#0E111A] px-4 py-3 text-sm font-medium text-white shadow-[0_12px_36px_rgba(0,0,0,0.65)] sm:right-6 sm:bottom-6"
          >
            <ResilientImage
              src={PORTFOLIO_ASSETS.gmailLogo}
              alt=""
              fallbackTitle="Mail"
              className="h-4 w-4 object-contain"
            />
            <span>Email copied to clipboard: {PORTFOLIO_LINKS.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
