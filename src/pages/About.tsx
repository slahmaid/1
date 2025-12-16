import { Sun, Shield, Users, Award } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/layout/Layout';

const About = () => {
  const { language } = useLanguage();

  const stats = [
    { icon: Users, value: '5000+', label: { ar: 'عميل راضٍ', fr: 'Clients Satisfaits' } },
    { icon: Shield, value: '10000+', label: { ar: 'كاميرا مباعة', fr: 'Caméras Vendues' } },
    { icon: Award, value: '2', label: { ar: 'سنوات ضمان', fr: 'Ans de Garantie' } },
    { icon: Sun, value: '100%', label: { ar: 'طاقة نظيفة', fr: 'Énergie Propre' } },
  ];

  return (
    <Layout>
      <div className="bg-background min-h-screen">
        {/* Hero */}
        <section className="bg-gradient-hero py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
              {language === 'ar' ? 'من نحن' : 'À Propos de Nous'}
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              {language === 'ar' 
                ? 'الأمان الأخضر في المغرب - نحو مستقبل آمن ومستدام'
                : 'La Sécurité Verte au Maroc - Vers un Avenir Sûr et Durable'}
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
                  alt="Prumysl Office"
                  className="rounded-2xl shadow-lg"
                />
              </div>
              <div className="space-y-6">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                  {language === 'ar' ? 'قصتنا' : 'Notre Histoire'}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {language === 'ar' 
                    ? 'بدأت Prumysl برؤية بسيطة: جعل الأمان المنزلي في متناول كل عائلة مغربية. ندرك أن المغرب يتمتع بإشعاع شمسي استثنائي، لذلك قررنا الاستفادة من هذه الهبة الطبيعية لتوفير حلول أمنية لا تحتاج للكهرباء.'
                    : 'Prumysl est né d\'une vision simple : rendre la sécurité domestique accessible à chaque famille marocaine. Conscients de l\'ensoleillement exceptionnel du Maroc, nous avons décidé d\'exploiter ce don naturel pour offrir des solutions de sécurité sans électricité.'}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {language === 'ar'
                    ? 'اليوم، نفخر بخدمة آلاف العملاء في جميع أنحاء المملكة، من طنجة إلى الداخلة. منتجاتنا مصممة خصيصاً للمناخ المغربي ومختبرة في ظروف قاسية لضمان أدائها على مدار السنة.'
                    : 'Aujourd\'hui, nous sommes fiers de servir des milliers de clients à travers le Royaume, de Tanger à Dakhla. Nos produits sont spécialement conçus pour le climat marocain et testés dans des conditions extrêmes pour garantir leur performance toute l\'année.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-6 bg-card rounded-xl shadow-card opacity-0 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-14 h-14 bg-gradient-solar rounded-xl flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label[language]}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Warehouse */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
              {language === 'ar' ? 'مخزننا' : 'Notre Entrepôt'}
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <img
                src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&h=400&fit=crop"
                alt="Warehouse 1"
                className="rounded-xl shadow-md w-full aspect-video object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop"
                alt="Warehouse 2"
                className="rounded-xl shadow-md w-full aspect-video object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=600&h=400&fit=crop"
                alt="Warehouse 3"
                className="rounded-xl shadow-md w-full aspect-video object-cover"
              />
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default About;
