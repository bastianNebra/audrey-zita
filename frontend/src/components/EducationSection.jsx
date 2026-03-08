import React from 'react';
import { GraduationCap, MapPin, Calendar, BookOpen, Award, Star, Users } from 'lucide-react';
import { education, skills, achievements } from '../data/mock';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

const EducationSection = () => {
  return (
    <section id="education" className="py-24 bg-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 text-sm font-semibold tracking-wider uppercase mb-3 block">
            Ausbildung
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Akademischer Hintergrund
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Solide akademische Grundlage in Medizintechnik und Medizinischer Physik
          </p>
        </div>

        {/* Education Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {education.map((edu) => (
            <Card
              key={edu.id}
              className={`bg-slate-900/50 border-slate-700/50 hover:border-cyan-500/30 transition-all duration-500 group hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/5 ${edu.current ? 'ring-2 ring-cyan-500/30' : ''}`}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/20 transition-colors duration-300">
                    <GraduationCap className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xl font-semibold text-white mb-1 group-hover:text-cyan-400 transition-colors duration-300">
                        {edu.degree}
                      </h3>
                      {edu.current && (
                        <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 text-xs">
                          Aktuell
                        </Badge>
                      )}
                    </div>
                    <p className="text-cyan-400">{edu.institution}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 mb-4 text-sm text-slate-400">
                  <span className="flex items-center gap-1">
                    <MapPin size={14} className="text-cyan-400" />
                    {edu.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} className="text-cyan-400" />
                    {edu.period}
                  </span>
                </div>

                {edu.focus && (
                  <p className="text-slate-300 flex items-start gap-2 mb-2">
                    <BookOpen size={16} className="text-cyan-400 mt-0.5 flex-shrink-0" />
                    {edu.focus}
                  </p>
                )}

                {edu.thesis && (
                  <p className="text-slate-400 text-sm flex items-start gap-2">
                    <Award size={16} className="text-cyan-400 mt-0.5 flex-shrink-0" />
                    {edu.thesis}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Skills Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Software Skills */}
          <Card className="bg-slate-900/50 border-slate-700/50">
            <CardContent className="p-6">
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                Software
              </h4>
              <div className="flex flex-wrap gap-2">
                {skills.software.map((skill, idx) => (
                  <Badge
                    key={idx}
                    variant="secondary"
                    className="bg-slate-800 text-slate-300 border-slate-600 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors duration-300"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Languages */}
          <Card className="bg-slate-900/50 border-slate-700/50">
            <CardContent className="p-6">
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                Sprachen
              </h4>
              <div className="space-y-3">
                {skills.languages.map((lang, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="text-slate-300">{lang.name}</span>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${lang.level === 'Muttersprache' ? 'border-cyan-400 text-cyan-400' : 'border-slate-600 text-slate-400'}`}
                    >
                      {lang.level}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Achievements Section */}
        <div className="mt-16">
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
            <Star className="w-5 h-5 text-cyan-400" />
            Engagement & Exkursionen
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <Card
                key={achievement.id}
                className="bg-slate-900/50 border-slate-700/50 hover:border-cyan-500/30 transition-all duration-300"
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-cyan-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium text-sm mb-1">
                        {achievement.title}
                      </h4>
                      <p className="text-slate-400 text-xs leading-relaxed">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
