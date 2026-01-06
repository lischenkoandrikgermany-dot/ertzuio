import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { VIDEO_DATABASE } from '../constants';
import { VideoCategory } from '../types';
import VideoCard from '../components/VideoCard';
import { Car, Heart, PartyPopper } from 'lucide-react';

const Playlists: React.FC = () => {
  const { type } = useParams<{ type: string }>();

  // Determine active category based on URL param
  const activeCategory = useMemo(() => {
    if (type === 'car') return VideoCategory.CAR;
    if (type === 'lyrical') return VideoCategory.LYRICAL;
    if (type === 'wedding') return VideoCategory.WEDDING;
    return VideoCategory.CAR; // Default
  }, [type]);

  const videos = VIDEO_DATABASE.filter(v => v.category.includes(activeCategory));

  const getTitle = () => {
    switch(activeCategory) {
        case VideoCategory.CAR: return 'Українські пісні в машину';
        case VideoCategory.LYRICAL: return 'Душевна лірика';
        case VideoCategory.WEDDING: return 'Весільні пісні';
        default: return 'Плейлисти';
    }
  };

  const tabs = [
    { id: 'car', label: 'В машину', icon: <Car size={18} /> },
    { id: 'lyrical', label: 'Лірика', icon: <Heart size={18} /> },
    { id: 'wedding', label: 'Весільні', icon: <PartyPopper size={18} /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {tabs.map(tab => (
          <Link
            key={tab.id}
            to={`/playlists/${tab.id}`}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${
              type === tab.id 
              ? 'bg-ua-blue text-white shadow-lg scale-105' 
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {tab.icon}
            {tab.label}
          </Link>
        ))}
      </div>

      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">{getTitle()}</h1>
        <p className="text-slate-500 mt-2">
            {activeCategory === VideoCategory.CAR && 'Найкраща добірка для вашої подорожі. Драйв та енергія.'}
            {activeCategory === VideoCategory.LYRICAL && 'Пісні про кохання та почуття. Сучасна українська лірика.'}
            {activeCategory === VideoCategory.WEDDING && 'Святкова атмосфера для найкращого дня.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {videos.map(video => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>

      {videos.length === 0 && (
          <div className="text-center py-12">
              <p className="text-slate-400">У цьому плейлисті поки немає відео.</p>
          </div>
      )}
    </div>
  );
};

export default Playlists;