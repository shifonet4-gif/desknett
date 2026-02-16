
import React from 'react';
import { Page } from '../types';
import { Twitter, Linkedin, Github } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: Page) => void;
  t: any;
}

const Footer: React.FC<FooterProps> = ({ onNavigate, t }) => {
  const handleFeatureClick = () => onNavigate(Page.Home);
  const handleRequirementsClick = () => onNavigate(Page.WhyDeskNet);
  const handleTalentClick = () => onNavigate(Page.SignUp);
  const handleGetStarted = () => onNavigate(Page.SignUp);
  const handleVerificationClick = () => onNavigate(Page.WhyDeskNet);
  const handleAboutClick = () => onNavigate(Page.AboutUs);
  
  const handlePlaceholderClick = (name: string) => {
    alert(`${name} documentation coming soon to DeskNet 2.0.`);
  };

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.href = "mailto:support@desknet.com?subject=Inquiry regarding DeskNet";
  };

  const Logo = () => (
    <div 
      className="bg-white px-6 py-2.5 rounded-xl inline-flex items-center font-black tracking-tighter cursor-pointer transform active:scale-95 transition-transform mb-8 shadow-xl"
      onClick={() => onNavigate(Page.Home)}
    >
      <span className="text-[#4F2B93] text-3xl uppercase leading-none">DESK</span>
      <span className="text-[#E92E8E] text-4xl mx-1.5 font-black leading-none">&</span>
      <span className="text-[#4F2B93] text-3xl uppercase leading-none">NET</span>
    </div>
  );

  return (
    <footer className="bg-[#0B0E14] text-slate-400 py-24 px-6 border-t border-white/5">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16">
          
          <div className="lg:col-span-5 pr-0 lg:pr-24">
            <Logo />
            <p className="text-lg leading-relaxed text-slate-400 mb-10 max-w-md">
              {t.footer.tagline}
            </p>
            <div className="flex space-x-4">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#34D399]/10 hover:border hover:border-[#34D399]/20 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#34D399]/10 hover:border hover:border-[#34D399]/20 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#34D399]/10 hover:border hover:border-[#34D399]/20 transition-all">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div className="space-y-6">
              <h4 className="text-sm font-black text-white uppercase tracking-widest">{t.footer.product}</h4>
              <ul className="space-y-4 text-sm font-semibold">
                <li><button onClick={handleFeatureClick} className="hover:text-white transition-colors">{t.footer.links.features}</button></li>
                <li><button onClick={handleRequirementsClick} className="hover:text-white transition-colors">{t.footer.links.postJob}</button></li>
                <li><button onClick={handleTalentClick} className="hover:text-white transition-colors">{t.footer.links.findEngineers}</button></li>
                <li><button onClick={handleGetStarted} className="hover:text-white transition-colors">{t.footer.links.getStarted}</button></li>
                <li><button onClick={handleVerificationClick} className="hover:text-white transition-colors">{t.footer.links.security}</button></li>
              </ul>
            </div>
            
            <div className="space-y-6">
              <h4 className="text-sm font-black text-white uppercase tracking-widest">{t.footer.company}</h4>
              <ul className="space-y-4 text-sm font-semibold">
                <li><button onClick={handleAboutClick} className="hover:text-white transition-colors">{t.footer.links.aboutUs}</button></li>
                <li><button onClick={() => handlePlaceholderClick("Careers")} className="hover:text-white transition-colors">{t.footer.links.careers}</button></li>
                <li><button onClick={handleContactClick} className="hover:text-white transition-colors">{t.footer.links.contact}</button></li>
              </ul>
            </div>
            
            <div className="space-y-6">
              <h4 className="text-sm font-black text-white uppercase tracking-widest">{t.footer.legal}</h4>
              <ul className="space-y-4 text-sm font-semibold">
                <li><button onClick={() => handlePlaceholderClick("Privacy Policy")} className="hover:text-white transition-colors">{t.footer.links.privacy}</button></li>
                <li><button onClick={() => handlePlaceholderClick("Terms of Service")} className="hover:text-white transition-colors">{t.footer.links.terms}</button></li>
                <li><button onClick={() => handlePlaceholderClick("Cookie Policy")} className="hover:text-white transition-colors">{t.footer.links.cookie}</button></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm font-semibold text-slate-500">
          <p className="mb-4 md:mb-0">{t.footer.rights}</p>
          <p className="text-slate-600">{t.footer.slogan}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
