import React from 'react';
import { TrendingUp } from 'lucide-react';

const Sidebar = ({ darkMode }) => {
  const trending = [
    "Election Results Live",
    "Market Analysis 2026",
    "Climate Summit Updates",
    "Tech Innovation Report"
  ];

  return (
    <div className="space-y-6">
      {/* Trending */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg`}>
        <div className="flex items-center mb-4">
          <TrendingUp className="w-6 h-6 text-red-600 mr-2" />
          <h4 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>Trending Now</h4>
        </div>
        <div className="space-y-3">
          {trending.map((item, idx) => (
            <div key={idx} className="flex items-start space-x-3 cursor-pointer group">
              <span className="text-2xl font-bold text-red-600">0{idx + 1}</span>
              <div>
                <p className={`font-semibold group-hover:text-red-600 transition-colors ${darkMode ? 'text-white' : 'text-black'}`}>
                  {item}
                </p>
                <p className="text-xs text-gray-500">Trending in News</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-xl p-6 shadow-lg text-white">
        <h4 className="text-xl font-bold mb-2">Stay Informed</h4>
        <p className="text-sm mb-4 text-red-100">Get daily headlines delivered to your inbox</p>
        <input 
          type="email" 
          placeholder="Your email address" 
          className="w-full px-4 py-2 rounded-lg mb-3 text-black outline-none"
        />
        <button className="w-full bg-white text-red-600 font-bold py-2 rounded-lg hover:bg-gray-100 transition-all">
          Subscribe Now
        </button>
      </div>

      {/* Ad Space */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-gray-200'} rounded-xl p-8 text-center shadow-lg`}>
        <p className="text-gray-500 text-sm mb-2">Advertisement</p>
        <div className="h-64 bg-gradient-to-br from-gray-700 to-gray-600 rounded-lg flex items-center justify-center">
          <p className="text-white text-lg">Ad Space 300x250</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;