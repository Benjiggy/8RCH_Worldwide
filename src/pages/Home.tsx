import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Layers, Sparkles, ShieldCheck } from 'lucide-react';
import { CountUp } from '../components/CountUp';
import {
  CLIENT_NAMES,
  HERO_SLIDES,
  HOME_SERVICES,
  PHOTO_SHOWCASE,
  PROCESS_STEPS,
  PROJECTS,
} from '../data/siteData';


const HERO_CAPTIONS = [
  {
    code: 'PLATE 01 // CREATIVE DIRECTION',
    title: 'Chiaroscuro & Cultural Authority',
    location: 'Atelier 08 â€” Lagos / Paris',
  },
  {
    code: 'PLATE 02 // EXPERIENTIAL ARCHITECTURE',
    title: 'Spatial Narrative & Sensory Galas',
    location: 'Aurelia & Velours Salon',
  },
  {
    code: 'PLATE 03 // TALENT & ICONOGRAPHY',
    title: 'Sculpting Modern Cultural Icons',
    location: 'Editorial Portrait Studio',
  },
];

export const Home: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  const homeProjects = PROJECTS.filter((p) => p.featuredHome);

  return (
    <>
      {/* â”€â”€ Architectural Asymmetric Split Hero â”€â”€ */}
      <section className="relative bg-[#2F1B1A] text-[#EFEFC9] pt-8 pb-16 px-[clamp(18px,4vw,54px)] overflow-hidden border-b border-[#EFEFC9]/12">
        {/* Ambient Glows */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(circle at 15% 20%, rgba(100, 0, 23, 0.45), transparent 40%),
              radial-gradient(circle at 85% 75%, rgba(90, 94, 39, 0.30), transparent 40%)
            `,
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-4 lg:pt-8">
          {/* Left Column: Editorial Manifesto */}
          <div className="lg:col-span-7 min-w-0 reveal">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#640017]/60 border border-[#EFEFC9]/20 text-xs uppercase tracking-[0.18em] font-bold text-[#EFEFC9]">
              <span className="w-2 h-2 rounded-full bg-[#5A5E27]" />
              PR Â· Build VisibiltyÂ· Create Impact
            </div>

            <h1 className="font-display mt-6 text-[clamp(36px,4.5vw,68px)] leading-[0.98] tracking-tight font-extrabold text-[#EFEFC9]">
              Worldwide{' '}
              <span className="font-serif-editorial italic font-semibold text-[#5A5E27] text-[1.08em]">
                Brand
              </span>
              <br />
              Expression.
            </h1>

            <p className="mt-6 max-w-[580px] text-[#EFEFC9]/80 text-[clamp(16px,1.35vw,20px)] leading-relaxed">
             Ideas deserve visibility. Brands deserve influence. 8ARC is a full-service creative media and marketing agency helping businesses transform ideas into influential brands through strategic storytelling, powerful visuals, and meaningful visibility. We bring creativity and strategy together to help brands communicate their value, connect with their audiences, and stand out in an increasingly competitive world.  {' '}
              <strong className="text-[#EFEFC9] font-semibold">
                unmistakable cultural presence
              </strong>{' '}
              for icons, luxury houses, and category-defining institutions.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="arch-btn olive">
                Start a Project <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link to="/services" className="arch-btn outline-light">
                Explore our Work
              </Link>
            </div>

            {/* Chromatic Signature Bar */}
            <div className="mt-12 pt-8 border-t border-[#EFEFC9]/15 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { hex: '#5A5E27', name: 'Botanical Olive', role: 'Growth & Poise' },
                { hex: '#640017', name: 'Velour Crimson', role: 'Power & Desire' },
                { hex: '#2F1B1A', name: 'Noir Espresso', role: 'Depth & Structure' },
                { hex: '#EFEFC9', name: 'Travertine Cream', role: 'Clarity & Light' },
              ].map((swatch) => (
                <div key={swatch.hex} className="flex items-center gap-3">
                  <span
                    className="w-8 h-8 rounded-lg border border-[#EFEFC9]/25 flex-shrink-0 shadow-inner"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div>
                    <div className="text-[11px] font-black tracking-widest text-[#EFEFC9]">
                      {swatch.hex}
                    </div>
                    <div className="text-[11px] text-[#EFEFC9]/55">{swatch.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Arch-Framed AI Visual Showcase */}
          <div className="lg:col-span-5 reveal reveal-delay-1">
            <div className="relative mx-auto max-w-[480px] pl-2">
              {/* Floating Emblem Badge */}
              <div className="absolute -top-4 right-4 z-20 w-20 h-20 rounded-2xl bg-[#1E1110] border border-[#EFEFC9]/25 p-2 shadow-2xl flex items-center justify-center">
                <img
                  src="https://res.cloudinary.com/viqvinrs/image/upload/v1796140308/8arc_11.jpg"
                  alt="8ARCH Emblem"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Main Arch Viewport */}
              <div className="relative aspect-[4/5] rounded-t-[180px] rounded-b-2xl overflow-hidden border-2 border-[#EFEFC9]/20 shadow-[0_32px_90px_rgba(0,0,0,0.55)] bg-[#1E1110]">
                {HERO_SLIDES.map((src, idx) => (
                  <img
                    key={src}
                    src="https://res.cloudinary.com/viqvinrs/image/upload/v1796140306/8arc_22.jpg"
                    alt={HERO_CAPTIONS[idx]?.title || '8ARCH Visual'}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ${
                      idx === activeSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                    }`}
                  />
                ))}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(30,17,16,0.05) 40%, rgba(30,17,16,0.92) 100%)',
                  }}
                />

                {/* Slide Caption Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex items-end justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#5A5E27] block">
                      {HERO_CAPTIONS[activeSlide]?.code}
                    </span>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-[#EFEFC9] mt-1">
                      {HERO_CAPTIONS[activeSlide]?.title}
                    </h3>
                    <p className="text-xs text-[#EFEFC9]/65 mt-0.5">
                      {HERO_CAPTIONS[activeSlide]?.location}
                    </p>
                  </div>

                  {/* Slide Selector Dots */}
                  <div className="flex gap-2">
                    {HERO_SLIDES.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`View slide ${idx + 1}`}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === activeSlide
                            ? 'w-7 bg-[#5A5E27]'
                            : 'w-2 bg-[#EFEFC9]/35 hover:bg-[#EFEFC9]/60'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Ticker */}
        <div
          className="relative z-10 max-w-[1440px] w-full mt-14 mx-auto overflow-hidden pt-5 border-t border-[#EFEFC9]/12 whitespace-nowrap mask-fade-x"
          aria-hidden="true"
        >
          <div className="flex w-max items-center gap-10 animate-ticker">
            {[0, 1].map((dup) => (
              <React.Fragment key={dup}>
                {[
                  'ARCHITECTING REPUTATION',
                  'SCULPTING CULTURAL PRESENCE',
                  'SENSORY BRAND SYSTEMS',
                  'GLOBAL TALENT SYNDICATION',
                  'WORLDWIDE BRAND EXPRESSION',
                ].map((phrase) => (
                  <React.Fragment key={`${dup}-${phrase}`}>
                    <span className="text-xs md:text-sm font-extrabold tracking-[0.22em] text-[#EFEFC9]/55 uppercase">
                      {phrase}
                    </span>
                    <span className="w-2 h-2 rotate-45 bg-[#640017]" />
                  </React.Fragment>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ Thesis & Studio Still-Life Section â”€â”€ */}
      <section className="py-[clamp(72px,9vw,136px)] px-[clamp(18px,4vw,54px)] bg-[#EFEFC9]">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 reveal">
              <span className="arch-tag burgundy">01 // The 8ARCH Thesis</span>
              <h2 className="font-display mt-5 text-[clamp(32px,4.6vw,64px)] leading-[0.98] font-extrabold text-[#2F1B1A]">
                Your brand has something to say.{' '}
                <span className="font-serif-editorial italic font-semibold text-[#640017]">
                 Make sure people see it.
                </span>{' '}
                
              </h2>
              <p className="mt-6 text-[#685952] text-lg leading-relaxed">
               
            We produce compelling photography, video and visual content that communicates the character and value of your brand. Brand Strategy & Creative
            Direction We help shape how your brand looks, communicates and connects with its audience. Marketing & Campaign Development 
            We develop creative marketing approaches and campaigns that bring your brand closer to the people who matter. Digital & Social Media Marketing 
            We help businesses build a consistent digital presence and communicate effectively across relevant platforms. Advertising & Brand Communication 
            We develop advertising concepts and creative communication that help brands capture attention and express their value. Visibility Solutions 
            We bring creative and marketing disciplines together to strengthen brand presence and recognition.   
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-[#E5E5BC] border border-[#2F1B1A]/12">
                  <Compass className="w-5 h-5 text-[#640017] mb-2.5" />
                  <h3 className="font-display text-base font-bold text-[#2F1B1A]">
                    Narrative Precision
                  </h3>
                  <p className="text-sm text-[#685952] mt-1">
                    Positioning frameworks that command tier-1 editorial rooms and boardroom conviction.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#E5E5BC] border border-[#2F1B1A]/12">
                  <Layers className="w-5 h-5 text-[#5A5E27] mb-2.5" />
                  <h3 className="font-display text-base font-bold text-[#2F1B1A]">
                    Sensory Cohesion
                  </h3>
                  <p className="text-sm text-[#685952] mt-1">
                    Visual, spatial, and digital touchpoints unified under one iconic aesthetic code.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 reveal reveal-delay-1">
              <div className="relative rounded-2xl overflow-hidden border border-[#2F1B1A]/15 shadow-[0_24px_70px_rgba(47,27,26,0.18)] bg-[#2F1B1A]">
                <img
                  src="https://res.cloudinary.com/viqvinrs/image/upload/v1796138865/8arc_5.png"
                  alt="8ARCH Studio Materiality & Botanicals"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="p-5 bg-[#2F1B1A] text-[#EFEFC9] flex flex-wrap items-center justify-between gap-4 text-xs">
                  <span className="font-bold uppercase tracking-[0.16em] text-[#5A5E27]">
                    FIG 1.0 â€” MATERIALITY &amp; CHROMATIC STUDY
                  </span>
                  <span className="text-[#EFEFC9]/65">
                    Anthurium Crimson Â· Travertine Â· Oxidized Olive
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Architectural Ledger Metrics */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-4 rounded-2xl overflow-hidden border border-[#2F1B1A]/16 bg-[#E5E5BC]">
            <div className="reveal p-8 border-b md:border-b-0 md:border-r border-[#2F1B1A]/14">
              <span className="text-[11px] font-black uppercase tracking-[0.16em] text-[#640017] block mb-3">
                01 / TENURE
              </span>
              <CountUp target={8} suffix="+" />
              <span className="block mt-2 text-xs uppercase tracking-wider font-bold text-[#685952]">
                Years Architecting Culture
              </span>
            </div>
            <div className="reveal reveal-delay-1 p-8 border-b md:border-b-0 md:border-r border-[#2F1B1A]/14">
              <span className="text-[11px] font-black uppercase tracking-[0.16em] text-[#5A5E27] block mb-3">
                02 /PRACTICE
              </span>
              <CountUp target={6} />
              <span className="block mt-2 text-xs uppercase tracking-wider font-bold text-[#685952]">
                Integrated Creative Pillars
              </span>
            </div>
            <div className="reveal reveal-delay-2 p-8 border-b md:border-b-0 md:border-r border-[#2F1B1A]/14">
              <span className="text-[11px] font-black uppercase tracking-[0.16em] text-[#640017] block mb-3">
                03 / FOOTPRINT
              </span>
              <CountUp target={14} />
              <span className="block mt-2 text-xs uppercase tracking-wider font-bold text-[#685952]">
                Global Cultural Markets
              </span>
            </div>
            <div className="reveal reveal-delay-3 p-8 bg-[#2F1B1A] text-[#EFEFC9] flex flex-col justify-between">
              <span className="text-[11px] font-black uppercase tracking-[0.16em] text-[#5A5E27] block">
                04 / MANDATE
              </span>
              <div className="font-serif-editorial italic text-3xl md:text-4xl font-semibold text-[#EFEFC9] my-2">
                â€œImpossible to ignore.â€
              </div>
              <span className="text-xs uppercase tracking-wider font-bold text-[#EFEFC9]/60">
                The 8ARCH Standard
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ Six Pillars of Brand Architecture (Services) â”€â”€ */}
      <section
        id="services"
        className="py-[clamp(72px,9vw,136px)] px-[clamp(18px,4vw,54px)] bg-[#E5E5BC] border-t border-[#2F1B1A]/12"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="arch-tag">02 // Core Disciplines</span>
              <h2 className="font-display mt-4 text-[clamp(36px,5.2vw,76px)] leading-[0.95] font-extrabold text-[#2F1B1A]">
                Start A Project.
                <br />
                <span className="font-serif-editorial italic font-semibold text-[#640017]">
                  Explore Our Work.
                </span>
              </h2>
            </div>
            <p className="max-w-[460px] text-[#685952] text-base md:text-lg">
             Your brand has something to say. Make sure people see it. Having a high-quality product or service is only part of building a successful brand. 
             The way people discover, perceive, and connect with your business matters just as much. 
             In a world filled with information, attention is valuable. Brands need more than visibility; they need the right message, 
             the right presentation, and a clear sense of direction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOME_SERVICES.map((srv, idx) => (
              <Link
                key={srv.num}
                to="/services"
                className={`reveal reveal-delay-${(idx % 3) + 1} group flex flex-col rounded-2xl border border-[#2F1B1A]/15 bg-[#EFEFC9] overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-[#640017] hover:shadow-[0_28px_70px_rgba(47,27,26,0.16)]`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#2F1B1A]">
                  <img
                    src="src={srv.image}"
                    alt={srv.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#2F1B1A]/85 backdrop-blur-md text-[#EFEFC9] text-xs font-black tracking-widest border border-[#EFEFC9]/15">
                    PILLAR {srv.num}
                  </div>
                </div>

                <div className="p-7 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-[#2F1B1A] group-hover:text-[#640017] transition-colors">
                      {srv.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#685952] leading-relaxed">
                      {srv.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#2F1B1A]/10 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#2F1B1A] group-hover:text-[#640017]">
                    <span>Explore Discipline</span>
                    <span className="w-8 h-8 rounded-full bg-[#2F1B1A] text-[#EFEFC9] flex items-center justify-center group-hover:bg-[#640017] transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Selected Houses & Partners Marquee */}
          <div className="mt-14 pt-8 border-t border-b border-[#2F1B1A]/15 py-6 overflow-hidden whitespace-nowrap mask-fade-x">
            <div className="flex w-max items-center gap-10 animate-ticker">
              {[0, 1].map((dup) => (
                <React.Fragment key={dup}>
                  {CLIENT_NAMES.map((client) => (
                    <React.Fragment key={`${dup}-${client}`}>
                      <span className="font-display text-xl md:text-2xl font-extrabold text-[#2F1B1A]/80">
                        {client}
                      </span>
                      <span className="text-[#640017] font-serif-editorial italic text-2xl">
                        âœ¦
                      </span>
                    </React.Fragment>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ Selected Monographs (Portfolio Bento) â”€â”€ */}
      <section
        id="work"
        className="py-[clamp(72px,9vw,136px)] px-[clamp(18px,4vw,54px)] bg-[#2F1B1A] text-[#EFEFC9]"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="arch-tag light">03 // Selected Archive</span>
              <h2 className="font-display mt-4 text-[clamp(36px,5.4vw,80px)] leading-[0.95] font-extrabold text-[#EFEFC9]">
                Creative  &amp;{' '}
                <span className="font-serif-editorial italic font-semibold text-[#5A5E27]">
                  Visual Production.
                </span>
              </h2>
            </div>
            <Link to="/services#work" className="arch-btn olive self-start md:self-auto">
              View Full Archive <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {homeProjects.map((project, idx) => {
              const colSpan =
                idx === 0
                  ? 'lg:col-span-7'
                  : idx === 1
                  ? 'lg:col-span-5'
                  : idx === 2
                  ? 'lg:col-span-5'
                  : 'lg:col-span-7';
              return (
                <article
                  key={project.slug}
                  className={`${colSpan} reveal group relative min-h-[460px] md:min-h-[520px] rounded-2xl overflow-hidden bg-[#1E1110] border border-[#EFEFC9]/15`}
                >
                  <Link to={`/${project.slug}`} className="block h-full w-full">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(30,17,16,0.15) 0%, rgba(30,17,16,0.55) 45%, rgba(30,17,16,0.95) 100%)',
                      }}
                    />

                    {/* Top Meta Bar */}
                    <div className="absolute top-5 inset-x-5 flex items-center justify-between gap-3 z-10">      
                      <span className="px-3.5 py-1.5 rounded-full bg-[#1E1110]/80 backdrop-blur-md border border-[#EFEFC9]/20 text-[11px] font-extrabold uppercase tracking-widest text-[#EFEFC9]">
                        {project.tag}
                      </span>
                      <span className="w-11 h-11 rounded-full bg-[#1E1110]/80 border border-[#EFEFC9]/25 flex items-center justify-center text-[#EFEFC9] group-hover:bg-[#5A5E27] group-hover:border-[#5A5E27] transition-all">
                        <ArrowUpRight className="w-5 h-5" />
                      </span>
                    </div>

                    {/* Bottom Case Study Details */}
                    <div className="absolute bottom-0 inset-x-0 p-7 md:p-9 z-10">
                      <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#5A5E27] mb-2">
                        {project.location} â€” {project.year}
                      </div>
                      <h3 className="font-display text-2xl md:text-4xl font-extrabold text-[#EFEFC9] leading-tight">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 max-w-[520px] text-sm md:text-base text-[#EFEFC9]/75 line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* â”€â”€ AI Visual Lookbook Strip â”€â”€ */}
     <section className="overflow-hidden py-3 bg-[#1E1110] border-t border-b border-[#EFEFC9]/10">
        <div className="flex w-max gap-3 animate-ticker">
          {[0, 1].map((dup) => (
            <React.Fragment key={dup}>
              {PHOTO_SHOWCASE.map((src, idx) => (
                <img
                  key={`${dup}-${idx}`}
                  src={src}
                  alt={dup === 0 ? `8ARCH Visual Study ${idx + 1}` : ''}
                  aria-hidden={dup === 1}
                  className="h-[220px] md:h-[280px] w-[340px] object-cover rounded-xl flex-shrink-0 border border-[#EFEFC9]/10 transition duration-300 hover:brightness-110"
                />
              ))}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* â”€â”€ Architectural Methodology (How We Work) â”€â”€ */}
      <section
        id="process"
        className="py-[clamp(72px,9vw,136px)] px-[clamp(18px,4vw,54px)] bg-[#EFEFC9]"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-7 reveal">
              <span className="arch-tag burgundy">04 // Methodology</span>
              <h2 className="font-display mt-4 text-[clamp(36px,5.2vw,76px)] leading-[0.95] font-extrabold text-[#2F1B1A]">
                Excavate. Architect.
                <br />
                <span className="font-serif-editorial italic font-semibold text-[#5A5E27]">
                  Orchestrate. Resonate.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5 reveal">
              <p className="text-[#685952] text-lg m-0">
                A clinical four-stage protocol engineered to transform raw brand ambition into enduring worldwide cultural authority.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={step.num}
                className={`reveal reveal-delay-${idx} rounded-2xl p-7 border border-[#2F1B1A]/15 bg-[#E5E5BC] flex flex-col justify-between min-h-[300px] transition-all hover:bg-[#2F1B1A] hover:text-[#EFEFC9] group`}
              >
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#640017] text-[#EFEFC9] text-xs font-black tracking-widest">
                    PHASE {step.num}
                  </span>
                  <Sparkles className="w-4 h-4 text-[#5A5E27]" />
                </div>

                <div className="my-8">
                  <h3 className="font-display text-3xl font-extrabold">{step.title}</h3>
                  <p className="mt-3 text-sm text-[#685952] group-hover:text-[#EFEFC9]/75 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="h-1 w-12 rounded-full bg-[#5A5E27] group-hover:w-full transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ Commission CTA Banner â”€â”€ */}
      <section
        id="contact"
        className="pb-[clamp(72px,9vw,136px)] px-[clamp(18px,4vw,54px)] bg-[#EFEFC9]"
      >
        <div className="max-w-[1440px] mx-auto">
          <div
            className="reveal relative rounded-3xl p-8 md:p-16 text-[#EFEFC9] overflow-hidden border border-[#2F1B1A]/20 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            style={{
              background:
                'linear-gradient(135deg, #640017 0%, #2F1B1A 60%, #1E1110 100%)',
            }}
          >
            <div className="lg:col-span-8 relative z-10">
              <span className="arch-tag light">
                <ShieldCheck className="w-3.5 h-3.5" /> New Commissions â€” 2026/2027
              </span>
              <h2 className="font-display mt-5 text-[clamp(38px,6vw,84px)] leading-[0.94] font-extrabold text-[#EFEFC9]">
                Command Your Cultural Territory.
              </h2>
              <p className="mt-5 max-w-[580px] text-[#EFEFC9]/80 text-lg">
                Partner with 8ARCH to architect a narrative, visual identity, and global presence that renders your brand impossible to ignore.
              </p>
            </div>

            <div className="lg:col-span-4 relative z-10 flex flex-col sm:flex-row lg:flex-col gap-3.5 lg:items-end">
              <Link to="/contact" className="arch-btn olive w-full sm:w-auto justify-center">
                Initiate a Consultation <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href="mailto:concierge@8arch.studio"
                className="arch-btn outline-light w-full sm:w-auto justify-center"
              >
                concierge@8arch.studio
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
