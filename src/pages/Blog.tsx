import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { MEDIA } from '../config/media';

export const Blog: React.FC = () => {
  const articles = [
    {
      slug: '/blog-tgm-academy-first-cohort',
      tag: '8ARCH Academy · Monograph 01',
      date: 'Autumn 2026',
      title:
        '8ARCH Academy Launches Inaugural Fellowship to Certify 10,000 Cultural & Talent Architects By 2030',
      excerpt:
        'Uniting global brand strategists, film directors, and executive agents to formalize the business of creative representation across Africa and the diaspora.',
      image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796138865/8arc_8.jpg",
    },
    {
      slug: '/project-maison-velours',
      tag: 'Sensory Direction · Monograph 02',
      date: 'Autumn 2026',
      title:
        'Chiaroscuro & Velour: Why Tactile Scenography Is Replacing Traditional Digital PR',
      excerpt:
        'Inside our Paris and Lagos olfactory salons for Maison Velours, exploring how physical architecture drives exponential earned media.',
      image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796138865/8arc_3.png"
    },
    {
      slug: '/project-aurelia-pavilion',
      tag: 'Spatial Strategy · Monograph 03',
      date: 'Summer 2026',
      title:
        'Designing Temporary Monuments: Lessons from the Aurelia Travertine Pavilion in Milan',
      excerpt:
        'How interlocking arches in warm cream stone and oxidized olive bronze became the most photographed cultural forum of the season.',
      image: "https://res.cloudinary.com/viqvinrs/image/upload/v1796140306/8arc_25.jpg",
    },
  ];

  return (
    <>
      <section className="py-[clamp(64px,9vw,128px)] px-[clamp(18px,4vw,54px)] bg-[#2F1B1A] text-[#EFEFC9] border-b border-[#EFEFC9]/12">
        <div className="max-w-[1440px] mx-auto reveal">
          <span className="arch-tag light"> Portfolio </span>
          <h1 className="font-display mt-5 max-w-[1000px] text-[clamp(42px,6.2vw,88px)] leading-[0.95] font-extrabold text-[#EFEFC9]">
            Our portfolio highlights{' '}
            <span className="font-serif-editorial italic font-semibold text-[#5A5E27]">
              the Creative
            </span>{' '}
            &amp; Thinking.
          </h1>
          <p className="mt-6 max-w-[680px] text-[#EFEFC9]/75 text-lg">
          we visualize production, and strategic execution behind the work we do.
          From commercial photography to brand campaigns and visual storytelling, 
          we approach every project with an understanding of its purpose and audience. 
          </p>
        </div>
      </section>

      <section className="py-[clamp(64px,9vw,120px)] px-[clamp(18px,4vw,54px)] bg-[#EFEFC9]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-7">
          {articles.map((art, idx) => (
            <Link
              key={art.title}
              to={art.slug}
              className={`reveal reveal-delay-${idx} group flex flex-col rounded-2xl border border-[#2F1B1A]/15 overflow-hidden bg-[#E5E5BC] transition-all duration-300 hover:-translate-y-2 hover:border-[#640017] hover:shadow-xl`}
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#2F1B1A]">
                <img
                  src={art.image}
                  alt={art.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-7 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#640017]">
                    <span>{art.tag}</span>
                    <span className="text-[#685952]">{art.date}</span>
                  </div>
                  <h2 className="font-display mt-3.5 text-xl md:text-2xl font-bold text-[#2F1B1A] leading-snug group-hover:text-[#640017] transition-colors">
                    {art.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#685952] leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#2F1B1A]/10 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#2F1B1A] group-hover:text-[#640017]">
                  Read Monograph <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
};
