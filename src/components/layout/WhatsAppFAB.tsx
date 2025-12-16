import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const WhatsAppFAB = () => {
  const { direction } = useLanguage();
  const whatsappNumber = '212600000000';
  const message = encodeURIComponent('مرحباً، أريد الاستفسار عن منتجاتكم / Bonjour, je voudrais des informations sur vos produits');

  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 ${direction === 'rtl' ? 'left-6' : 'right-6'} z-50 w-14 h-14 bg-success text-primary-foreground rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform animate-pulse-glow`}
      aria-label="WhatsApp Support"
    >
      <MessageCircle className="w-7 h-7" fill="currentColor" />
    </a>
  );
};

export default WhatsAppFAB;
