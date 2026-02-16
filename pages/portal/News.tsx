
import React from 'react';
import { ExternalLink, Clock, Share2, Heart } from 'lucide-react';

interface NewsProps {
  t: any;
}

const News: React.FC<NewsProps> = ({ t }) => {
  const newsItems = [
    { 
      id: 1, 
      title: "The Future of Distributed Systems: Lessons from Google's Latest Paper", 
      source: "TechCrunch", 
      category: "Infrastructure", 
      time: "2h ago", 
      likes: 124, 
      img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop"
    },
    { 
      id: 2, 
      title: "How TypeScript 5.5 is Revolutionizing Large Scale Web Apps", 
      source: "Dev.to", 
      category: "Frontend", 
      time: "5h ago", 
      likes: 89, 
      img: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=600&auto=format&fit=crop"
    },
    { 
      id: 3, 
      title: "Cybersecurity Trends 2024: Zero Trust is No Longer Optional", 
      source: "WIRED", 
      category: "Security", 
      time: "12h ago", 
      likes: 256, 
      img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600&auto=format&fit=crop"
    },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">{t.portal.latest_news}</h1>
          <p className="text-slate-500 font-medium">{t.portal.curated_news}</p>
        </div>
        <button className="text-indigo-600 font-bold text-sm border-b border-indigo-200 pb-1 hover:text-indigo-900 hover:border-indigo-900 transition-all">{t.portal.manage_topics}</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {newsItems.map(item => (
          <div key={item.id} className="bg-white border border-slate-200 rounded-[2rem] overflow-hidden group hover:shadow-xl hover:shadow-slate-200/50 transition-all flex flex-col h-full shadow-sm">
            <div className="h-44 overflow-hidden relative">
              <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-[10px] font-black text-slate-900 uppercase tracking-widest rounded-lg border border-slate-200">
                  {item.category}
                </span>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-bold text-slate-400">{item.source}</span>
                <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                <span className="text-[10px] font-bold text-slate-400 flex items-center"><Clock className="w-3 h-3 mr-1" /> {item.time}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-6 group-hover:text-indigo-600 transition-colors leading-snug flex-grow">{item.title}</h3>
              <div className="flex items-center justify-between pt-5 border-t border-slate-50">
                <div className="flex items-center space-x-4">
                  <button className="flex items-center text-[10px] font-bold text-slate-400 hover:text-red-500 transition-colors"><Heart className="w-3.5 h-3.5 mr-1" /> {item.likes}</button>
                  <button className="text-slate-400 hover:text-slate-900 transition-colors"><Share2 className="w-3.5 h-3.5" /></button>
                </div>
                <button className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all"><ExternalLink className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;
