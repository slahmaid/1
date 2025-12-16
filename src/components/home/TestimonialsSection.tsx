import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    id: 1,
    name: { ar: 'أحمد بنعلي', fr: 'Ahmed Benali' },
    city: { ar: 'الدار البيضاء', fr: 'Casablanca' },
    rating: 5,
    text: {
      ar: 'كاميرا ممتازة! ركبتها بنفسي في 15 دقيقة بدون أي مساعدة. الجودة رائعة والتطبيق سهل الاستخدام.',
      fr: 'Excellente caméra! Je l\'ai installée moi-même en 15 minutes. La qualité est superbe et l\'application est très facile.',
    },
  },
  {
    id: 2,
    name: { ar: 'فاطمة الزهراء', fr: 'Fatima Zahra' },
    city: { ar: 'مراكش', fr: 'Marrakech' },
    rating: 5,
    text: {
      ar: 'الدفع عند الاستلام أعطاني الثقة. المنتج وصل في الوقت المحدد وبجودة عالية. أنصح به بشدة!',
      fr: 'Le paiement à la livraison m\'a donné confiance. Le produit est arrivé à temps et de haute qualité. Je recommande!',
    },
  },
  {
    id: 3,
    name: { ar: 'يوسف العلوي', fr: 'Youssef Alaoui' },
    city: { ar: 'طنجة', fr: 'Tanger' },
    rating: 5,
    text: {
      ar: 'اشتريت 3 كاميرات لمنزلي ومتجري. الطاقة الشمسية حلت مشكلة الأسلاك نهائياً. شكراً Prumysl!',
      fr: 'J\'ai acheté 3 caméras pour ma maison et mon magasin. L\'énergie solaire a résolu le problème des câbles. Merci Prumysl!',
    },
  },
  {
    id: 4,
    name: { ar: 'سارة المنصوري', fr: 'Sara Mansouri' },
    city: { ar: 'فاس', fr: 'Fès' },
    rating: 4,
    text: {
      ar: 'خدمة العملاء ممتازة، ردوا على استفساراتي بسرعة على الواتساب. الكاميرا تعمل بشكل مثالي حتى في الليل.',
      fr: 'Service client excellent, ils ont répondu rapidement sur WhatsApp. La caméra fonctionne parfaitement même la nuit.',
    },
  },
];

const TestimonialsSection = () => {
  const { t, language, direction } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t('testimonials')}
          </h2>
          <div className="w-24 h-1 bg-gradient-solar mx-auto rounded-full" />
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none z-10">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="pointer-events-auto -translate-x-4 md:-translate-x-12 bg-card shadow-md"
            >
              {direction === 'rtl' ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="pointer-events-auto translate-x-4 md:translate-x-12 bg-card shadow-md"
            >
              {direction === 'rtl' ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
            </Button>
          </div>

          {/* Testimonial Card */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(${direction === 'rtl' ? currentIndex * 100 : -currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                  <div className="bg-card rounded-2xl p-8 shadow-card text-center">
                    {/* Quote Icon */}
                    <div className="w-14 h-14 bg-gradient-solar rounded-full flex items-center justify-center mx-auto mb-6">
                      <Quote className="w-7 h-7 text-primary-foreground" />
                    </div>

                    {/* Rating */}
                    <div className="flex justify-center gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${i < testimonial.rating ? 'text-solar-yellow fill-solar-yellow' : 'text-muted'}`}
                        />
                      ))}
                    </div>

                    {/* Text */}
                    <p className="text-lg text-foreground leading-relaxed mb-6">
                      "{testimonial.text[language]}"
                    </p>

                    {/* Author */}
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name[language]}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.city[language]}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-accent' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
