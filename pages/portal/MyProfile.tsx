
import React, { useState } from 'react';
import { UserSession } from '../../types';
import { MapPin, Mail, DollarSign, Award, Clock, Star, Edit3, Save, User } from 'lucide-react';

interface MyProfileProps {
  user: UserSession;
  t: any;
}

const MyProfile: React.FC<MyProfileProps> = ({ user, t }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [bio, setBio] = useState("Full-stack engineer passionate about building scalable infrastructure and modern web applications. 5+ years of experience in distributed systems.");

  return (
    <div className="max-w-5xl mx-auto space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Profile Header Card */}
      <div className="bg-white border border-slate-200 rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-16 md:h-24 bg-gradient-to-r from-slate-50 to-indigo-50/50"></div>
        
        <div className="relative flex flex-col md:flex-row items-center md:items-end gap-4 md:gap-6 mt-4 md:mt-6">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-[1.5rem] md:rounded-3xl bg-[#34D399] flex items-center justify-center text-white text-3xl md:text-5xl font-black shadow-xl border-4 border-white overflow-hidden shrink-0">
            {user.profilePictureUrl ? (
              <img src={user.profilePictureUrl} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              user.firstName?.[0] || <User className="w-12 h-12 md:w-16 md:h-16" />
            )}
          </div>
          
          <div className="flex-grow text-center md:text-left mb-1 md:mb-2">
            <div className="flex flex-col md:flex-row items-center md:justify-start gap-2 md:gap-3 mb-2 md:mb-1">
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">{user.firstName} {user.lastName}</h1>
              <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-md text-[9px] md:text-[10px] font-black uppercase tracking-widest border border-green-200">{t.portal.vetted}</span>
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-2 text-slate-500 font-medium text-xs md:text-sm">
              <div className="flex items-center"><MapPin className="w-3.5 h-3.5 md:w-4 md:h-4 mr-1.5 text-slate-400" /> San Francisco, CA</div>
              <div className="flex items-center"><Mail className="w-3.5 h-3.5 md:w-4 md:h-4 mr-1.5 text-slate-400" /> <span className="max-w-[150px] md:max-w-none truncate">{user.email}</span></div>
              <div className="flex items-center text-amber-500 font-bold"><Star className="w-3.5 h-3.5 md:w-4 md:h-4 mr-1.5 fill-amber-500" /> 4.9 Rating</div>
            </div>
          </div>

          <div className="w-full md:w-auto mt-2 md:mb-2">
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className="w-full md:w-auto px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all flex items-center justify-center shadow-lg shadow-slate-200"
            >
              {isEditing ? <Save className="w-4 h-4 mr-2" /> : <Edit3 className="w-4 h-4 mr-2" />}
              {isEditing ? t.portal.save_changes : t.portal.edit_profile}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-6 md:space-y-8">
          <section className="bg-white border border-slate-200 rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4 md:mb-6 flex items-center">
              {t.portal.about_me}
            </h3>
            {isEditing ? (
              <textarea 
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-slate-800 outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/5 min-h-[120px] md:min-h-[150px] transition-all text-sm md:text-base"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
            ) : (
              <p className="text-slate-600 leading-relaxed text-sm md:text-md">{bio}</p>
            )}
          </section>

          <section className="bg-white border border-slate-200 rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4 md:mb-6">{t.portal.skills_expertise}</h3>
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS', 'Docker', 'Kubernetes', 'GraphQL', 'Python', 'Go'].map(skill => (
                <span key={skill} className="px-3 md:px-4 py-1.5 md:py-2 bg-slate-50 border border-slate-100 rounded-xl text-slate-700 font-bold text-xs md:text-sm hover:border-slate-300 transition-all cursor-default">
                  {skill}
                </span>
              ))}
              {isEditing && (
                <button className="px-3 md:px-4 py-1.5 md:py-2 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-xl font-bold text-xs md:text-sm hover:bg-indigo-100 transition-all">
                  + Add
                </button>
              )}
            </div>
          </section>
        </div>

        {/* Right Column: Projects */}
        <div className="space-y-6 md:space-y-8">
          <section className="bg-white border border-slate-200 rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4 md:mb-6">{t.portal.current_projects}</h3>
            <div className="space-y-4">
              <div className="p-4 bg-green-50/50 border border-green-100 rounded-2xl">
                <p className="text-slate-900 font-bold text-sm">Fintech Dashboard</p>
                <p className="text-[9px] text-green-600 font-black uppercase tracking-widest mt-1">{t.portal.active_now}</p>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                <p className="text-slate-700 font-bold text-sm">Crypto API Sync</p>
                <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-1">Starting Soon</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
