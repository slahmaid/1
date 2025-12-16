import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Loader2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart, Product } from '@/contexts/CartContext';
import { moroccanCities } from '@/data/products';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Replace with your actual Google Apps Script URL
const GOOGLE_SHEET_URL = "REPLACE_WITH_DEPLOYMENT_URL";

interface OrderFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product;
  quantity?: number;
}

interface OrderData {
  fullName: string;
  phone: string;
  city: string;
  address: string;
}

const OrderFormModal = ({ isOpen, onClose, product, quantity = 1 }: OrderFormModalProps) => {
  const { t, language, direction } = useLanguage();
  const { clearCart, totalPrice, items } = useCart();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState<OrderData>({
    fullName: '',
    phone: '',
    city: '',
    address: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const currentTotalPrice = product ? product.price * quantity : totalPrice;
  const productsList = product 
    ? `${product.name.fr} (x${quantity})`
    : items.map(i => `${i.product.name.fr} (x${i.quantity})`).join(', ');

  const validatePhone = (phone: string): boolean => {
    const moroccanPhoneRegex = /^(\+212|0)[5-7]\d{8}$/;
    return moroccanPhoneRegex.test(phone.replace(/\s/g, ''));
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = language === 'ar' ? 'الاسم مطلوب' : 'Nom requis';
    if (!validatePhone(formData.phone)) newErrors.phone = language === 'ar' ? 'رقم هاتف غير صالح' : 'Numéro invalide';
    if (!formData.city) newErrors.city = language === 'ar' ? 'المدينة مطلوبة' : 'Ville requise';
    if (!formData.address.trim()) newErrors.address = language === 'ar' ? 'العنوان مطلوب' : 'Adresse requise';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const orderId = 'ORD-' + Math.random().toString(36).substr(2, 6).toUpperCase();
      const date = new Date().toLocaleString('en-GB');

      const formDataToSend = new FormData();
      formDataToSend.append('Date', date);
      formDataToSend.append('OrderID', orderId);
      formDataToSend.append('Products', productsList);
      formDataToSend.append('Total', currentTotalPrice.toString());
      formDataToSend.append('Name', formData.fullName);
      formDataToSend.append('Phone', formData.phone);
      formDataToSend.append('City', formData.city);
      formDataToSend.append('Address', formData.address);

      await fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        body: formDataToSend,
      });

      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Purchase', {
          currency: 'MAD',
          value: currentTotalPrice,
          content_ids: product ? [product.id] : items.map(i => i.product.id),
          content_type: 'product',
        });
      }

      toast.success(language === 'ar' ? 'تم استلام طلبك بنجاح' : 'Commande reçue avec succès');
      clearCart();
      navigate('/thank-you', { 
        state: { 
          name: formData.fullName, 
          phone: formData.phone 
        } 
      });

    } catch (error) {
      console.error('Order submission failed:', error);
      toast.error(language === 'ar' ? 'حدث خطأ، يرجى المحاولة مرة أخرى' : 'Erreur, veuillez réessayer');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto animate-slide-up border border-border">
        <div className="sticky top-0 bg-card border-b border-border p-4 flex items-center justify-between z-10">
          <h2 className="text-xl font-bold text-foreground">{t('orderForm')}</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-4 bg-secondary/30 border-b border-border">
          {product ? (
            <div className="flex gap-4">
              <img src={product.image} alt={product.name[language]} className="w-20 h-20 rounded-lg object-cover" />
              <div>
                <h3 className="font-semibold text-foreground line-clamp-2">{product.name[language]}</h3>
                <p className="text-accent font-bold mt-1">
                  {currentTotalPrice} {t('currency')}
                  {quantity > 1 && <span className="text-muted-foreground text-sm ms-1">× {quantity}</span>}
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <p className="font-semibold">{language === 'ar' ? 'محتويات السلة' : 'Contenu du panier'}</p>
              <p className="text-accent font-bold text-lg">{currentTotalPrice} {t('currency')}</p>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">{t('fullName')}</Label>
            <Input
              id="fullName"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              placeholder={language === 'ar' ? 'أدخل اسمك الكامل' : 'Entrez votre nom complet'}
              className={errors.fullName ? 'border-destructive' : ''}
            />
            {errors.fullName && <p className="text-destructive text-sm">{errors.fullName}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">{t('phoneNumber')}</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="0612345678"
              dir="ltr"
              className={`${errors.phone ? 'border-destructive' : ''} ${direction === 'rtl' ? 'text-right' : ''}`}
            />
            {errors.phone && <p className="text-destructive text-sm">{errors.phone}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="city">{t('city')}</Label>
            <Select onValueChange={(value) => setFormData({ ...formData, city: value })}>
              <SelectTrigger className={errors.city ? 'border-destructive' : ''}>
                <SelectValue placeholder={language === 'ar' ? 'اختر المدينة' : 'Choisir la ville'} />
              </SelectTrigger>
              <SelectContent>
                {moroccanCities.map((city) => (
                  <SelectItem key={city} value={city}>{city}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.city && <p className="text-destructive text-sm">{errors.city}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">{t('address')}</Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder={language === 'ar' ? 'أدخل عنوانك بالتفصيل' : 'Entrez votre adresse détaillée'}
              className={errors.address ? 'border-destructive' : ''}
            />
            {errors.address && <p className="text-destructive text-sm">{errors.address}</p>}
          </div>

          <Button type="submit" className="w-full btn-accent py-6 text-lg font-semibold active:scale-95 transition-transform" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : t('confirmOrder')}
          </Button>

          <p className="text-center text-sm text-muted-foreground">💵 {t('payOnDelivery')}</p>
        </form>
      </div>
    </div>
  );
};

export default OrderFormModal;