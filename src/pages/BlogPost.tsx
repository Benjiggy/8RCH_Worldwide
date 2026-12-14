import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { MEDIA } from '../config/media';

export const BlogPost: React.FC = () => {
  return (
    <>
      <section className="py-[clamp(64px,9vw,120px)] px-[clamp(18px,4vw,54px)] bg-[#2F1B1A] text-[#EFEFC9] border-b border-[#EFEFC9]/12">
        <div className="max-w-[1100px] mx-auto reveal">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 mb-7 text-xs font-extrabold uppercase tracking-widest text-[#EFEFC9]/70 hover:text-[#5A5E27] transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Journal
          </Link>
          <div>
            <span className="arch-tag light">8ARCH Academy · Official Dispatch</span>
          </div>
          <h1 className="font-display mt-5 text-[clamp(32px,4.6vw,64px)] leading-[1.02] font-extrabold text-[#EFEFC9]">
            8ARCH Academy Launches Inaugural Fellowship, Kickstarting Mission to Certify 10,000 Cultural &amp; Talent Architects By 2030
          </h1>
        </div>
      </section>

      <section className="py-[clamp(48px,7vw,96px)] px-[clamp(18px,4vw,54px)] bg-[#EFEFC9]">
        <article className="max-w-[960px] mx-auto">
          <figure className="m-0 mb-12 rounded-2xl overflow-hidden border border-[#2F1B1A]/15 shadow-xl">
            <img
              src={MEDIA.blogCover}
              alt="8ARCH Academy Symposium Auditorium"
              className="w-full max-h-[540px] object-cover"
            />
          </figure>

          <div className="max-w-[740px] mx-auto text-[#2F1B1A] text-lg leading-[1.75] space-y-6">
            <p className="text-xl font-medium text-[#2F1B1A]">
              8ARCH Academy has inaugurated its first fellowship cohort, marking a foundational milestone in its mandate to train and accredit 10,000 professional talent architects, publicists, and cultural strategists across Africa and the diaspora by 2030.
            </p>

            <p className="text-[#3d302e]">
              Combining structured curriculum modules with intimate salons led by senior brand architects, film producers, and international dealmakers, the fellowship bridges high-level creative theory with the commercial realities of intellectual property, luxury endorsements, and global reputation management.
            </p>

            <blockquote className="my-10 p-7 rounded-2xl bg-[#E5E5BC] border-l-4 border-[#640017]">
              <p className="m-0 font-serif-editorial italic text-2xl md:text-3xl text-[#2F1B1A] leading-snug">
                “Your first masterpiece is your own discernment. Talents and luxury houses only entrust you with their legacy when you command the room before they arrive.”
              </p>
              <cite className="block mt-3 text-xs font-extrabold uppercase tracking-widest text-[#640017] not-italic">
                — Amara Okafor-Vance, Founder &amp; Chief Brand Architect
              </cite>
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 my-10">
              <figure className="m-0 rounded-xl overflow-hidden border border-[#2F1B1A]/15 bg-[#E5E5BC]">
                <img
                  src={MEDIA.team1}
                  alt="Amara Okafor-Vance"
                  className="w-full aspect-[3/4] object-cover"
                />
                <figcaption className="p-3.5 text-xs font-bold text-[#2F1B1A]">
                  Amara Okafor-Vance — Chief Brand Architect
                </figcaption>
              </figure>
              <figure className="m-0 rounded-xl overflow-hidden border border-[#2F1B1A]/15 bg-[#E5E5BC]">
                <img
                  src={MEDIA.team2}
                  alt="Julian Mensah"
                  className="w-full aspect-[3/4] object-cover"
                />
                <figcaption className="p-3.5 text-xs font-bold text-[#2F1B1A]">
                  Julian Mensah — Head of Cultural Strategy &amp; PR
                </figcaption>
              </figure>
            </div>

            <p className="text-[#3d302e]">
              Fellows engage directly in live case simulations—from structuring cross-continental fragrance launches to negotiating multi-year ambassadorial pacts and managing high-stakes crisis communications.
            </p>

            <div className="mt-12 p-8 rounded-2xl bg-[#2F1B1A] text-[#EFEFC9]">
              <h2 className="font-display text-lg font-extrabold uppercase tracking-wider text-[#5A5E27] m-0 mb-2">
                About 8ARCH
              </h2>
              <p className="m-0 text-sm text-[#EFEFC9]/80 leading-relaxed">
                8ARCH is a strategic communications, reputation architecture, and cultural influence house helping icons and organizations shape perception and build enduring equity through worldwide brand expression.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-6">
              <Link to="/contact" className="arch-btn olive">
                Inquire About Next Cohort <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link to="/blog" className="arch-btn outline-dark">
                More Monographs
              </Link>
            </div>
          </div>
        </article>
      </section>
    </>
  );
};
