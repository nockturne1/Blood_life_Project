import React from 'react';
import { Users, Droplet, Award, Building2 } from 'lucide-react';

const stats = [
  { id: 1, label: 'Happy Donors', count: '4,500+', icon: Users, color: 'text-blue-500' },
  { id: 2, label: 'Blood Bags Collected', count: '12,240+', icon: Droplet, color: 'text-red-500' },
  { id: 3, label: 'Hospitals Collaborated', count: '85+', icon: Building2, color: 'text-emerald-500' },
  { id: 4, label: 'Awards Winning', count: '18+', icon: Award, color: 'text-amber-500' },
];

export default function Stats() {
  return (
    <div className="bg-white py-12 border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.id} className="flex items-center gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors">
                <div className={`p-4 bg-stone-100 rounded-lg ${stat.color}`}>
                  <Icon className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-stone-900">{stat.count}</div>
                  <div className="text-xs sm:text-sm font-medium text-stone-500 tracking-wide uppercase">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}