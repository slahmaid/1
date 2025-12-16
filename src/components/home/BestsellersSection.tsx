import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { products } from '@/data/products';
import { Button } from '@/components/ui/button';

const BestsellersSection = () => {
  const { t, language } = useLanguage();
  const { addToCart } = useCart();

  const bestsellers = products.filter(p => p.category === 'camera').slice(0, 5);

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t('bestsellers')}
          </h2>
          <div className="w-24 h-1 bg-gradient-solar mx-auto rounded-full" />
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {bestsellers.map((product, index) => (
            <div
              key={product.id}
              className="card-product group opacity-0 animate-fade-in overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <Link to={`/product/${product.id}`} className="block relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name[language]}
                  className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Discount Badge */}
                {product.originalPrice > product.price && (
                  <div className="absolute top-3 start-3 bg-destructive text-destructive-foreground px-2 py-1 rounded-md text-xs font-bold">
                    -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </div>
                )}
              </Link>

              {/* Content */}
              <div className="p-4 space-y-3">
                {/* Title */}
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-semibold text-foreground line-clamp-2 hover:text-accent transition-colors">
                    {product.name[language]}
                  </h3>
                </Link>

                {/* Rating */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-solar-yellow fill-solar-yellow' : 'text-muted'}`}
                    />
                  ))}
                  <span className="text-xs text-muted-foreground ms-1">
                    ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-accent">
                    {product.price} {t('currency')}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-muted-foreground line-through">
                      {product.originalPrice}
                    </span>
                  )}
                </div>

                {/* CTA */}
                <Button
                  onClick={() => addToCart(product)}
                  className="w-full btn-primary flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  {t('buyNow')}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-10">
          <Button asChild variant="outline" size="lg">
            <Link to="/products">{t('products')}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BestsellersSection;
