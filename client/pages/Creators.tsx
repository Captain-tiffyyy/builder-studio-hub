import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { links } from "@/content/site";
import { ArrowRight, Globe2, Sparkles, Users } from "lucide-react";

export default function Creators() {
  return (
    <div className="min-h-screen bg-cream">
      <Navigation />

      <main>
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
              <div>
                <p className="font-sans text-sm uppercase tracking-widest text-gray-blue mb-6">
                  Studio Cores Creator Network
                </p>
                <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-brown leading-tight mb-8">
                  Create for the apps people are about to discover.
                </h1>
                <p className="text-gray-blue text-xl lg:text-2xl leading-relaxed max-w-3xl mb-10">
                  Join our global creator network for tech apps. We connect
                  creators with startups that need sharp, native,
                  high-performing content for launches, growth experiments, and
                  ongoing distribution.
                </p>
                <a
                  href={links.creatorForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-lg px-10 py-5"
                >
                  Apply to Join
                  <ArrowRight size={18} />
                </a>
              </div>

              <div className="bg-white/10 border border-brown/10 rounded-lg p-8 lg:p-10 shadow-lg">
                <div className="space-y-8">
                  <div className="flex gap-5">
                    <Users className="text-red-brand mt-1 flex-shrink-0" />
                    <div>
                      <h2 className="font-serif text-2xl text-brown mb-2">
                        App-first briefs
                      </h2>
                      <p className="text-gray-blue text-lg leading-relaxed">
                        Work on products with real use cases, clear target
                        users, and briefs designed for organic performance.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-5">
                    <Globe2 className="text-red-brand mt-1 flex-shrink-0" />
                    <div>
                      <h2 className="font-serif text-2xl text-brown mb-2">
                        Global network
                      </h2>
                      <p className="text-gray-blue text-lg leading-relaxed">
                        Collaborate with teams and creators across markets,
                        languages, and formats.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-5">
                    <Sparkles className="text-red-brand mt-1 flex-shrink-0" />
                    <div>
                      <h2 className="font-serif text-2xl text-brown mb-2">
                        Growth-focused work
                      </h2>
                      <p className="text-gray-blue text-lg leading-relaxed">
                        Create content that helps useful apps get discovered,
                        understood, and shared.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
