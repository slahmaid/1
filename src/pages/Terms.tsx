import Layout from '@/components/layout/Layout';
import SEO from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';

const Terms = () => {
  const { language } = useLanguage();

  return (
    <Layout>
      <SEO title={language === 'ar' ? 'شروط الخدمة' : 'Conditions d\'Utilisation'} />
      <div className="container mx-auto px-4 py-12 min-h-screen">
        <h1 className="text-3xl font-bold mb-8 text-center">
          {language === 'ar' ? 'شروط الخدمة' : 'Conditions d\'Utilisation'}
        </h1>
        <div className="max-w-3xl mx-auto space-y-6 text-muted-foreground bg-card p-8 rounded-xl shadow-sm">
          {language === 'ar' ? (
            <>
              <p>مرحباً بكم في Prumysl. باستخادمك لموقعنا، فإنك توافق على الشروط التالية:</p>
              <h2 className="text-xl font-semibold text-foreground">1. الطلبات والدفع</h2>
              <p>جميع الطلبات تخضع للتوفر. الدفع يتم نقداً عند الاستلام (COD) بالدرهم المغربي.</p>
              <h2 className="text-xl font-semibold text-foreground">2. التوصيل</h2>
              <p>نقوم بالتوصيل لجميع مدن المغرب. وقت التوصيل المتوقع هو 24-48 ساعة، ولكنه قد يختلف حسب الموقع.</p>
              <h2 className="text-xl font-semibold text-foreground">3. حقوق الملكية</h2>
              <p>جميع المحتويات والعلامات التجارية في هذا الموقع هي ملك لـ Prumysl.</p>
            </>
          ) : (
            <>
              <p>Bienvenue chez Prumysl. En utilisant notre site, vous acceptez les conditions suivantes :</p>
              <h2 className="text-xl font-semibold text-foreground">1. Commandes et Paiement</h2>
              <p>Toutes les commandes sont sujettes à disponibilité. Le paiement s'effectue à la livraison (COD) en Dirhams marocains.</p>
              <h2 className="text-xl font-semibold text-foreground">2. Livraison</h2>
              <p>Nous livrons dans toutes les villes du Maroc. Le délai estimé est de 24-48h, mais peut varier selon l'emplacement.</p>
              <h2 className="text-xl font-semibold text-foreground">3. Propriété Intellectuelle</h2>
              <p>Tout le contenu et les marques de commerce de ce site sont la propriété de Prumysl.</p>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Terms;