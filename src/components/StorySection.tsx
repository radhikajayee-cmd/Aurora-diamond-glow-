import storyNecklace from '@/assets/story-necklace.jpg';
import { useScrollAnimation, useParallax } from '@/hooks/useScrollAnimation';

const StorySection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const offset = useParallax();

  return (
    <section id="heritage" className="relative h-[80vh] md:h-screen overflow-hidden">
      {/* Parallax image */}
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${(offset - 2500) * 0.2}px)` }}
      >
        <img
          src={storyNecklace}
          alt="Luxury diamond necklace"
          className="w-full h-[130%] object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-background/50" />

      {/* Content */}
      <div
        ref={ref}
        className={`relative z-10 flex items-center justify-center h-full text-center px-6 transition-all duration-1500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div>
          <p className="font-sans-refined text-xs tracking-[0.4em] uppercase text-primary mb-6">
            Our Legacy
          </p>
          <h2 className="font-serif-display text-4xl md:text-6xl lg:text-8xl font-light gold-gradient-text tracking-wider">
            Elegance Redefined
          </h2>
          <div className="w-20 h-px bg-primary/40 mx-auto mt-8" />
        </div>
      </div>
    </section>
  );
};

export default StorySection;
