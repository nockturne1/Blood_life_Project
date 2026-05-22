import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function ServiceCard({ title, description, icon: Icon }) {
  return (
    <div className="group bg-white rounded-xl border border-stone-200/80 p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-red-500/20 relative overflow-hidden flex flex-col justify-between">
      {/* Accent hover corner element */}
      <div className="absolute top-0 right-0 w-16 h-16 bg-red-500/5 rounded-bl-full transition-all duration-300 group-hover:w-20 group-hover:h-20 group-hover:bg-red-600"></div>
      
      <div>
        <div className="w-14 h-14 bg-red-50 text-red-600 rounded-lg flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-red-600 group-hover:text-white shadow-inner">
          <Icon className="w-7 h-7" />
        </div>
        
        <h3 className="text-xl font-bold text-stone-900 mb-3 group-hover:text-red-600 transition-colors">
          {title}
        </h3>
        
        <p className="text-stone-500 text-sm leading-relaxed mb-6">
          {description}
        </p>
      </div>

      <div className="flex items-center gap-1 text-sm font-bold text-stone-800 group-hover:text-red-600 group-hover:gap-2 transition-all cursor-pointer pt-2">
        Read More <ArrowRight className="w-4 h-4" />
      </div>
    </div>
  );
}