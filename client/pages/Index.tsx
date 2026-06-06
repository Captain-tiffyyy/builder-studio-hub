import Footer from "@/components/Footer";
import LogoSlider from "@/components/LogoSlider";
import Navigation from "@/components/Navigation";
import {
  clientBrands,
  growthServices,
  growthStats,
  links,
  teamMembers,
} from "@/content/site";
import { ArrowRight, Globe2, PenTool, Search, Video } from "lucide-react";

const serviceIcons = [Video, Search, Globe2, PenTool];

export default function Index() {
  return (
    <div className="min-h-screen bg-cream">
      <Navigation />

      <main>
        <section
          id="growth"
          className="w-full overflow-x-hidden py-14 lg:py-20"
        >
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-12 lg:gap-20 items-center">
              <div>
                <p className="font-sans text-sm uppercase tracking-widest text-gray-blue mb-6">
                  Distribution systems that drives repeatable organic UA
                </p>
                <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-brown leading-tight mb-8">
                  Organic growth engine for{" "}
                  <span className="font-luxurious text-red-brand">AI apps</span>
                </h1>
                <p className="text-gray-blue text-xl lg:text-2xl leading-relaxed max-w-3xl mb-10">
                  At Studio Cores, we're the GTM team behind some of the world's
                  most viral tech products.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={links.bookCall}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-base"
                  >
                    Book a Call
                    <ArrowRight size={18} />
                  </a>
                </div>
              </div>

              <div className="relative flex justify-center lg:justify-end">
                <img
                  src="/hero-cafe-team.jpg"
                  alt="Studio Cores team working together on laptops"
                  className="h-auto max-h-[500px] w-auto max-w-full rounded-lg border border-brown/10 object-contain shadow-lg lg:max-h-[540px]"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-cream py-12 lg:py-14">
          <div className="container-custom text-center">
            <div className="stats-container">
              {growthStats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center">
                  <div className="mb-3 whitespace-nowrap">
                    <span className="font-luxurious not-italic text-gray-blue stat-number">
                      {stat.value}
                    </span>
                    {stat.suffix && (
                      <span className="font-luxurious not-italic text-gray-blue ml-2 stat-million">
                        {stat.suffix}
                      </span>
                    )}
                  </div>
                  <div className="font-serif text-brown text-center stat-label max-w-xs">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="clients" className="bg-cream/80 py-14 lg:py-[72px]">
          <div className="container-custom">
            <div className="max-w-5xl mx-auto text-center mb-14">
              <h2 className="font-serif text-5xl lg:text-7xl text-brown leading-tight mb-6">
                Clients
              </h2>
              <p className="text-gray-blue text-xl lg:text-2xl leading-relaxed">
                We work with early-stage teams, YC-backed startups, AI tools,
                consumer apps, education products, and founder-led software
                companies that need distribution, not just content.
              </p>
            </div>

            <LogoSlider logos={clientBrands} />
          </div>
        </section>

        <section className="section-padding bg-cream/80">
          <div className="container-custom">
            <div className="max-w-5xl mx-auto text-center mb-14">
              <p className="font-sans text-sm uppercase tracking-widest text-gray-blue mb-5">
                Growth services
              </p>
              <h2 className="font-serif text-4xl lg:text-6xl text-brown leading-tight mb-6">
                Full-stack growth marketing for apps.
              </h2>
              <p className="text-gray-blue text-xl lg:text-2xl leading-relaxed">
                We set up a distribution stack with creator content, search, AI
                discovery, and content operations into one growth system.
                Expert-led. No slop. Proven results.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {growthServices.map((service, index) => {
                const Icon = serviceIcons[index];
                return (
                  <div
                    key={service.title}
                    className="h-full min-h-[340px] rounded-[8px] border border-brown/10 bg-white/10 p-8 shadow-lg lg:p-9"
                  >
                    <Icon className="text-red-brand mb-8" size={30} />
                    <h3 className="font-serif text-3xl text-brown mb-5">
                      {service.title}
                    </h3>
                    <p className="text-gray-blue text-lg leading-relaxed">
                      {service.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="container-custom">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
              <div className="rounded-[8px] border border-brown/10 bg-white/10 p-8 shadow-sm lg:p-10">
                <p className="font-sans text-sm uppercase tracking-widest text-gray-blue mb-5">
                  30-day trial
                </p>
                <h2 className="font-serif text-4xl lg:text-5xl text-red-brand leading-tight mb-6">
                  We take over growth operations and get you 1M+ views in 30
                  days.
                </h2>
                <p className="text-brown text-xl lg:text-[22px] leading-relaxed mb-7">
                  For a quick start we offer a 30-day trial where we learn about
                  your app, create GTM strategy, select and onboard creators,
                  publish 100+ pieces of quality content and track performance.
                </p>
                <a
                  href={links.bookCall}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Book a Call
                </a>
              </div>

              <div className="grid gap-5 lg:grid-rows-3 lg:self-stretch">
                <div className="rounded-[8px] border border-brown/10 bg-white/10 p-6 shadow-sm lg:flex lg:flex-col lg:justify-center lg:p-7">
                  <p className="font-serif text-3xl text-brown mb-3">
                    1/ We run the operations
                  </p>
                  <p className="text-gray-blue text-lg leading-relaxed">
                    Briefs, creators, publishing cadence, optimization, and
                    reporting are handled by Studio Cores.
                  </p>
                </div>
                <div className="rounded-[8px] border border-brown/10 bg-white/10 p-6 shadow-sm lg:flex lg:flex-col lg:justify-center lg:p-7">
                  <p className="font-serif text-3xl text-brown mb-3">
                    2/ We optimize for reach
                  </p>
                  <p className="text-gray-blue text-lg leading-relaxed">
                    The first month is focused on repeatable distribution and a
                    clear path toward 1M+ organic views.
                  </p>
                </div>
                <div className="rounded-[8px] border border-brown/10 bg-white/10 p-6 shadow-sm lg:flex lg:flex-col lg:justify-center lg:p-7">
                  <p className="font-serif text-3xl text-brown mb-3">
                    3/ You pay on performance
                  </p>
                  <p className="text-gray-blue text-lg leading-relaxed">
                    The trial is designed around results, so the upside is tied
                    to actual market attention.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="team"
          className="section-padding bg-cream/80"
          style={{ marginTop: "30px" }}
        >
          <div className="container-custom flex flex-col">
            <h2 className="font-serif text-4xl lg:text-6xl text-brown text-right mb-16 self-center">
              /Meet The Team
            </h2>

            <div className="space-y-16">
              {teamMembers.map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-[8px] border border-brown/10 bg-white/10 p-6 shadow-lg sm:p-8 lg:p-12"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
                    {index === 1 && (
                      <div className="lg:col-span-3 order-2 lg:order-1">
                        <p className="text-brown text-base sm:text-lg lg:text-xl leading-relaxed text-center lg:text-left">
                          <span className="font-medium">{member.headline}</span>{" "}
                          {member.bio}
                        </p>
                      </div>
                    )}
                    <div
                      className={`lg:col-span-1 text-center lg:text-left ${
                        index === 1 ? "order-1 lg:order-2" : ""
                      }`}
                    >
                      <img
                        src={member.image}
                        alt={member.alt}
                        className="w-40 h-48 sm:w-48 sm:h-56 object-cover rounded-xl border border-brown mb-4 mx-auto lg:mx-0"
                      />
                      <h3 className="font-mono text-lg text-brown font-medium mb-1">
                        {member.name}
                      </h3>
                      <p className="font-mono text-sm text-brown">
                        {member.role}
                      </p>
                    </div>
                    {index === 0 && (
                      <div className="lg:col-span-3">
                        <p className="text-brown text-base sm:text-lg lg:text-xl leading-relaxed text-center lg:text-left">
                          <span className="font-medium">{member.headline}</span>{" "}
                          {member.bio}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
