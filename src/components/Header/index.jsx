import React, { useState } from 'react';
import { Menu, Search, User, Bell, Sun, Moon } from 'lucide-react';

const Header = ({ darkMode, setDarkMode }) => {
  const categories = ["World", "Politics", "Business", "Sports", "Technology", "Entertainment", "Health"];

  return (
    <>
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
    </>
  );
};

export default Header;