
import React, { useState } from 'react';
import { Search, Send, Paperclip, MoreVertical, Phone, Video } from 'lucide-react';

interface MessagesProps {
  t: any;
}

const Messages: React.FC<MessagesProps> = ({ t }) => {
  const [activeChat, setActiveChat] = useState(1);
  const [input, setInput] = useState('');

  const chats = [
    { id: 1, name: "Alice Thompson", company: "Prism Logic", lastMsg: "Can we hop on a call tomorrow?", time: "10m ago", online: true },
    { id: 2, name: "Marc Zuckerberg", company: "Meta", lastMsg: "Project looks solid. Proceed.", time: "2h ago", online: false },
    { id: 3, name: "Satya Nadella", company: "Microsoft", lastMsg: "Looking forward to your PR.", time: "1d ago", online: true },
  ];

  return (
    <div className="h-[calc(100vh-10rem)] flex rounded-[2rem] bg-white border border-slate-200 shadow-sm overflow-hidden animate-in fade-in duration-500">
      {/* Contact List */}
      <div className="w-80 border-r border-slate-200 flex flex-col bg-white">
        <div className="p-6 border-b border-slate-100">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input type="text" placeholder={t.portal.search_chats} className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-900 outline-none focus:bg-white focus:border-slate-300 transition-all" />
          </div>
        </div>
        <div className="flex-grow overflow-y-auto custom-scrollbar">
          {chats.map(chat => (
            <button 
              key={chat.id} 
              onClick={() => setActiveChat(chat.id)}
              className={`w-full p-6 flex items-start gap-4 hover:bg-slate-50 transition-all text-left relative ${activeChat === chat.id ? 'bg-slate-50 border-r-4 border-indigo-600' : ''}`}
            >
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 font-bold">{chat.name[0]}</div>
                {chat.online && <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>}
              </div>
              <div className="flex-grow min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-slate-900 text-sm truncate">{chat.name}</h4>
                  <span className="text-[10px] text-slate-400 font-bold">{chat.time}</span>
                </div>
                <p className="text-xs text-slate-500 truncate font-medium">{chat.lastMsg}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="flex-grow flex flex-col bg-slate-50/30">
        <header className="p-6 border-b border-slate-200 flex justify-between items-center bg-white">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-black">
              {chats.find(c => c.id === activeChat)?.name[0]}
            </div>
            <div>
              <h3 className="font-bold text-slate-900">{chats.find(c => c.id === activeChat)?.name}</h3>
              <p className="text-[10px] text-green-600 font-black uppercase tracking-widest">{t.portal.active_now}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2.5 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all"><Phone className="w-5 h-5" /></button>
            <button className="p-2.5 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all"><Video className="w-5 h-5" /></button>
            <button className="p-2.5 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all"><MoreVertical className="w-5 h-5" /></button>
          </div>
        </header>

        <div className="flex-grow overflow-y-auto p-8 space-y-6 custom-scrollbar">
          <div className="flex justify-start">
            <div className="max-w-[70%] bg-white border border-slate-200 p-4 rounded-2xl rounded-tl-none shadow-sm">
              <p className="text-sm text-slate-700 leading-relaxed">Hey! Your infra proposal looks great. Sync tomorrow at 10 AM?</p>
              <span className="text-[10px] text-slate-400 mt-2 block font-bold">10:45 AM</span>
            </div>
          </div>
          <div className="flex justify-end">
            <div className="max-w-[70%] bg-slate-900 p-4 rounded-2xl rounded-tr-none shadow-lg">
              <p className="text-sm text-white leading-relaxed">Absolutely, that works for me. See you then!</p>
              <span className="text-[10px] text-slate-400 mt-2 block font-bold">11:02 AM</span>
            </div>
          </div>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); setInput(''); }} className="p-6 bg-white border-t border-slate-200">
          <div className="relative flex items-center gap-4">
            <button type="button" className="p-3 bg-slate-50 text-slate-400 hover:text-slate-900 rounded-2xl transition-all"><Paperclip className="w-5 h-5" /></button>
            <input 
              type="text" 
              placeholder={t.portal.type_message} 
              className="flex-grow bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 text-slate-900 outline-none focus:bg-white focus:border-slate-300 transition-all font-medium"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="p-4 bg-slate-900 text-white rounded-2xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
              <Send className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Messages;
