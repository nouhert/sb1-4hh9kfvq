import { Smartphone, Menu, Laptop, Languages, Sun, Moon } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';

interface HeaderProps {
  onNavigate: (page: 'home' | 'electronics') => void;
  currentPage: 'home' | 'electronics';
}

export function Header({ onNavigate }: HeaderProps) {
  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 dark:bg-slate-900/95 light:bg-white/95 backdrop-blur-md border-b border-slate-800 dark:border-slate-800 light:border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <Smartphone className="w-7 h-7 text-blue-400" strokeWidth={2} />
            <span className="text-xl font-bold text-white dark:text-white light:text-slate-900">TechMorocco</span>
          </div>

          <nav className="hidden md:flex items-center space-x-6 rtl:space-x-reverse">
            <button
              onClick={() => onNavigate('home')}
              className="text-sm font-medium text-slate-300 dark:text-slate-300 light:text-slate-600 hover:text-white dark:hover:text-white light:hover:text-slate-900 transition-colors"
            >
              {t('smartphones')}
            </button>
            <button
              onClick={() => scrollToSection('featured')}
              className="text-sm font-medium text-slate-300 dark:text-slate-300 light:text-slate-600 hover:text-white dark:hover:text-white light:hover:text-slate-900 transition-colors"
            >
              {t('newArrivals')}
            </button>
            <button
              onClick={() => scrollToSection('featured')}
              className="text-sm font-medium text-slate-300 dark:text-slate-300 light:text-slate-600 hover:text-white dark:hover:text-white light:hover:text-slate-900 transition-colors"
            >
              {t('promotions')}
            </button>
            <button
              onClick={() => onNavigate('electronics')}
              className="flex items-center gap-2 text-sm font-medium text-slate-300 dark:text-slate-300 light:text-slate-600 hover:text-white dark:hover:text-white light:hover:text-slate-900 transition-colors"
            >
              <Laptop className="w-4 h-4" />
              {t('electronics')}
            </button>
            <button className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold rounded-lg transition-all">
              {t('contact')}
            </button>

            <div className="flex items-center gap-2 ml-4 rtl:ml-0 rtl:mr-4">
              <button
                onClick={toggleLanguage}
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-800 dark:bg-slate-800 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-600 hover:bg-slate-700 dark:hover:bg-slate-700 light:hover:bg-slate-200 transition-colors"
                title={language === 'fr' ? 'العربية' : 'Français'}
              >
                <Languages className="w-5 h-5" />
              </button>
              <button
                onClick={toggleTheme}
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-800 dark:bg-slate-800 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-600 hover:bg-slate-700 dark:hover:bg-slate-700 light:hover:bg-slate-200 transition-colors"
                title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </nav>

          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-800 dark:bg-slate-800 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-600"
            >
              <Languages className="w-5 h-5" />
            </button>
            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-800 dark:bg-slate-800 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-600"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button className="text-slate-300 dark:text-slate-300 light:text-slate-600 hover:text-white dark:hover:text-white light:hover:text-slate-900">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
