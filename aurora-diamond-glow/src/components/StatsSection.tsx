import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useEffect, useState, useRef } from 'react';

const stats = [
  { value: 150, suffix: '+', label: 'Years of Heritage' },
  { value: 10000, suffix: '+', label: 'Diamonds Curated' },
  { value: 45, suffix: '', label: 'Countries Served' },
  { value: 100, suffix: '%', label: 'Ethically Sourced' },
];

const AnimatedNumber = ({ target, suffix, visible }: { target: number; suffix: string; visible: boolean }) => {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!visible || started.current) return;
    started.current = true;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [visible, target]);

  return (
    <span>{count.toLocaleString()}{suffix}</span>
  );
};

const StatsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-20 md:py-32 bg-card border-y border-border relative">
      <div className="absolute inset-0 spotlight opacity-20" />
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 md:px-12 relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="text-center"
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <p className="font-serif-display text-3xl md:text-4xl lg:text-5xl font-light gold-gradient-text mb-3">
                <AnimatedNumber target={stat.value} suffix={stat.suffix} visible={isVisible} />
              </p>
              <p className="font-sans-refined text-xs tracking-[0.2em] uppercase text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
