import { useState } from 'react';
import { Search, Package, Truck, CheckCircle, Clock } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/layout/Layout';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const TrackOrder = () => {
  const { t, language } = useLanguage();
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<number | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 9) return;
    
    // Deterministic simulation based on phone number sum
    const sum = phone.split('').reduce((a, b) => a + parseInt(b || '0'), 0);
    const mockStatus = sum % 3;
    setStatus(mockStatus);
  };

  const steps = [
    { 
      icon: Clock, 
      label: { ar: 'قيد المعالجة', fr: 'En traitement' },
      desc: { ar: 'جاري تجهيز طلبك', fr: 'Commande en préparation' }
    },
    { 
      icon: Truck, 
      label: { ar: 'في الطريق', fr: 'En cours de livraison' },
      desc: { ar: 'الموزع في طريقه إليك', fr: 'Le livreur arrive' }
    },
    { 
      icon: CheckCircle, 
      label: { ar: 'تم التسليم', fr: 'Livrée' },
      desc: { ar: 'تم تسليم الطلب بنجاح', fr: 'Commande livrée' }
    }
  ];

  return (
    <Layout>
      <SEO title={language === 'ar' ? 'تتبع الطلب' : 'Suivre Commande'} />
      <div className="bg-background min-h-screen py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t('trackOrder')}</h1>
              <p className="text-muted-foreground">
                {language === 'ar' ? 'أدخل رقم هاتفك لتتبع حالة طلبك' : 'Entrez votre numéro pour suivre votre commande'}
              </p>
            </div>

            <form onSubmit={handleSearch} className="mb-12">
              <div className="flex gap-2">
                <Input
                  type="tel"
                  placeholder={language === 'ar' ? '06XXXXXXXX' : '06XXXXXXXX'}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  dir="ltr"
                  className="flex-1 text-lg h-12"
                />
                <Button type="submit" className="btn-primary h-12 px-6 active:scale-95">
                  <Search className="w-5 h-5" />
                </Button>
              </div>
            </form>

            {status !== null && (
              <div className="bg-card rounded-2xl p-8 shadow-card animate-fade-in border border-border">
                <h3 className="text-xl font-bold text-center mb-8 text-foreground">
                  {language === 'ar' ? 'حالة الطلب' : 'État de la commande'}
                </h3>
                <div className="relative">
                  <div className="absolute left-[27px] top-0 bottom-0 w-1 bg-secondary -z-10 md:left-auto md:right-auto md:top-[27px] md:h-1 md:w-full" />
                  <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-4">
                    {steps.map((step, index) => {
                      const isActive = index <= status;
                      return (
                        <div key={index} className="flex md:flex-col items-center gap-4 md:text-center bg-card md:bg-transparent">
                          <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 border-4 transition-colors ${
                            isActive ? 'bg-success border-success/30 text-white' : 'bg-muted border-transparent text-muted-foreground'
                          }`}>
                            <step.icon className="w-6 h-6" />
                          </div>
                          <div>
                            <p className={`font-bold ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>
                              {step.label[language]}
                            </p>
                            <p className="text-xs text-muted-foreground">{step.desc[language]}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TrackOrder;