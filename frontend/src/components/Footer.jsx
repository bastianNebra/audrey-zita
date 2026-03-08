import React from 'react';
import { Heart, ArrowUp, Linkedin, Mail, Github } from 'lucide-react';
import { personalInfo } from '../data/mock';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <p className="text-lg font-semibold text-white mb-2">
              <span className="text-cyan-400">A</span>ZTSANGUE
            </p>
            <p className="text-slate-400 text-sm">
              © {currentYear} {personalInfo.name.split(' ').slice(0, 2).join(' ')}. Alle Rechte vorbehalten.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${personalInfo.email}`}
              className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-slate-700 transition-all duration-300"
              aria-label="E-Mail senden"
            >
              <Mail size={20} />
            </a>
            <a
              href={`https://${personalInfo.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-slate-700 transition-all duration-300"
              aria-label="LinkedIn Profil"
            >
              <Linkedin size={20} />
            </a>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/20 rounded-lg flex items-center justify-center text-cyan-400 hover:bg-cyan-500/20 transition-all duration-300"
            aria-label="Nach oben scrollen"
          >
            <ArrowUp size={20} />
          </button>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 mt-8 pt-8">
          <p className="text-center text-slate-500 text-sm flex items-center justify-center gap-1">
            Designed with <Heart size={14} className="text-cyan-400" /> für Medizintechnik
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
