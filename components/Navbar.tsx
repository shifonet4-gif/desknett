import React, { useState, useEffect, useRef } from 'react';
import { Page, Language } from '../types';
import { Globe, ChevronDown, Check, Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  t: any;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, currentLang, onLangChange, t }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navLinks = [
    { label: t.nav.dashboard, value: Page.Home },
    { label: t.nav.about, value: Page.AboutUs },
    { label: t.nav.why, value: Page.WhyDeskNet },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'ru', label: 'Русский' },
    { code: 'uz', label: "O'zbekcha" },
  ];

  const Logo = () => (
    <div 
      className="bg-white px-5 py-2 rounded-xl flex items-center font-black tracking-tighter cursor-pointer shadow-lg hover:scale-105 transition-all duration-300"
      onClick={() => {
        onNavigate(Page.Home);
        setIsMobileMenuOpen(false);
      }}
    >
      <span className="text-[#4F2B93] text-2xl uppercase">DESK</span>
      <span className="text-[#E92E8E] text-3xl mx-1 font-black">&</span>
      <span className="text-[#4F2B93] text-2xl uppercase">NET</span>
    </div>
  );

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 py-8 ${isScrolled ? 'py-4' : 'py-8'}`}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="flex justify-between items-center relative h-14">
          
          <div className="z-10">
            <Logo />
          </div>

          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 hidden lg:flex items-center">
            <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/5 p-1.5 rounded-full flex items-center shadow-2xl">
              {navLinks.map((link) => {
                const isActive = currentPage === link.value;
                return (
                  <button
                    key={link.value}
                    onClick={() => onNavigate(link.value)}
                    className={`px-8 py-3 rounded-full text-sm font-black transition-all duration-300 ${
                      isActive 
                        ? 'bg-[#34D399] text-[#0B0E14]' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-8 z-10">
            <div className="relative" ref={langRef}>
              <button 
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors"
              >
                <Globe className="w-5 h-5" />
                <span className="text-sm font-bold uppercase tracking-widest">{currentLang}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isLangOpen ? 'rotate-180' : ''}`} />
              </button>

              {isLangOpen && (
                <div className="absolute top-full right-0 mt-4 w-48 bg-[#111827] border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                  <div className="p-2 space-y-1">
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => { onLangChange(l.code); setIsLangOpen(false); }}
                        className={`w-full text-left px-5 py-3 rounded-xl text-sm font-bold flex items-center justify-between transition-all ${
                          currentLang === l.code ? 'bg-[#34D399] text-[#0B0E14]' : 'text-slate-400 hover:bg-white/5'
                        }`}
                      >
                        {l.label}
                        {currentLang === l.code && <Check className="w-4 h-4" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="w-[1px] h-6 bg-white/10"></div>
            
            <button 
              onClick={() => onNavigate(Page.Login)}
              className="text-sm font-bold text-white hover:text-[#34D399] transition-colors"
            >
              {t.nav.login}
            </button>
            
            <button 
              onClick={() => onNavigate(Page.SignUp)}
              className="bg-[#34D399] text-[#0B0E14] px-8 py-3 rounded-xl font-black text-sm hover:scale-105 transition-all shadow-lg shadow-[#34d399]/20"
            >
              {t.nav.signup}
            </button>
          </div>

          <div className="lg:hidden z-10">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white p-2">
              {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-[#0B0E14] z-[50] flex flex-col p-10 animate-in fade-in slide-in-from-top-4">
          <div className="flex flex-col space-y-10 mt-24">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => { onNavigate(link.value); setIsMobileMenuOpen(false); }}
                className={`text-5xl font-black text-left ${currentPage === link.value ? 'text-[#34D399]' : 'text-white'}`}
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="mt-auto flex flex-col space-y-8 pb-10">
            <button onClick={() => onNavigate(Page.Login)} className="text-2xl font-bold text-white text-left">{t.nav.login}</button>
            <button onClick={() => onNavigate(Page.SignUp)} className="w-full py-6 bg-[#34D399] text-[#0B0E14] rounded-2xl font-black text-2xl">{t.nav.signup}</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;