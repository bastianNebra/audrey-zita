import React from 'react';
import { Briefcase, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { experience } from '../data/mock';
import { Card, CardContent } from './ui/card';

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 text-sm font-semibold tracking-wider uppercase mb-3 block">
            Berufserfahrung
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Praktische Erfahrung
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Erfahrung in renommierten Unternehmen der Medizintechnikbranche
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-cyan-500/20 to-transparent hidden md:block" />

          <div className="space-y-12">
            {experience.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-cyan-500 rounded-full border-4 border-slate-900 hidden md:block z-10" />

                {/* Content */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <Card className="bg-slate-800/50 border-slate-700/50 hover:border-cyan-500/30 transition-all duration-500 hover:shadow-lg hover:shadow-cyan-500/5">
                    <CardContent className="p-6">
                      {/* Header */}
                      <div className={`flex items-start gap-4 mb-4 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                        <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Briefcase className="w-6 h-6 text-cyan-400" />
                        </div>
                        <div className={index % 2 === 0 ? 'md:text-right' : ''}>
                          <h3 className="text-xl font-semibold text-white mb-1">
                            {exp.position}
                          </h3>
                          <p className="text-cyan-400 font-medium">{exp.company}</p>
                        </div>
                      </div>

                      {/* Meta Info */}
                      <div className={`flex flex-wrap gap-4 mb-4 text-sm text-slate-400 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                        <span className="flex items-center gap-1">
                          <MapPin size={14} className="text-cyan-400" />
                          {exp.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar size={14} className="text-cyan-400" />
                          {exp.period}
                        </span>
                      </div>

                      {/* Description */}
                      <p className={`text-slate-300 mb-4 leading-relaxed ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                        {exp.description}
                      </p>

                      {/* Highlights */}
                      <ul className="space-y-2">
                        {exp.highlights.map((highlight, idx) => (
                          <li
                            key={idx}
                            className={`flex items-center gap-2 text-sm text-slate-400 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                          >
                            <CheckCircle2 size={16} className="text-cyan-400 flex-shrink-0" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
