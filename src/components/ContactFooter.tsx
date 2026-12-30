import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PORTFOLIO_ASSETS,
  PORTFOLIO_LINKS,
  SOCIAL_PROFILES,
} from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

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
      <section id="contact" className="scroll-mt-20 overflow-x-clip py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal y={20}>
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#11131D]/90 p-5 sm:p-10 lg:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#00A8FF]/[0.1] blur-[100px]"
              />

              {/* Top Contact & Direct Email Row */}
              <div className="relative grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
                <div className="lg:col-span-6">
                  <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#00A8FF]">
                    Get in Touch
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    Let&apos;s Connect &amp; Collaborate
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-[#B2BCD2]">
                    Have feedback on my games, an idea for collaboration, or
                    just want to say hello? Reach out directly.
                  </p>
                </div>

                {/* Clickable Email Card */}
                <div className="lg:col-span-6">
                  <div className="flex flex-col gap-3 rounded-xl border border-white/[0.1] bg-[#0B0D14]/90 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <a
                      href={`mailto:${PORTFOLIO_LINKS.email}`}
                      className="group flex min-h-[44px] min-w-0 items-center gap-3.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8FF]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.08] p-2">
                        <ResilientImage
                          src={PORTFOLIO_ASSETS.gmailLogo}
                          alt="Gmail"
                          fallbackTitle="Gmail"
                          className="h-full w-full object-contain"
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-xs text-[#8E96AD]">
                          Direct Email
                        </span>
                        <span className="block truncate font-display text-base font-semibold text-white transition-colors group-hover:text-[#00A8FF] sm:text-lg">
                          {PORTFOLIO_LINKS.email}
                        </span>
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#00A8FF]/50 hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8FF] sm:w-auto"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#00A8FF]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Official Platforms — Responsive 3-Column Grid */}
              <div className="relative mt-8 border-t border-white/[0.08] pt-7">
                <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#8E96AD]">
                  Official Platforms
                </p>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <a
                    href={PORTFOLIO_LINKS.gamingHub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[92px] items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#0B0D14]/85 p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#00A8FF]/50 hover:bg-[#0F121D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8FF]"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-base font-semibold text-white group-hover:text-[#00A8FF]">
                        KGT Games Portal
                      </p>
                      <p className="mt-1 text-sm text-[#9CA3B8]">
                        Play 100+ free browser games instantly
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-[#9CA3B8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00A8FF]"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={PORTFOLIO_LINKS.googlePlay}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[92px] items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#0B0D14]/85 p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#F5C451]/50 hover:bg-[#0F121D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C451]"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-base font-semibold text-white group-hover:text-[#F5C451]">
                        Google Play Store
                      </p>
                      <p className="mt-1 text-sm text-[#9CA3B8]">
                        Download Doge Clicker 2 for Android
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-[#9CA3B8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5C451]"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={PORTFOLIO_LINKS.paidGames}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[92px] items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#0B0D14]/85 p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#F5C451]/50 hover:bg-[#0F121D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C451]"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-base font-semibold text-white group-hover:text-[#F5C451]">
                        Paid games for free
                      </p>
                      <p className="mt-1 text-sm text-[#9CA3B8]">
                        Play paid games free in your browser
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-[#9CA3B8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5C451]"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={PORTFOLIO_LINKS.toolsHub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[92px] items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#0B0D14]/85 p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#00A8FF]/50 hover:bg-[#0F121D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8FF]"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-base font-semibold text-white group-hover:text-[#00A8FF]">
                        KGT Studio Tools
                      </p>
                      <p className="mt-1 text-sm text-[#9CA3B8]">
                        Use 38+ free everyday tools in your browser
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-[#9CA3B8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00A8FF]"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Connect & Follow KGT Universal Grid */}
          <Reveal delay={0.1} y={20}>
            <div className="mt-10">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#F5C451]">
                    Social &amp; Gaming Profiles
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Connect &amp; Follow KGT Universal
                  </h3>
                </div>
                <p className="text-sm text-[#9CA3B8]">
                  Follow updates, game releases, and community posts across
                  every platform.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                {SOCIAL_PROFILES.map((profile) => {
                  const isGold = profile.accent === 'gold';
                  return (
                    <a
                      key={profile.id}
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex min-h-[78px] items-center justify-between gap-2.5 rounded-2xl border border-white/[0.08] bg-[#11131D]/85 p-3.5 backdrop-blur-md transition-all duration-150 hover:-translate-y-0.5 sm:min-h-[84px] sm:gap-4 sm:p-5 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        isGold
                          ? 'hover:border-[#F5C451]/50 hover:bg-[#151826] hover:shadow-[0_0_28px_rgba(245,196,81,0.14)] focus-visible:outline-[#F5C451]'
                          : 'hover:border-[#00A8FF]/50 hover:bg-[#151826] hover:shadow-[0_0_28px_rgba(0,168,255,0.14)] focus-visible:outline-[#00A8FF]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-[#0B0D14] p-1.5 sm:h-12 sm:w-12 sm:p-2">
                          <ResilientImage
                            src={profile.logo}
                            alt={`${profile.name} logo`}
                            fallbackTitle={profile.name}
                            className="h-full w-full rounded-md object-contain transition-transform duration-150 group-hover:scale-105"
                          />
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`truncate font-display text-[13px] font-semibold text-white transition-colors sm:text-base ${
                              isGold
                                ? 'group-hover:text-[#F5C451]'
                                : 'group-hover:text-[#00A8FF]'
                            }`}
                          >
                            {profile.name}
                          </p>
                          <p className="truncate text-[11px] text-[#9CA3B8] sm:text-sm">
                            {profile.subtitle}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight
                        className={`h-3.5 w-3.5 shrink-0 text-[#7D859B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-5 sm:w-5 ${
                          isGold
                            ? 'group-hover:text-[#F5C451]'
                            : 'group-hover:text-[#00A8FF]'
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Clean Editorial Footer */}
      <footer className="overflow-x-clip border-t border-white/[0.08] bg-[#07080C] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-md border border-white/10 bg-[#050608]">
              <ResilientImage
                src={PORTFOLIO_ASSETS.logo}
                alt="KGT Universal"
                fallbackTitle="KGT"
                className="h-full w-full object-cover"
              />
            </span>
            <span className="font-display text-sm font-semibold text-white">
              KGT Universal
            </span>
          </div>

          <p className="text-xs leading-relaxed text-[#8E96AD] sm:text-sm">
            © 2026 KGT Universal · Built &amp; Designed Solo by Krishna Gopal Tak
            (Ratangarh, Rajasthan, India).
          </p>
        </div>
      </footer>

      {/* Toast Notification */}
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
            <Check className="h-4 w-4 text-[#00A8FF]" aria-hidden="true" />
            <span>Email copied to clipboard: {PORTFOLIO_LINKS.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
