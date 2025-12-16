import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, Minus, Plus, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { products } from '@/data/products';
import Layout from '@/components/layout/Layout';
import OrderFormModal from '@/components/product/OrderFormModal';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { t, language } = useLanguage();
  const { addToCart } = useCart();
  
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>('specs');

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground">Product not found</h1>
        </div>
      </Layout>
    );
  }

  const toggleAccordion = (key: string) => {
    setOpenAccordion(openAccordion === key ? null : key);
  };

  return (
    <Layout>
      <SEO 
        title={product.name[language]} 
        description={product.description[language]} 
        image={product.image}
      />
      <div className="bg-background min-h-screen pb-32 md:pb-8">
        <div className="container mx-auto px-4 py-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-secondary">
                <img
                  src={product.images[currentImageIndex]}
                  alt={product.name[language]}
                  className="w-full h-full object-cover"
                />
                {product.originalPrice > product.price && (
                  <div className="absolute top-4 start-4 bg-destructive text-destructive-foreground px-3 py-1.5 rounded-lg text-sm font-bold">
                    -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </div>
                )}
              </div>

              {product.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {product.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                        index === currentImageIndex ? 'border-accent' : 'border-transparent'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                {product.name[language]}
              </h1>

              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-solar-yellow fill-solar-yellow' : 'text-muted'}`}
                    />
                  ))}
                </div>
                <span className="text-muted-foreground">
                  {product.rating} ({product.reviews} {t('reviews')})
                </span>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-accent">
                  {product.price} {t('currency')}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-xl text-muted-foreground line-through">
                    {product.originalPrice} {t('currency')}
                  </span>
                )}
              </div>

              {product.inStock ? (
                <div className="flex items-center gap-2 text-success">
                  <Check className="w-5 h-5" />
                  <span className="font-medium">{t('inStock')}</span>
                </div>
              ) : (
                <div className="text-destructive font-medium">{t('outOfStock')}</div>
              )}

              <p className="text-muted-foreground leading-relaxed">
                {product.description[language]}
              </p>

              <div className="hidden md:flex items-center gap-4">
                <span className="text-foreground font-medium">
                  {language === 'ar' ? 'الكمية:' : 'Quantité:'}
                </span>
                <div className="flex items-center border border-border rounded-lg">
                  <Button variant="ghost" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="rounded-none">
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-12 text-center font-semibold">{quantity}</span>
                  <Button variant="ghost" size="icon" onClick={() => setQuantity(quantity + 1)} className="rounded-none">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="hidden md:flex gap-4">
                <Button onClick={() => addToCart(product, quantity)} variant="outline" size="lg" className="flex-1">
                  {language === 'ar' ? 'أضف للسلة' : 'Ajouter au panier'}
                </Button>
                <Button onClick={() => setIsOrderModalOpen(true)} size="lg" className="flex-1 btn-accent" disabled={!product.inStock}>
                  {t('orderNow')}
                </Button>
              </div>

              <div className="space-y-2 pt-4 border-t border-border">
                {/* Specs Accordion */}
                <div className="border border-border rounded-lg overflow-hidden">
                  <button onClick={() => toggleAccordion('specs')} className="w-full flex items-center justify-between p-4 bg-secondary/50 hover:bg-secondary transition-colors">
                    <span className="font-semibold text-foreground">{t('specifications')}</span>
                    {openAccordion === 'specs' ? <ChevronUp className="w-5 h-5 text-muted-foreground" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
                  </button>
                  {openAccordion === 'specs' && (
                    <div className="p-4 space-y-2">
                      {product.specs[language].map((spec, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{spec}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                {/* Installation Accordion */}
                <div className="border border-border rounded-lg overflow-hidden">
                  <button onClick={() => toggleAccordion('installation')} className="w-full flex items-center justify-between p-4 bg-secondary/50 hover:bg-secondary transition-colors">
                    <span className="font-semibold text-foreground">{t('installationGuide')}</span>
                    {openAccordion === 'installation' ? <ChevronUp className="w-5 h-5 text-muted-foreground" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
                  </button>
                  {openAccordion === 'installation' && (
                    <div className="p-4 space-y-2">
                      {product.installation[language].map((step, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <span className="w-6 h-6 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">{index + 1}</span>
                          <span className="text-muted-foreground">{step}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                {/* Box Contents Accordion */}
                <div className="border border-border rounded-lg overflow-hidden">
                  <button onClick={() => toggleAccordion('box')} className="w-full flex items-center justify-between p-4 bg-secondary/50 hover:bg-secondary transition-colors">
                    <span className="font-semibold text-foreground">{t('whatsInBox')}</span>
                    {openAccordion === 'box' ? <ChevronUp className="w-5 h-5 text-muted-foreground" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
                  </button>
                  {openAccordion === 'box' && (
                    <div className="p-4 space-y-2">
                      {product.boxContents[language].map((item, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Sticky Bottom Bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 md:hidden z-30 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="text-2xl font-bold text-accent">
                {product.price} {t('currency')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center border border-border rounded-lg">
                <Button variant="ghost" size="sm" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="h-10 px-3">
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="w-8 text-center font-semibold">{quantity}</span>
                <Button variant="ghost" size="sm" onClick={() => setQuantity(quantity + 1)} className="h-10 px-3">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <Button onClick={() => setIsOrderModalOpen(true)} className="btn-accent px-6 h-10 active:scale-95" disabled={!product.inStock}>
                {t('orderNow')}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <OrderFormModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        product={product}
        quantity={quantity}
      />
    </Layout>
  );
};

export default ProductDetail;