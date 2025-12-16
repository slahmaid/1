import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Sun, Shield, Zap } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  const { t, direction } = useLanguage();
  const Arrow = direction === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <section className="relative min-h-[85vh] bg-gradient-hero overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-solar-orange blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-solar-yellow blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-12 md:py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center min-h-[70vh]">
          {/* Content */}
          <div className="space-y-6 text-center md:text-start">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-medium">
              <Sun className="w-4 h-4" />
              <span>Solar Powered Security</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight">
              {t('heroTitle')}
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-lg">
              {t('heroSubtitle')}
            </p>

            {/* Features Mini */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4 py-4">
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <Shield className="w-5 h-5 text-accent" />
                <span className="text-sm">{t('warranty')}</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <Zap className="w-5 h-5 text-accent" />
                <span className="text-sm">{t('noWiring')}</span>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button asChild size="lg" className="btn-accent text-lg px-8 py-6 rounded-xl">
                <Link to="/products" className="flex items-center gap-2">
                  {t('shopNow')}
                  <Arrow className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-solar rounded-full blur-3xl opacity-30 scale-75" />
              
              {/* Main Image */}
              <img
                src="https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&h=600&fit=crop"
                alt="Solar Security Camera"
                className="relative z-10 w-full rounded-2xl shadow-2xl animate-float"
              />

              {/* Floating Badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-card px-6 py-3 rounded-xl shadow-lg z-20">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse" />
                  <span className="font-semibold text-foreground">{t('inStock')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" fill="none" className="w-full">
          <path
            d="M0 50L60 45.7C120 41 240 33 360 35.8C480 39 600 53 720 58.3C840 64 960 60 1080 53.3C1200 47 1320 37 1380 32.3L1440 28V100H1380C1320 100 1200 100 1080 100C960 100 840 100 720 100C600 100 480 100 360 100C240 100 120 100 60 100H0V50Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
