import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Lightbox } from '../components/Lightbox';
import { MEDIA } from '../config/media';
import { BRAND_VALUES, STAFF_MEMBERS, STAFF_PHOTOS } from '../data/siteData';

export const About: React.FC = () => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <>
      {/* ── Architectural Hero ── */}
      <section className="relative overflow-hidden bg-[#2F1B1A] text-[#EFEFC9] py-[clamp(64px,9vw,128px)] px-[clamp(18px,4vw,54px)] border-b border-[#EFEFC9]/12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 reveal">
            <span className="arch-tag light">ABOUT US</span>
            <h1 className="font-display mt-5 text-[clamp(40px,6vw,86px)] leading-[0.95] font-extrabold text-[#EFEFC9]">
              We Believe{' '}
              <span className="font-serif-editorial italic font-semibold text-[#5A5E27]">
                Every Great Idea 
              </span>{' '}
              Deserves Visibility.
            </h1>
            <p className="mt-6 max-w-[640px] text-[#EFEFC9]/80 text-lg leading-relaxed">
             8ARC is a creative media and marketing agency built around one central belief: 
             the value of a brand should never be limited by how many people know about it. 
             We work with businesses,
              set up brands and emerging companies to transform ideas into meaningful brand experiences through creative media, strategic marketing, and visual storytelling. 
             Our work is driven by the understanding that visibility is more than simply being seen. It is about communicating value, creating recognition, 
             and building meaningful connections between brands and their audiences. 
            </p>
          </div>
          <div className="lg:col-span-5 reveal reveal-delay-1">
            <div className="rounded-2xl overflow-hidden border border-[#EFEFC9]/20 shadow-2xl bg-[#1E1110]">
              <img
                src="https://res.cloudinary.com/viqvinrs/image/upload/v1796140308/8arc_12.jpg"
                alt="8ARCH Creative Direction"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Origins & Philosophy Split ── */}
      <section className="py-[clamp(64px,9vw,120px)] px-[clamp(18px,4vw,54px)] bg-[#EFEFC9]">
        <div className="max-w-[1440px] mx-auto">
          <span className="arch-tag burgundy reveal">01 // WHAT WE BELIEVE</span>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-8 items-start">
            <div className="lg:col-span-7 grid gap-5">
              <article className="reveal p-8 rounded-2xl border border-[#2F1B1A]/15 bg-[#E5E5BC]">
                <span className="text-xs font-black uppercase tracking-widest text-[#640017]">
                  ACT I — THE ORIGIN
                </span>
                <h3 className="font-display mt-2 text-2xl md:text-3xl font-extrabold text-[#2F1B1A]">
                  Creativity Should Have Purpose. 
                </h3>
                <p className="mt-3 text-[#685952] leading-relaxed">
                  8ARCH was born from a singular conviction: the most magnetic brands in the world do not merely advertise—they build worlds. We set out to give visionary founders, luxury houses, and cultural icons the structural narrative and aesthetic permanence they deserve.
                </p>
              </article>

              <article className="reveal reveal-delay-1 p-8 rounded-2xl border border-[#2F1B1A]/15 bg-[#E5E5BC]">
                <span className="text-xs font-black uppercase tracking-widest text-[#5A5E27]">
                  ACT II — THE COLLECTIVE
                </span>
                <h3 className="font-display mt-2 text-2xl md:text-3xl font-extrabold text-[#2F1B1A]">
                  Every Creative Decision Should Communicate Something Meaningful. 
                </h3>
                <p className="mt-3 text-[#685952] leading-relaxed">
                  Our principals bring together backgrounds in tier-1 journalism, luxury fashion PR, architectural curation, and talent dealmaking. Whether orchestrating a Milan Design Week pavilion or a Lagos film premiere, our standard remains clinical excellence.
                </p>
              </article>

              <article className="reveal reveal-delay-2 p-8 rounded-2xl border border-[#2F1B1A]/15 bg-[#E5E5BC]">
                <span className="text-xs font-black uppercase tracking-widest text-[#640017]">
                  ACT III — THE HORIZON
                </span>
                <h3 className="font-display mt-2 text-2xl md:text-3xl font-extrabold text-[#2F1B1A]">
                  Visibility Should Create Value.
                </h3>
                <p className="mt-3 text-[#685952] leading-relaxed">
                  From West Africa’s fastest-growing creative epicenters to global luxury capitals, 8ARCH bridges regional authenticity with universal editorial prestige.
                </p>
              </article>
            </div>

            <div className="lg:col-span-5 grid gap-5">
              <div className="reveal rounded-2xl overflow-hidden border border-[#2F1B1A]/15 shadow-lg">
                <img
                  src="https://res.cloudinary.com/viqvinrs/image/upload/v1796140307/8arc_20.png"
                  alt="8ARCH Materiality & Botanicals"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <div className="reveal reveal-delay-1 rounded-2xl overflow-hidden border border-[#2F1B1A]/15 shadow-lg">
                <img
                  src="https://res.cloudinary.com/viqvinrs/image/upload/v1796138862/8arc_7.jpg"
                  alt="8ARCH Brand Identity Monoliths"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Chromatic Identity System Showcase (Uploaded Reference Integration) ── */}
      <section className="py-[clamp(64px,8vw,112px)] px-[clamp(18px,4vw,54px)] bg-[#2F1B1A] text-[#EFEFC9]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 reveal">
            <span className="arch-tag light">02 // WHY WE EXIST</span>
            <h2 className="font-display mt-4 text-[clamp(34px,4.8vw,68px)] leading-[0.96] font-extrabold text-[#EFEFC9]">
              We Exist For &amp; You.
            </h2>
            <p className="mt-5 text-[#EFEFC9]/75 text-lg max-w-[540px] leading-relaxed">
             Every day, businesses introduce valuable products, services, and ideas into the world. 
             Yet many struggle to communicate what makes them different. We exist to help bridge that gap.
              By bringing creative thinking and strategic execution together, we help brands present themselves with greater clarity, confidence, and distinction.  
            </p>
            <div className="mt-8 p-5 rounded-2xl bg-[#1E1110] border border-[#EFEFC9]/15 inline-flex items-center gap-5">
              <img
                src={MEDIA.logo}
                alt="8ARCH Emblem"
                className="w-20 h-20 object-contain"
              />
              <div>
                <div className="font-display font-extrabold text-xl text-[#EFEFC9]">
                  8ARCH ORBITAL EMBLEM
                </div>
                <div className="text-xs uppercase tracking-[0.16em] text-[#5A5E27] font-bold mt-1">
                  Worldwide Brand Expression
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 reveal reveal-delay-1 grid grid-cols-2 gap-4 max-w-[520px] w-full mx-auto">
            <div className="aspect-square rounded-2xl bg-[#5A5E27] p-6 flex flex-col justify-between shadow-xl border border-[#EFEFC9]/20">
              <span className="text-xs uppercase tracking-widest text-[#EFEFC9]/75 font-bold">
                Botanical Olive
              </span>
              <span className="font-display font-extrabold text-2xl md:text-3xl tracking-wider text-[#EFEFC9]">
                #5A5E27
              </span>
            </div>
            <div className="aspect-square rounded-2xl bg-[#640017] p-6 flex flex-col justify-between shadow-xl border border-[#EFEFC9]/20">
              <span className="text-xs uppercase tracking-widest text-[#EFEFC9]/75 font-bold">
                Velour Crimson
              </span>
              <span className="font-display font-extrabold text-2xl md:text-3xl tracking-wider text-[#EFEFC9]">
                #640017
              </span>
            </div>
            <div className="aspect-square rounded-2xl bg-[#2F1B1A] p-6 flex flex-col justify-between shadow-xl border border-[#EFEFC9]/30">
              <span className="text-xs uppercase tracking-widest text-[#EFEFC9]/75 font-bold">
                Noir Espresso
              </span>
              <span className="font-display font-extrabold text-2xl md:text-3xl tracking-wider text-[#EFEFC9]">
                #2F1B1A
              </span>
            </div>
            <div className="aspect-square rounded-2xl bg-[#EFEFC9] p-6 flex flex-col justify-between shadow-xl border border-[#2F1B1A]/15">
              <span className="text-xs uppercase tracking-widest text-[#640017]/75 font-bold">
                Travertine Cream
              </span>
              <span className="font-display font-extrabold text-2xl md:text-3xl tracking-wider text-[#640017]">
                #EFEFC9
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Principals & Leadership Portraits (AI Generated) ── */}
      <section className="py-[clamp(64px,9vw,120px)] px-[clamp(18px,4vw,54px)] bg-[#E5E5BC]">
        <div className="max-w-[1440px] mx-auto">
          <div className="reveal mb-10">
            <span className="arch-tag">03 // Leadership &amp; Atelier</span>
            <h2 className="font-display mt-3 text-[clamp(36px,5.2vw,76px)] leading-none font-extrabold text-[#2F1B1A]">
              8ARC. We build visibility. We create impact. 
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STAFF_MEMBERS.map((member, idx) => (
              <div
                key={member.name}
                onClick={() => setLightboxIdx(idx)}
                className="reveal group cursor-pointer rounded-2xl overflow-hidden bg-[#EFEFC9] border border-[#2F1B1A]/15 shadow-md transition-all hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#2F1B1A]">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-extrabold text-[#2F1B1A]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#640017] mt-1">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        images={STAFF_PHOTOS}
        initialIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
      />

      {/* ── Four Tenets (Values) ── */}
      <section className="py-[clamp(64px,9vw,120px)] px-[clamp(18px,4vw,54px)] bg-[#EFEFC9] border-t border-[#2F1B1A]/12">
        <div className="max-w-[1440px] mx-auto">
          <div className="reveal max-w-[780px] mb-12">
            <span className="arch-tag burgundy">04 // WHAT WE BELIEVE</span>
            <h2 className="font-display mt-4 text-[clamp(32px,4.8vw,68px)] leading-[0.98] font-extrabold text-[#2F1B1A]">
              Being Seen Matters. But Being Remembered Matters Even More.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BRAND_VALUES.map((val, idx) => (
              <article
                key={val.index}
                className={`reveal reveal-delay-${idx} min-h-[260px] rounded-2xl border border-[#2F1B1A]/15 bg-[#E5E5BC] p-7 flex flex-col justify-between`}
              >
                <span className="text-xs font-black tracking-widest text-[#640017]">
                  TENET {val.index}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-[#2F1B1A]">
                    {val.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#685952] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link to="/contact" className="arch-btn burgundy">
              Commission the 8ARCH Team <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
