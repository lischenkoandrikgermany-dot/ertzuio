import React from 'react';
import { VideoItem } from '../types';
import { Play } from 'lucide-react';

interface VideoCardProps {
  video: VideoItem;
}

const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  return (
    <div className="group relative bg-ua-dark-card rounded-2xl overflow-hidden border border-white/5 hover:border-ua-blue/50 transition-all duration-500 hover:shadow-2xl hover:shadow-ua-blue/10 flex flex-col h-full transform hover:-translate-y-1">
      {/* Glow Effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-ua-blue to-purple-600 rounded-2xl opacity-0 group-hover:opacity-20 transition duration-500 blur-lg"></div>

      {/* YouTube Embed Container */}
      <div className="relative iframe-container bg-black z-10">
        <iframe 
          src={`https://www.youtube.com/embed/${video.id}`} 
          title={video.title} 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          allowFullScreen
          className="w-full h-full opacity-90 group-hover:opacity-100 transition-opacity duration-300"
          loading="lazy"
        ></iframe>
        
        {/* Overlay prompt (optional purely visual hint before play) */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
             <div className="w-12 h-12 rounded-full bg-ua-blue/80 backdrop-blur-sm flex items-center justify-center shadow-lg">
                 <Play fill="white" className="text-white ml-1" size={20} />
             </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="relative p-5 flex flex-col flex-grow z-10 bg-ua-dark-card">
        <div className="mb-2">
             <span className="text-[10px] uppercase font-bold text-ua-blue tracking-wider bg-ua-blue/10 px-2 py-1 rounded-sm">
                 {video.category[0]}
             </span>
        </div>
        
        <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 leading-tight group-hover:text-ua-blue transition-colors">
            {video.title}
        </h3>
        
        <p className="text-slate-400 text-sm mb-4 line-clamp-2 flex-grow">
          {video.description}
        </p>
        
        {/* SEO Tags */}
        <div className="mt-auto pt-4 border-t border-white/5">
            <div className="flex flex-wrap gap-2">
                {video.keywords?.slice(0, 2).map((keyword, idx) => (
                    <span key={idx} className="text-[10px] text-slate-500 group-hover:text-slate-300 transition-colors">
                        #{keyword.replace(/\s+/g, '')}
                    </span>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;