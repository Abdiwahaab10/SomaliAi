import React, { useEffect, useState } from 'react';
import { GlobalStore } from '../services/mockApi';
import { GeneratedImage } from '../types';
import { Download, Heart, Trash2 } from 'lucide-react';
import { useToast } from '../components/ui';

export const Gallery: React.FC = () => {
  const { addToast } = useToast();
  const [images, setImages] = useState<GeneratedImage[]>([]);

  // Load images from shared store
  useEffect(() => {
    setImages(GlobalStore.getImages());
  }, []);

  const handleDownload = async (url: string, id: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `somaliai-gallery-${id}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
      addToast("Image download started", "success");
    } catch (error) {
      console.warn("Direct download failed, opening in new tab", error);
      window.open(url, '_blank');
    }
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this image?")) {
      GlobalStore.deleteImage(id);
      setImages(prev => prev.filter(img => img.id !== id));
      addToast("Image deleted", "info");
    }
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToast("Added to favorites!", "success");
  }

  return (
    <div className="container mx-auto px-2 md:px-4 py-4 md:py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 animate-slide-up">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white pl-2 font-display">Community Feed</h1>
        <div className="flex w-full md:w-auto gap-2 px-2 md:px-0">
           <select className="flex-1 md:flex-none bg-white dark:bg-gray-800 border border-gray-200 dark:border-none rounded-lg text-sm px-4 py-2.5 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 shadow-sm transition-all hover:bg-gray-50 dark:hover:bg-gray-700">
             <option>Trending</option>
             <option>Newest</option>
             <option>Top Rated</option>
           </select>
        </div>
      </div>

      {images.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 dark:text-gray-400">No images found. Go create some!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4 lg:gap-6 pb-20">
          {images.map((img, index) => (
            <div 
              key={img.id} 
              className="relative group rounded-lg md:rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${Math.min(index * 50, 1000)}ms`, opacity: 0, animationFillMode: 'forwards' }}
            >
              <img 
                src={img.url} 
                alt={img.prompt} 
                className="w-full aspect-square object-cover transform transition-transform duration-700 group-hover:scale-110" 
                loading="lazy"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2 md:p-4">
                <p className="hidden md:block text-sm text-white font-medium line-clamp-2 mb-3 drop-shadow-md">{img.prompt}</p>
                
                <div className="flex justify-between items-center">
                  <div className="hidden md:flex items-center space-x-2">
                    <img src="https://picsum.photos/32/32" className="w-6 h-6 rounded-full border border-gray-400" alt="avatar" />
                    <span className="text-xs text-gray-200">@user</span>
                  </div>
                  
                  <div className="flex space-x-2 w-full md:w-auto justify-end">
                     <button 
                      onClick={handleLike}
                      className="p-1.5 hover:bg-white/20 rounded-full text-white transition-colors backdrop-blur-sm active:scale-90"
                      title="Like"
                     >
                       <Heart className="w-4 h-4 md:w-5 md:h-5" />
                     </button>
                     <button 
                       onClick={(e) => {
                         e.stopPropagation();
                         handleDownload(img.url, img.id);
                       }}
                       className="p-1.5 hover:bg-white/20 rounded-full text-white transition-colors backdrop-blur-sm active:scale-90"
                       title="Download"
                     >
                       <Download className="w-4 h-4 md:w-5 md:h-5" />
                     </button>
                     <button 
                       onClick={(e) => handleDelete(img.id, e)}
                       className="p-1.5 hover:bg-red-500/80 bg-red-500/20 rounded-full text-white transition-colors backdrop-blur-sm active:scale-90"
                       title="Delete"
                     >
                       <Trash2 className="w-4 h-4 md:w-5 md:h-5" />
                     </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {images.length > 0 && (
        <div className="flex justify-center pb-20">
          <button className="px-8 py-3 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white font-medium shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            Load More
          </button>
        </div>
      )}
    </div>
  );
};