import { Truck, Wallet, Shield, Headphones } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const TrustBadges = () => {
  const { t } = useLanguage();

  const badges = [
    { icon: Truck, label: t('freeDelivery'), color: 'text-accent' },
    { icon: Wallet, label: t('payOnDelivery'), color: 'text-success' },
    { icon: Shield, label: t('warranty'), color: 'text-primary' },
    { icon: Headphones, label: t('moroccanSupport'), color: 'text-accent' },
  ];

  return (
    <section className="py-8 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="trust-badge opacity-0 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-12 h-12 rounded-full bg-background flex items-center justify-center shadow-sm ${badge.color}`}>
                <badge.icon className="w-6 h-6" />
              </div>
              <span className="text-sm font-medium text-foreground">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
