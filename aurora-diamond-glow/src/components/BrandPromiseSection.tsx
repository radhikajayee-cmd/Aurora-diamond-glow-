import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const promises = [
  {
    icon: '◇',
    title: 'GIA Certified',
    desc: 'Every diamond is accompanied by a GIA grading report ensuring authenticity and quality.',
  },
  {
    icon: '✦',
    title: 'Ethically Sourced',
    desc: 'Responsibly mined diamonds traced through the Kimberley Process for complete transparency.',
  },
  {
    icon: '♛',
    title: 'Lifetime Warranty',
    desc: 'Comprehensive coverage with complimentary cleaning and inspections for life.',
  },
  {
    icon: '❖',
    title: 'Bespoke Creation',
    desc: 'Commission one-of-a-kind pieces designed by our master artisans exclusively for you.',
  },
];

const BrandPromiseSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const card1 = useScrollAnimation(0.1);
  const card2 = useScrollAnimation(0.1);
  const card3 = useScrollAnimation(0.1);
  const card4 = useScrollAnimation(0.1);
  const cards = [card1, card2, card3, card4];

  return (
    <section className="py-28 md:py-44 bg-background relative">
      <div className="absolute inset-0 spotlight opacity-30" />
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="font-sans-refined text-xs tracking-[0.4em] uppercase text-primary mb-4">
            Our Commitment
          </p>
          <h2 className="font-serif-display text-3xl md:text-5xl font-light gold-gradient-text">
            The Aurora Promise
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {promises.map((p, i) => {
            const { ref: cardRef, isVisible: cardVisible } = cards[i];
            return (
              <div
                key={i}
                ref={cardRef}
                className={`text-center group transition-all duration-1000 ${cardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="w-20 h-20 mx-auto mb-6 border border-primary/20 flex items-center justify-center group-hover:border-primary/60 group-hover:gold-glow transition-all duration-700">
                  <span className="text-2xl text-primary">{p.icon}</span>
                </div>
                <h3 className="font-serif-display text-lg md:text-xl text-foreground mb-3">{p.title}</h3>
                <p className="font-serif-body text-base text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BrandPromiseSection;
