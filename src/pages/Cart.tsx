import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import Layout from '@/components/layout/Layout';
import OrderFormModal from '@/components/product/OrderFormModal';
import { Button } from '@/components/ui/button';

const Cart = () => {
  const { t, language, direction } = useLanguage();
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  const Arrow = direction === 'rtl' ? ArrowLeft : ArrowRight;

  if (items.length === 0) {
    return (
      <Layout>
        <div className="bg-background min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-12 h-12 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              {language === 'ar' ? 'سلتك فارغة' : 'Votre panier est vide'}
            </h2>
            <p className="text-muted-foreground mb-6">
              {language === 'ar' 
                ? 'تصفح منتجاتنا وأضف ما يعجبك'
                : 'Parcourez nos produits et ajoutez ce qui vous plaît'}
            </p>
            <Button asChild className="btn-primary">
              <Link to="/products" className="flex items-center gap-2">
                {t('products')}
                <Arrow className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-background min-h-screen py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
            {t('cart')}
          </h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="bg-card rounded-xl p-4 shadow-card flex gap-4"
                >
                  {/* Image */}
                  <Link to={`/product/${item.product.id}`} className="shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name[language]}
                      className="w-24 h-24 rounded-lg object-cover"
                    />
                  </Link>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <Link to={`/product/${item.product.id}`}>
                      <h3 className="font-semibold text-foreground hover:text-accent transition-colors line-clamp-2">
                        {item.product.name[language]}
                      </h3>
                    </Link>
                    <p className="text-accent font-bold mt-1">
                      {item.product.price} {t('currency')}
                    </p>

                    {/* Actions */}
                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity */}
                      <div className="flex items-center border border-border rounded-lg">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="h-8 px-2"
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="h-8 px-2"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>

                      {/* Remove */}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-xl p-6 shadow-card sticky top-24">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  {language === 'ar' ? 'ملخص الطلب' : 'Résumé'}
                </h3>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {language === 'ar' ? 'المجموع الفرعي' : 'Sous-total'}
                    </span>
                    <span className="font-medium">{totalPrice} {t('currency')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {language === 'ar' ? 'التوصيل' : 'Livraison'}
                    </span>
                    <span className="font-medium text-success">
                      {language === 'ar' ? 'مجاني' : 'Gratuit'}
                    </span>
                  </div>
                  <div className="border-t border-border pt-3">
                    <div className="flex justify-between">
                      <span className="font-semibold text-foreground">
                        {language === 'ar' ? 'المجموع' : 'Total'}
                      </span>
                      <span className="font-bold text-xl text-accent">
                        {totalPrice} {t('currency')}
                      </span>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => setIsOrderModalOpen(true)}
                  className="w-full btn-accent py-6 text-lg"
                >
                  {t('orderNow')}
                </Button>

                <p className="text-center text-sm text-muted-foreground mt-4">
                  💵 {t('payOnDelivery')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <OrderFormModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
      />
    </Layout>
  );
};

export default Cart;
