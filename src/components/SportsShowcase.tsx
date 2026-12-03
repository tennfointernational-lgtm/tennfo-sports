import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  Language,
  SPORT_FILTERS,
  SPORTS_FACILITIES,
  SportCategory,
  UI_COPY,
} from '../data/content';
import { FacilityImage } from './FacilityImage';
import { SportBlueprint } from './SportBlueprints';

interface SportsShowcaseProps {
  lang: Language;
  onSelectFacility: (formOptionValue: string) => void;
}

export const SportsShowcase: React.FC<SportsShowcaseProps> = ({
  lang,
  onSelectFacility,
}) => {
  const [activeCategory, setActiveCategory] = useState<SportCategory>('all');

  const filteredFacilities =
    activeCategory === 'all'
      ? SPORTS_FACILITIES
      : SPORTS_FACILITIES.filter((item) => item.category === activeCategory);

  return (
    <section id="sports" className="border-y border-[#e2e8f0] bg-[#f5f7fa] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] text-[#8a6723]">
              {UI_COPY.sports.kicker[lang]}
            </p>
            <h2 className="font-display-adaptive mt-2.5 text-3xl font-bold tracking-tight text-[#0b1d35] sm:text-4xl [text-wrap:balance]">
              {UI_COPY.sports.title[lang]}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#526275]">
              {UI_COPY.sports.description[lang]}
            </p>
          </div>

          {/* Interactive Category Filter Control */}
          <div
            role="group"
            aria-label="Filter sports facilities"
            className="inline-flex flex-wrap gap-1 self-start rounded-lg border border-[#e2e8f0] bg-white p-1 md:self-auto"
          >
            {SPORT_FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveCategory(filter.id)}
                  aria-pressed={isActive}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#0b1d35] text-white'
                      : 'text-[#526275] hover:bg-[#f5f7fa] hover:text-[#0b1d35]'
                  }`}
                >
                  {filter.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* 8-Sport Architectural Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredFacilities.map((facility) => (
            <article
              key={facility.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#e2e8f0] bg-white transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0b1d35]">
                {facility.image ? (
                  <FacilityImage
                    src={facility.image}
                    alt={facility.alt}
                    fallbackTitle={facility.title[lang]}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : facility.blueprintType ? (
                  <SportBlueprint
                    type={facility.blueprintType}
                    dimensions={facility.dimensions}
                  />
                ) : null}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#8a6723] tabular-nums">
                  <span>{facility.index}</span>
                  <span aria-hidden="true" className="text-[#cbd5e1]">
                    ·
                  </span>
                  <span className="text-[#526275]">{facility.categoryLabel[lang]}</span>
                </div>

                <h3 className="mt-2 text-lg font-bold tracking-tight text-[#0b1d35]">
                  {facility.title[lang]}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#526275]">
                  {facility.description[lang]}
                </p>

                <p className="mt-3 border-t border-[#f1f5f9] pt-3 text-xs leading-relaxed text-[#64748b]">
                  {facility.specHighlight[lang]}
                </p>

                <div className="mt-auto pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectFacility(facility.formOptionValue)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0b1d35] transition-colors duration-150 hover:text-[#8a6723]"
                  >
                    <span>{UI_COPY.sports.enquireAction[lang]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
