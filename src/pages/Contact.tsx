import React, { useState } from 'react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Public Relations',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* ── Hero ── */}
      <section
        className="py-[clamp(64px,10vw,138px)] px-[clamp(18px,4vw,54px)] border-b border-[#2F1B1A]/16"
        style={{
          background: `
            radial-gradient(circle at 86% 18%, rgba(90, 94, 39, 0.25), transparent 24%),
            radial-gradient(circle at 8% 82%, rgba(100, 0, 23, 0.16), transparent 26%),
            #EFEFC9
          `,
        }}
      >
        <div className="max-w-[1440px] mx-auto reveal">
          <div className="eyebrow">Contact</div>
          <h1 className="mt-4.5 max-w-[1080px] text-[clamp(44px,6.8vw,96px)] leading-[0.96] font-extrabold text-[#2F1B1A]">
            Work with us.
          </h1>
          <p className="mt-7 max-w-[720px] text-[#685952] text-[clamp(17px,1.45vw,22px)]">
            Bring us the brand, brief, launch, event, or audience problem. We will help shape the strategy and the creative path forward.
          </p>
        </div>
      </section>

      {/* ── Contact Details & Interactive Map + Inquiry Form ── */}
      <section className="py-[clamp(64px,9vw,120px)] px-[clamp(18px,4vw,54px)] bg-[#EFEFC9]">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10.5 items-start">
            {/* Left Column: Contact Info */}
            <div className="max-w-[640px]">
              <div className="reveal py-5.5 border-b border-[#2F1B1A]/16 pt-0">
                <h3 className="m-0 mb-2 text-xl font-extrabold text-[#2F1B1A]">Phone</h3>
                <a
                  href="tel:+2348051652305"
                  className="text-[#640017] font-semibold hover:underline"
                >
                  +234 805 165 2305
                </a>
              </div>

              <div className="reveal reveal-delay-1 py-5.5 border-b border-[#2F1B1A]/16">
                <h3 className="m-0 mb-2 text-xl font-extrabold text-[#2F1B1A]">Email</h3>
                <p className="m-0 mb-1.5 text-[#685952]">
                  <strong className="text-[#2F1B1A]">
                    Inquiries, New business, Press + Media:
                  </strong>{' '}
                  <a
                    href="mailto:contactus@8arch.org"
                    className="text-[#640017] font-semibold hover:underline"
                  >
                    contactus@8arch.org
                  </a>
                </p>
                <p className="m-0 text-[#685952]">
                  <strong className="text-[#2F1B1A]">Jobs and Openings:</strong>{' '}
                  <a
                    href="mailto:jobs@8arch.org"
                    className="text-[#640017] font-semibold hover:underline"
                  >
                    jobs@8arch.org
                  </a>
                </p>
              </div>

              <div className="reveal reveal-delay-2 py-5.5 border-b border-[#2F1B1A]/16">
                <h3 className="m-0 mb-2 text-xl font-extrabold text-[#2F1B1A]">Address</h3>
                <a
                  href="https://maps.google.com/?q=Plot+20a+Hunponu-Wusu+Rd,+Lekki+Phase+1,+Lekki+106104,+Lagos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#685952] hover:text-[#640017] transition"
                >
                  Plot 20a Hunponu-Wusu Rd, Lekki Phase 1, Lekki 106104, Lagos
                </a>
              </div>

              <div className="reveal reveal-delay-3 py-5.5">
                <h3 className="m-0 mb-3 text-xl font-extrabold text-[#2F1B1A]">
                  Follow Our Socials
                </h3>
                <div className="flex flex-col gap-2.5">
                  <a
                    href="https://www.instagram.com/ThatGoodMediahq"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-[#2F1B1A] hover:text-[#640017] group w-fit"
                  >
                    <span className="w-7 h-7 rounded-full border border-[#2F1B1A]/25 flex items-center justify-center group-hover:border-[#640017] group-hover:bg-[#640017] group-hover:text-[#EFEFC9] transition">
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
                      </svg>
                    </span>
                    <span className="font-semibold">Instagram</span>
                  </a>
                  <a
                    href="https://x.com/thatgoodmediahq"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-[#2F1B1A] hover:text-[#640017] group w-fit"
                  >
                    <span className="w-7 h-7 rounded-full border border-[#2F1B1A]/25 flex items-center justify-center group-hover:border-[#640017] group-hover:bg-[#640017] group-hover:text-[#EFEFC9] transition">
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M14.7 10.4 22.2 2h-1.8l-6.5 7.3L8.7 2h-6l7.9 11.2L2.7 22h1.8l6.9-7.7 5.5 7.7h6l-8.2-11.6Zm-2.4 2.7-.8-1.1L5.1 3.3h2.7l5.1 7 .8 1.1 6.8 9.3h-2.7l-5.5-7.6Z" />
                      </svg>
                    </span>
                    <span className="font-semibold">X</span>
                  </a>
                  <a
                    href="https://www.facebook.com/ThatGoodMediahq"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-[#2F1B1A] hover:text-[#640017] group w-fit"
                  >
                    <span className="w-7 h-7 rounded-full border border-[#2F1B1A]/25 flex items-center justify-center group-hover:border-[#640017] group-hover:bg-[#640017] group-hover:text-[#EFEFC9] transition">
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v6h4v-6h3.2l.8-4h-4V9c0-.7.3-1 1-1Z" />
                      </svg>
                    </span>
                    <span className="font-semibold">Facebook</span>
                  </a>
                </div>
              </div>

              {/* Project Brief Form */}
              <div className="reveal mt-6 p-6 md:p-8 rounded-lg border border-[#2F1B1A]/16 bg-[#E5E5BC]/75">
                <div className="section-label">Start a project</div>
                <h3 className="mt-2 mb-4 text-2xl font-extrabold text-[#2F1B1A]">
                  Send us a quick brief
                </h3>
                {submitted ? (
                  <div className="p-4 rounded-lg bg-[#5A5E27] text-[#EFEFC9] font-semibold">
                    ✓ Thank you! Your project inquiry has been received by the 8ARCH team. We&apos;ll get back to you shortly.
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="grid gap-3.5">
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full min-h-[48px] px-4 rounded-lg border border-[#2F1B1A]/20 bg-[#EFEFC9] text-[#2F1B1A] placeholder:text-[#685952]/70 focus:outline-2 focus:outline-[#640017]"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Your email address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full min-h-[48px] px-4 rounded-lg border border-[#2F1B1A]/20 bg-[#EFEFC9] text-[#2F1B1A] placeholder:text-[#685952]/70 focus:outline-2 focus:outline-[#640017]"
                    />
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full min-h-[48px] px-4 rounded-lg border border-[#2F1B1A]/20 bg-[#EFEFC9] text-[#2F1B1A] focus:outline-2 focus:outline-[#640017]"
                    >
                      <option>Influencer Marketing</option>
                      <option>Public Relations</option>
                      <option>Personal Branding</option>
                      <option>Talent Management</option>
                      <option>Events &amp; Activations</option>
                      <option>Growth Strategy</option>
                    </select>
                    <textarea
                      required
                      placeholder="Tell us about your brand, goals, and timeline..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full min-h-[120px] p-4 rounded-lg border border-[#2F1B1A]/20 bg-[#EFEFC9] text-[#2F1B1A] placeholder:text-[#685952]/70 resize-y focus:outline-2 focus:outline-[#640017]"
                    />
                    <button type="submit" className="pill-button burgundy justify-self-start">
                      Send inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Right Column: Interactive OpenStreetMap Embed for Lekki Phase 1, Lagos */}
            <div className="reveal min-h-[460px] lg:min-h-[620px] rounded-lg overflow-hidden border border-[#2F1B1A]/20 shadow-lg bg-[#E5E5BC] relative flex flex-col">
              <iframe
                title="8ARCH Lagos Office Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=3.4637%2C6.4302%2C3.4837%2C6.4462&layer=mapnik&marker=6.4382%2C3.4737"
                className="w-full flex-1 min-h-[460px] border-0"
                loading="lazy"
              />
              <div className="p-4 bg-[#2F1B1A] text-[#EFEFC9] flex items-center justify-between gap-4 text-sm">
                <div>
                  <strong className="text-[#EFEFC9] font-extrabold">8ARCH HQ</strong> — Plot 20a Hunponu-Wusu Rd, Lekki Phase 1, Lagos
                </div>
                <a
                  href="https://maps.google.com/?q=Plot+20a+Hunponu-Wusu+Rd,+Lekki+Phase+1,+Lekki+106104,+Lagos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#5A5E27] font-extrabold hover:underline whitespace-nowrap"
                >
                  Open in Maps &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
