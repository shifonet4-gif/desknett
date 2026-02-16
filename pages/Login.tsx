import React, { useState } from 'react';
import { Page, UserSession } from '../types';
import { ChevronLeft, ChevronRight, Eye, EyeOff, User, Building, ShieldCheck, Loader2 } from 'lucide-react';

interface LoginProps {
  onNavigate: (page: Page) => void;
  onLoginSuccess: (session: UserSession) => void;
  t: any;
}

type Role = 'engineer' | 'client' | 'admin' | null;

const Login: React.FC<LoginProps> = ({ onNavigate, onLoginSuccess, t }) => {
  const [selectedRole, setSelectedRole] = useState<Role>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      if (selectedRole === 'admin') {
        if (password === 'desknet2026') {
          onLoginSuccess({ 
            id: 'admin-0', 
            role: 'admin', 
            email: 'admin@desknet.com', 
            joinedAt: new Date().toISOString() 
          });
        } else {
          alert('Access Denied: Incorrect Admin Password.');
        }
      } else if (selectedRole === 'engineer') {
        onLoginSuccess({ 
          id: `eng-${Math.random().toString(36).substr(2, 9)}`, 
          role: 'engineer', 
          email: email || 'user@desknet.com', 
          firstName: 'John', 
          lastName: 'Doe', 
          joinedAt: new Date().toISOString() 
        });
      } else if (selectedRole === 'client') {
        onLoginSuccess({ 
          id: `cli-${Math.random().toString(36).substr(2, 9)}`, 
          role: 'client', 
          email: email || 'contact@org.com', 
          firstName: 'Company', 
          lastName: 'User', 
          companyName: 'Registered Org', 
          joinedAt: new Date().toISOString() 
        });
      }
    }, 1000);
  };

  const handleBack = () => {
    setSelectedRole(null);
    setEmail('');
    setPassword('');
    setShowPassword(false);
  };

  const Logo = () => (
    <div 
      className="bg-white px-5 py-2 rounded-xl flex items-center font-black tracking-tighter cursor-pointer shadow-lg hover:scale-105 transition-all duration-300"
      onClick={() => onNavigate(Page.Home)}
    >
      <span className="text-[#4F2B93] text-2xl uppercase">DESK</span>
      <span className="text-[#E92E8E] text-3xl mx-1 font-black">&</span>
      <span className="text-[#4F2B93] text-2xl uppercase">NET</span>
    </div>
  );

  const roles = [
    { id: 'engineer', title: t.auth.engineer, desc: t.auth.engineer_desc, icon: <User className="w-6 h-6 text-[#34D399]" /> },
    { id: 'client', title: t.auth.client, desc: t.auth.client_desc, icon: <Building className="w-6 h-6 text-[#34D399]" /> },
    { id: 'admin', title: t.auth.admin, desc: t.auth.admin_desc, icon: <ShieldCheck className="w-6 h-6 text-[#34D399]" /> }
  ];

  return (
    <div className="relative min-h-[calc(100vh-64px)] flex flex-col items-center justify-center p-4 overflow-hidden bg-[#0B0E14]">
      <div className="mb-12 animate-in fade-in duration-700">
        <Logo />
      </div>

      <div className="relative z-10 w-full max-w-[500px] animate-in fade-in zoom-in-95 duration-500">
        <div className="bg-[#0f172a]/90 backdrop-blur-xl rounded-[2.5rem] shadow-[0_0_80px_rgba(0,0,0,0.5)] p-12 border border-white/5">
          {selectedRole === null ? (
            <>
              <div className="text-center mb-12">
                <span className="text-[#34D399] text-[10px] font-black tracking-[0.2em] mb-4 block uppercase">{t.auth.welcome}</span>
                <h1 className="text-4xl font-bold text-white mb-4 tracking-tight">{t.auth.signin}</h1>
                <p className="text-slate-400 font-medium">{t.auth.login_title}</p>
              </div>
              <div className="space-y-4">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRole(role.id as Role)}
                    className="w-full text-left p-8 bg-white/5 border border-white/5 rounded-3xl hover:bg-white/10 hover:border-[#34D399]/30 transition-all group flex items-center justify-between"
                  >
                    <div className="flex items-center">
                      <div className="mr-6 transform group-hover:scale-110 transition-transform">{role.icon}</div>
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#34D399] transition-colors">{role.title}</h3>
                        <p className="text-slate-500 text-sm font-medium">{role.desc}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-6 h-6 text-slate-700 group-hover:text-[#34D399] transition-all" />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="animate-in slide-in-from-right-8 duration-300">
              <div className="mb-10">
                <button onClick={handleBack} className="text-slate-500 hover:text-white mb-6 flex items-center text-sm font-bold transition-colors">
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  {t.auth.back}
                </button>
                <h2 className="text-4xl font-bold text-white mb-3 tracking-tight">
                  {selectedRole === 'admin' ? t.auth.admin_login_title : t.auth.signin}
                </h2>
                <p className="text-slate-400 font-medium">{t.auth.enter_credentials}</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                {selectedRole !== 'admin' && (
                  <div>
                    <label className="block text-sm font-bold text-slate-200 mb-3 uppercase tracking-widest">{t.auth.email}</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-6 py-4 bg-[#1e293b]/50 border border-white/10 rounded-2xl focus:ring-2 focus:ring-[#34D399]/30 text-white outline-none transition-all font-medium" placeholder="your@email.com" required />
                  </div>
                )}
                <div>
                  <label className="block text-sm font-bold text-slate-200 mb-3 uppercase tracking-widest">{t.auth.password}</label>
                  <div className="relative">
                    <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-6 py-4 bg-[#1e293b]/50 border border-white/10 rounded-2xl focus:ring-2 focus:ring-[#34D399]/30 text-white outline-none transition-all font-medium" placeholder="••••••••" required />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                <button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full bg-[#34D399] text-[#0B0E14] py-5 rounded-2xl font-black text-lg hover:bg-[#2dc08a] transition-all shadow-xl shadow-[#34d399]/10 flex items-center justify-center disabled:opacity-70 mt-4"
                >
                  {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : t.auth.signin}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;