import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const pressLogos = [
  { name: 'VOGUE', quote: '"The new standard in diamond luxury."' },
  { name: 'HARPER\'S BAZAAR', quote: '"Exquisite artistry meets timeless design."' },
  { name: 'ELLE', quote: '"Aurora redefines modern elegance."' },
  { name: 'ROBB REPORT', quote: '"Unmatched brilliance and craftsmanship."' },
  { name: 'TATLER', quote: '"A jeweler for the discerning collector."' },
];

const PressSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 md:py-36 bg-secondary/10 relative overflow-hidden">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 md:px-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="text-center mb-16">
          <p className="font-sans-refined text-xs tracking-[0.4em] uppercase text-primary mb-4">
            As Featured In
          </p>
          <div className="w-16 h-px bg-primary/40 mx-auto" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12 items-center">
          {pressLogos.map((press, i) => (
            <div
              key={i}
              className="text-center group cursor-default"
            >
              <p className="font-serif-display text-lg md:text-xl tracking-[0.15em] text-muted-foreground/50 group-hover:text-primary/80 transition-colors duration-700">
                {press.name}
              </p>
              <p className="font-serif-body text-xs text-muted-foreground/0 group-hover:text-muted-foreground/70 transition-all duration-700 mt-2 italic">
                {press.quote}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PressSection;
