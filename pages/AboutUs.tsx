
import React from 'react';
import { Page } from '../types';
import { Target, Users, Globe, Shield, Zap, CheckCircle, ChevronRight, BarChart3, Code2 } from 'lucide-react';

interface AboutUsProps {
  onNavigate: (page: Page) => void;
  t: any;
}

const AboutUs: React.FC<AboutUsProps> = ({ onNavigate, t }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Shield': return <Shield className="w-6 h-6 text-[#34D399]" />;
      case 'Zap': return <Zap className="w-6 h-6 text-[#34D399]" />;
      case 'Globe': return <Globe className="w-6 h-6 text-[#34D399]" />;
      default: return <CheckCircle className="w-6 h-6 text-[#34D399]" />;
    }
  };

  return (
    <div className="animate-in fade-in duration-700 bg-[#0B0E14] text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-40 overflow-hidden border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center px-4 py-1.5 mb-8 border border-[#34D399]/30 rounded-full text-[10px] font-bold text-[#34D399] uppercase tracking-widest bg-[#34D399]/5">
              {t.about.hero_badge}
            </div>
            <h1 className="text-6xl md:text-8xl font-black mb-10 leading-[1] tracking-tighter">
              {t.about.hero_title}
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 leading-relaxed">
              {t.about.hero_desc}
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-40">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <div className="inline-flex items-center text-[#34D399] text-xs font-black uppercase tracking-widest mb-10">
               <div className="w-10 h-10 rounded-xl bg-[#34D399]/10 flex items-center justify-center mr-4">
                 <Target className="w-5 h-5" />
               </div>
               {t.about.mission_badge}
            </div>
            <h2 className="text-5xl font-black mb-10 leading-tight tracking-tight">
              {t.about.mission_title}
            </h2>
            <p className="text-slate-400 text-xl mb-12 leading-relaxed">
              {t.about.mission_desc}
            </p>
            <button 
              onClick={() => onNavigate(Page.WhyDeskNet)}
              className="text-[#34D399] text-lg font-black border-b-2 border-[#34D399] pb-1 hover:text-white hover:border-white transition-all flex items-center group"
            >
              {t.about.mission_link}
              <ChevronRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="bg-[#111827] rounded-[3rem] p-16 flex flex-col items-center justify-center text-center border border-white/5 relative group shadow-2xl">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#34D39905_0%,transparent_70%)]"></div>
             <div className="w-24 h-24 rounded-3xl bg-[#34D399]/10 flex items-center justify-center mb-10 shadow-2xl shadow-[#34d399]/10 transform transition-transform group-hover:scale-110">
                <Users className="w-12 h-12 text-[#34D399]" />
             </div>
             <p className="text-3xl font-black tracking-tight leading-snug">{t.about.mission_card}</p>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-40 bg-[#111827]/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center mb-24">
           <div className="inline-flex items-center px-4 py-1.5 mb-8 bg-white/5 rounded-full text-[10px] font-bold text-slate-400 uppercase tracking-widest border border-white/10">
              <Shield className="w-4 h-4 mr-2" />
              {t.about.values_badge}
           </div>
           <h2 className="text-6xl font-black mb-6 tracking-tighter">{t.about.values_title}</h2>
           <p className="text-[#34D399] font-black uppercase tracking-[0.3em] text-xs">{t.about.values_subtitle}</p>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
           {(t.about.values || []).map((val: any, i: number) => (
             <div key={i} className="bg-[#111827] p-12 rounded-[3rem] border border-white/5 hover:border-[#34D399]/30 transition-all group flex flex-col">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-10 group-hover:bg-[#34D399]/10 transition-colors">
                  {getIcon(val.icon)}
                </div>
                <h3 className="text-2xl font-black mb-6 tracking-tight">{val.title}</h3>
                <p className="text-slate-400 leading-relaxed text-lg">
                  {val.desc}
                </p>
             </div>
           ))}
        </div>
      </section>

      {/* Process Hub */}
      <section className="py-40">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-[#111827] p-16 rounded-[3.5rem] border border-white/5 shadow-xl relative overflow-hidden group">
            <div className="absolute top-10 right-10 text-[#34D399]/5"><Code2 className="w-40 h-40" /></div>
            <div className="flex items-center mb-16">
               <div className="w-16 h-16 rounded-2xl bg-[#34D399] text-[#0B0E14] font-black flex items-center justify-center text-3xl mr-8 shadow-xl">1</div>
               <h3 className="text-4xl font-black tracking-tight">{t.about.how_engineers?.title}</h3>
            </div>
            <div className="space-y-14 relative z-10">
               {[t.about.how_engineers?.step1, t.about.how_engineers?.step2, t.about.how_engineers?.step3].filter(Boolean).map((step: any, i: number) => (
                 <div key={i} className="flex group">
                    <div className="mr-8">
                       <div className="w-12 h-12 rounded-full bg-[#34D399]/10 text-[#34D399] text-lg font-black flex items-center justify-center group-hover:bg-[#34D399] group-hover:text-[#0B0E14] transition-colors shadow-lg">{i+1}</div>
                    </div>
                    <div>
                       <h4 className="text-2xl font-bold mb-3 group-hover:text-[#34D399] transition-colors">{step.title}</h4>
                       <p className="text-slate-400 text-lg leading-relaxed">{step.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>

          <div className="bg-[#111827] p-16 rounded-[3.5rem] border border-white/5 shadow-xl relative overflow-hidden group">
            <div className="absolute top-10 right-10 text-[#34D399]/5"><BarChart3 className="w-40 h-40" /></div>
            <div className="flex items-center mb-16">
               <div className="w-16 h-16 rounded-2xl bg-[#34D399] text-[#0B0E14] font-black flex items-center justify-center text-3xl mr-8 shadow-xl">2</div>
               <h3 className="text-4xl font-black tracking-tight">{t.about.how_companies?.title}</h3>
            </div>
            <div className="space-y-14 relative z-10">
               {[t.about.how_companies?.step1, t.about.how_companies?.step2, t.about.how_companies?.step3].filter(Boolean).map((step: any, i: number) => (
                 <div key={i} className="flex group">
                    <div className="mr-8">
                       <div className="w-12 h-12 rounded-full bg-[#34D399]/10 text-[#34D399] text-lg font-black flex items-center justify-center group-hover:bg-[#34D399] group-hover:text-[#0B0E14] transition-colors shadow-lg">{i+1}</div>
                    </div>
                    <div>
                       <h4 className="text-2xl font-bold mb-3 group-hover:text-[#34D399] transition-colors">{step.title}</h4>
                       <p className="text-slate-400 text-lg leading-relaxed">{step.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 bg-[#0B0E14] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-6xl md:text-8xl font-black mb-12 leading-tight tracking-tighter">
            {t.about.cta_title_main}<span className="text-[#34D399]">{t.about.cta_title_highlight}</span>
          </h2>
          <p className="max-w-2xl mx-auto text-xl md:text-2xl text-slate-400 mb-16 leading-relaxed">
            {t.about.cta_subtitle}
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8">
            <button 
              onClick={() => onNavigate(Page.SignUp)}
              className="w-full sm:w-auto px-16 py-6 bg-[#34D399] text-[#0B0E14] rounded-2xl font-black text-xl hover:bg-[#2dc08a] transition-all shadow-2xl shadow-[#34d399]/20 transform hover:-translate-y-1"
            >
              {t.about.cta_get_started}
            </button>
            <button 
              onClick={() => onNavigate(Page.WhyDeskNet)}
              className="w-full sm:w-auto px-16 py-6 bg-[#111827] text-white border border-white/10 rounded-2xl font-black text-xl hover:bg-white/5 transition-all"
            >
              {t.about.cta_learn_more}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
