import React, { useState, useEffect } from 'react';
import { Menu, Search, User, Bell, Sun, Moon, Play, TrendingUp, Calendar, Share2, MessageSquare } from 'lucide-react';

const Home = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [newsCards, setNewsCards] = useState([]);

  const heroSlides = [
    { title: "Breaking: Major Economic Summit Concludes", category: "WORLD", tag: "EXCLUSIVE" },
    { title: "Tech Giants Announce Revolutionary AI Partnership", category: "TECHNOLOGY", tag: "TRENDING" },
    { title: "Climate Agreement Reaches Historic Milestone", category: "ENVIRONMENT", tag: "TOP STORY" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const categories = ["World", "Politics", "Business", "Sports", "Technology", "Entertainment", "Health"];

  const trending = [
    "Election Results Live",
    "Market Analysis 2026",
    "Climate Summit Updates",
    "Tech Innovation Report"
  ];

  useEffect(() => {
    fetch('http://localhost:3001/api/news')
      .then(response => response.json())
      .then(data => {
        const formattedData = data.slice(0, 4).map(article => ({
          title: article.title,
          category: article.category_name || 'General',
          time: article.published_at ? new Date(article.published_at).toLocaleDateString() : 'Recently',
          summary: article.excerpt || article.content.substring(0, 100) + '...'
        }));
        setNewsCards(formattedData);
      })
      .catch(error => {
        console.error('Error fetching news:', error);
        // Fallback to static data if API fails
        setNewsCards([
          { title: "Global Markets React to New Policy Changes", category: "Business", time: "2h ago" },
          { title: "Championship Finals Draw Record Viewership", category: "Sports", time: "4h ago" },
          { title: "Innovation in Renewable Energy Sector", category: "Technology", time: "6h ago" },
          { title: "Cultural Festival Celebrates Diversity", category: "Entertainment", time: "8h ago" },
        ]);
      });
  }, []);

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-300`}>
      {/* Breaking News Ticker */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white py-2 px-4 overflow-hidden">
        <div className="flex items-center animate-pulse">
          <span className="font-bold mr-4 bg-white text-red-600 px-3 py-1 rounded">BREAKING</span>
          <div className="animate-marquee whitespace-nowrap">
            <span className="mx-8">🔴 Major policy announcement expected today</span>
            <span className="mx-8">🔴 International summit reaches consensus</span>
            <span className="mx-8">🔴 Technology sector sees unprecedented growth</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className={`${darkMode ? 'bg-black' : 'bg-white'} shadow-lg sticky top-0 z-50`}>
        <div className="container mx-auto px-4">
          {/* Top Bar */}
          <div className="flex items-center justify-between py-4 border-b border-gray-700">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <div>
                <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
                  NEWS<span className="text-red-600">PORTAL</span>
                </h1>
                <p className="text-xs text-gray-500">Truth in Every Story</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className={`hidden md:flex items-center ${darkMode ? 'bg-gray-800' : 'bg-gray-100'} rounded-full px-4 py-2`}>
                <Search className={`w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`} />
                <input
                  type="text"
                  placeholder="Search news..."
                  className={`ml-2 bg-transparent outline-none ${darkMode ? 'text-white' : 'text-black'}`}
                />
              </div>

              <button className={`p-2 rounded-full ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}>
                <Bell className={`w-5 h-5 ${darkMode ? 'text-white' : 'text-black'}`} />
              </button>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-full ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
              >
                {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-gray-700" />}
              </button>

              <button className="bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-2 rounded-full hover:from-red-700 hover:to-red-800 transition-all">
                <User className="w-4 h-4 inline mr-1" /> Login
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="py-4">
            <ul className="flex items-center space-x-6 overflow-x-auto">
              {categories.map((cat, idx) => (
                <li key={idx}>
                  <a
                    href="#"
                    className={`${darkMode ? 'text-gray-300 hover:text-red-500' : 'text-gray-700 hover:text-red-600'} font-medium whitespace-nowrap transition-colors`}
                  >
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Hero Slider */}
        <div className="relative h-96 rounded-2xl overflow-hidden mb-8 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black z-10"></div>

          {heroSlides.map((slide, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ${idx === currentSlide ? 'opacity-100' : 'opacity-0'}`}
              style={{
                background: `linear-gradient(135deg, ${idx === 0 ? '#dc2626' : idx === 1 ? '#7c3aed' : '#059669'} 0%, #000000 100%)`
              }}
            >
              <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold mb-3 inline-block">
                  {slide.tag}
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">{slide.title}</h2>
                <p className="text-gray-300 mb-4">{slide.category} • Just now</p>
                <button className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-gray-200 transition-all">
                  Read Full Story
                </button>
              </div>
            </div>
          ))}

          <div className="absolute bottom-4 right-4 z-20 flex space-x-2">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-3 h-3 rounded-full ${idx === currentSlide ? 'bg-red-600' : 'bg-white/50'}`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main News Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
                Latest <span className="text-red-600">News</span>
              </h3>
              <select className={`${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-black'} px-4 py-2 rounded-lg border ${darkMode ? 'border-gray-700' : 'border-gray-300'}`}>
                <option>All Categories</option>
                <option>Today</option>
                <option>This Week</option>
              </select>
            </div>

            <div className="grid gap-6">
              {newsCards.map((news, idx) => (
                <div
                  key={idx}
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
                        {news.summary}
                      </p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500 flex items-center">
                          <Calendar className="w-4 h-4 mr-1" /> {news.time}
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
              ))}
            </div>

            {/* Video Section */}
            <div className="mt-8">
              <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-black'}`}>
                Video <span className="text-red-600">Reports</span>
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[1, 2].map((item) => (
                  <div key={item} className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl overflow-hidden shadow-lg`}>
                    <div className="h-40 bg-gradient-to-br from-purple-600 to-blue-600 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                          <Play className="w-8 h-8 text-white ml-1" />
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <h5 className={`font-bold ${darkMode ? 'text-white' : 'text-black'}`}>Special Report: Analysis</h5>
                      <p className="text-sm text-gray-500 mt-1">5:24 • 12k views</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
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
        </div>
      </main>

      {/* Footer */}
      <footer className={`${darkMode ? 'bg-black' : 'bg-gray-900'} text-white mt-16`}>
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h5 className="font-bold text-lg mb-4">About NewsPortal</h5>
              <p className="text-gray-400 text-sm">Delivering truth and integrity in journalism since 2020.</p>
            </div>
            <div>
              <h5 className="font-bold text-lg mb-4">Quick Links</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-red-500">About Us</a></li>
                <li><a href="#" className="hover:text-red-500">Contact</a></li>
                <li><a href="#" className="hover:text-red-500">Careers</a></li>
                <li><a href="#" className="hover:text-red-500">Advertise</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-lg mb-4">Legal</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-red-500">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-red-500">Terms of Service</a></li>
                <li><a href="#" className="hover:text-red-500">Editorial Policy</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-lg mb-4">Follow Us</h5>
              <div className="flex space-x-3">
                {['F', 'T', 'I', 'L'].map((social, idx) => (
                  <div key={idx} className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                    <span className="font-bold">{social}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            <p>© 2026 NewsPortal. All rights reserved. | Designed with ❤️ for truth seekers</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Home;