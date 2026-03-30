import craftsmanshipImg from '@/assets/craftsmanship.jpg';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const CraftsmanshipSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="craftsmanship" className="py-24 md:py-40 bg-secondary/30">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 md:gap-20 items-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
      >
        {/* Image */}
        <div className="relative overflow-hidden group">
          <img
            src={craftsmanshipImg}
            alt="Diamond craftsmanship"
            className="w-full h-[400px] md:h-[550px] object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          {/* Spotlight on hover */}
          <div className="absolute inset-0 spotlight opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        </div>

        {/* Text */}
        <div className="space-y-6 md:space-y-8">
          <p className="font-sans-refined text-xs tracking-[0.4em] uppercase text-primary">
            Our Craft
          </p>
          <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl font-light gold-gradient-text leading-snug">
            The Art of Diamond Perfection
          </h2>
          <div className="w-16 h-px bg-primary/50" />
          <p className="font-serif-body text-lg md:text-xl text-muted-foreground leading-relaxed">
            Each Aurora diamond is handcrafted by master artisans who have dedicated their lives to the pursuit of perfection. From the initial selection of the finest rough diamonds to the final polish, every step reflects generations of expertise.
          </p>
          <p className="font-serif-body text-lg md:text-xl text-muted-foreground leading-relaxed">
            Our precision cutting technique reveals the inner fire of each stone, creating brilliance that is unmistakably Aurora. Every facet is calculated to capture and reflect light in ways that mesmerize and inspire.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CraftsmanshipSection;
