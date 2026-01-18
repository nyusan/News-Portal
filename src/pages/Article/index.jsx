import React, { useState, useEffect } from 'react';
import { Menu, Search, User, Bell, Sun, Moon, Calendar, Share2, MessageSquare, ArrowLeft, TrendingUp } from 'lucide-react';

const Article = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [article, setArticle] = useState(null);

  const categories = ["World", "Politics", "Business", "Sports", "Technology", "Entertainment", "Health"];

  const trending = [
    "Election Results Live",
    "Market Analysis 2026",
    "Climate Summit Updates",
    "Tech Innovation Report"
  ];

  useEffect(() => {
    // Fetch article data from API (using first article as example)
    fetch('http://localhost:3001/api/news')
      .then(response => response.json())
      .then(data => {
        if (data.length > 0) {
          const firstArticle = data[0];
          setArticle({
            title: firstArticle.title,
            category: firstArticle.category_name || 'General',
            author: firstArticle.author_name || 'NewsPortal Staff',
            date: firstArticle.published_at ? new Date(firstArticle.published_at).toLocaleDateString() : 'January 13, 2026',
            readTime: '5 min read',
            content: firstArticle.content || 'Article content not available.',
            excerpt: firstArticle.excerpt,
            tags: ['News', 'Current Events', firstArticle.category_name || 'General'],
            image: 'https://via.placeholder.com/800x400'
          });
        }
      })
      .catch(error => {
        console.error('Error fetching article:', error);
        // Fallback to static data
        setArticle({
          title: "Breaking: Major Economic Summit Concludes with Historic Agreements",
          category: "WORLD",
          author: "John Doe",
          date: "January 13, 2026",
          readTime: "5 min read",
          content: `
            <p>In a groundbreaking development, world leaders gathered at the annual Global Economic Summit have reached unprecedented agreements on international trade and climate policies. The summit, held in Geneva, Switzerland, brought together representatives from over 50 countries to address pressing global challenges.</p>

            <p>The key outcomes include:</p>
            <ul>
              <li>A new framework for sustainable trade practices</li>
              <li>Commitment to reduce carbon emissions by 40% by 2030</li>
              <li>Establishment of a global fund for developing nations</li>
            </ul>

            <p>Experts believe these agreements could reshape the global economic landscape for decades to come. "This is not just about economics," said Dr. Maria Sanchez, chief economist at the International Policy Institute. "It's about creating a sustainable future for all humanity."</p>

            <p>The summit also featured innovative discussions on technology's role in economic development, with several countries announcing partnerships in AI and renewable energy research.</p>

            <p>As the world watches these developments unfold, the question remains: will these agreements translate into real action? Only time will tell, but the foundation laid today provides hope for a more equitable and sustainable global economy.</p>
          `,
          tags: ["Economy", "Summit", "Global", "Climate"],
          image: "https://via.placeholder.com/800x400"
        });
      });
  }, []);

  if (!article) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} flex items-center justify-center`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className={`${darkMode ? 'text-white' : 'text-black'}`}>Loading article...</p>
        </div>
      </div>
    );
  }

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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Article */}
          <div className="lg:col-span-2">
            {/* Back Button */}
            <button className={`flex items-center mb-6 ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-black'} transition-colors`}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to News
            </button>

            {/* Article Header */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-8 shadow-lg mb-6`}>
              <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                {article.category}
              </span>
              <h1 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-black'}`}>
                {article.title}
              </h1>
              <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                <div className="flex items-center space-x-4">
                  <span className="flex items-center">
                    <User className="w-4 h-4 mr-1" />
                    {article.author}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {article.date}
                  </span>
                  <span>{article.readTime}</span>
                </div>
                <div className="flex space-x-3">
                  <button className="text-gray-500 hover:text-red-600">
                    <Share2 className="w-5 h-5" />
                  </button>
                  <button className="text-gray-500 hover:text-red-600">
                    <MessageSquare className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Article Image */}
            <div className="mb-6">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-64 md:h-96 object-cover rounded-xl shadow-lg"
              />
            </div>

            {/* Article Content */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-8 shadow-lg mb-6`}>
              <div
                className={`prose prose-lg max-w-none ${darkMode ? 'prose-invert' : ''}`}
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </div>

            {/* Tags */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg mb-6`}>
              <h3 className={`text-lg font-bold mb-3 ${darkMode ? 'text-white' : 'text-black'}`}>Tags</h3>
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag, idx) => (
                  <span key={idx} className="bg-red-600 text-white px-3 py-1 rounded-full text-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Comments Section */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg`}>
              <h3 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-black'}`}>Comments</h3>
              <div className="space-y-4">
                <div className="flex space-x-3">
                  <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">A</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className={`font-semibold ${darkMode ? 'text-white' : 'text-black'}`}>Anonymous User</span>
                      <span className="text-sm text-gray-500">2 hours ago</span>
                    </div>
                    <p className="text-gray-600">Great article! Very informative and well-written.</p>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <textarea
                  placeholder="Add a comment..."
                  className={`w-full p-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} outline-none`}
                  rows="3"
                />
                <button className="mt-3 bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors">
                  Post Comment
                </button>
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

export default Article;