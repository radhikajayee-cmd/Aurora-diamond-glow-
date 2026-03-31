import productRing from '@/assets/product-ring.jpg';
import productEarrings from '@/assets/product-earrings.jpg';
import productBracelet from '@/assets/product-bracelet.jpg';
import productPendant from '@/assets/product-pendant.jpg';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const products = [
  { name: 'Éternité Ring', desc: 'Brilliant-cut halo diamond ring', price: '$12,500', image: productRing },
  { name: 'Lumière Earrings', desc: 'Classic diamond stud earrings', price: '$8,200', image: productEarrings },
  { name: 'Celestial Bracelet', desc: 'Diamond tennis bracelet', price: '$18,900', image: productBracelet },
  { name: 'Aurore Pendant', desc: 'Solitaire diamond pendant', price: '$6,800', image: productPendant },
];

const ProductCard = ({ product, index }: { product: typeof products[0]; index: number }) => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <div
      ref={ref}
      className={`group transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="relative overflow-hidden bg-card border border-border hover:border-primary/30 transition-all duration-700">
        {/* Image */}
        <div className="relative overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-72 md:h-80 object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
          {/* Spotlight effect */}
          <div className="absolute inset-0 spotlight opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-3">
          <h3 className="font-serif-display text-xl md:text-2xl text-foreground">{product.name}</h3>
          <p className="font-serif-body text-base text-muted-foreground">{product.desc}</p>
          <p className="font-sans-refined text-sm tracking-[0.15em] text-primary">{product.price}</p>
          <button className="mt-4 w-full py-3 border border-border text-foreground font-sans-refined text-xs tracking-[0.2em] uppercase hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-500">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

const CollectionSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="collections" className="py-24 md:py-40 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div
          ref={ref}
          className={`text-center mb-16 md:mb-24 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="font-sans-refined text-xs tracking-[0.4em] uppercase text-primary mb-4">
            Curated Selection
          </p>
          <h2 className="font-serif-display text-3xl md:text-5xl lg:text-6xl font-light gold-gradient-text">
            The Collection
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((product, i) => (
            <ProductCard key={product.name} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionSection;
