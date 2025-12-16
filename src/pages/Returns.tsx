import Layout from '@/components/layout/Layout';
import SEO from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';

const Returns = () => {
  const { language } = useLanguage();

  return (
    <Layout>
      <SEO title={language === 'ar' ? 'سياسة الإرجاع' : 'Politique de Retour'} />
      <div className="container mx-auto px-4 py-12 min-h-screen">
        <h1 className="text-3xl font-bold mb-8 text-center">
          {language === 'ar' ? 'سياسة الإرجاع والضمان' : 'Politique de Retour et Garantie'}
        </h1>
        <div className="max-w-3xl mx-auto space-y-6 text-muted-foreground bg-card p-8 rounded-xl shadow-sm">
          {language === 'ar' ? (
            <>
              <h2 className="text-xl font-semibold text-foreground">حق المعاينة</h2>
              <p>يحق للزبون فتح الطرد والتحقق من المنتج قبل الدفع للموزع. رضاكم هو أولويتنا.</p>
              <h2 className="text-xl font-semibold text-foreground">سياسة الإرجاع</h2>
              <p>في حالة وجود عيب مصنعي، يمكنك استبدال المنتج مجاناً خلال 7 أيام من تاريخ الاستلام.</p>
              <h2 className="text-xl font-semibold text-foreground">الضمان</h2>
              <p>جميع كاميراتنا مشمولة بضمان لمدة سنتين ضد عيوب التصنيع. الضمان لا يشمل سوء الاستخدام أو الكسر.</p>
            </>
          ) : (
            <>
              <h2 className="text-xl font-semibold text-foreground">Droit d'Inspection</h2>
              <p>Le client a le droit d'ouvrir le colis et de vérifier le produit avant de payer le livreur. Votre satisfaction est notre priorité.</p>
              <h2 className="text-xl font-semibold text-foreground">Politique de Retour</h2>
              <p>En cas de défaut de fabrication, vous pouvez échanger le produit gratuitement dans les 7 jours suivant la réception.</p>
              <h2 className="text-xl font-semibold text-foreground">Garantie</h2>
              <p>Toutes nos caméras sont garanties 2 ans contre les défauts de fabrication. La garantie ne couvre pas la mauvaise utilisation ou la casse.</p>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Returns;