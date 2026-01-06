import React from 'react';
import { VIDEO_DATABASE, SEO_PHRASES } from '../constants';
import { VideoCategory } from '../types';
import VideoCard from '../components/VideoCard';

const New2025: React.FC = () => {
  const newVideos = VIDEO_DATABASE.filter(v => v.category.includes(VideoCategory.NEW));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Новинки 2025</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          {SEO_PHRASES.download} Свіжі прем'єри від улюблених виконавців.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {newVideos.length > 0 ? (
          newVideos.map(video => (
            <VideoCard key={video.id} video={video} />
          ))
        ) : (
          <div className="col-span-full text-center py-20 bg-white rounded-lg border border-dashed border-slate-300">
            <p className="text-slate-500">Зараз немає нових відео. Завітайте пізніше!</p>
          </div>
        )}
      </div>
      
      <div className="mt-12 p-6 bg-blue-50 rounded-xl border border-blue-100">
         <h3 className="text-xl font-bold text-ua-blue mb-2">Тренди музики 2025</h3>
         <p className="text-slate-700">
           Цього року українська сцена пропонує неймовірне різноманіття жанрів. Від запальних танцювальних ритмів до глибокої лірики. 
           Слідкуйте за оновленнями на цій сторінці, щоб першими почути <strong>найкращі хіти 2025</strong>.
         </p>
      </div>
    </div>
  );
};

export default New2025;