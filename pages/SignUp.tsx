
import React, { useState } from 'react';
import { Page, UserSession } from '../types';
import { authApi } from '../lib/api';
import { 
  ChevronLeft, 
  ChevronRight, 
  User, 
  Code, 
  Phone,
  Building,
  Loader2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface SignUpProps {
  onNavigate: (page: Page) => void;
  onSignUpSuccess: (session: UserSession) => void;
  t: any;
}

type Role = 'engineer' | 'client' | null;

const StepLayout = ({ stepNum, title, desc, children, icon, handleBack, handleNextOnboarding, t }: any) => (
  <div className="w-full max-w-[850px] animate-in slide-in-from-right-8 duration-500 flex flex-col items-start px-4 md:px-6 py-6 md:py-0">
    <div className="mb-6 md:mb-8 text-left w-full px-2">
      <div className="bg-[#112121] text-[#34D399] px-4 py-2 rounded-full text-[10px] md:text-xs font-black inline-flex items-center mb-4 md:mb-6 border border-[#34D399]/10 uppercase tracking-widest">
        <span className="mr-2">{icon}</span>
        {t.auth.step} {stepNum} / 9
      </div>
      <h2 className="text-3xl md:text-5xl font-black text-white mb-2 md:mb-4 tracking-tighter leading-tight">{title}</h2>
      <p className="text-slate-400 text-base md:text-xl font-medium">{desc}</p>
    </div>
    
    <div className="bg-[#111827] border border-white/5 rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 w-full shadow-2xl relative min-h-[350px] md:min-h-[400px]">
      {children}
    </div>

    <div className="flex flex-col sm:flex-row gap-4 mt-6 md:mt-8 w-full px-2">
      <button onClick={handleBack} className="order-2 sm:order-1 flex-1 py-4 md:py-5 bg-[#0f172a]/50 border border-white/10 rounded-2xl text-slate-400 font-bold hover:bg-white/5 transition-all flex items-center justify-center group">
        <ChevronLeft className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
        {t.auth.previous}
      </button>
      <button onClick={handleNextOnboarding} className="order-1 sm:order-2 flex-[1.5] py-4 md:py-5 bg-[#34D399] text-[#0B0E14] rounded-2xl font-black text-lg hover:bg-[#2dc08a] transition-all shadow-[0_0_40px_rgba(52,211,153,0.15)] flex items-center justify-center group">
        {stepNum === 9 ? t.auth.complete_setup : t.auth.continue}
        <ChevronRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
      </button>
    </div>
  </div>
);

const SignUp: React.FC<SignUpProps> = ({ onNavigate, onSignUpSuccess, t }) => {
  const [selectedRole, setSelectedRole] = useState<Role>(null);
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', password: '', country: '', companyName: '',
    dob: { day: null as string | null, month: null as string | null, year: null as string | null },
    specializations: [] as string[], experience: null as string | null, skills: [] as string[],
    rates: { hourly: '', halfDay: '', fullDay: '' }, languages: [] as { name: string, proficiency: string }[],
    contact: { phone: '', whatsapp: '', linkedin: '', facebook: '' }, cv: null as File | null, profilePic: null as File | null
  });

  const handleBack = () => {
    if (selectedRole === 'engineer' && onboardingStep > 0) setOnboardingStep(onboardingStep - 1);
    else setSelectedRole(null);
  };

  const handleNextOnboarding = () => {
    if (onboardingStep < 9) setOnboardingStep(onboardingStep + 1);
    else {
      completeEngineerSignup();
    }
  };

  const completeEngineerSignup = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await authApi.register(
        formData.email,
        formData.password,
        formData.firstName,
        formData.lastName,
        'engineer',
        undefined
      );

      if (result.error) {
        setError(result.error);
        return;
      }

      onSignUpSuccess({
        id: result.id,
        role: 'engineer',
        email: result.email,
        firstName: result.firstName,
        lastName: result.lastName,
        joinedAt: result.joinedAt,
      });
    } catch (err) {
      console.error('Signup error:', err);
      setError('An error occurred during signup. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInitialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (selectedRole === 'engineer') {
      setOnboardingStep(1);
    } else {
      try {
        setLoading(true);
        const result = await authApi.register(
          formData.email,
          formData.password,
          formData.firstName,
          formData.lastName,
          'client',
          formData.companyName
        );

        if (result.error) {
          setError(result.error);
          return;
        }

        onSignUpSuccess({
          id: result.id,
          role: 'client',
          email: result.email,
          firstName: result.firstName,
          lastName: result.lastName,
          companyName: result.companyName,
          joinedAt: result.joinedAt,
        });
      } catch (err) {
        console.error('Signup error:', err);
        setError('An error occurred during signup. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  const toggleSkill = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill) ? prev.skills.filter(s => s !== skill) : [...prev.skills, skill]
    }));
  };

  const Logo = () => (
    <div 
      className="bg-white px-5 py-2 rounded-xl flex items-center font-black tracking-tighter cursor-pointer shadow-lg mb-8 hover:scale-105 transition-all duration-300"
      onClick={() => onNavigate(Page.Home)}
    >
      <span className="text-[#4F2B93] text-2xl uppercase">DESK</span>
      <span className="text-[#E92E8E] text-3xl mx-1 font-black">&</span>
      <span className="text-[#4F2B93] text-2xl uppercase">NET</span>
    </div>
  );

  const roles = [
    { 
      id: 'engineer', 
      title: t.auth.engineer, 
      desc: t.auth.engineer_desc, 
      icon: <User className="w-8 h-8 text-[#34D399]" /> 
    },
    { 
      id: 'client', 
      title: t.auth.client, 
      desc: t.auth.client_desc, 
      icon: <Building className="w-8 h-8 text-[#34D399]" /> 
    }
  ];

  if (!selectedRole) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#0B0E14] animate-in fade-in duration-700">
        <Logo />
        <div className="bg-[#0f172a]/95 backdrop-blur-2xl rounded-[3rem] p-12 border border-white/5 w-full max-w-[550px] text-center shadow-[0_0_100px_rgba(0,0,0,0.4)]">
          <h1 className="text-5xl font-black text-white mb-4 tracking-tighter">{t.auth.create_account}</h1>
          <p className="text-slate-400 mb-12 font-medium text-lg">{t.auth.signup_role_title}</p>
          
          <div className="space-y-4">
            {roles.map((role) => (
              <button 
                key={role.id} 
                onClick={() => setSelectedRole(role.id as Role)} 
                className="w-full text-left p-10 bg-white/[0.02] border border-white/5 rounded-[2rem] hover:bg-[#34D399]/5 hover:border-[#34D399]/30 transition-all flex items-center justify-between group active:scale-95 shadow-lg"
              >
                <div className="flex items-center">
                  <div className="mr-8 bg-white/5 p-4 rounded-2xl group-hover:bg-[#34D399]/10 group-hover:scale-110 transition-all">
                    {role.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white group-hover:text-[#34D399] transition-colors tracking-tight">{role.title}</h3>
                    <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-[200px]">{role.desc}</p>
                  </div>
                </div>
                <ChevronRight className="w-8 h-8 text-slate-800 group-hover:text-[#34D399] group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/5">
            <button onClick={() => onNavigate(Page.Login)} className="text-slate-500 hover:text-[#34D399] font-bold text-sm transition-colors">
              Already have an account? <span className="text-white ml-1">Log In</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (onboardingStep === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#0B0E14] animate-in fade-in duration-500">
        <Logo />
        <div className="bg-[#0f172a]/95 rounded-[2.5rem] p-10 border border-white/5 w-full max-w-[500px] shadow-2xl">
          <button onClick={handleBack} className="text-slate-400 mb-8 flex items-center text-sm font-black uppercase tracking-widest hover:text-white transition-colors">
            <ChevronLeft className="w-4 h-4 mr-2" />
            {t.auth.back}
          </button>
          
          <div className="mb-10">
            <h2 className="text-4xl font-black text-white mb-3 tracking-tighter">Account Details</h2>
            <p className="text-slate-400 font-medium">Please enter your basic information to begin.</p>
          </div>

          <form onSubmit={handleInitialSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input type="text" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-[#34D399]/30 transition-all font-bold" placeholder={t.auth.first_name} required />
              <input type="text" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-[#34D399]/30 transition-all font-bold" placeholder={t.auth.last_name} required />
            </div>
            <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-[#34D399]/30 transition-all font-bold" placeholder={t.auth.email} required />
            <input type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-[#34D399]/30 transition-all font-bold" placeholder={t.auth.password} required />
            {selectedRole === 'client' && (
              <input type="text" value={formData.companyName} onChange={e => setFormData({...formData, companyName: e.target.value})} className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-[#34D399]/30 transition-all font-bold" placeholder={t.auth.company_name} required />
            )}
            <button type="submit" className="w-full bg-[#34D399] text-[#0B0E14] py-5 rounded-2xl font-black text-lg hover:bg-[#2dc08a] transition-all shadow-xl shadow-[#34d399]/10 mt-6 active:scale-[0.98]">
              {t.auth.continue}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center pt-20 bg-[#0B0E14] pb-20 overflow-y-auto">
      <Logo />
      {onboardingStep === 7 ? (
        <StepLayout stepNum={7} title={t.auth.contact_title} desc={t.auth.contact_desc} handleBack={handleBack} handleNextOnboarding={handleNextOnboarding} t={t} icon={<Phone className="w-4 h-4" />}>
          <div className="space-y-8 pt-2">
            <div className="p-8 bg-[#1e293b]/30 border border-white/10 rounded-[2rem] shadow-xl">
              <label className="block text-[#34D399] text-[10px] font-black uppercase mb-4 tracking-[0.25em]">{t.auth.phone_number_label}</label>
              <div className="flex gap-4">
                <input type="text" value={formData.contact.phone} onChange={e => setFormData({...formData, contact: {...formData.contact, phone: e.target.value}})} className="w-full px-6 py-4 bg-[#0f172a] border border-white/5 rounded-2xl text-white text-xl font-bold outline-none focus:border-[#34D399]/30" placeholder="555-0123" />
              </div>
            </div>
          </div>
        </StepLayout>
      ) : onboardingStep === 4 ? (
        <StepLayout stepNum={4} title={t.auth.skills_title} desc={t.auth.skills_desc} handleBack={handleBack} handleNextOnboarding={handleNextOnboarding} t={t} icon={<Code className="w-4 h-4" />}>
          <div className="space-y-8">
            <div className="flex flex-wrap gap-3">
              {['React', 'TypeScript', 'Node.js', 'AWS', 'Python', 'Go', 'Docker', 'Kubernetes'].map(ps => (
                <button key={ps} onClick={() => toggleSkill(ps)} className={`px-8 py-4 rounded-2xl text-sm font-black border transition-all ${formData.skills.includes(ps) ? 'bg-[#34D399] text-[#0B0E14] border-[#34D399] shadow-lg shadow-[#34d399]/20' : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/30 hover:bg-white/10'}`}>
                  {ps}
                </button>
              ))}
            </div>
          </div>
        </StepLayout>
      ) : (
        <StepLayout stepNum={onboardingStep} title={`Setup Step ${onboardingStep}`} desc="Please provide your professional information to proceed." handleBack={handleBack} handleNextOnboarding={handleNextOnboarding} t={t} icon={<CheckCircle2 className="w-4 h-4" />}>
           <div className="py-20 text-center flex flex-col items-center justify-center">
              <Loader2 className="w-16 h-16 text-[#34D399] animate-spin mb-8 opacity-20" />
              <p className="text-slate-500 font-black uppercase tracking-widest text-xs">Awaiting detailed configuration...</p>
           </div>
        </StepLayout>
      )}
    </div>
  );
};

export default SignUp;
