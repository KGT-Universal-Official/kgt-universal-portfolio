import { Gamepad2, Globe, Sparkles } from 'lucide-react';
import { SKILLS_CRAFT } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';

const CRAFT_ICONS = [Gamepad2, Globe, Sparkles];

export function VisionSection() {
  return (
    <section
      id="vision"
      className="scroll-mt-20 overflow-x-clip border-b border-white/[0.08] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal y={16}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#F5C451]">
                Skills &amp; Craft
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Solo Vision, Full-Stack Execution
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#9CA3B8]">
              Every mechanic, interface, and visual identity element is designed
              and engineered hands-on to deliver cohesive player experiences.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SKILLS_CRAFT.map((item, idx) => {
            const Icon = CRAFT_ICONS[idx] || Gamepad2;
            const isMiddle = idx === 1;
            return (
              <Reveal key={item.index} delay={idx * 0.08} y={20} className="flex">
                <article className="flex w-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#11131D]/85 p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/[0.16] hover:bg-[#141724]/90">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs font-semibold text-[#7D859B] tabular-nums">
                        {item.index}.
                      </span>
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0B0D14] ${
                          isMiddle ? 'text-[#F5C451]' : 'text-[#00A8FF]'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#AEB7CC] sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-white/[0.07] pt-4 font-mono text-xs text-[#8E96AD]">
                    {item.focus}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
