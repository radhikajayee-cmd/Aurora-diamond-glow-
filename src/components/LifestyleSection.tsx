import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const LifestyleSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="relative h-[80vh] overflow-hidden">
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
          src="/lifestyle-video.mp4"
          onLoadedData={() => console.log('Lifestyle video loaded')}
          onError={() => console.log('Lifestyle video failed to load')}
        />
        <div className="absolute inset-0 bg-background/50" />
        <div className="absolute inset-0 spotlight" />
      </div>

      <div
        ref={ref}
        className={`relative z-10 flex flex-col items-center justify-center h-full text-center px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <p className="font-sans-refined text-xs tracking-[0.4em] uppercase text-primary mb-6">
          Wear Your Story
        </p>
        <h2 className="font-serif-display text-4xl md:text-6xl lg:text-7xl font-light gold-gradient-text leading-tight max-w-4xl">
          Where Luxury Meets Legacy
        </h2>
        <div className="w-16 h-px bg-primary/40 mx-auto mt-10" />
      </div>
    </section>
  );
};

export default LifestyleSection;
