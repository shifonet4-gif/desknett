
import React from 'react';
import { Page } from '../types';
import { Sparkles, Play, ArrowRight, ShieldCheck, Globe, Clock, Zap, BarChart, Layers, Target, CheckCircle, Database, Lock } from 'lucide-react';

interface WhyDeskNetProps {
  onNavigate: (page: Page) => void;
  t: any;
}

const WhyDeskNet: React.FC<WhyDeskNetProps> = ({ onNavigate, t }) => {
  const content = t.why_page;

  return (
    <div className="animate-in fade-in duration-700 bg-[#0B0E14] text-white">
      {/* Hero Section */}
      <section className="relative pt-24 pb-40 flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#34D399]/5 to-transparent pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="inline-flex items-center px-4 py-1.5 mb-8 border border-[#34D399]/30 rounded-full text-[10px] font-bold text-[#34D399] uppercase tracking-widest bg-[#34D399]/5">
            <Sparkles className="w-4 h-4 mr-2" />
            {content.hero.badge}
          </div>
          <h1 className="text-7xl md:text-9xl font-bold mb-10 leading-[1] tracking-tight">
            {content.hero.title_main} <br />
            <span className="text-[#34D399]">{content.hero.title_highlight}</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 mb-16 max-w-2xl mx-auto">
            {content.hero.subtitle}
          </p>
          
          <div className="grid grid-cols-3 gap-8 md:gap-20 mb-20 max-w-3xl mx-auto">
            {[
              { val: content.hero.stat1_val, label: content.hero.stat1_label },
              { val: content.hero.stat2_val, label: content.hero.stat2_label },
              { val: content.hero.stat3_val, label: content.hero.stat3_label }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl md:text-4xl font-black text-[#34D399] mb-2 uppercase tracking-widest">{stat.val}</p>
                <p className="text-[10px] md:text-xs text-slate-500 font-bold uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
          
          <button 
            onClick={() => onNavigate(Page.SignUp)}
            className="relative group p-[2px] rounded-full bg-gradient-to-r from-transparent via-[#34D399]/50 to-transparent transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-[#34d399]/10"
          >
             <div className="bg-[#111827] px-8 py-5 rounded-full flex items-center space-x-6">
                <div className="w-12 h-12 rounded-full bg-[#34D399] flex items-center justify-center text-[#0B0E14] shadow-lg">
                   <Play className="w-5 h-5 ml-1 fill-[#0B0E14]" />
                </div>
                <span className="text-lg font-bold tracking-tight">{content.hero.cta}</span>
                <ArrowRight className="w-5 h-5 text-slate-500 transition-transform group-hover:translate-x-1" />
             </div>
          </button>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-32 bg-[#0B0E14] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
           <div className="text-center mb-24">
              <p className="text-[#34D399] font-bold text-xs uppercase tracking-[0.2em] mb-4">/ {content.benefits.badge}</p>
              <h2 className="text-6xl font-bold text-white mb-2 leading-tight">
                 {content.benefits.title}
              </h2>
              <p className="text-slate-500 font-bold text-lg uppercase tracking-widest opacity-60">{content.benefits.subtitle}</p>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {content.benefits.items.map((item: any, i: number) => {
                 const icons = [
                   <ShieldCheck className="w-7 h-7 text-[#34D399]" />,
                   <Globe className="w-7 h-7 text-[#34D399]" />,
                   <BarChart className="w-7 h-7 text-[#34D399]" />
                 ];
                 return (
                   <div key={i} className="bg-[#111827] p-10 rounded-[2rem] border border-white/5 relative group hover:border-[#34D399]/20 transition-all">
                      <div className="w-14 h-14 rounded-2xl bg-[#34D399]/5 flex items-center justify-center mb-8 border border-[#34D399]/10 group-hover:bg-[#34D399]/10 group-hover:scale-110 transition-all">{icons[i]}</div>
                      <h3 className="text-2xl font-bold mb-5 tracking-tight">{item.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed max-w-[260px]">{item.desc}</p>
                   </div>
                 );
              })}
           </div>
        </div>
      </section>

      {/* Verification Process - Clean Visuals */}
      <section className="py-32 relative overflow-hidden">
         <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
               <div className="inline-flex items-center px-4 py-1.5 mb-10 border border-[#34D399]/30 rounded-full text-[10px] font-bold text-[#34D399] uppercase tracking-widest bg-[#34D399]/5">
                  <ShieldCheck className="w-4 h-4 mr-2" />
                  {content.verification.badge}
               </div>
               <h2 className="text-6xl font-bold mb-8 leading-[1.1]">{content.verification.title_main} <br /><span className="text-[#34D399]">{content.verification.title_highlight}</span></h2>
               <p className="text-slate-400 text-lg mb-12 leading-relaxed max-w-lg">{content.verification.desc}</p>
               <div className="space-y-5">
                  {content.verification.checks.map((check: string, i: number) => (
                    <div key={i} className="flex items-center group">
                       <div className="w-6 h-6 rounded-full bg-[#34D399]/20 flex items-center justify-center mr-4 group-hover:bg-[#34D399] transition-colors">
                          <CheckCircle className="w-4 h-4 text-[#34D399] group-hover:text-[#0B0E14] transition-colors" />
                       </div>
                       <span className="text-slate-200 font-bold">{check}</span>
                    </div>
                  ))}
               </div>
            </div>
            
            <div className="relative">
               <div className="relative bg-[#111827] rounded-[3rem] p-16 border border-white/5 grid grid-cols-2 gap-8 shadow-2xl">
                  <div className="p-8 rounded-2xl bg-white/2 border border-white/5 text-center group hover:bg-[#34D399]/5 transition-all">
                     <Lock className="w-10 h-10 text-[#34D399] mx-auto mb-6 group-hover:scale-110 transition-transform" />
                     <p className="text-[10px] text-slate-500 font-bold mb-2 uppercase tracking-widest">ENCRYPTION</p>
                     <p className="text-lg font-black uppercase">AES-256</p>
                  </div>
                  <div className="p-8 rounded-2xl bg-white/2 border border-white/5 text-center group hover:bg-[#34D399]/5 transition-all">
                     <Database className="w-10 h-10 text-[#34D399] mx-auto mb-6 group-hover:scale-110 transition-transform" />
                     <p className="text-[10px] text-slate-500 font-bold mb-2 uppercase tracking-widest">INTEGRITY</p>
                     <p className="text-lg font-black uppercase">Audit Logs</p>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default WhyDeskNet;
