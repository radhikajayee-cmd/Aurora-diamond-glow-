import { useParallax } from '@/hooks/useScrollAnimation';

const HeroSection = () => {
  const offset = useParallax();

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Video background */}
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${offset * 0.3}px)` }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-[120%] object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-background/60" />
        <div className="absolute inset-0 spotlight" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <h1 className="font-serif-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light tracking-wide animate-text-reveal gold-gradient-text leading-tight">
          Brilliance That
          <br />
          Lasts Forever
        </h1>
        <p className="mt-6 md:mt-8 font-serif-body text-lg sm:text-xl md:text-2xl text-muted-foreground tracking-wider animate-text-reveal" style={{ animationDelay: '0.3s' }}>
          Crafted with the world's finest diamonds.
        </p>
        <div className="mt-10 md:mt-14 flex flex-col sm:flex-row gap-4 sm:gap-6 animate-text-reveal" style={{ animationDelay: '0.6s' }}>
          <button
            onClick={() => document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 border border-primary bg-primary/10 text-primary font-sans-refined text-xs tracking-[0.25em] uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-500 animate-glow-pulse"
          >
            Explore Collection
          </button>
          <button
            onClick={() => document.getElementById('craftsmanship')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 border border-border text-foreground font-sans-refined text-xs tracking-[0.25em] uppercase hover:border-primary hover:text-primary transition-all duration-500"
          >
            Discover Craftsmanship
          </button>
        </div>
      </div>

      {/* Sparkle particles */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="sparkle-particle"
          style={{
            left: `${15 + i * 14}%`,
            top: `${20 + (i % 3) * 25}%`,
            animationDelay: `${i * 0.8}s`,
            width: `${2 + (i % 3)}px`,
            height: `${2 + (i % 3)}px`,
          }}
        />
      ))}
    </section>
  );
};

export default HeroSection;
