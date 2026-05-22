import React from 'react';
// Changed Syringe -> Stethoscope, and made sure all others match Lucide naming
import { Stethoscope, Truck, Activity, Heart, ShieldAlert, Layers } from 'lucide-react';
import ServiceCard from '../ServiceCard/ServiceCard';

const servicesData = [
  {
    title: 'Blood Donation Drive',
    description: 'Regular organized neighborhood blood collection camps offering complete professional support parameters securely.',
    icon: Stethoscope, // Guaranteed valid
  },
  {
    title: 'Emergency Mobilization',
    description: 'Fast active routing channel networks dispatching correct cold chain stored bags straight to requested targets.',
    icon: Truck, // Guaranteed valid
  },
  {
    title: 'Cellular Analysis Labs',
    description: 'Rigorous high tech components breakdown isolating Platelets, Red Blood components and Plasma expertly.',
    icon: Activity, // Guaranteed valid
  },
  {
    title: 'Donor Support Helpdesk',
    description: 'Comprehensive health tracking assessments post donation offering nutrition guidance charts continuously.',
    icon: Heart, // Guaranteed valid
  },
  {
    title: 'Rare Group Mapping',
    description: 'Special active inventory register tracing systems specialized exclusively for negative blood variants.',
    icon: ShieldAlert, // Guaranteed valid
  },
  {
    title: 'Hospital Logistics Sync',
    description: 'Immediate secure digital systems updating clinical groups inventory status monitoring realtime channels.',
    icon: Layers, // Guaranteed valid
  },
];

export default function ServicesGrid() {
  return (
    <section className="bg-stone-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-red-600 uppercase tracking-widest bg-red-50 px-3 py-1 rounded-full">
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight">
            Our Medical & Donation Services
          </h2>
          <div className="w-16 h-1 bg-red-600 mx-auto rounded-full"></div>
          <p className="text-stone-500 text-sm sm:text-base">
            We provide structured healthcare programs ensuring high safety standards and minimal processing latency for clinical blood handling.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, idx) => (
            <ServiceCard 
              key={idx}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </div>

      </div>
    </section>
  );
}