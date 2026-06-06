import { Link } from "react-router-dom";
import { Mail, Instagram, ArrowRight, Linkedin } from "lucide-react";
import { links, navItems, newsletterCopy } from "@/content/site";

export default function Footer() {
  const footerLinks = [{ label: "Home", href: "/" }, ...navItems];

  const handleNavClick = (href: string) => {
    if (href === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (href.startsWith("#")) {
      if (window.location.pathname === "/") {
        const element = document.querySelector(href);
        element?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.href = "/" + href;
      }
    } else {
      window.location.href = href;
    }
  };

  return (
    <footer className="border-t border-brown/10 bg-cream-dark">
      <div className="container-custom py-10 lg:py-12">
        <div className="footer-main-grid">
          <div>
            <Link
              to="/"
              onClick={() => handleNavClick("/")}
              className="inline-block text-gray-blue transition-colors hover:text-brown"
            >
              <div className="font-luxurious text-5xl leading-none">Studio</div>
              <div className="font-serif text-5xl uppercase leading-none tracking-tight">
                Cores
              </div>
            </Link>

            <div className="mt-6 flex items-center gap-3">
              <span className="font-luxurious text-xl text-gray-blue">
                follow us
              </span>
              <a
                href={links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brown transition-colors hover:text-red-brand"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brown transition-colors hover:text-red-brand"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="mb-4 font-sans text-xs font-semibold uppercase tracking-widest text-gray-blue">
              Explore
            </h3>
            <div className="footer-link-grid">
              {footerLinks.map((link) =>
                link.href.startsWith("#") || link.href === "/" ? (
                  <button
                    key={link.label}
                    onClick={() => handleNavClick(link.href)}
                    className="w-fit text-left font-sans text-sm uppercase tracking-wide text-brown transition-colors hover:text-red-brand"
                  >
                    {link.label}
                  </button>
                ) : (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="w-fit font-sans text-sm uppercase tracking-wide text-brown transition-colors hover:text-red-brand"
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </div>
          </nav>

          <div className="max-w-xl">
            <h3 className="mb-3 font-sans text-2xl font-light uppercase tracking-wide text-gray-blue">
              {newsletterCopy.title}
            </h3>
            <p className="mb-6 max-w-[48ch] text-base leading-relaxed text-brown">
              {newsletterCopy.subtitle}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={links.newsletter}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-gray-blue bg-gray-blue px-6 py-3 font-sans text-sm font-bold uppercase tracking-wide text-cream transition-colors hover:bg-gray-medium"
              >
                <Mail size={16} />
                <span>Subscribe</span>
              </a>
              <a
                href={links.bookCall}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-brown px-6 py-3 font-sans text-sm uppercase tracking-wide text-brown transition-colors hover:text-red-brand"
              >
                <span>Book a Call</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-brown/10 pt-5">
          <p className="font-sans text-xs uppercase tracking-wide text-gray-blue">
            © 2026 Studio Cores
          </p>
        </div>
      </div>
    </footer>
  );
}
