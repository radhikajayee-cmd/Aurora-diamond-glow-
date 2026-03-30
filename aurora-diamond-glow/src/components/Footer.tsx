const footerLinks = ['Home', 'Collections', 'Heritage', 'Contact'];

const Footer = () => {
  const scrollToSection = (name: string) => {
    const id = name.toLowerCase();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="border-t border-border bg-secondary/20 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-12 md:gap-16">
          {/* Brand */}
          <div>
            <h3 className="font-serif-display text-2xl tracking-[0.3em] gold-gradient-text mb-4">AURORA</h3>
            <p className="font-serif-body text-base text-muted-foreground leading-relaxed">
              Timeless diamond jewelry crafted with unparalleled artistry and the world's finest stones.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="font-sans-refined text-xs tracking-[0.3em] uppercase text-primary mb-6">Navigation</p>
            <div className="space-y-3">
              {footerLinks.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollToSection(link)}
                  className="block font-sans-refined text-sm text-muted-foreground hover:text-primary transition-colors duration-500"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="font-sans-refined text-xs tracking-[0.3em] uppercase text-primary mb-6">Contact</p>
            <div className="space-y-3 font-sans-refined text-sm text-muted-foreground">
              <p>Radhika</p>
              <a href="mailto:radhikajayee@gmail.com" className="hover:text-primary transition-colors duration-500 block">
                radhikajayee@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border text-center">
          <p className="font-sans-refined text-xs tracking-[0.2em] text-muted-foreground">
            © 2026 Aurora Diamonds. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
