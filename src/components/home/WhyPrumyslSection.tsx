import { Sun, Plug, Wrench, Wifi, Battery, CloudRain } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const WhyPrumyslSection = () => {
  const { t, language } = useLanguage();

  const features = [
    {
      icon: Sun,
      title: { ar: 'طاقة شمسية نظيفة', fr: 'Énergie Solaire Propre' },
      description: { 
        ar: 'لا حاجة للكهرباء - توفير 100% من فاتورة الطاقة', 
        fr: 'Pas besoin d\'électricité - économie de 100% sur la facture' 
      },
    },
    {
      icon: Plug,
      title: { ar: 'بدون أسلاك', fr: 'Sans Câblage' },
      description: { 
        ar: 'تركيب سهل في أي مكان بدون تكسير الجدران', 
        fr: 'Installation facile partout sans percer les murs' 
      },
    },
    {
      icon: Wrench,
      title: { ar: 'تركيب ذاتي', fr: 'Installation DIY' },
      description: { 
        ar: 'لا تحتاج فني - ركب بنفسك في 10 دقائق', 
        fr: 'Pas besoin de technicien - installez en 10 minutes' 
      },
    },
    {
      icon: Wifi,
      title: { ar: 'مراقبة عن بعد', fr: 'Surveillance à Distance' },
      description: { 
        ar: 'شاهد منزلك من أي مكان عبر الهاتف', 
        fr: 'Surveillez votre maison de partout via le mobile' 
      },
    },
    {
      icon: Battery,
      title: { ar: 'بطارية طويلة', fr: 'Batterie Longue Durée' },
      description: { 
        ar: 'تعمل حتى في الأيام الغائمة بفضل البطارية الاحتياطية', 
        fr: 'Fonctionne même par temps nuageux grâce à la batterie' 
      },
    },
    {
      icon: CloudRain,
      title: { ar: 'مقاومة للعوامل', fr: 'Résistant aux Intempéries' },
      description: { 
        ar: 'مصممة لتحمل الحرارة والأمطار والغبار', 
        fr: 'Conçu pour résister à la chaleur, la pluie et la poussière' 
      },
    },
  ];

  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t('whyPrumysl')}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'الطاقة الشمسية + البطارية = أمان بدون انقطاع'
              : 'Énergie Solaire + Batterie = Sécurité Sans Interruption'}
          </p>
          <div className="w-24 h-1 bg-gradient-solar mx-auto rounded-full mt-4" />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-xl shadow-card hover:shadow-lg transition-all duration-300 opacity-0 animate-fade-in group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-gradient-solar rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">
                    {feature.title[language]}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description[language]}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyPrumyslSection;
