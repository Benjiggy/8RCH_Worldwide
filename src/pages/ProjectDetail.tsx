import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/siteData';

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug) || PROJECTS[0];

  return (
    <>
      {/* ── Architectural Case Study Hero ── */}
      <section className="py-[clamp(64px,9vw,120px)] px-[clamp(18px,4vw,54px)] bg-[#2F1B1A] text-[#EFEFC9] border-b border-[#EFEFC9]/12">
        <div className="max-w-[1440px] mx-auto reveal">
          <Link
            to="/services#work"
            className="inline-flex items-center gap-2 mb-7 text-xs font-extrabold uppercase tracking-widest text-[#EFEFC9]/70 hover:text-[#5A5E27] transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Archive
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <span className="arch-tag light">{project.tag}</span>
            <span className="text-xs font-bold uppercase tracking-widest text-[#5A5E27]">
              {project.location} — {project.year}
            </span>
          </div>
          <h1 className="font-display mt-5 max-w-[1080px] text-[clamp(38px,6.2vw,86px)] leading-[0.95] font-extrabold text-[#EFEFC9]">
            {project.cardTitle || project.title}.
          </h1>
          <p className="mt-6 max-w-[720px] text-[#EFEFC9]/80 text-lg leading-relaxed">
            {project.description}
          </p>
        </div>
      </section>

      {/* ── Case Study Dossier Grid ── */}
      <section className="py-[clamp(64px,9vw,120px)] px-[clamp(18px,4vw,54px)] bg-[#EFEFC9]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sidebar Dossier Ledger */}
          <aside className="lg:col-span-4 p-7 rounded-2xl bg-[#E5E5BC] border border-[#2F1B1A]/15 grid gap-5">
            <div className="pb-4 border-b border-[#2F1B1A]/15">
              <small className="block text-[#640017] text-[11px] font-black uppercase tracking-[0.16em]">
                01 // Patron Client
              </small>
              <span className="font-display block mt-1.5 text-lg text-[#2F1B1A] font-extrabold">
                {project.client}
              </span>
            </div>
            <div className="pb-4 border-b border-[#2F1B1A]/15">
              <small className="block text-[#640017] text-[11px] font-black uppercase tracking-[0.16em]">
                02 // Cultural Sector
              </small>
              <span className="block mt-1.5 text-[#2F1B1A] font-bold">{project.sector}</span>
            </div>
            <div className="pb-4 border-b border-[#2F1B1A]/15">
              <small className="block text-[#640017] text-[11px] font-black uppercase tracking-[0.16em]">
                03 // Scope &amp; Architecture
              </small>
              <span className="block mt-1.5 text-[#2F1B1A] font-bold">{project.campaign}</span>
            </div>
            <div>
              <small className="block text-[#640017] text-[11px] font-black uppercase tracking-[0.16em]">
                04 // The Mandate
              </small>
              <span className="block mt-1.5 text-[#685952] text-sm leading-relaxed">
                {project.challenge}
              </span>
            </div>
            <Link to="/contact" className="arch-btn burgundy w-full mt-2">
              Commission Similar Brief <ArrowUpRight className="w-4 h-4" />
            </Link>
          </aside>

          {/* Main Case Study Narrative & Plates */}
          <div className="lg:col-span-8">
            <figure className="reveal relative rounded-2xl overflow-hidden bg-[#2F1B1A] border border-[#2F1B1A]/15 shadow-xl m-0">
              <img
                src={project.image}
                alt={project.title}
                className="w-full max-h-[540px] object-cover"
              />
              <figcaption className="p-4 bg-[#2F1B1A] text-[#EFEFC9] text-xs font-bold uppercase tracking-widest flex justify-between">
                <span>PLATE 1.0 — {project.title}</span>
                <span className="text-[#5A5E27]">{project.location}</span>
              </figcaption>
            </figure>

            {project.gallery.length > 1 && (
              <div className="reveal grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                {project.gallery.map((g, i) => (
                  <img
                    key={i}
                    src={g}
                    alt={`${project.title} plate ${i + 1}`}
                    className="w-full aspect-[4/3] object-cover rounded-xl border border-[#2F1B1A]/15 bg-[#E5E5BC]"
                  />
                ))}
              </div>
            )}

            <h2 className="font-display mt-12 mb-4 text-2xl md:text-3xl font-extrabold text-[#2F1B1A]">
              8ARCH&apos;s Architectural Role
            </h2>
            {project.roleParagraphs.map((p, idx) => (
              <p key={idx} className="text-[#685952] text-lg leading-relaxed mb-4">
                {p}
              </p>
            ))}

            <h2 className="font-display mt-12 mb-4 text-2xl md:text-3xl font-extrabold text-[#2F1B1A]">
              Key Deliverables
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-4">
              {project.deliverables.map((del) => (
                <div
                  key={del}
                  className="flex items-center gap-3 p-4 border border-[#2F1B1A]/15 rounded-xl bg-[#E5E5BC] text-sm font-bold text-[#2F1B1A]"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#640017] flex-shrink-0" />
                  <span>{del}</span>
                </div>
              ))}
            </div>

            <h2 className="font-display mt-12 mb-4 text-2xl md:text-3xl font-extrabold text-[#2F1B1A]">
              Measured Cultural Impact
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
              {project.results.map((res) => (
                <div
                  key={res.label}
                  className="p-6 border border-[#2F1B1A]/15 rounded-2xl bg-[#2F1B1A] text-[#EFEFC9] text-center"
                >
                  <strong className="font-display block text-3xl md:text-4xl text-[#5A5E27] font-extrabold">
                    {res.value}
                  </strong>
                  <span className="block mt-2 text-xs uppercase tracking-widest text-[#EFEFC9]/75 font-bold">
                    {res.label}
                  </span>
                </div>
              ))}
            </div>

            {project.pressPhases && project.pressPhases.length > 0 && (
              <>
                <h2 className="font-display mt-12 mb-4 text-2xl md:text-3xl font-extrabold text-[#2F1B1A]">
                  Editorial Syndication
                </h2>
                {project.pressPhases.map((phase) => (
                  <div key={phase.phaseTitle}>
                    <h3 className="mt-6 mb-3 text-xs font-black text-[#640017] uppercase tracking-[0.16em]">
                      {phase.phaseTitle}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {phase.items.map((item, i) => (
                        <div
                          key={i}
                          className="p-5 border border-[#2F1B1A]/15 rounded-xl bg-[#E5E5BC]"
                        >
                          <strong className="font-display block text-base text-[#2F1B1A] font-extrabold">
                            {item.outlet}
                          </strong>
                          <span className="block mt-1 text-sm text-[#685952]">
                            {item.headline}
                          </span>
                          <span className="block mt-2.5 text-xs font-extrabold text-[#5A5E27] uppercase tracking-wider">
                            {item.stats}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
