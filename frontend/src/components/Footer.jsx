import React, { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubmit = () => {
    if (email) {
      console.log('Email submitted:', email);
      setEmail('');
    }
  };

  return (
    <footer className="bg-black text-white py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Top Section - Let's Talk */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 pb-16 border-b border-gray-800">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 md:mb-0">
            Let's Talk!
          </h2>
          <div className="text-right">
            <p className="text-gray-400 text-sm md:text-base mb-6 max-w-md">
              Ready to take the first step toward realizing your dream project? Contact us today for a consultation and let's turn your vision into a reality.
            </p>
            <button className="bg-white text-black px-6 py-3 font-medium hover:bg-gray-200 transition-colors">
              Build project with us
            </button>
          </div>
        </div>

        {/* Middle Section - Logo and Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 pb-16 border-b border-gray-800">
          {/* Left - Company Info */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-4">LOGO</h3>
            <p className="text-gray-400 text-sm mb-6">
              Designing the Future, One Space at a Time
            </p>
            <p className="text-gray-400 text-sm mb-2">
              F1, Golden Residency, Tavra Rd, Zanor, Bharuch, Gujarat 392011
            </p>
            <p className="text-gray-400 text-sm mb-2">Mail us:</p>
            <p className="text-gray-400 text-sm mb-4">Call us: +91 90235 58013</p>
            
            <nav className="flex flex-col space-y-2 text-sm">
              <a href="#about" className="text-white hover:text-gray-400 transition-colors">
                About
              </a>
              <a href="#services" className="text-white hover:text-gray-400 transition-colors">
                Services
              </a>
              <a href="#testimonials" className="text-white hover:text-gray-400 transition-colors">
                Testimonials
              </a>
              <a href="#contact" className="text-white hover:text-gray-400 transition-colors">
                Contact us
              </a>
            </nav>
          </div>

          {/* Right - Newsletter */}
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl md:text-3xl font-medium mb-6">
              Sign up to receive the latest news and events from us.
            </h3>
            <div className="mb-4">
              <label className="block text-sm mb-2">Your Email*</label>
              <div className="flex gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-transparent border-b border-gray-700 py-2 text-white focus:outline-none focus:border-white transition-colors"
                  placeholder=""
                />
                <button
                  onClick={handleSubmit}
                  className="bg-white text-black px-8 py-2 font-medium hover:bg-gray-200 transition-colors"
                >
                  SEND
                </button>
              </div>
            </div>
            <p className="text-gray-500 text-xs">
              No worries, we don't spam your inbox.
            </p>
          </div>
        </div>

        {/* Bottom Section - Social and Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm">
          <div className="flex items-center gap-6 mb-4 md:mb-0">
            <span className="text-white font-medium">FOLLOW US</span>
            <a href="#instagram" className="text-gray-400 hover:text-white transition-colors">
              Instagram
            </a>
            <a href="#facebook" className="text-gray-400 hover:text-white transition-colors">
              Facebook
            </a>
            <a href="#pintrest" className="text-gray-400 hover:text-white transition-colors">
              Pintrest
            </a>
          </div>
          <p className="text-gray-400 text-xs">
            © 2025 MK. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}