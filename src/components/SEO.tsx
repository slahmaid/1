import { Helmet } from 'react-helmet-async';
import { useLanguage } from '@/contexts/LanguageContext';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

const SEO = ({ title, description, image, url = 'https://prumysl.cc' }: SEOProps) => {
  const { language, direction } = useLanguage();
  
  const siteTitle = 'Prumysl - ' + (language === 'ar' ? 'كاميرات مراقبة شمسية' : 'Caméras de Sécurité Solaires');
  const defaultDesc = language === 'ar' 
    ? 'أمّن منزلك بالطاقة الشمسية - كاميرات مراقبة بدون أسلاك، توصيل مجاني، الدفع عند الاستلام.'
    : 'Sécurisez votre maison avec l\'énergie solaire. Caméras sans fil, livraison gratuite, paiement à la livraison.';
  
  const finalTitle = title ? `${title} | Prumysl` : siteTitle;
  const finalDesc = description || defaultDesc;
  const finalImage = image || 'https://lovable.dev/opengraph-image-p98pqg.png';

  return (
    <Helmet htmlAttributes={{ lang: language, dir: direction }}>
      <title>{finalTitle}</title>
      <meta name="description" content={finalDesc} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDesc} />
      <meta property="og:image" content={finalImage} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={finalTitle} />
      <meta property="twitter:description" content={finalDesc} />
      <meta property="twitter:image" content={finalImage} />
    </Helmet>
  );
};

export default SEO;