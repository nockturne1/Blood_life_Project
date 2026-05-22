import React from 'react';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-stone-900 pb-8">
          <div className="flex items-center gap-2">
            
            <span className="text-xl font-black text-white tracking-tight"> 
              BLOOD<span className="text-red-600 ml-2">LIFE</span>
            </span>
          </div>
          <div className="flex space-x-6 text-sm font-semibold">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Contact Support</a>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-xs text-stone-600 font-medium">
          <p>© {new Date().getFullYear()} BloodLife Organization. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Designed elegantly utilizing Tailwind + React Grid Systems.</p>
        </div>
      </div>
    </footer>
  );
}