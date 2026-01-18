import React from 'react';

const Footer = ({ darkMode }) => {
  return (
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
  );
};

export default Footer;