/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import {
  ABOUT_CHECKLIST,
  CONTACT_INFO,
  GENERATED_IMAGES,
  Language,
  NAV_LINKS,
  PROCESS_STEPS,
  SERVICES,
  TRUST_PILLARS,
  UI_COPY,
} from './data/content';
import { Navbar } from './components/Navbar';
import { FacilityImage } from './components/FacilityImage';
import { SportsShowcase } from './components/SportsShowcase';
import { EnquirySection } from './components/EnquirySection';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [selectedSport, setSelectedSport] = useState<string>('');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleSelectFacility = (formOptionValue: string) => {
    setSelectedSport(formOptionValue);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentYear = new Date().getFullYear();
  const whatsappDirectUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    UI_COPY.floatingWhatsapp.defaultMessage
  )}`;

  return (
    <div className="min-h-screen bg-white text-[#182638]">
      <Navbar lang={lang} onLanguageChange={setLang} />

      <main>
        {/* Hero Section */}
        <section
          id="home"
          className="relative overflow-hidden bg-[#071629] text-white"
        >
          <div className="absolute inset-0">
            <FacilityImage
              src={GENERATED_IMAGES.hero}
              alt="Floodlit multi-sport stadium and championship football turf pitch at twilight"
              fallbackTitle="TENNFO SPORTS Arena"
              loading="eager"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#051324]/95 via-[#07192e]/82 to-[#07192e]/40"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-6xl px-5 pt-6 pb-20 sm:px-6 sm:pt-8 sm:pb-24 md:pb-28">
            {/* Non-sticky top utility row inside Hero: Location, Call & Language Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#d5e0ec] sm:text-sm">
                <span>{CONTACT_INFO.location[lang]}</span>
                <span aria-hidden="true" className="text-white/35">
                  ·
                </span>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="font-semibold text-white tabular-nums transition-colors duration-150 hover:text-[#d7b56d]"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>

              <div
                role="group"
                aria-label="Language selection"
                className="inline-flex rounded-md border border-white/20 bg-[#051324]/60 p-0.5 backdrop-blur-sm"
              >
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`rounded px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                    lang === 'en'
                      ? 'bg-[#d7b56d] text-[#0b1d35]'
                      : 'text-[#d5e0ec] hover:text-white'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLang('ta')}
                  aria-pressed={lang === 'ta'}
                  className={`rounded px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                    lang === 'ta'
                      ? 'bg-[#d7b56d] text-[#0b1d35]'
                      : 'text-[#d5e0ec] hover:text-white'
                  }`}
                >
                  தமிழ்
                </button>
              </div>
            </div>

            {/* Hero Main Statement */}
            <div className="mt-14 max-w-3xl sm:mt-20">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#d7b56d] sm:text-sm">
                {UI_COPY.hero.eyebrow[lang]}
              </p>

              <h1
                className={`font-display-adaptive mt-4 font-bold tracking-tight text-white [text-wrap:balance] ${
                  lang === 'en'
                    ? 'text-[clamp(2.75rem,6vw,4.75rem)] leading-[1.03]'
                    : 'text-[clamp(2.1rem,4.4vw,3.5rem)] leading-[1.18]'
                }`}
              >
                {UI_COPY.hero.headlinePrefix[lang]}
                <span className="text-[#d7b56d]">
                  {UI_COPY.hero.headlineAccent[lang]}
                </span>
                {UI_COPY.hero.headlineSuffix[lang]}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#e1e8f0] sm:text-lg">
                {UI_COPY.hero.description[lang]}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#d7b56d] px-6 py-3.5 text-sm font-bold text-[#0b1d35] whitespace-nowrap transition-colors duration-150 hover:bg-[#e2c482]"
                >
                  <span>{UI_COPY.hero.primaryCta[lang]}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#sports"
                  className="inline-flex items-center justify-center rounded-md border border-white/40 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:border-white hover:bg-white/10"
                >
                  {UI_COPY.hero.secondaryCta[lang]}
                </a>
              </div>

              {/* Clean unboxed capability strip */}
              <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#d5e0ec] sm:text-sm">
                {UI_COPY.hero.highlights.map((item, idx) => (
                  <span key={item.en} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="mr-3 hidden text-white/30 sm:inline"
                      >
                        ·
                      </span>
                    )}
                    <Check className="h-3.5 w-3.5 text-[#d7b56d]" strokeWidth={2.6} />
                    <span>{item[lang]}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="relative z-10 h-1 w-full bg-gradient-to-r from-[#d7b56d] via-[#d7b56d]/45 to-transparent"
          />
        </section>

        {/* Full-Width Trust & Delivery Strip */}
        <div className="bg-[#0b1d35] text-white">
          <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-white/10 px-5 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {TRUST_PILLARS.map((pillar, index) => (
              <div
                key={pillar.id}
                className={`py-6 ${
                  index % 2 === 1 ? 'pl-5 lg:pl-7' : 'pr-4 lg:pr-6'
                } ${index > 0 ? 'lg:pl-7' : 'lg:pl-0'}`}
              >
                <div className="text-sm font-bold tracking-wide text-[#d7b56d]">
                  {pillar.title[lang]}
                </div>
                <div className="mt-1 text-xs leading-relaxed text-[#c6d3e1] sm:text-sm">
                  {pillar.subtitle[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* About Section */}
        <section id="about" className="bg-white py-20 md:py-24">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-14">
            <div className="relative overflow-hidden rounded-lg bg-[#0b1d35] lg:col-span-6">
              <FacilityImage
                src={GENERATED_IMAGES.about}
                alt="Turnkey multi-sport complex featuring acrylic tennis courts, turf pitch, floodlights and clubhouse"
                fallbackTitle="Turnkey Sports Facility"
                className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071629]/95 via-[#071629]/70 to-transparent p-6 pt-16">
                <p className="max-w-sm text-sm font-semibold leading-snug text-white sm:text-base">
                  {UI_COPY.about.photoCaption[lang]}
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.14em] text-[#8a6723]">
                {UI_COPY.about.kicker[lang]}
              </p>
              <h2 className="font-display-adaptive mt-2.5 text-3xl font-bold tracking-tight text-[#0b1d35] sm:text-4xl [text-wrap:balance]">
                {UI_COPY.about.title[lang]}
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#33465c]">
                {UI_COPY.about.lead[lang]}
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#526275]">
                {UI_COPY.about.body[lang]}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-3.5 border-y border-[#e2e8f0] py-6 sm:grid-cols-2">
                {ABOUT_CHECKLIST.map((item) => (
                  <div
                    key={item.en}
                    className="flex items-center gap-2.5 text-sm font-semibold text-[#182638]"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-[#8a6723]"
                      strokeWidth={2.5}
                    />
                    <span>{item[lang]}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0b1d35] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#132d4d]"
                >
                  <span>{UI_COPY.about.cta[lang]}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Sports Facilities Section */}
        <SportsShowcase lang={lang} onSelectFacility={handleSelectFacility} />

        {/* Services Section — Asymmetric Editorial Layout */}
        <section id="services" className="bg-white py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.14em] text-[#8a6723]">
                {UI_COPY.services.kicker[lang]}
              </p>
              <h2 className="font-display-adaptive mt-2.5 text-3xl font-bold tracking-tight text-[#0b1d35] sm:text-4xl [text-wrap:balance]">
                {UI_COPY.services.title[lang]}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#526275]">
                {UI_COPY.services.description[lang]}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
              {SERVICES.map((service) => {
                const isFeatured = Boolean(service.featured);
                return (
                  <div
                    key={service.id}
                    className={`flex flex-col justify-between rounded-lg border p-6 sm:p-7 ${
                      isFeatured
                        ? 'border-[#0b1d35]/15 bg-[#f5f7fa] lg:col-span-6'
                        : 'border-[#e2e8f0] bg-white lg:col-span-3'
                    }`}
                  >
                    <div>
                      <span className="text-sm font-bold text-[#8a6723] tabular-nums">
                        {service.index}.
                      </span>
                      <h3 className="mt-3 text-lg font-bold tracking-tight text-[#0b1d35]">
                        {service.title[lang]}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#526275]">
                        {service.description[lang]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Our Approach / Process Section */}
        <section id="process" className="bg-[#0b1d35] py-20 text-white md:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.14em] text-[#d7b56d]">
                {UI_COPY.process.kicker[lang]}
              </p>
              <h2 className="font-display-adaptive mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                {UI_COPY.process.title[lang]}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#c6d3e1]">
                {UI_COPY.process.description[lang]}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.id}
                  className="border-t border-white/20 pt-6"
                >
                  <div className="text-xs font-bold tracking-[0.14em] text-[#d7b56d] tabular-nums">
                    {UI_COPY.process.stepLabel[lang]} {step.stepNumber}
                  </div>
                  <h3 className="mt-3 text-xl font-bold tracking-tight text-white">
                    {step.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#c6d3e1]">
                    {step.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Conversion CTA Band */}
        <section className="bg-gradient-to-r from-[#d7b56d] to-[#ebd6a6] py-14 sm:py-16">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:px-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="font-display-adaptive text-3xl font-bold tracking-tight text-[#0b1d35] sm:text-4xl [text-wrap:balance]">
                {UI_COPY.ctaBand.title[lang]}
              </h2>
              <p className="mt-2 text-base text-[#2b3746]">
                {UI_COPY.ctaBand.description[lang]}
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#0b1d35] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#132d4d]"
            >
              <span>{UI_COPY.ctaBand.button[lang]}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>

        {/* Contact & Enquiry Form */}
        <EnquirySection
          lang={lang}
          selectedSport={selectedSport}
          onSelectedSportChange={setSelectedSport}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-[#071629] py-12 text-[#c4cfdb]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
            <div className="max-w-md">
              <a
                href="#home"
                className="font-display text-xl font-bold tracking-[0.14em] text-white"
              >
                TENNFO SPORTS
              </a>
              <p className="mt-3 text-sm leading-relaxed text-[#9fb2c7]">
                {UI_COPY.footer.description[lang]}
              </p>
            </div>

            <div className="flex flex-col items-start gap-5 md:items-end">
              <nav
                aria-label="Footer navigation"
                className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#d5e0ec]"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    className="transition-colors duration-150 hover:text-[#d7b56d]"
                  >
                    {link.label[lang]}
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-3 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`transition-colors duration-150 ${
                    lang === 'en'
                      ? 'text-[#d7b56d]'
                      : 'text-[#9fb2c7] hover:text-white'
                  }`}
                >
                  English
                </button>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => setLang('ta')}
                  className={`transition-colors duration-150 ${
                    lang === 'ta'
                      ? 'text-[#d7b56d]'
                      : 'text-[#9fb2c7] hover:text-white'
                  }`}
                >
                  தமிழ்
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#9fb2c7] sm:flex-row sm:items-center">
            <span className="tabular-nums">
              © {currentYear} TENNFO SPORTS. {UI_COPY.footer.rights[lang]}
            </span>
            <span>{CONTACT_INFO.location[lang]}</span>
          </div>
        </div>
      </footer>

      {/* Direct WhatsApp Floating Action */}
      <a
        href={whatsappDirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with TENNFO SPORTS on WhatsApp"
        className="fixed right-5 bottom-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#16874a] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#12703d]"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="whitespace-nowrap">
          {UI_COPY.floatingWhatsapp.label[lang]}
        </span>
      </a>
    </div>
  );
}
