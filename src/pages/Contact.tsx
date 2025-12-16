import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';

const Contact = () => {
  const { t, language } = useLanguage();

  const contactMethods = [
    {
      icon: Phone,
      title: { ar: 'اتصل بنا', fr: 'Appelez-nous' },
      value: '+212 6 00 00 00 00',
      href: 'tel:+212600000000',
      action: { ar: 'اتصل الآن', fr: 'Appeler' },
    },
    {
      icon: MessageCircle,
      title: { ar: 'واتساب', fr: 'WhatsApp' },
      value: '+212 6 00 00 00 00',
      href: 'https://wa.me/212600000000',
      action: { ar: 'راسلنا', fr: 'Envoyer un message' },
    },
    {
      icon: Mail,
      title: { ar: 'البريد الإلكتروني', fr: 'Email' },
      value: 'contact@prumysl.cc',
      href: 'mailto:contact@prumysl.cc',
      action: { ar: 'أرسل بريد', fr: 'Envoyer un email' },
    },
  ];

  return (
    <Layout>
      <div className="bg-background min-h-screen">
        {/* Hero */}
        <section className="bg-gradient-hero py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              {t('contact')}
            </h1>
            <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto">
              {language === 'ar' 
                ? 'نحن هنا لمساعدتك - تواصل معنا بالطريقة التي تناسبك'
                : 'Nous sommes là pour vous aider - Contactez-nous comme vous le souhaitez'}
            </p>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {contactMethods.map((method, index) => (
                <div
                  key={index}
                  className="bg-card rounded-2xl p-6 shadow-card text-center space-y-4 opacity-0 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 bg-gradient-solar rounded-full flex items-center justify-center mx-auto">
                    <method.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {method.title[language]}
                  </h3>
                  <p className="text-muted-foreground" dir="ltr">{method.value}</p>
                  <Button asChild className="w-full btn-primary">
                    <a href={method.href} target="_blank" rel="noopener noreferrer">
                      {method.action[language]}
                    </a>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Location & Hours */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Location */}
              <div className="bg-card rounded-2xl p-6 shadow-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {language === 'ar' ? 'موقعنا' : 'Notre Adresse'}
                  </h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  {language === 'ar'
                    ? 'الدار البيضاء، المغرب\nنخدم جميع مدن المملكة'
                    : 'Casablanca, Maroc\nNous servons toutes les villes du Royaume'}
                </p>
                <div className="aspect-video rounded-lg overflow-hidden bg-secondary">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d212270.20692984527!2d-7.7197459!3d33.5731104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7cd4778aa113b%3A0xb06c1d84f310fd3!2sCasablanca!5e0!3m2!1sen!2sma!4v1699999999999!5m2!1sen!2sma"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Prumysl Location"
                  />
                </div>
              </div>

              {/* Hours */}
              <div className="bg-card rounded-2xl p-6 shadow-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {language === 'ar' ? 'ساعات العمل' : 'Heures d\'Ouverture'}
                  </h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-foreground">
                      {language === 'ar' ? 'الإثنين - الجمعة' : 'Lundi - Vendredi'}
                    </span>
                    <span className="text-muted-foreground">9:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-foreground">
                      {language === 'ar' ? 'السبت' : 'Samedi'}
                    </span>
                    <span className="text-muted-foreground">9:00 - 14:00</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-foreground">
                      {language === 'ar' ? 'الأحد' : 'Dimanche'}
                    </span>
                    <span className="text-destructive">
                      {language === 'ar' ? 'مغلق' : 'Fermé'}
                    </span>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-accent/10 rounded-lg">
                  <p className="text-sm text-accent font-medium">
                    {language === 'ar'
                      ? '💬 دعم الواتساب متاح 24/7'
                      : '💬 Support WhatsApp disponible 24/7'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Contact;
