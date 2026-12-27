import { ABOUT_HIGHLIGHTS, PORTFOLIO_ASSETS } from '../data/portfolioData';
import type { LightboxItem } from './LightboxModal';
import { Reveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onOpenLightbox: (item: LightboxItem) => void;
}

export function AboutSection({ onOpenLightbox }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-20 overflow-x-clip border-b border-white/[0.08] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Brand Identity Card */}
          <Reveal className="lg:col-span-5" y={20}>
            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11131D]/85">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: PORTFOLIO_ASSETS.logo,
                    alt: 'KGT Universal Official Logo — Innovate, Inspire, Grow',
                    title: 'KGT Universal Brand Identity',
                    subtitle: 'Innovate · Inspire · Grow',
                  })
                }
                aria-label="View KGT Universal logo fullscreen"
                className="group relative block w-full overflow-hidden bg-[#030407] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8FF]"
              >
                <ResilientImage
                  src={PORTFOLIO_ASSETS.logo}
                  alt="KGT Universal — Innovate, Inspire, Grow"
                  fallbackTitle="KGT Universal"
                  className="aspect-square w-full object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>

              <div className="divide-y divide-white/[0.07] border-t border-white/[0.08] px-6 py-2 text-sm">
                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="text-[#8E96AD]">Brand</span>
                  <span className="font-medium text-white">KGT Universal</span>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="text-[#8E96AD]">Founder</span>
                  <span className="font-medium text-white">Krishna Gopal Tak</span>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="text-[#8E96AD]">Location</span>
                  <span className="font-medium text-white">Ratangarh, Rajasthan</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Story Content */}
          <div className="lg:col-span-7">
            <Reveal y={14}>
              <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#F5C451]">
                The Solo Developer Journey
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                About Me
              </h2>
            </Reveal>

            <Reveal delay={0.08} y={18}>
              <div className="mt-6 space-y-5 text-base leading-[1.78] text-[#CBD3E3] sm:text-[1.05rem]">
                <p>
                  Hello! I am{' '}
                  <span className="font-semibold text-white">
                    Krishna Gopal Tak
                  </span>
                  , an Indian developer and the Founder of{' '}
                  <span className="font-semibold text-[#00A8FF]">
                    KGT Universal
                  </span>
                  . I am from Ratangarh in the Churu district of Rajasthan. My
                  primary goal is to craft engaging games and apps designed
                  purely for your entertainment.
                </p>
                <p>
                  Operating as a solo developer, I handle every aspect of design
                  and code entirely on my own. While this means I currently focus
                  on indie projects rather than high-end, resource-heavy
                  blockbusters, my passion drives me forward. Moving ahead, I am
                  fully committed to pushing my limits and building deeply
                  immersive, highly competitive experiences with top-tier quality
                  for all of you.
                </p>
              </div>
            </Reveal>

            {/* Unboxed Metadata Highlight Strip (Zero-Pill Discipline) */}
            <Reveal delay={0.14} y={16}>
              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.08] pt-6 font-mono text-xs text-[#9CA3B8] sm:text-sm">
                {ABOUT_HIGHLIGHTS.map((item, index) => (
                  <div key={item} className="flex items-center gap-4">
                    <span className="font-medium text-[#E5EAF5]">{item}</span>
                    {index < ABOUT_HIGHLIGHTS.length - 1 && (
                      <span aria-hidden="true" className="text-[#00A8FF]">
                        ·
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
