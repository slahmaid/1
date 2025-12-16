import { useLocation, Link, Navigate } from 'react-router-dom';
import { CheckCircle, Phone, ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';

const ThankYou = () => {
  const { t, language, direction } = useLanguage();
  const location = useLocation();
  const { name, phone } = (location.state as { name?: string; phone?: string }) || {};

  // Redirect if accessed directly without order data
  if (!name || !phone) {
    return <Navigate to="/" replace />;
  }

  const Arrow = direction === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <Layout>
      <div className="bg-background min-h-[80vh] flex items-center justify-center py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto text-center">
            {/* Success Icon */}
            <div className="w-24 h-24 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6 animate-fade-in">
              <CheckCircle className="w-12 h-12 text-success" />
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-in" style={{ animationDelay: '100ms' }}>
              {t('thankYou')}, {name}!
            </h1>

            {/* Message */}
            <p className="text-lg text-muted-foreground mb-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
              {t('orderConfirmed')}
            </p>

            {/* Phone Info */}
            <div className="bg-card rounded-xl p-6 shadow-card mb-8 animate-fade-in" style={{ animationDelay: '300ms' }}>
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
              </div>
              <p className="text-foreground mb-2">
                {t('willCall')}
              </p>
              <p className="text-2xl font-bold text-accent" dir="ltr">
                {phone}
              </p>
              <p className="text-muted-foreground mt-2">
                {t('toConfirmDelivery')}
              </p>
            </div>

            {/* Delivery Info */}
            <div className="bg-secondary/50 rounded-xl p-4 mb-8 animate-fade-in" style={{ animationDelay: '400ms' }}>
              <p className="text-sm text-muted-foreground">
                {language === 'ar'
                  ? '🚚 التوصيل خلال 24-48 ساعة | 💵 الدفع عند الاستلام'
                  : '🚚 Livraison en 24-48h | 💵 Paiement à la livraison'}
              </p>
            </div>

            {/* CTA */}
            <Button asChild size="lg" className="btn-primary animate-fade-in" style={{ animationDelay: '500ms' }}>
              <Link to="/products" className="flex items-center gap-2">
                {t('continueShopping')}
                <Arrow className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ThankYou;
