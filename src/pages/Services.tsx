import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Lightbox } from '../components/Lightbox';
import {
  CLIENT_NAMES,
  DETAILED_SERVICES,
  GALLERY_CATEGORIES,
  MEDIA_PARTNERS,
  PHOTO_SHOWCASE,
  PROJECTS,
} from '../data/siteData';

export const Services: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('brand-architecture');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const currentGallery = GALLERY_CATEGORIES[activeCategory]?.images || [];

  return (
    <>
      {/* â”€â”€ Architectural Hero â”€â”€ */}
      <section className="relative overflow-hidden bg-[#2F1B1A] text-[#EFEFC9] py-[clamp(64px,9vw,128px)] px-[clamp(18px,4vw,54px)] border-b border-[#EFEFC9]/12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 reveal">
            <span className="arch-tag light">Disciplines &amp; Archive</span>
            <h1 className="font-display mt-5 text-[clamp(40px,6vw,86px)] leading-[0.95] font-extrabold text-[#EFEFC9]">
              Our Services {' '}
              <span className="font-serif-editorial italic font-semibold text-[#5A5E27]">
                Command
              </span>{' '}
              Culture.
            </h1>
            <p className="mt-6 max-w-[640px] text-[#EFEFC9]/80 text-lg leading-relaxed">
              We merge strategic rigor with sensory flair across five core practicesâ€”moving founders, luxury houses, and institutions from ambition to global cultural sovereignty.
            </p>
          </div>
          <div className="lg:col-span-5 reveal reveal-delay-1">
            <div className="rounded-2xl overflow-hidden border border-[#EFEFC9]/20 shadow-2xl bg-[#1E1110]">
              <img
                src="https://res.cloudinary.com/viqvinrs/image/upload/v1796140306/8arc_23.jpg"
                alt="8ARCH Experiential Architecture"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ Five Integrated Practices Stack â”€â”€ */}
      <section className="py-[clamp(64px,9vw,120px)] px-[clamp(18px,4vw,54px)] bg-[#EFEFC9]">
        <div className="max-w-[1440px] mx-auto">
          <div className="reveal mb-10">
            <span className="arch-tag burgundy"> Creative & Visual Production </span>
            <h2 className="font-display mt-3 text-[clamp(32px,4.5vw,64px)] font-extrabold text-[#2F1B1A]">
              We transform brand ideas into powerful visual experiences. 
            </h2>
          </div>

          <div className="grid gap-6">
            {DETAILED_SERVICES.map((srv) => (
              <article
                key={srv.index}
                className="reveal grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-9 rounded-2xl border border-[#2F1B1A]/15 bg-[#E5E5BC] items-center transition-all hover:border-[#640017] hover:shadow-xl"
              >
                <div className="lg:col-span-4 rounded-xl overflow-hidden aspect-[16/10] bg-[#2F1B1A]">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="px-3 py-1 rounded-full bg-[#640017] text-[#EFEFC9] text-xs font-black tracking-widest">
                        PRACTICE {srv.index}
                      </span>
                      <Link
                        to={`/${srv.linkedSlug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#640017] hover:text-[#2F1B1A] transition"
                      >
                        {srv.linkedProject} <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>

                    <h3 className="font-display mt-4 text-2xl md:text-4xl font-extrabold text-[#2F1B1A]">
                      {srv.title}
                    </h3>
                    <p className="mt-2 text-[#685952] text-base max-w-[640px]">
                      {srv.subtitle}
                    </p>
                  </div>

                  <ul className="flex flex-wrap gap-2 mt-6 p-0 list-none">
                    {srv.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="py-1.5 px-3.5 rounded-full bg-[#EFEFC9] border border-[#2F1B1A]/15 text-[#2F1B1A] text-xs font-bold"
                      >
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ Complete Commission Archive (Projects) â”€â”€ */}
      <section
        id="work"
        className="py-[clamp(64px,9vw,120px)] px-[clamp(18px,4vw,54px)] bg-[#2F1B1A] text-[#EFEFC9] scroll-mt-24"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="reveal mb-12">
            <span className="arch-tag light">02 // Commission Archive</span>
            <h2 className="font-display mt-4 text-[clamp(36px,5.5vw,80px)] leading-[0.96] font-extrabold text-[#EFEFC9]">
              Our Work Is Our{' '}
              <span className="font-serif-editorial italic font-semibold text-[#5A5E27]">
                Monograph.
              </span>
            </h2>
            <p className="max-w-[680px] mt-4 text-[#EFEFC9]/70 text-lg">
              Explore selected case studies spanning haute parfumerie, architectural pavilions, cinema biennales, and executive summits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map((proj, idx) => (
              <article
                key={proj.slug}
                className={`reveal reveal-delay-${(idx % 2) + 1} group min-h-[440px] relative overflow-hidden rounded-2xl border border-[#EFEFC9]/15 bg-[#1E1110]`}
              >
                <Link to={`/${proj.slug}`} className="block min-h-[inherit] h-full">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(30,17,16,0.15) 0%, rgba(30,17,16,0.5) 45%, rgba(30,17,16,0.95) 100%)',
                    }}
                  />

                  <div className="absolute top-5 inset-x-5 flex items-center justify-between z-10">
                    <span className="px-3.5 py-1.5 rounded-full bg-[#1E1110]/85 border border-[#EFEFC9]/20 text-[11px] font-extrabold uppercase tracking-widest text-[#EFEFC9]">
                      {proj.tag}
                    </span>
                    <span className="w-10 h-10 rounded-full bg-[#1E1110]/80 border border-[#EFEFC9]/25 flex items-center justify-center text-[#EFEFC9] group-hover:bg-[#5A5E27] transition">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="absolute bottom-0 inset-x-0 p-7 z-10">
                    <div className="text-xs font-bold uppercase tracking-widest text-[#5A5E27] mb-1.5">
                      {proj.location} Â· {proj.year}
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-extrabold text-[#EFEFC9]">
                      {proj.cardTitle || proj.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#EFEFC9]/75 line-clamp-2">
                      {proj.description}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ Curated AI Exhibition Gallery â”€â”€ */}
      <section className="py-[clamp(64px,9vw,120px)] px-[clamp(18px,4vw,54px)] bg-[#EFEFC9]">
        <div className="max-w-[1440px] mx-auto">
          <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="arch-tag burgundy">03 // Visual Lookbook</span>
              <h2 className="font-display mt-3 text-[clamp(34px,5vw,72px)] leading-none font-extrabold text-[#2F1B1A]">
                8ARCH Visual Archive
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {Object.entries(GALLERY_CATEGORIES).map(([key, cat]) => {
                const active = key === activeCategory;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveCategory(key)}
                    className={`py-2.5 px-5 rounded-full border text-xs font-extrabold uppercase tracking-wider cursor-pointer transition-all ${
                      active
                        ? 'bg-[#640017] text-[#EFEFC9] border-[#640017]'
                        : 'bg-transparent text-[#2F1B1A] border-[#2F1B1A]/20 hover:border-[#640017]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {currentGallery.map((src, idx) => (
              <div
                key={`${activeCategory}-${idx}`}
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#2F1B1A] border border-[#2F1B1A]/15 cursor-pointer shadow-md"
              >
                <img
                  src={src}
                  alt={`${GALLERY_CATEGORIES[activeCategory]?.label} ${idx + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#2F1B1A]/0 group-hover:bg-[#2F1B1A]/35 transition-colors flex items-end p-4">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1 rounded-full bg-[#1E1110]/90 text-[#EFEFC9] text-xs font-bold">
                    Inspect Plate 0{idx + 1}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        images={currentGallery}
        initialIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
      />

      {/* â”€â”€ Editorial Media & Cultural Syndicate Sliders â”€â”€ */}
      <section className="py-16 px-[clamp(18px,4vw,54px)] bg-[#E5E5BC] border-t border-[#2F1B1A]/12">
        <div className="max-w-[1440px] mx-auto space-y-10">
          <div>
            <div className="text-xs font-black uppercase tracking-[0.18em] text-[#640017] mb-3">
              Editorial &amp; Press Syndicate
            </div>
            <div className="overflow-hidden border-t border-b border-[#2F1B1A]/15 py-5 whitespace-nowrap mask-fade-x">
              <div className="flex w-max items-center gap-8 animate-ticker">
                {[0, 1].map((dup) => (
                  <React.Fragment key={dup}>
                    {MEDIA_PARTNERS.map((partner) => (
                      <React.Fragment key={`${dup}-${partner}`}>
                        <span className="font-display text-lg md:text-xl font-bold text-[#2F1B1A]/80">
                          {partner}
                        </span>
                        <span className="text-[#5A5E27] font-black">/</span>
                      </React.Fragment>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="text-xs font-black uppercase tracking-[0.18em] text-[#5A5E27] mb-3">
              Selected Patron Houses
            </div>
            <div className="overflow-hidden border-t border-b border-[#2F1B1A]/15 py-5 whitespace-nowrap mask-fade-x">
              <div className="flex w-max items-center gap-10 animate-ticker-reverse">
                {[0, 1].map((dup) => (
                  <React.Fragment key={dup}>
                    {CLIENT_NAMES.map((client) => (
                      <React.Fragment key={`${dup}-${client}`}>
                        <span className="font-serif-editorial italic text-2xl md:text-3xl font-bold text-[#2F1B1A]">
                          {client}
                        </span>
                        <span className="w-2 h-2 rounded-full bg-[#640017]" />
                      </React.Fragment>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ Visual Strip â”€â”€ */}
      <section className="overflow-hidden py-3 bg-[#1E1110]">
        <div className="flex w-max gap-3 animate-ticker">
          {[0, 1].map((dup) => (
            <React.Fragment key={dup}>
              {PHOTO_SHOWCASE.map((src, idx) => (
                <img
                  key={`${dup}-${idx}`}
                  src={src}
                  alt={dup === 0 ? '8ARCH Archive' : ''}
                  aria-hidden={dup === 1}
                  className="h-[180px] w-[280px] object-cover rounded-lg flex-shrink-0"
                />
              ))}
            </React.Fragment>
          ))}
        </div>
      </section>
    </>
  );
};
