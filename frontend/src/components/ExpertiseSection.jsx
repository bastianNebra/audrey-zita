import React from 'react';
import { FileCheck, Cpu, Monitor, Users, ArrowRight } from 'lucide-react';
import { expertise } from '../data/mock';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const iconMap = {
  FileCheck: FileCheck,
  Cpu: Cpu,
  Monitor: Monitor,
  Users: Users,
};

const ExpertiseSection = () => {
  return (
    <section id="expertise" className="py-24 bg-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 text-sm font-semibold tracking-wider uppercase mb-3 block">
            Kompetenzen
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Fachliche Expertise
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Umfassende Kenntnisse in regulatorischen Anforderungen, technischen Analysemethoden und medizinischen Geräten
          </p>
        </div>

        {/* Expertise Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertise.map((item, index) => {
            const IconComponent = iconMap[item.icon];
            return (
              <Card
                key={item.id}
                className="bg-slate-900/50 border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500 group hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/10"
              >
                <CardHeader className="pb-4">
                  <div className="w-14 h-14 bg-cyan-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-cyan-500/20 transition-colors duration-300">
                    {IconComponent && (
                      <IconComponent className="w-7 h-7 text-cyan-400" />
                    )}
                  </div>
                  <CardTitle className="text-xl text-white group-hover:text-cyan-400 transition-colors duration-300">
                    {item.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-400 text-sm mb-5 leading-relaxed">
                    {item.description}
                  </p>
                  <ul className="space-y-2">
                    {item.items.map((skill, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-3 text-slate-300 text-sm"
                      >
                        <ArrowRight size={14} className="text-cyan-400 flex-shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
