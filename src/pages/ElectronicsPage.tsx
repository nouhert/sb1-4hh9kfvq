import { ArrowLeft, Laptop, Cable, Headphones, HardDrive } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface ElectronicsPageProps {
  onNavigate: (page: 'home' | 'electronics') => void;
}

export function ElectronicsPage({ onNavigate }: ElectronicsPageProps) {
  const { t } = useLanguage();

  const categories = [
    {
      name: t('computers'),
      icon: Laptop,
      description: 'Laptops, ordinateurs de bureau, tablettes',
      descriptionAr: 'أجهزة الكمبيوتر المحمولة، المكتبية، الأجهزة اللوحية',
      image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: t('chargers'),
      icon: Cable,
      description: 'Chargeurs rapides, câbles USB, adaptateurs',
      descriptionAr: 'شواحن سريعة، كابلات USB، محولات',
      image: 'https://images.pexels.com/photos/4195325/pexels-photo-4195325.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: t('phoneAccessories'),
      icon: Headphones,
      description: 'Écouteurs, coques, protections d\'écran',
      descriptionAr: 'سماعات، أغلفة، واقيات شاشة',
      image: 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: t('accessories'),
      icon: HardDrive,
      description: 'Disques durs, clés USB, powerbanks',
      descriptionAr: 'أقراص صلبة، فلاش USB، بطاريات محمولة',
      image: 'https://images.pexels.com/photos/1092671/pexels-photo-1092671.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 dark:bg-slate-950 light:bg-white pt-16">
      <div className="relative bg-gradient-to-b from-slate-900 dark:from-slate-900 light:from-slate-100 to-slate-950 dark:to-slate-950 light:to-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]" />

        <div className="relative max-w-7xl mx-auto">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors mb-8 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">{t('backToHome')}</span>
          </button>

          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white dark:text-white light:text-slate-900 mb-4">
              {t('electronicsStore')}
            </h1>
            <p className="text-xl text-slate-300 dark:text-slate-300 light:text-slate-600 max-w-2xl mx-auto">
              {t('heroDescription')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <div
                  key={category.name}
                  className="group cursor-pointer bg-slate-800 dark:bg-slate-800 light:bg-white rounded-xl overflow-hidden border border-slate-700 dark:border-slate-700 light:border-slate-200 hover:border-blue-500 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20 hover:scale-105"
                >
                  <div className="aspect-video bg-gradient-to-br from-slate-700 to-slate-800 relative overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <div className="w-12 h-12 bg-blue-500/90 rounded-lg flex items-center justify-center backdrop-blur-sm">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white dark:text-white light:text-slate-900 mb-2">
                      {category.name}
                    </h3>
                    <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600">
                      {category.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 bg-slate-900 dark:bg-slate-900 light:bg-slate-50 rounded-2xl p-8 border border-slate-800 dark:border-slate-800 light:border-slate-200">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white dark:text-white light:text-slate-900 mb-3">
                {t('shippingInfo')}
              </h2>
              <p className="text-slate-300 dark:text-slate-300 light:text-slate-600 leading-relaxed">
                Frais d'expédition à partir de 100 DH comme acompte. Livraison en 24-72h partout au Maroc.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="text-center p-6 bg-slate-800 dark:bg-slate-800 light:bg-white rounded-xl border border-slate-700 dark:border-slate-700 light:border-slate-200">
                <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white dark:text-white light:text-slate-900 mb-2">
                  {t('warranty2Years')}
                </h3>
                <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600">
                  {t('warrantyDescription')}
                </p>
              </div>

              <div className="text-center p-6 bg-slate-800 dark:bg-slate-800 light:bg-white rounded-xl border border-slate-700 dark:border-slate-700 light:border-slate-200">
                <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white dark:text-white light:text-slate-900 mb-2">
                  {t('fastDelivery')}
                </h3>
                <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600">
                  {t('deliveryDescription')}
                </p>
              </div>

              <div className="text-center p-6 bg-slate-800 dark:bg-slate-800 light:bg-white rounded-xl border border-slate-700 dark:border-slate-700 light:border-slate-200">
                <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white dark:text-white light:text-slate-900 mb-2">
                  {t('securePayment')}
                </h3>
                <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600">
                  {t('paymentDescription')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
