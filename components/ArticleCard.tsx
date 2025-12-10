
import React from 'react';
import { Article } from '../types';
import { Clock, ArrowUpRight, Lock } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  onClick: (article: Article) => void;
  featured?: boolean;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onClick, featured = false }) => {
  return (
    <div 
      className={`group cursor-pointer flex flex-col h-full bg-white transition-all duration-300 relative ${featured ? 'md:flex-row md:h-[500px]' : ''}`}
      onClick={() => onClick(article)}
    >
      {/* Image Container */}
      <div className={`relative overflow-hidden ${featured ? 'md:w-3/5 h-64 md:h-full order-2 md:order-1' : 'aspect-[4/3] order-1'}`}>
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out grayscale-[20%] group-hover:grayscale-0"
        />
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
        
        {article.isPremium && (
          <span className="absolute top-4 left-4 bg-white/90 backdrop-blur text-black text-[10px] font-bold px-3 py-1 uppercase tracking-widest shadow-sm flex items-center gap-1">
            <Lock size={10} /> Premium
          </span>
        )}
      </div>
      
      {/* Content Container */}
      <div className={`flex flex-col justify-center ${featured ? 'p-8 md:p-12 md:w-2/5 order-1 md:order-2 bg-white' : 'py-5 order-2'}`}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
              {article.category}
            </span>
            <span className="text-[10px] text-gray-400 font-medium">
               {article.date}
            </span>
          </div>
          
          <h3 className={`font-serif font-bold leading-tight group-hover:underline decoration-1 underline-offset-4 decoration-gray-400 ${featured ? 'text-3xl md:text-4xl text-black' : 'text-xl text-black'}`}>
            {article.title}
          </h3>
          
          <p className={`font-sans text-sm leading-relaxed text-gray-500 ${featured ? 'line-clamp-4 mt-4' : 'line-clamp-3'}`}>
            {article.excerpt}
          </p>
        </div>
        
        <div className={`mt-6 flex items-center justify-between ${featured ? 'pt-6 border-t border-gray-100' : ''}`}>
           <div className="text-xs font-bold uppercase tracking-wider text-black">
              By {article.author}
           </div>
           
           {/* Explicit Read More Action */}
           {featured && (
             <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black group-hover:opacity-70 transition-opacity">
                <span>Read Story</span>
                <ArrowUpRight size={14} />
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
