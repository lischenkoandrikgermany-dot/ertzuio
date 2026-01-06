import React from 'react';
import { VIDEO_DATABASE, SEO_PHRASES } from '../constants';
import VideoCard from '../components/VideoCard';
import { ArrowRight, PlayCircle, Music2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  // Use all videos for the main grid (limit to 20 if database grows larger)
  const displayVideos = VIDEO_DATABASE.slice(0, 20);

  return (
    <div className="space-y-16 pb-20">
      {/* Modern Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-ua-blue/20 via-ua-dark to-ua-dark pt-28 pb-20 px-4">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-ua-blue/20 rounded-full blur-[120px] animate-pulse-slow"></div>
            <div className="absolute bottom-[0%] right-[-10%] w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[120px]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto flex flex-col items-center text-center z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8 animate-[fadeInUp_0.8s_ease-out]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ua-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-ua-blue"></span>
            </span>
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-widest">Офіційний реліз 2025</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight leading-tight animate-[fadeInUp_0.8s_ease-out_0.2s_both]">
            Сучасна <span className="text-transparent bg-clip-text bg-gradient-to-r from-ua-blue to-blue-400">Українська</span> <br />
            <span className="text-white">Музика</span>
          </h1>
          
          <p className="text-xl text-slate-400 max-w-2xl mb-10 animate-[fadeInUp_0.8s_ease-out_0.4s_both]">
            {SEO_PHRASES.download} Тільки найкращі хіти в найвищій якості.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto animate-[fadeInUp_0.8s_ease-out_0.6s_both]">
            <Link 
              to="/new" 
              className="bg-ua-blue hover:bg-blue-600 text-white font-bold px-10 py-4 rounded-full transition-all shadow-xl shadow-ua-blue/30 hover:shadow-ua-blue/50 flex items-center justify-center gap-3 group"
            >
              <PlayCircle className="group-hover:scale-110 transition-transform" />
              Слухати Новинки
            </Link>
            <Link 
              to="/playlists/car" 
              className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold px-10 py-4 rounded-full transition-all backdrop-blur-sm flex items-center justify-center gap-3"
            >
              <Music2 />
              В машину
            </Link>
          </div>
        </div>
      </section>

      {/* Video Grid Section - 20 Items */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 border-b border-white/5 pb-6">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Головні Хіти</h2>
            <p className="text-slate-400">Топ-20 треків, які зараз слухають всі</p>
          </div>
          <Link to="/new" className="text-ua-blue hover:text-white mt-4 md:mt-0 font-semibold flex items-center gap-2 transition-colors">
            Дивитись все <ArrowRight size={18} />
          </Link>
        </div>
        
        {/* Responsive Grid: 1 col mobile, 2 tablet, 3 small desktop, 4 large desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {displayVideos.map((video, index) => (
            <div 
                key={video.id} 
                className="opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }} // Staggered animation
            >
                <VideoCard video={video} />
            </div>
          ))}
        </div>
      </section>

      {/* SEO Bottom Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="bg-ua-dark-card rounded-3xl p-8 md:p-12 border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-ua-blue/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="relative z-10 text-center max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Музика, що об'єднує</h2>
                <p className="text-slate-400 leading-relaxed mb-8">
                    Наш сайт створено спеціально для поціновувачів якісного саунду. 
                    Шукаєте <strong>пісні в машину 2025</strong> або хочете <strong>скачати українські хіти</strong>? 
                    Ви потрапили за адресою. Ми щодня оновлюємо плейлисти, додаючи тільки перевірені треки з офіційних каналів.
                </p>
                <div className="flex justify-center gap-4 flex-wrap">
                    <span className="px-4 py-2 rounded-lg bg-black/30 text-ua-blue text-sm font-semibold border border-ua-blue/20">#УкраїнськаМузика</span>
                    <span className="px-4 py-2 rounded-lg bg-black/30 text-ua-blue text-sm font-semibold border border-ua-blue/20">#Хіти2025</span>
                    <span className="px-4 py-2 rounded-lg bg-black/30 text-ua-blue text-sm font-semibold border border-ua-blue/20">#ВМашину</span>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;