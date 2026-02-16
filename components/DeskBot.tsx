
import React, { useState, useRef, useEffect } from 'react';
import { getDeskBotResponse } from '../services/geminiService';
import { Message, Language } from '../types';
import { SendHorizontal, X, Sparkles, User, Loader2, Globe, Check } from 'lucide-react';

const DeskBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [botLang, setBotLang] = useState<Language>('en');
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const langMenuRef = useRef<HTMLDivElement>(null);

  const initialGreetings = {
    en: "Hi! I'm your DeskNet Intelligence partner. How can I help you optimize your workspace today?",
    ru: "Привет! Я ваш партнер по интеллекту DeskNet. Как я могу помочь вам оптимизировать ваше рабочее пространство сегодня?",
    uz: "Salom! Men sizning DeskNet intellektual hamkoringizman. Bugun ish joyingizni optimallashtirishda sizga qanday yordam bera olaman?"
  };

  useEffect(() => {
    setMessages([{ role: 'assistant', content: initialGreetings[botLang] }]);
  }, [botLang]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await getDeskBotResponse(userMessage, messages, botLang);
      setMessages(prev => [...prev, { role: 'assistant', content: response || "..." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Error." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'ru', label: 'Русский' },
    { code: 'uz', label: "O'zbekcha" },
  ];

  return (
    <div className="fixed bottom-8 right-8 z-[100] font-['Manrope']">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-[#6D28D9] rounded-2xl flex items-center justify-center text-white shadow-[0_20px_50px_rgba(109,40,217,0.3)] hover:scale-110 active:scale-95 transition-all duration-300 group"
        >
          <Sparkles className="w-8 h-8 group-hover:rotate-12 transition-transform" />
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#34D399] rounded-full border-4 border-[#0B0E14]"></div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[380px] md:w-[420px] bg-[#F8FAFC] rounded-[2.5rem] border border-slate-200 shadow-[0_30px_100px_rgba(0,0,0,0.25)] flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-500">
          {/* Header */}
          <div className="p-6 bg-white border-b border-slate-100 flex items-center justify-between relative">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-tr from-[#6D28D9] to-[#8B5CF6] rounded-2xl flex items-center justify-center text-white shadow-lg">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-slate-900 font-black tracking-tight leading-none mb-1">DeskNet AI</h3>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-[#34D399] rounded-full"></div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Intelligence</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {/* Language Menu */}
              <div className="relative" ref={langMenuRef}>
                <button 
                  onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                  className="p-2.5 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all flex items-center gap-1"
                >
                  <Globe className="w-5 h-5" />
                  <span className="text-[10px] font-bold uppercase">{botLang}</span>
                </button>

                {isLangMenuOpen && (
                  <div className="absolute top-full right-0 mt-2 w-36 bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => {
                          setBotLang(l.code);
                          setIsLangMenuOpen(false);
                        }}
                        className={`w-full text-left px-4 py-3 text-xs font-bold flex items-center justify-between transition-all ${
                          botLang === l.code ? 'bg-[#6D28D9] text-white' : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {l.label}
                        {botLang === l.code && <Check className="w-3 h-3" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button 
                onClick={() => setIsOpen(false)}
                className="p-2.5 text-slate-300 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-grow h-[450px] overflow-y-auto p-6 space-y-6 custom-scrollbar bg-slate-50/50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-slate-200 text-slate-600' : 'bg-[#6D28D9] text-white'}`}>
                    {msg.role === 'user' ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                  </div>
                  <div className={`p-4 rounded-2xl text-sm font-medium leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-white text-slate-900 rounded-tr-none' 
                      : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex gap-3 max-w-[85%]">
                  <div className="w-8 h-8 rounded-lg bg-[#6D28D9] text-white flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 animate-pulse" />
                  </div>
                  <div className="p-4 bg-white border border-slate-100 rounded-2xl rounded-tl-none shadow-sm flex items-center">
                    <Loader2 className="w-4 h-4 text-slate-300 animate-spin" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-6 bg-white border-t border-slate-100">
            <form onSubmit={handleSend} className="relative flex items-center gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={botLang === 'ru' ? "Спросите о чем угодно..." : botLang === 'uz' ? "Xohlagan narsangizni so'rang..." : "Ask anything..."}
                className="w-full bg-white border border-slate-200 rounded-[1.25rem] py-4 pl-6 pr-16 text-slate-900 font-bold placeholder:text-slate-400 outline-none focus:border-[#6D28D9]/40 transition-all"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="absolute right-2.5 w-11 h-11 bg-[#6D28D9] text-white rounded-[0.85rem] flex items-center justify-center shadow-lg hover:bg-[#5B21B6] transition-all disabled:opacity-40 disabled:grayscale disabled:scale-95 active:scale-90"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <SendHorizontal className="w-5 h-5" />}
              </button>
            </form>
            <p className="mt-4 text-[9px] text-center font-black text-slate-300 uppercase tracking-widest">
              {botLang === 'ru' ? "Работает на базе нейронного движка DeskNet" : botLang === 'uz' ? "DeskNet neyron dvigateli asosida ishlaydi" : "Powered by DeskNet Neural Engine"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeskBot;
