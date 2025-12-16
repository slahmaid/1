import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { products } from '@/data/products';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';

type Category = 'all' | 'camera' | 'battery';

const Products = () => {
  const { t, language } = useLanguage();
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const categories: { key: Category; label: { ar: string; fr: string } }[] = [
    { key: 'all', label: { ar: 'الكل', fr: 'Tout' } },
    { key: 'camera', label: { ar: 'الكاميرات', fr: 'Caméras' } },
    { key: 'battery', label: { ar: 'البطاريات', fr: 'Batteries' } },
  ];

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <Layout>
      <SEO title={t('products')} />
      <div className="bg-background min-h-screen py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t('products')}
            </h1>
            <div className="w-24 h-1 bg-gradient-solar mx-auto rounded-full" />
          </div>

          <div className="flex justify-center gap-2 mb-8 flex-wrap">
            {categories.map((category) => (
              <Button
                key={category.key}
                variant={activeCategory === category.key ? 'default' : 'outline'}
                onClick={() => setActiveCategory(category.key)}
                className={activeCategory === category.key ? 'btn-primary' : ''}
              >
                {category.label[language]}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="card-product group opacity-0 animate-fade-in overflow-hidden"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Link to={`/product/${product.id}`} className="block relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name[language]}
                    className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.originalPrice > product.price && (
                    <div className="absolute top-3 start-3 bg-destructive text-destructive-foreground px-2 py-1 rounded-md text-xs font-bold">
                      -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </div>
                  )}
                  <div className="absolute top-3 end-3 bg-primary/90 text-primary-foreground px-2 py-1 rounded-md text-xs">
                    {product.category === 'camera' 
                      ? (language === 'ar' ? 'كاميرا' : 'Caméra')
                      : (language === 'ar' ? 'بطارية' : 'Batterie')}
                  </div>
                </Link>

                <div className="p-4 space-y-3">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-semibold text-foreground line-clamp-2 hover:text-accent transition-colors">
                      {product.name[language]}
                    </h3>
                  </Link>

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

                  <div className="flex gap-2">
                    <Button onClick={() => addToCart(product)} variant="outline" className="flex-1 active:scale-95">
                      <ShoppingCart className="w-4 h-4" />
                    </Button>
                    <Button asChild className="flex-1 btn-primary active:scale-95">
                      <Link to={`/product/${product.id}`}>{t('buyNow')}</Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Products;