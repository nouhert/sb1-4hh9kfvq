import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { AutoScrollCarousel } from './components/AutoScrollCarousel';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ElectronicsPage } from './pages/ElectronicsPage';
import { supabase } from './lib/supabase';
import type { ProductWithVariants, Product, ProductVariant } from './lib/database.types';
import { Loader2 } from 'lucide-react';
import { useLanguage } from './contexts/LanguageContext';

function App() {
  const [products, setProducts] = useState<ProductWithVariants[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<ProductWithVariants | null>(null);
  const [currentPage, setCurrentPage] = useState<'home' | 'electronics'>('home');
  const { t } = useLanguage();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data: productsData, error: productsError } = await supabase
        .from('products')
        .select('*')
        .order('is_featured', { ascending: false });

      if (productsError) throw productsError;

      const { data: variantsData, error: variantsError } = await supabase
        .from('product_variants')
        .select('*');

      if (variantsError) throw variantsError;

      const products = (productsData as Product[]) || [];
      const variants = (variantsData as ProductVariant[]) || [];

      const productsWithVariants: ProductWithVariants[] = products.map(product => ({
        ...product,
        variants: variants.filter(variant => variant.product_id === product.id),
      }));

      setProducts(productsWithVariants);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 dark:bg-slate-950 light:bg-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-500 animate-spin mx-auto mb-4" />
          <p className="text-slate-400 dark:text-slate-400 light:text-slate-600">
            {t('heroDescription')}
          </p>
        </div>
      </div>
    );
  }

  if (currentPage === 'electronics') {
    return (
      <div className="min-h-screen bg-slate-950 dark:bg-slate-950 light:bg-white">
        <Header onNavigate={setCurrentPage} currentPage={currentPage} />
        <ElectronicsPage onNavigate={setCurrentPage} />
        <footer className="bg-slate-900 dark:bg-slate-900 light:bg-slate-50 border-t border-slate-800 dark:border-slate-800 light:border-slate-200 py-12 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-slate-400 dark:text-slate-400 light:text-slate-600">
              {t('footer')}
            </p>
            <p className="text-slate-500 dark:text-slate-500 light:text-slate-500 text-sm mt-2">
              {t('footerTag')}
            </p>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 dark:bg-slate-950 light:bg-white">
      <Header onNavigate={setCurrentPage} currentPage={currentPage} />

      <main className="pt-16">
        <section className="relative bg-gradient-to-b from-slate-900 dark:from-slate-900 light:from-slate-100 to-slate-950 dark:to-slate-950 light:to-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(59,130,246,0.08),transparent_50%)]" />

          <div className="relative max-w-7xl mx-auto text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white dark:text-white light:text-slate-900 mb-4 leading-tight">
              {t('bestSmartphones')}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                {t('inMorocco')}
              </span>
            </h1>
            <p className="text-lg text-slate-300 dark:text-slate-300 light:text-slate-600 max-w-2xl mx-auto">
              {t('heroDescription')}
            </p>
          </div>

          <div className="relative max-w-7xl mx-auto mb-12" id="featured">
            <div className="mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-white dark:text-white light:text-slate-900 mb-2">
                {t('newAndFeatured')}
              </h2>
              <p className="text-slate-400 dark:text-slate-400 light:text-slate-600">
                {t('latestModels')}
              </p>
            </div>
            <AutoScrollCarousel
              products={products}
              onProductClick={setSelectedProduct}
            />
          </div>

          <div className="relative max-w-7xl mx-auto">
            <ProductGrid
              products={products}
              onProductClick={setSelectedProduct}
              title={t('allProducts')}
              maxProducts={8}
            />
          </div>
        </section>

        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-950 dark:bg-slate-950 light:bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="text-center p-6 bg-slate-900 dark:bg-slate-900 light:bg-white rounded-xl border border-slate-800 dark:border-slate-800 light:border-slate-200">
                <div className="w-14 h-14 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-7 h-7 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white dark:text-white light:text-slate-900 mb-2">
                  {t('officialWarranty')}
                </h3>
                <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600">
                  {t('warrantyDescription')}
                </p>
              </div>

              <div className="text-center p-6 bg-slate-900 dark:bg-slate-900 light:bg-white rounded-xl border border-slate-800 dark:border-slate-800 light:border-slate-200">
                <div className="w-14 h-14 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-7 h-7 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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

              <div className="text-center p-6 bg-slate-900 dark:bg-slate-900 light:bg-white rounded-xl border border-slate-800 dark:border-slate-800 light:border-slate-200">
                <div className="w-14 h-14 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-7 h-7 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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

            <div className="text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white dark:text-white light:text-slate-900 mb-4">
                {t('whyChoose')}
              </h2>
              <p className="text-slate-300 dark:text-slate-300 light:text-slate-600 max-w-3xl mx-auto leading-relaxed">
                {t('whyDescription')}
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 dark:bg-slate-900 light:bg-slate-50 border-t border-slate-800 dark:border-slate-800 light:border-slate-200 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-400 dark:text-slate-400 light:text-slate-600">
            {t('footer')}
          </p>
          <p className="text-slate-500 dark:text-slate-500 light:text-slate-500 text-sm mt-2">
            {t('footerTag')}
          </p>
        </div>
      </footer>

      <ProductDetailModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

export default App;
