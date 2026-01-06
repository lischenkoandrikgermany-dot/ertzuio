import React from 'react';
import { OFFICIAL_CHANNELS } from '../constants';
import { Youtube, Mail } from 'lucide-react';

const Contacts: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-ua-blue p-8 text-center">
            <h1 className="text-3xl font-bold text-white mb-2">Контакти та Співпраця</h1>
            <p className="text-blue-100">Зв'яжіться з нами або підпишіться на офіційні канали</p>
        </div>
        
        <div className="p-8">
            <div className="mb-10 text-center">
                <h2 className="text-xl font-bold text-slate-800 mb-6">Офіційні YouTube Канали</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {OFFICIAL_CHANNELS.map((channel, idx) => (
                        <a 
                            key={idx}
                            href={channel.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-col items-center p-6 rounded-xl border border-slate-100 hover:border-red-100 hover:bg-red-50 transition group"
                        >
                            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-red-600 group-hover:text-white transition">
                                <Youtube size={32} />
                            </div>
                            <h3 className="font-bold text-slate-900">{channel.name}</h3>
                            <span className="text-sm text-slate-500 mt-1">{channel.handle}</span>
                            <span className="mt-4 text-xs font-semibold text-red-600 uppercase tracking-wider">Підписатись</span>
                        </a>
                    ))}
                </div>
            </div>

            <div className="border-t border-slate-100 pt-10">
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-slate-600">
                    <Mail />
                    <span>З питань співпраці та реклами пишіть на офіційну пошту (вказана в описі YouTube каналів).</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;