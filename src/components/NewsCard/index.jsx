import React from 'react';
import { Play, Calendar, Share2, MessageSquare } from 'lucide-react';

const NewsCard = ({ news, darkMode }) => {
  return (
    <div 
      className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 cursor-pointer`}
    >
      <div className="flex">
        <div className="w-1/3 bg-gradient-to-br from-red-500 to-purple-600 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <Play className="w-12 h-12 text-white opacity-80" />
          </div>
        </div>
        <div className="w-2/3 p-6">
          <span className="bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold">{news.category}</span>
          <h4 className={`text-xl font-bold mt-2 mb-2 ${darkMode ? 'text-white' : 'text-black'}`}>{news.title}</h4>
          <p className="text-gray-500 text-sm mb-3">
            {news.summary || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt...'}
          </p>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500 flex items-center">
              <Calendar className="w-4 h-4 mr-1" /> {news.time || '2h ago'}
            </span>
            <div className="flex space-x-3">
              <button className="text-gray-500 hover:text-red-600">
                <Share2 className="w-4 h-4" />
              </button>
              <button className="text-gray-500 hover:text-red-600">
                <MessageSquare className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;