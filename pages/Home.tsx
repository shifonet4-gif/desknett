
import React from 'react';
import { Page } from '../types';
import { ArrowRight, Play, Zap, Shield, MessageSquare, Monitor, CheckCircle } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: Page) => void;
  t: any;
}

const Home: React.FC<HomeProps> = ({ onNavigate, t }) => {
  const handleDemoClick = () => {
    onNavigate(Page.WhyDeskNet);
  };

  const handleContactSales = () => {
    alert("Our sales team has been notified. We will reach out to you within 24 hours.");
  };

  return (
    <div className="animate-in fade-in duration-700 bg-[#0B0E14] text-white">
      {/* Hero Section - Fully Responsive Scaling */}
      <section className="relative pt-32 pb-20 md:pb-40 overflow-hidden min-h-screen flex items-center justify-center">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-50 md:opacity-60"
          >
            <source src="https://cdn.pixabay.com/video/2023/10/25/186532-878297405_large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B0E14]/50 via-[#0B0E14]/30 to-[#0B0E14]"></div>
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 relative z-10 w-full text-center">
          <div className="max-w-5xl mx-auto flex flex-col items-center">
            
            {/* Centered Heading - Responsive font sizes */}
            <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-[110px] font-extrabold mb-6 md:mb-10 leading-[1.1] md:leading-[0.9] tracking-tighter text-white">
              {t.hero.title_part1} <br className="hidden sm:block" />
              <span className="text-[#34D399]">{t.hero.title_part2}</span>
            </h1>
            
            {/* Centered Description - Responsive width */}
            <p className="max-w-xs sm:max-w-xl md:max-w-2xl mx-auto text-base sm:text-lg md:text-[22px] text-slate-300 mb-10 md:mb-14 leading-relaxed font-medium px-4">
              {t.hero.desc}
            </p>
            
            {/* Centered Action Buttons - Refined to match image style */}
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 w-full sm:w-auto px-6 sm:px-0">
              <button 
                onClick={() => onNavigate(Page.SignUp)}
                className="w-full sm:w-auto px-10 md:px-14 py-4 md:py-6 bg-[#34D399] text-[#0B0E14] rounded-[2rem] font-black text-lg md:text-xl hover:bg-[#2dc08a] transition-all transform hover:-translate-y-1 shadow-2xl shadow-[#34d399]/30 flex items-center justify-center group"
              >
                {t.hero.cta_hiring}
                <ArrowRight className="w-6 h-6 ml-4 transition-transform group-hover:translate-x-2" />
              </button>
              <button 
                onClick={handleDemoClick}
                className="w-full sm:w-auto px-10 md:px-14 py-4 md:py-6 bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-[2rem] font-bold text-lg md:text-xl hover:bg-white/5 transition-all flex items-center justify-center group text-white"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-[#34D399]/30 flex items-center justify-center mr-4 group-hover:border-[#34D399] transition-all">
                  <Play className="w-4 h-4 fill-[#34D399] text-[#34D399]" />
                </div>
                {t.hero.cta_demo}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid - Adaptive columns */}
      <section className="py-20 md:py-40 bg-[#0B0E14] relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6">
           <div className="mb-16 md:mb-24 text-center">
              <div className="text-[#34D399] font-black text-[10px] md:text-xs uppercase tracking-[0.3em] mb-4 md:mb-6">The Platform Experience</div>
              <h2 className="text-3xl sm:text-5xl md:text-7xl font-black leading-tight tracking-tighter text-white">Unified Workspace for <br className="hidden sm:block" /> <span className="text-slate-500">Global Efficiency.</span></h2>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
              {[
                { icon: <Monitor />, title: "Digital Hub", desc: "Manage engineering dispatch, billing, and collaboration in a single high-performance dashboard." },
                { icon: <Shield />, title: "Automated Vetting", desc: "Our neural matching engine verifies credentials in real-time before candidates enter your queue." },
                { icon: <MessageSquare />, title: "Secure Channels", desc: "Built-in low-latency channels for technical handovers and rapid response." }
              ].map((item, i) => (
                <div key={i} className="p-8 md:p-12 bg-[#111827] rounded-[2rem] md:rounded-[3rem] border border-white/5 hover:border-[#34D399]/30 transition-all group flex flex-col items-center text-center shadow-lg">
                   <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-[#34D399]/10 border border-[#34D399]/20 flex items-center justify-center text-[#34D399] mb-6 md:mb-10 group-hover:scale-110 transition-transform">
                      {React.cloneElement(item.icon as React.ReactElement<any>, { className: "w-6 h-6 md:w-8 md:h-8" })}
                   </div>
                   <h4 className="text-xl md:text-2xl font-bold mb-4 md:mb-5 tracking-tight text-white">{item.title}</h4>
                   <p className="text-slate-500 text-base md:text-lg leading-relaxed">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Stats Banner - Responsive Wrapping */}
      <section className="py-20 md:py-32 bg-[#0d1117] border-y border-white/5">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {[
              { val: "2.4k+", label: "Engineers" },
              { val: "142", label: "Hubs" },
              { val: "10ms", label: "Matching" },
              { val: "99.8%", label: "Uptime" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                 <h3 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#34D399] mb-2 md:mb-4 tracking-tighter">{stat.val}</h3>
                 <p className="text-[9px] md:text-xs font-black text-slate-500 uppercase tracking-[0.2em] md:tracking-[0.3em]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Pillars - Responsive Layout */}
      <section className="py-20 md:py-40">
        <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32 items-center">
           <div className="space-y-8 md:space-y-12">
              <div className="p-8 md:p-10 bg-[#111827] rounded-[2rem] md:rounded-[2.5rem] border border-white/5 relative overflow-hidden flex flex-col items-center text-center">
                 <div className="absolute top-0 right-0 p-8 opacity-5"><Shield className="w-24 h-24 md:w-32 md:h-32 text-[#34D399]" /></div>
                 <p className="text-lg md:text-xl font-bold italic text-slate-400 leading-relaxed">"Verification is no longer a manual bottleneck. DeskNet transformed how we scale our global engineering presence."</p>
                 <p className="mt-6 md:mt-8 text-[#34D399] font-black text-[10px] md:text-xs uppercase tracking-widest">— Tech Lead, Prism Logic</p>
              </div>
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                 {[
                   { label: "Active Match", val: "1.2s" },
                   { label: "Vetting Score", val: "98%" }
                 ].map((box, i) => (
                   <div key={i} className="p-6 md:p-8 bg-white/2 border border-white/5 rounded-[1.5rem] md:rounded-3xl text-center">
                      <p className="text-[8px] md:text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">{box.label}</p>
                      <p className="text-xl md:text-3xl font-black text-white">{box.val}</p>
                   </div>
                 ))}
              </div>
           </div>
           <div className="text-center lg:text-left">
              <div className="text-[#34D399] font-black text-[10px] md:text-xs uppercase tracking-[0.3em] mb-4 md:mb-6">Unmatched Scalability</div>
              <h2 className="text-4xl md:text-6xl font-black mb-8 md:mb-10 leading-[1.1] tracking-tighter text-white">Trusted by teams <br className="hidden sm:block" /> building the <span className="text-slate-500">future.</span></h2>
              <div className="space-y-4 md:space-y-6 max-w-lg mx-auto lg:mx-0">
                 {["Instant Deployment Pipeline", "Strict Technical Vetting Audit", "Global Compliance Framework"].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 md:gap-4 p-4 md:p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-[#34D399]/20 transition-all text-left">
                       <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-[#34D399] shrink-0" />
                       <span className="font-bold text-lg md:text-xl text-white">{item}</span>
                    </div>
                 ))}
              </div>
              <button 
                onClick={() => onNavigate(Page.SignUp)}
                className="mt-10 md:mt-12 w-full sm:w-auto px-10 md:px-12 py-4 md:py-5 bg-white text-[#0B0E14] rounded-2xl font-black text-base md:text-lg hover:bg-[#34D399] transition-all flex items-center justify-center gap-4 mx-auto lg:mx-0"
              >
                Join the Network <ArrowRight className="w-5 h-5" />
              </button>
           </div>
        </div>
      </section>

      {/* Centered Final CTA - Responsive scaling */}
      <section className="py-24 md:py-40 relative overflow-hidden border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-5xl sm:text-7xl md:text-8xl font-black mb-8 md:mb-12 leading-tight tracking-tighter text-white">
            {t.cta.title_part1} <br /><span className="text-[#34D399]">{t.cta.title_part2}</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10 md:mb-16 font-medium leading-relaxed">
            {t.cta.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 w-full sm:w-auto px-6">
            <button 
              onClick={() => onNavigate(Page.SignUp)}
              className="w-full sm:w-auto px-12 md:px-16 py-5 md:py-6 bg-[#34D399] text-[#0B0E14] rounded-2xl font-black text-lg md:text-xl hover:bg-white transition-all shadow-2xl"
            >
              {t.cta.trial}
            </button>
            <button 
              onClick={handleContactSales}
              className="w-full sm:w-auto px-12 md:px-16 py-5 md:py-6 bg-transparent text-white border-2 border-white/10 rounded-2xl font-black text-lg md:text-xl hover:bg-white/5 transition-all"
            >
              {t.cta.sales}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
