import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-solar rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">P</span>
              </div>
              <span className="text-xl font-bold">Prumysl</span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              {t('heroSubtitle')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">{t('products')}</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/products" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                {t('products')}
              </Link>
              <Link to="/about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                {t('aboutUs')}
              </Link>
              <Link to="/track-order" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                {t('trackOrder')}
              </Link>
            </nav>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Legal</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/privacy" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                {t('privacyPolicy')}
              </Link>
              <Link to="/terms" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                {t('termsOfService')}
              </Link>
              <Link to="/returns" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                {t('returnPolicy')}
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">{t('contact')}</h4>
            <div className="space-y-3">
              <a href="tel:+212600000000" className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                <Phone className="w-4 h-4" />
                <span>+212 6 00 00 00 00</span>
              </a>
              <a href="mailto:contact@prumysl.cc" className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                <Mail className="w-4 h-4" />
                <span>contact@prumysl.cc</span>
              </a>
              <div className="flex items-center gap-2 text-primary-foreground/80 text-sm">
                <MapPin className="w-4 h-4" />
                <span>Casablanca, Morocco</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Prumysl. {t('allRightsReserved')}.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
