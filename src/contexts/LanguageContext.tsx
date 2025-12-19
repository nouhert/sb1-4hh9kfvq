import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'fr' | 'ar';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations = {
  fr: {
    bestSmartphones: 'Les Meilleurs Smartphones',
    inMorocco: 'au Maroc',
    heroDescription: 'Découvrez notre sélection exclusive de smartphones premium avec garantie officielle et livraison gratuite',
    newAndFeatured: 'Nouveautés & Coups de Cœur',
    latestModels: 'Les derniers modèles des plus grandes marques',
    officialWarranty: 'Garantie Officielle',
    warrantyDescription: '2 ans de garantie constructeur sur tous nos produits',
    fastDelivery: 'Livraison Rapide',
    deliveryDescription: 'Livraison gratuite partout au Maroc en 24-48h',
    securePayment: 'Paiement Sécurisé',
    paymentDescription: 'Plusieurs options de paiement 100% sécurisées',
    whyChoose: 'Pourquoi choisir TechMorocco ?',
    whyDescription: 'Leader dans la vente de smartphones au Maroc, nous vous garantissons des produits 100% authentiques, un service client réactif et une expérience d\'achat exceptionnelle. Tous nos appareils sont testés et certifiés avant expédition.',
    smartphones: 'Smartphones',
    newArrivals: 'Nouveautés',
    promotions: 'Promotions',
    electronics: 'Électronique',
    contact: 'Contact',
    viewDetails: 'Voir détails',
    addToCart: 'Ajouter au panier',
    startingFrom: 'À partir de',
    new: 'Nouveau',
    color: 'Couleur',
    storage: 'Stockage',
    inStock: 'En stock',
    available: 'disponibles',
    outOfStock: 'Rupture de stock',
    mainFeatures: 'Caractéristiques principales',
    techSpecs: 'Spécifications techniques',
    screen: 'Écran',
    processor: 'Processeur',
    camera: 'Caméra',
    battery: 'Batterie',
    os: 'Système',
    warranty2Years: 'Garantie 2 ans',
    freeDelivery: 'Livraison gratuite',
    securePaymentShort: 'Paiement sécurisé',
    shopByCategory: 'Acheter par Catégorie',
    featuredProducts: 'Produits Vedettes',
    allProducts: 'Tous les Produits',
    computers: 'Ordinateurs',
    chargers: 'Chargeurs',
    accessories: 'Accessoires',
    backToHome: 'Retour à l\'accueil',
    electronicsStore: 'Boutique Électronique',
    shippingInfo: 'Frais d\'expédition à partir de 100 DH comme acompte. Livraison en 24-72h partout au Maroc.',
    orderViaWhatsApp: 'Commander via WhatsApp',
    phoneAccessories: 'Accessoires téléphones',
    footer: '© 2024 TechMorocco. Tous droits réservés.',
    footerTag: 'Votre partenaire de confiance pour l\'achat de smartphones au Maroc',
  },
  ar: {
    bestSmartphones: 'أفضل الهواتف الذكية',
    inMorocco: 'في المغرب',
    heroDescription: 'اكتشف مجموعتنا الحصرية من الهواتف الذكية المتميزة مع ضمان رسمي وتوصيل مجاني',
    newAndFeatured: 'الجديد والمميز',
    latestModels: 'أحدث الموديلات من أكبر العلامات التجارية',
    officialWarranty: 'ضمان رسمي',
    warrantyDescription: 'ضمان الشركة المصنعة لمدة عامين على جميع منتجاتنا',
    fastDelivery: 'توصيل سريع',
    deliveryDescription: 'توصيل مجاني في جميع أنحاء المغرب خلال 24-48 ساعة',
    securePayment: 'دفع آمن',
    paymentDescription: 'خيارات دفع متعددة آمنة 100٪',
    whyChoose: 'لماذا تختار TechMorocco؟',
    whyDescription: 'الرائدون في بيع الهواتف الذكية في المغرب، نضمن لك منتجات أصلية 100٪، وخدمة عملاء سريعة الاستجابة وتجربة تسوق استثنائية. يتم اختبار جميع أجهزتنا وشهادتها قبل الشحن.',
    smartphones: 'الهواتف الذكية',
    newArrivals: 'الوافدون الجدد',
    promotions: 'العروض',
    electronics: 'الإلكترونيات',
    contact: 'اتصل بنا',
    viewDetails: 'عرض التفاصيل',
    addToCart: 'أضف إلى السلة',
    startingFrom: 'ابتداء من',
    new: 'جديد',
    color: 'اللون',
    storage: 'السعة',
    inStock: 'متوفر',
    available: 'متاح',
    outOfStock: 'نفذ من المخزون',
    mainFeatures: 'الميزات الرئيسية',
    techSpecs: 'المواصفات التقنية',
    screen: 'الشاشة',
    processor: 'المعالج',
    camera: 'الكاميرا',
    battery: 'البطارية',
    os: 'النظام',
    warranty2Years: 'ضمان عامين',
    freeDelivery: 'توصيل مجاني',
    securePaymentShort: 'دفع آمن',
    shopByCategory: 'تسوق حسب الفئة',
    featuredProducts: 'منتجات مميزة',
    allProducts: 'جميع المنتجات',
    computers: 'أجهزة الكمبيوتر',
    chargers: 'الشواحن',
    accessories: 'الإكسسوارات',
    backToHome: 'العودة إلى الصفحة الرئيسية',
    electronicsStore: 'متجر الإلكترونيات',
    shippingInfo: 'رسوم الشحن تبدأ من 100 درهم كعربون. التوصيل خلال 24-72 ساعة في جميع أنحاء المغرب.',
    orderViaWhatsApp: 'اطلب عبر واتساب',
    phoneAccessories: 'إكسسوارات الهواتف',
    footer: '© 2024 TechMorocco. جميع الحقوق محفوظة.',
    footerTag: 'شريكك الموثوق لشراء الهواتف الذكية في المغرب',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'fr';
  });

  const toggleLanguage = () => {
    const newLang = language === 'fr' ? 'ar' : 'fr';
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.fr] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
