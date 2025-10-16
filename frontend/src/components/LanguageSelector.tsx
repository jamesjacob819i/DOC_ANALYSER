'use client';

import { useState } from 'react';
import { Languages, ChevronDown, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/components/LanguageProvider';

export default function LanguageSelector() {
  const { language, setLanguage, t, availableLanguages } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const currentLanguage = availableLanguages.find(lang => lang.code === language);

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage as 'en' | 'es' | 'fr');
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="outline"
        size="sm"
        className="border-app-pink text-app-black hover:bg-app-pink/10 flex items-center space-x-2"
      >
        <Languages className="h-4 w-4 text-app-purple" />
        <span className="hidden sm:inline">{currentLanguage?.flag}</span>
        <span className="hidden md:inline">{currentLanguage?.name}</span>
        <ChevronDown className={`h-3 w-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </Button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown */}
          <Card className="absolute right-0 mt-2 w-48 z-20 bg-white border-app-pink border-2 shadow-lg">
            <CardContent className="p-2">
              <div className="text-xs font-medium text-app-black/60 mb-2 px-2">
                {t('changeLanguage')}
              </div>
              {availableLanguages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                  className={`
                    w-full flex items-center space-x-3 px-2 py-2 rounded transition-colors
                    ${language === lang.code 
                      ? 'bg-app-purple/10 text-app-purple' 
                      : 'text-app-black hover:bg-app-pink/10'
                    }
                  `}
                >
                  <span className="text-lg">{lang.flag}</span>
                  <span className="flex-1 text-left">{lang.name}</span>
                  {language === lang.code && (
                    <Check className="h-4 w-4 text-app-purple" />
                  )}
                </button>
              ))}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}