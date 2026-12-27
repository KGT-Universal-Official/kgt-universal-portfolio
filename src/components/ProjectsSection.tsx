import { useState } from 'react';
import { ArrowUpRight, Check, Maximize2 } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import type { LightboxItem } from './LightboxModal';
import { Reveal, TiltShowcaseCard } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  onOpenLightbox: (item: LightboxItem) => void;
}

function ProjectCard({
  project,
  index,
  onOpenLightbox,
}: {
  project: ProjectItem;
  index: number;
  onOpenLightbox: (item: LightboxItem) => void;
}) {
  const [selectedArtworkIndex, setSelectedArtworkIndex] = useState(0);
  const activeArtwork = project.artworks[selectedArtworkIndex] || project.artworks[0];
  const isGold = project.accent === 'gold';

  return (
    <Reveal delay={index * 0.08} y={24}>
      <TiltShowcaseCard accent={project.accent}>
        <div className="grid items-stretch lg:grid-cols-12">
          {/* Media Preview Column */}
          <div
            className={`relative flex flex-col justify-center border-b border-white/[0.08] bg-[#08090E] lg:col-span-7 lg:border-b-0 ${
              index % 2 === 1 ? 'lg:order-2 lg:border-l' : 'lg:border-r'
            }`}
          >
            <div className="group relative aspect-video w-full overflow-hidden">
              <ResilientImage
                src={activeArtwork.src}
                alt={activeArtwork.alt}
                fallbackTitle={project.title}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090E]/45 via-transparent to-transparent"
              />

              {/* Fullscreen Inspect Button */}
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: activeArtwork.src,
                    alt: activeArtwork.alt,
                    title: project.title,
                    subtitle: project.kicker,
                  })
                }
                aria-label={`Inspect ${project.title} artwork fullscreen`}
                className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#090A0F]/80 text-white/90 backdrop-blur-md transition-colors hover:border-[#00A8FF]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8FF]"
              >
                <Maximize2 className="h-4 w-4" />
              </button>

              {/* Artwork Switcher if multiple attached artworks exist */}
              {project.artworks.length > 1 && (
                <div
                  role="tablist"
                  aria-label={`${project.title} artwork views`}
                  className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#090A0F]/85 p-1 backdrop-blur-md"
                >
                  {project.artworks.map((art, artIndex) => {
                    const active = artIndex === selectedArtworkIndex;
                    return (
                      <button
                        key={art.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedArtworkIndex(artIndex)}
                        className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors sm:min-h-[34px] ${
                          active
                            ? 'bg-[#00A8FF] text-[#05070B]'
                            : 'text-[#C6CEE0] hover:text-white'
                        }`}
                      >
                        {art.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Content Column */}
          <div
            className={`relative flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 ${
              index % 2 === 1 ? 'lg:order-1' : ''
            }`}
          >
            <div>
              <p
                className={`font-mono text-xs font-medium tracking-[0.1em] ${
                  isGold ? 'text-[#F5C451]' : 'text-[#00A8FF]'
                }`}
              >
                {project.kicker}
              </p>

              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-[1.65rem]">
                {project.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#B8C1D6] sm:text-[15px]">
                {project.description}
              </p>

              {/* Clean Highlight Features */}
              <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-center gap-2.5 text-sm text-[#E5EAF5]"
                  >
                    <Check
                      className={`h-4 w-4 shrink-0 ${
                        isGold ? 'text-[#F5C451]' : 'text-[#00A8FF]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-2">
              <a
                href={project.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto ${
                  isGold
                    ? 'bg-[#F5C451] text-[#08090E] shadow-[0_0_24px_rgba(245,196,81,0.25)] hover:bg-[#FFD36E] hover:shadow-[0_0_32px_rgba(245,196,81,0.4)] focus-visible:outline-[#F5C451]'
                    : 'bg-[#00A8FF] text-[#05070B] shadow-[0_0_24px_rgba(0,168,255,0.28)] hover:bg-[#33BAFF] hover:shadow-[0_0_32px_rgba(0,168,255,0.45)] focus-visible:outline-[#00A8FF]'
                }`}
              >
                <span>{project.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </TiltShowcaseCard>
    </Reveal>
  );
}

export function ProjectsSection({ onOpenLightbox }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="scroll-mt-20 overflow-x-clip border-b border-white/[0.08] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal y={16}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#00A8FF]">
                Featured Projects
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                What I&apos;ve Built
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#9CA3B8]">
              Flagship web and mobile releases built solo under KGT Universal —
              crafted for instant access and pure player fun.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 space-y-8">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onOpenLightbox={onOpenLightbox}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
