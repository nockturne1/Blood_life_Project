import React from 'react';
import { ShieldCheck, Calendar } from 'lucide-react';
import { Link } from 'react-router';

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-r from-stone-950 to-stone-900 text-white overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#dc2626_1px,transparent_1px)] [background-size:16px_16px]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        <div className="space-y-6">
          <span className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-full text-xs font-bold bg-red-600/10 text-red-500 border border-red-600/20 uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
            Donate Blood, Save Life
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white">
            Your Blood Can Bring a <span className="text-red-600">Smile</span> to Someone's Face.
          </h1>
          <p className="text-stone-400 text-lg max-w-xl">
            Every drop matters. Join our campaign to bridging the gap between donors and emergency requests seamlessly across hospitals.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-md font-bold flex items-center gap-2 transition-all shadow-lg shadow-red-600/30">
              <Calendar className="w-5 h-5" /> Book Appointment
            </button>
            <Link to={"/donors"}>
             <button className="border-2 border-stone-700 hover:border-stone-500 text-white hover:bg-stone-800 px-8 py-4 rounded-md font-bold transition-all cursor-pointer">
              Find Donors
            </button>
            </Link>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-red-600/10 absolute -top-4 -left-4 filter blur-3xl animate-blob"></div>
          <div className="w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-red-900/10 absolute -bottom-4 -right-4 filter blur-3xl animate-blob animation-delay-2000"></div>
          
          <div className="relative bg-stone-900 border border-stone-800 p-8 rounded-2xl shadow-2xl max-w-md w-full backdrop-blur-sm">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2 border-b border-stone-800 pb-3">
              <ShieldCheck className="text-red-500" /> Eligibility Checker
            </h3>
            <ul className="space-y-3 text-stone-300 text-sm">
              <li className="flex items-start gap-2">✓ <span className="text-stone-400">Age limit: 18 - 65 years old</span></li>
              <li className="flex items-start gap-2">✓ <span className="text-stone-400">Weight: At least 50 kg</span></li>
              <li className="flex items-start gap-2">✓ <span className="text-stone-400">Hemoglobin concentration: Not less than 12.5 g/dl</span></li>
              <li className="flex items-start gap-2">✓ <span className="text-stone-400">Intervals: Minimum 3-4 months since last donation</span></li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}