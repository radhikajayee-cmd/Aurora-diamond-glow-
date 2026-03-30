import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const CTASection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-32 md:py-48 bg-background relative">
      <div className="absolute inset-0 spotlight" />
      <div
        ref={ref}
        className={`relative z-10 text-center px-6 max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <p className="font-sans-refined text-xs tracking-[0.4em] uppercase text-primary mb-6">
          Begin Your Journey
        </p>
        <h2 className="font-serif-display text-3xl md:text-5xl lg:text-6xl font-light gold-gradient-text tracking-wide leading-snug">
          Discover Timeless Luxury
        </h2>
        <div className="w-16 h-px bg-primary/40 mx-auto mt-8 mb-12" />
        <button
          onClick={() => document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' })}
          className="px-14 py-5 border border-primary bg-primary/10 text-primary font-sans-refined text-xs tracking-[0.25em] uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-500 animate-glow-pulse"
        >
          Shop the Collection
        </button>
      </div>
    </section>
  );
};

export default CTASection;
