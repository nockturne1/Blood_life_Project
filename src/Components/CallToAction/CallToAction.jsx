import React from 'react';
import { PhoneCall } from 'lucide-react';

export default function CallToAction() {
  return (
    <section className="bg-red-600 text-white py-16 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,#000_25%,transparent_25%,transparent_50%,#000_50%,#000_75%,transparent_75%,transparent)] bg-[size:40px_40px]"></div>
      <div className="max-w-5xl mx-auto px-4 text-center relative z-10 space-y-6">
        <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
          Are You Ready to Save Lives Today?
        </h2>
        <p className="text-red-100 max-w-2xl mx-auto font-medium">
          Get in touch with our operations center immediately for real-time tracking, urgent blood requests, or hosting a community drive.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <a href="tel:+1234567" className="bg-stone-900 hover:bg-stone-950 px-8 py-4 rounded-md font-bold flex items-center gap-2 transition-all shadow-lg">
            <PhoneCall className="w-5 h-5 text-red-500" /> Call Center Hotline
          </a>
          <button className="bg-white text-red-600 hover:bg-stone-100 px-8 py-4 rounded-md font-bold transition-all cursor-pointer">
            Register as Volunteer
          </button>
        </div>
      </div>
    </section>
  );
}