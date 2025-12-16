import Layout from '@/components/layout/Layout';
import SEO from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';

const Privacy = () => {
  const { language } = useLanguage();

  return (
    <Layout>
      <SEO title={language === 'ar' ? 'سياسة الخصوصية' : 'Politique de Confidentialité'} />
      <div className="container mx-auto px-4 py-12 min-h-screen">
        <h1 className="text-3xl font-bold mb-8 text-center">
          {language === 'ar' ? 'سياسة الخصوصية' : 'Politique de Confidentialité'}
        </h1>
        <div className="max-w-3xl mx-auto space-y-6 text-muted-foreground bg-card p-8 rounded-xl shadow-sm">
          {language === 'ar' ? (
            <>
              <p>في Prumysl، نأخذ خصوصيتك على محمل الجد. توضح هذه السياسة كيف نجمع ونستخدم ونحمي معلوماتك الشخصية.</p>
              <h2 className="text-xl font-semibold text-foreground">1. المعلومات التي نجمعها</h2>
              <p>نجمع المعلومات التي تقدمها عند إتمام الطلب، مثل الاسم، العنوان، ورقم الهاتف، فقط لغرض توصيل طلبك.</p>
              <h2 className="text-xl font-semibold text-foreground">2. استخدام المعلومات</h2>
              <p>نستخدم معلوماتك لمعالجة طلباتك، والتواصل معك بخصوص حالة الطلب، وتحسين تجربتك على موقعنا.</p>
              <h2 className="text-xl font-semibold text-foreground">3. حماية المعلومات</h2>
              <p>نحن نطبق إجراءات أمنية صارمة للحفاظ على سلامة معلوماتك الشخصية. لا نشارك بياناتك مع أي طرف ثالث لأغراض تسويقية.</p>
            </>
          ) : (
            <>
              <p>Chez Prumysl, nous prenons votre vie privée au sérieux. Cette politique explique comment nous collectons, utilisons et protégeons vos informations personnelles.</p>
              <h2 className="text-xl font-semibold text-foreground">1. Informations collectées</h2>
              <p>Nous collectons les informations que vous fournissez lors de la commande, telles que le nom, l'adresse et le numéro de téléphone, uniquement pour la livraison.</p>
              <h2 className="text-xl font-semibold text-foreground">2. Utilisation des informations</h2>
              <p>Nous utilisons vos informations pour traiter vos commandes, communiquer avec vous sur le statut de la commande et améliorer votre expérience.</p>
              <h2 className="text-xl font-semibold text-foreground">3. Protection des données</h2>
              <p>Nous mettons en œuvre des mesures de sécurité strictes pour protéger vos informations personnelles. Nous ne partageons pas vos données avec des tiers à des fins marketing.</p>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Privacy;