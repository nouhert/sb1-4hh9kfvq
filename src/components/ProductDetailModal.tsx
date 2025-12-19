import { useState, useEffect } from 'react';
import { X, Check, ZoomIn, Package, Truck, Shield, MessageCircle } from 'lucide-react';
import type { ProductWithVariants, ProductVariant } from '../lib/database.types';
import { useLanguage } from '../contexts/LanguageContext';

interface ProductDetailModalProps {
  product: ProductWithVariants | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductDetailModal({ product, isOpen, onClose }: ProductDetailModalProps) {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedStorage, setSelectedStorage] = useState<string>('');
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    if (product && product.variants.length > 0) {
      const firstVariant = product.variants[0];
      setSelectedColor(firstVariant.color);
      setSelectedStorage(firstVariant.storage);
      setSelectedVariant(firstVariant);
      setSelectedImage(0);
    }
  }, [product]);

  useEffect(() => {
    if (product && selectedColor && selectedStorage) {
      const variant = product.variants.find(
        v => v.color === selectedColor && v.storage === selectedStorage
      );
      if (variant) {
        setSelectedVariant(variant);
      }
    }
  }, [selectedColor, selectedStorage, product]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !product) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const uniqueColors = Array.from(
    new Map(product.variants.map(v => [v.color, v])).values()
  );

  const availableStorages = Array.from(
    new Set(
      product.variants
        .filter(v => v.color === selectedColor)
        .map(v => v.storage)
    )
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />

        <div className="relative w-full max-w-6xl bg-slate-900 dark:bg-slate-900 light:bg-white rounded-2xl shadow-2xl overflow-hidden">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-slate-800/90 hover:bg-slate-700 text-white rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8">
            <div className="space-y-4">
              <div
                className="relative aspect-square bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl overflow-hidden cursor-zoom-in group"
                onClick={() => setIsZoomed(!isZoomed)}
              >
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className={`w-full h-full object-cover transition-transform duration-300 ${
                    isZoomed ? 'scale-150' : 'scale-100'
                  }`}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-12 h-12 text-white" />
                </div>
              </div>

              <div className="flex gap-3">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-1 aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? 'border-blue-500 ring-2 ring-blue-500/50'
                        : 'border-slate-700 hover:border-slate-600'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col">
              <div className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2">
                {product.brand}
              </div>
              <h2 className="text-3xl font-bold text-white dark:text-white light:text-slate-900 mb-4">
                {product.name}
              </h2>
              <p className="text-slate-300 dark:text-slate-300 light:text-slate-600 mb-6 leading-relaxed">
                {product.description}
              </p>

              <div className="mb-6">
                <div className="text-sm font-semibold text-slate-400 dark:text-slate-400 light:text-slate-600 mb-3">
                  {t('color')}: {selectedColor}
                </div>
                <div className="flex flex-wrap gap-3">
                  {uniqueColors.map((variant) => (
                    <button
                      key={variant.color}
                      onClick={() => setSelectedColor(variant.color)}
                      className={`relative group ${
                        selectedColor === variant.color ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-slate-900' : ''
                      }`}
                      style={{ borderRadius: '50%' }}
                    >
                      <div
                        className="w-12 h-12 rounded-full border-2 border-slate-600 transition-transform group-hover:scale-110"
                        style={{ backgroundColor: variant.color_hex }}
                      />
                      {selectedColor === variant.color && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Check className="w-6 h-6 text-white drop-shadow-lg" strokeWidth={3} />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <div className="text-sm font-semibold text-slate-400 dark:text-slate-400 light:text-slate-600 mb-3">
                  {t('storage')}
                </div>
                <div className="flex flex-wrap gap-3">
                  {availableStorages.map((storage) => (
                    <button
                      key={storage}
                      onClick={() => setSelectedStorage(storage)}
                      className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                        selectedStorage === storage
                          ? 'bg-blue-500 text-white ring-2 ring-blue-400'
                          : 'bg-slate-800 dark:bg-slate-800 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-slate-700 dark:hover:bg-slate-700 light:hover:bg-slate-200'
                      }`}
                    >
                      {storage}
                    </button>
                  ))}
                </div>
              </div>

              {selectedVariant && (
                <div className="mb-6">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-bold text-white dark:text-white light:text-slate-900">
                      {formatPrice(selectedVariant.price)}
                    </span>
                  </div>
                  <div className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600">
                    {selectedVariant.stock_quantity > 0 ? (
                      <span className="text-green-400 font-medium">
                        {t('inStock')} ({selectedVariant.stock_quantity} {t('available')})
                      </span>
                    ) : (
                      <span className="text-red-400 font-medium">{t('outOfStock')}</span>
                    )}
                  </div>
                </div>
              )}

              <button
                disabled={!selectedVariant || selectedVariant.stock_quantity === 0}
                className="w-full py-4 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-700 disabled:text-slate-500 text-white font-bold text-lg rounded-xl transition-all disabled:cursor-not-allowed"
              >
                {t('addToCart')}
              </button>

              <button
                onClick={() => {
                  const whatsappNumber = '212600000000';
                  const message = `Bonjour, je suis intéressé par ${product.name} (${selectedColor}, ${selectedStorage}). Prix: ${selectedVariant ? formatPrice(selectedVariant.price) : ''}.

Je comprends que les frais d'expédition commencent à partir de 100 DH comme acompte et que la livraison prend entre 24 et 72 heures partout au Maroc.`;
                  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
                  window.open(whatsappUrl, '_blank');
                }}
                className="w-full py-4 mt-3 bg-green-500 hover:bg-green-600 text-white font-bold text-lg rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-6 h-6" />
                {t('orderViaWhatsApp')}
              </button>

              <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl">
                <p className="text-sm text-blue-300 leading-relaxed">
                  <strong>Livraison:</strong> Frais d'expédition à partir de 100 DH comme acompte. Livraison en 24-72h partout au Maroc.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-800 dark:border-slate-800 light:border-slate-200">
                <div className="text-center">
                  <Package className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                  <div className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600">{t('warranty2Years')}</div>
                </div>
                <div className="text-center">
                  <Truck className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                  <div className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600">{t('freeDelivery')}</div>
                </div>
                <div className="text-center">
                  <Shield className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                  <div className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600">{t('securePaymentShort')}</div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-800 dark:border-slate-800 light:border-slate-200">
                <h3 className="text-lg font-bold text-white dark:text-white light:text-slate-900 mb-3">
                  {t('mainFeatures')}
                </h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-slate-300 dark:text-slate-300 light:text-slate-600">
                      <Check className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-800 dark:border-slate-800 light:border-slate-200">
                <h3 className="text-lg font-bold text-white dark:text-white light:text-slate-900 mb-3">
                  {t('techSpecs')}
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key}>
                      <div className="text-xs text-slate-500 dark:text-slate-500 light:text-slate-500 uppercase mb-1">
                        {key === 'screen' ? t('screen') :
                         key === 'processor' ? t('processor') :
                         key === 'camera' ? t('camera') :
                         key === 'battery' ? t('battery') :
                         key === 'os' ? t('os') : key}
                      </div>
                      <div className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 font-medium">
                        {value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
