import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import boutiqueImg from '@/assets/boutique-interior.jpg';

const AppointmentSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-28 md:py-44 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Image */}
          <div
            ref={ref}
            className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          >
            <div className="relative overflow-hidden">
              <img
                src={boutiqueImg}
                alt="Aurora Diamonds private boutique"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/30 to-transparent" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-primary/20" />
          </div>

          {/* Content */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <p className="font-sans-refined text-xs tracking-[0.4em] uppercase text-primary mb-4">
              Private Consultation
            </p>
            <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl font-light gold-gradient-text leading-snug mb-8">
              A Personal Experience Awaits
            </h2>
            <p className="font-serif-body text-lg text-muted-foreground leading-relaxed mb-6">
              Step into the world of Aurora Diamonds with a private appointment at our exclusive boutique. 
              Our gemologists will guide you through our collections and help you discover the perfect piece.
            </p>
            <p className="font-serif-body text-lg text-muted-foreground leading-relaxed mb-10">
              Whether you seek a bespoke engagement ring or a statement piece for a special occasion, 
              every consultation is tailored to your vision.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-10 py-4 border border-primary bg-primary/10 text-primary font-sans-refined text-xs tracking-[0.25em] uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-500 animate-glow-pulse">
                Book Appointment
              </button>
              <button className="px-10 py-4 border border-border text-foreground font-sans-refined text-xs tracking-[0.25em] uppercase hover:border-primary hover:text-primary transition-all duration-500">
                Virtual Tour
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentSection;
