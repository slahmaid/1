import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'ar' | 'fr';
type Direction = 'rtl' | 'ltr';

interface Translations {
  [key: string]: {
    ar: string;
    fr: string;
  };
}

const translations: Translations = {
  // Navigation
  home: { ar: 'الرئيسية', fr: 'Accueil' },
  products: { ar: 'المنتجات', fr: 'Produits' },
  aboutUs: { ar: 'من نحن', fr: 'À Propos' },
  trackOrder: { ar: 'تتبع الطلب', fr: 'Suivre Commande' },
  contact: { ar: 'اتصل بنا', fr: 'Contact' },
  cart: { ar: 'السلة', fr: 'Panier' },
  
  // Hero
  heroTitle: { ar: 'أمّن منزلك بدون فواتير كهرباء', fr: 'Sécurisez Votre Maison Sans Factures d\'Électricité' },
  heroSubtitle: { ar: 'كاميرات مراقبة تعمل بالطاقة الشمسية - تركيب سهل بدون أسلاك', fr: 'Caméras de Surveillance Solaires - Installation Facile Sans Câbles' },
  shopNow: { ar: 'تسوق الآن', fr: 'Acheter Maintenant' },
  
  // Trust Badges
  freeDelivery: { ar: 'توصيل مجاني', fr: 'Livraison Gratuite' },
  payOnDelivery: { ar: 'الدفع عند الاستلام', fr: 'Paiement à la Livraison' },
  warranty: { ar: 'ضمان سنتين', fr: 'Garantie 2 Ans' },
  moroccanSupport: { ar: 'دعم مغربي', fr: 'Support Marocain' },
  
  // Products
  bestsellers: { ar: 'الأكثر مبيعاً', fr: 'Meilleures Ventes' },
  buyNow: { ar: 'اشتري الآن', fr: 'Acheter' },
  orderNow: { ar: 'اطلب الآن', fr: 'Commander' },
  inStock: { ar: 'متوفر - التوصيل خلال 24-48 ساعة', fr: 'En Stock - Livraison en 24-48h' },
  outOfStock: { ar: 'غير متوفر', fr: 'Rupture de Stock' },
  
  // Why Prumysl
  whyPrumysl: { ar: 'لماذا Prumysl؟', fr: 'Pourquoi Prumysl?' },
  solarPowered: { ar: 'تعمل بالطاقة الشمسية', fr: 'Alimenté par l\'Énergie Solaire' },
  noWiring: { ar: 'بدون أسلاك', fr: 'Sans Câblage' },
  easyInstall: { ar: 'تركيب سهل', fr: 'Installation Facile' },
  
  // Testimonials
  testimonials: { ar: 'آراء عملائنا', fr: 'Témoignages' },
  
  // Order Form
  orderForm: { ar: 'نموذج الطلب', fr: 'Formulaire de Commande' },
  fullName: { ar: 'الاسم الكامل', fr: 'Nom Complet' },
  phoneNumber: { ar: 'رقم الهاتف', fr: 'Numéro de Téléphone' },
  city: { ar: 'المدينة', fr: 'Ville' },
  address: { ar: 'العنوان', fr: 'Adresse' },
  confirmOrder: { ar: 'تأكيد الطلب - الدفع عند الاستلام', fr: 'Confirmer - Paiement à la Livraison' },
  
  // Thank You
  thankYou: { ar: 'شكراً لك', fr: 'Merci' },
  orderConfirmed: { ar: 'تم تأكيد طلبك بنجاح', fr: 'Votre commande a été confirmée' },
  willCall: { ar: 'سنتصل بك على', fr: 'Nous vous appellerons au' },
  toConfirmDelivery: { ar: 'لتأكيد التوصيل', fr: 'pour confirmer la livraison' },
  continueShopping: { ar: 'متابعة التسوق', fr: 'Continuer les Achats' },
  
  // Footer
  privacyPolicy: { ar: 'سياسة الخصوصية', fr: 'Politique de Confidentialité' },
  termsOfService: { ar: 'شروط الخدمة', fr: 'Conditions d\'Utilisation' },
  returnPolicy: { ar: 'سياسة الإرجاع', fr: 'Politique de Retour' },
  allRightsReserved: { ar: 'جميع الحقوق محفوظة', fr: 'Tous Droits Réservés' },
  
  // Product Details
  specifications: { ar: 'المواصفات', fr: 'Spécifications' },
  installationGuide: { ar: 'دليل التركيب', fr: 'Guide d\'Installation' },
  whatsInBox: { ar: 'محتويات العلبة', fr: 'Contenu du Coffret' },
  
  // Misc
  currency: { ar: 'درهم', fr: 'MAD' },
  reviews: { ar: 'تقييمات', fr: 'avis' },
};

interface LanguageContextType {
  language: Language;
  direction: Direction;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar');
  const direction: Direction = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.setAttribute('dir', direction);
    document.documentElement.setAttribute('lang', language);
  }, [direction, language]);

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, direction, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
