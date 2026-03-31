import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useState, useEffect } from 'react';

const testimonials = [
  {
    quote: "Aurora Diamonds crafted a ring that took my breath away. The brilliance is unlike anything I've ever seen.",
    name: 'Isabella Rossi',
    title: 'Milan, Italy',
    initials: 'IR',
  },
  {
    quote: "Every piece tells a story of extraordinary craftsmanship. My Aurora necklace is my most treasured possession.",
    name: 'Charlotte Beaumont',
    title: 'Paris, France',
    initials: 'CB',
  },
  {
    quote: "The bespoke experience was unparalleled. From consultation to creation, every detail was handled with exquisite care.",
    name: 'Aisha Al-Rashid',
    title: 'Dubai, UAE',
    initials: 'AA',
  },
];

const TestimonialsSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-28 md:py-44 bg-secondary/10 relative overflow-hidden">
      <div className="absolute inset-0 spotlight opacity-50" />
      <div
        ref={ref}
        className={`relative z-10 max-w-4xl mx-auto px-6 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <p className="font-sans-refined text-xs tracking-[0.4em] uppercase text-primary mb-4">
          Client Stories
        </p>
        <h2 className="font-serif-display text-3xl md:text-5xl font-light gold-gradient-text mb-16">
          Voices of Elegance
        </h2>

        <div className="relative min-h-[220px]">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ${
                i === active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
              }`}
            >
              <blockquote className="font-serif-body text-xl md:text-2xl lg:text-3xl text-foreground/90 leading-relaxed italic max-w-3xl">
                "{t.quote}"
              </blockquote>
              <div className="mt-10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-primary/40 flex items-center justify-center">
                  <span className="font-sans-refined text-xs tracking-wider text-primary">{t.initials}</span>
                </div>
                <div className="text-left">
                  <p className="font-sans-refined text-sm tracking-wider text-foreground">{t.name}</p>
                  <p className="font-sans-refined text-xs text-muted-foreground tracking-wider">{t.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-2 h-2 rounded-full transition-all duration-500 ${
                i === active ? 'bg-primary w-8' : 'bg-muted-foreground/30'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
