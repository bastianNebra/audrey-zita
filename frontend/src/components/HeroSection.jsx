import React from 'react';
import { MapPin, Mail, ChevronDown } from 'lucide-react';
import { personalInfo } from '../data/mock';
import { Button } from './ui/button';

const HeroSection = () => {
  const scrollToExpertise = () => {
    const element = document.getElementById('expertise');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-cyan-400/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-cyan-500/5 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-cyan-500/5 rounded-full" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-cyan-500/20 rounded-full mb-8">
          <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
          <span className="text-sm text-cyan-400 font-medium">{personalInfo.degree} Medizintechnik</span>
        </div>

        {/* Name */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight">
          {personalInfo.name.split(' ').slice(0, 2).join(' ')}
          <br />
          <span className="text-cyan-400">{personalInfo.name.split(' ').slice(2).join(' ')}</span>
        </h1>

        {/* Title */}
        <p className="text-xl md:text-2xl text-slate-300 mb-6 font-light">
          {personalInfo.title}
        </p>

        {/* Location */}
        <div className="flex items-center justify-center gap-2 text-slate-400 mb-8">
          <MapPin size={18} className="text-cyan-400" />
          <span>{personalInfo.location}</span>
        </div>

        {/* Tagline */}
        <p className="text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          {personalInfo.tagline}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold px-8 py-6 text-base transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/25"
          >
            <Mail size={18} className="mr-2" />
            Kontakt aufnehmen
          </Button>
          <Button
            onClick={scrollToExpertise}
            variant="outline"
            className="border-slate-600 text-slate-300 hover:border-cyan-400 hover:text-cyan-400 px-8 py-6 text-base transition-all duration-300 bg-transparent"
          >
            Mehr erfahren
          </Button>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={scrollToExpertise}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500 hover:text-cyan-400 transition-colors duration-300 animate-bounce"
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
