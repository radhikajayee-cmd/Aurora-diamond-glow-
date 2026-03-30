import { useEffect, useRef, useState } from 'react';
import showcaseRing from '@/assets/showcase-ring.jpg';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const DiamondShowcase = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);
  const imgRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (imgRef.current) {
        const rect = imgRef.current.getBoundingClientRect();
        const center = window.innerHeight / 2;
        const distance = (center - rect.top - rect.height / 2) / window.innerHeight;
        setRotation(distance * 30);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative py-32 md:py-48 overflow-hidden bg-background">
      <div className="absolute inset-0 spotlight" />
      <div
        ref={ref}
        className={`max-w-4xl mx-auto text-center px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <p className="font-sans-refined text-xs tracking-[0.4em] uppercase text-primary mb-8">
          Signature Collection
        </p>
        <div ref={imgRef} className="relative inline-block">
          <div className="gold-glow rounded-full p-4">
            <img
              src={showcaseRing}
              alt="Diamond showcase ring"
              className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-full transition-transform duration-100"
              style={{ transform: `rotate(${rotation}deg)` }}
            />
          </div>
          {/* Light reflection overlay */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background: `linear-gradient(${135 + rotation * 2}deg, transparent 30%, hsl(var(--gold) / 0.15) 50%, transparent 70%)`,
            }}
          />
          {/* Sparkles around ring */}
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="sparkle-particle"
              style={{
                left: `${10 + i * 20}%`,
                top: `${5 + (i % 2) * 85}%`,
                animationDelay: `${i * 0.5}s`,
              }}
            />
          ))}
        </div>
        <h2 className="mt-12 font-serif-display text-3xl md:text-5xl lg:text-6xl gold-gradient-text font-light tracking-wider">
          Unmatched Brilliance
        </h2>
      </div>
    </section>
  );
};

export default DiamondShowcase;
