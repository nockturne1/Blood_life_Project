import React from 'react';
import { FaFacebookF, FaYoutube, FaTwitter } from 'react-icons/fa';

const BloodLifeFooter = () => {
  return (
    <footer className="relative bg-zinc-950 text-zinc-300 font-sans antialiased">
      {/* Zigzag Top Border Edge Simulation */}
      <div 
        className="absolute top-0 left-0 w-full overflow-hidden leading-[0] h-3 bg-zinc-900"
        style={{
          clipPath: 'polygon(0% 0%, 2.5% 100%, 5% 0%, 7.5% 100%, 10% 0%, 12.5% 100%, 15% 0%, 17.5% 100%, 20% 0%, 22.5% 100%, 25% 0%, 27.5% 100%, 30% 0%, 32.5% 100%, 35% 0%, 37.5% 100%, 40% 0%, 42.5% 100%, 45% 0%, 47.5% 100%, 50% 0%, 52.5% 100%, 55% 0%, 57.5% 100%, 60% 0%, 62.5% 100%, 65% 0%, 67.5% 100%, 70% 0%, 72.5% 100%, 75% 0%, 77.5% 100%, 80% 0%, 82.5% 100%, 85% 0%, 87.5% 100%, 90% 0%, 92.5% 100%, 95% 0%, 97.5% 100%, 100% 0%, 100% 100%, 0% 100%)'
        }}
      />

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Left Spacing to match original layout shift */}
        <div className="hidden lg:block lg:col-span-1"></div>

        {/* Section 1: About Brand */}
        <div className="col-span-1 md:col-span-4 lg:col-span-3 flex flex-col justify-between space-y-6">
          <div>
            <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">Blood Life</h2>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
              Blood Life is an automated blood service that connects blood searchers with voluntary blood donors in a moment through SMS and website.
            </p>
          </div>
          
          {/* Social Icons */}
          <div className="flex items-center space-x-5 text-zinc-400">
            <a href="#" className="hover:text-red-500 transition-colors duration-200" aria-label="Facebook">
              <FaFacebookF size={18} />
            </a>
            <a href="#" className="hover:text-red-500 transition-colors duration-200" aria-label="YouTube">
              <FaYoutube size={20} />
            </a>
            <a href="#" className="hover:text-red-500 transition-colors duration-200" aria-label="Twitter">
              <FaTwitter size={18} />
            </a>
          </div>

          {/* Policy Links */}
          <div className="text-xs text-zinc-500 font-medium pt-4">
            <a href="#" className="hover:underline hover:text-zinc-300">Terms & Conditions</a>
            <span className="mx-2 text-zinc-700">|</span>
            <a href="#" className="hover:underline hover:text-zinc-300">Privacy Policy</a>
          </div>
        </div>

        {/* Section 2: Important Links */}
        <div className="col-span-1 md:col-span-4 lg:col-span-4">
          <h3 className="text-xl font-semibold text-white mb-6">Important Links</h3>
          <ul className="space-y-4 text-sm font-medium">
            <li><a href="#" className="hover:text-white transition-colors duration-150">Home</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-150">Add Blood Request</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-150">Search Blood Donors in Bangladesh</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-150">Frequently Asked Questions (FAQs)</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-150">About Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-150">Contact Us</a></li>
          </ul>
        </div>

        {/* Section 3: About Blood */}
        <div className="col-span-1 md:col-span-4 lg:col-span-4">
          <h3 className="text-xl font-semibold text-white mb-6">About Blood</h3>
          <ul className="space-y-4 text-sm font-medium">
            <li><a href="#" className="hover:text-white transition-colors duration-150">What is blood?</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-150">What is blood donation?</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-150">Who can donate blood?</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-150">How often can I donate blood?</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-150">Different Blood Terms</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-150">Different Blood Groups</a></li>
          </ul>
        </div>

      </div>
    </footer>
  );
};

export default BloodLifeFooter;