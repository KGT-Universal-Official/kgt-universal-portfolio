import { ArrowDownRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  HERO_FACTS,
  PORTFOLIO_ASSETS,
  PORTFOLIO_LINKS,
  SOCIAL_PROFILES,
} from '../data/portfolioData';
import type { LightboxItem } from './LightboxModal';
import { Reveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenLightbox: (item: LightboxItem) => void;
}

const MARQUEE_ITEMS = [
  'KGT Universal',
  '100+ Free Browser Games',
  'Doge Clicker 2',
  'Indie Game & App Craft',
  'Ratangarh, Rajasthan',
  'Instant Play · Zero Downloads',
];

export function HeroSection({ onOpenLightbox }: HeroSectionProps) {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-x-clip border-b border-white/[0.08] pt-10 pb-0 sm:pt-16 lg:pt-20"
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[#00A8FF]/[0.08] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <Reveal y={14}>
              <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#00A8FF] sm:text-[13px]">
                Indie Game &amp; App Developer · India
              </p>
            </Reveal>

            <Reveal delay={0.05} y={18}>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
                Krishna Gopal Tak
              </h1>
            </Reveal>

            <Reveal delay={0.1} y={18}>
              <p className="mt-5 max-w-2xl font-display text-lg font-semibold leading-snug text-[#E5EAF5] sm:text-xl lg:text-[1.35rem]">
                Founder of{' '}
                <span className="text-[#F5C451]">KGT Universal</span> — Crafting
                Engaging Games &amp; Apps Purely for Your Entertainment.
              </p>
            </Reveal>

            <Reveal delay={0.14} y={18}>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#9CA3B8]">
                Solo developer from Ratangarh, Rajasthan, building instant-play
                browser gaming portals and addictive mobile games from scratch.
              </p>
            </Reveal>

            <Reveal delay={0.18} y={18}>
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={scrollToProjects}
                  className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#00A8FF] px-6 py-3 text-sm font-semibold text-[#05070B] shadow-[0_0_28px_rgba(0,168,255,0.3)] transition-all duration-150 hover:bg-[#33BAFF] hover:shadow-[0_0_36px_rgba(0,168,255,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8FF]"
                >
                  <span>Explore My Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={PORTFOLIO_LINKS.gamingHub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/[0.14] bg-[#11131D]/80 px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:border-[#F5C451]/60 hover:bg-[#161926] hover:text-[#F5C451] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8FF]"
                >
                  <span>Play 100+ Free Games</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PORTFOLIO_LINKS.paidGames}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Play paid games for free in your browser"
                  aria-label="Play paid games for free in your browser"
                  className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#F5C451]/35 bg-[#F5C451]/[0.06] px-6 py-3 text-sm font-semibold text-[#F4E3B0] transition-all duration-150 hover:border-[#F5C451]/70 hover:bg-[#F5C451]/[0.12] hover:text-[#F5C451] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C451]"
                >
                  <span>Paid Games in Browser</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PORTFOLIO_LINKS.toolsHub}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Use 38+ free everyday tools in your browser"
                  aria-label="KGT Studio Tools — Use 38+ free everyday tools in your browser"
                  className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/[0.14] bg-[#11131D]/80 px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:border-[#00A8FF]/60 hover:bg-[#161926] hover:text-[#00A8FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8FF]"
                >
                  <span>KGT Studio Tools</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            {/* Quick Social & Gaming Profiles Bar */}
            <Reveal delay={0.22} y={14}>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-[#8E96AD]">
                  Profiles
                </span>
                <span aria-hidden="true" className="text-white/20">
                  /
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {SOCIAL_PROFILES.map((profile) => (
                    <a
                      key={profile.id}
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`${profile.name} — ${profile.subtitle}`}
                      aria-label={`${profile.name} (${profile.subtitle})`}
                      className={`group flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.1] bg-[#11131D]/90 p-2 transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        profile.accent === 'gold'
                          ? 'hover:border-[#F5C451]/60 hover:shadow-[0_0_20px_rgba(245,196,81,0.22)] focus-visible:outline-[#F5C451]'
                          : 'hover:border-[#00A8FF]/60 hover:shadow-[0_0_20px_rgba(0,168,255,0.22)] focus-visible:outline-[#00A8FF]'
                      }`}
                    >
                      <ResilientImage
                        src={profile.logo}
                        alt={profile.name}
                        fallbackTitle={profile.name}
                        className="h-full w-full rounded-md object-contain transition-transform duration-150 group-hover:scale-105"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Developer Portrait Showcase Card */}
          <Reveal delay={0.12} y={20} className="flex lg:col-span-5">
            <div className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#11131D] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
              <div className="relative h-full min-h-[380px] w-full flex-1 overflow-hidden sm:min-h-[440px]">
                <ResilientImage
                  src={PORTFOLIO_ASSETS.portrait}
                  alt="Krishna Gopal Tak — Solo Indie Game and App Developer"
                  fallbackTitle="Krishna Gopal Tak"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0F] via-[#090A0F]/25 to-transparent"
                />

                {/* Top-right expand lightbox button */}
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: PORTFOLIO_ASSETS.portrait,
                      alt: 'Krishna Gopal Tak — Solo Indie Game and App Developer',
                      title: 'Krishna Gopal Tak',
                      subtitle: 'Founder of KGT Universal · Solo Dev · Design + Code',
                    })
                  }
                  aria-label="Inspect developer portrait fullscreen"
                  className="absolute top-3.5 right-3.5 flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#090A0F]/75 text-white/90 backdrop-blur-md transition-colors hover:border-[#00A8FF]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8FF]"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>

                {/* Bottom floating caption */}
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-xl border border-white/[0.12] bg-[#0B0D14]/85 px-4 py-3 backdrop-blur-md">
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-semibold text-white">
                      Solo Dev · Design + Code
                    </p>
                    <p className="truncate font-mono text-xs text-[#9CA3B8]">
                      KGT Universal · Ratangarh, India
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs font-medium text-[#F5C451]">
                    Founder
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Full-Width Key Facts Strip Below the Hero Split */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#11131D]/65 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {HERO_FACTS.map((fact) => (
            <div key={fact.label} className="px-6 py-5">
              <p className="font-display text-2xl font-bold tracking-tight text-white tabular-nums">
                {fact.value}
              </p>
              <p className="mt-1 text-sm text-[#9CA3B8]">{fact.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Ribbon */}
      <div className="mt-12 overflow-hidden border-t border-white/[0.06] bg-[#0B0D14]/90 py-3.5">
        <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-[0.14em] text-[#7D859B]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex shrink-0 items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#00A8FF]/70">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
