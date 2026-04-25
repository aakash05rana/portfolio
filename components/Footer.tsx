import React from 'react';
import { Github, Linkedin, Twitter, ArrowUpRight, MapPin } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary dark:bg-black text-white pt-24 pb-12 rounded-t-[3rem] transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-16 mb-20">
          <div>
            <h2 className="font-serif text-5xl md:text-6xl font-bold mb-6">
              Let's build something <span className="text-secondary italic">remarkable</span> together.
            </h2>
            <p className="text-gray-400 text-lg max-w-md mb-8">
              Open for full-time roles, consulting, or interesting collaborations. Let's make something great.
            </p>
            <a
              href={SOCIAL_LINKS.email}
              className="inline-flex items-center px-8 py-4 bg-white text-primary rounded-full font-bold text-lg hover:bg-secondary hover:text-white transition-all"
            >
              Get in Touch <ArrowUpRight className="ml-2" />
            </a>
          </div>

          <div className="flex flex-col justify-end items-start md:items-end">
            <div className="space-y-6">
              <a href={SOCIAL_LINKS.email} className="block text-2xl md:text-3xl font-serif hover:text-secondary transition-colors border-b border-gray-700 pb-2">
                aakash05rana@gmail.com
              </a>
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin size={16} />
                <span>Gurgaon, India</span>
              </div>
              <div className="flex gap-6 md:justify-end">
                <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-transform hover:-translate-y-1">
                  <Github size={28} />
                </a>
                <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-transform hover:-translate-y-1">
                  <Linkedin size={28} />
                </a>
                <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-transform hover:-translate-y-1">
                  <Twitter size={28} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Aakash Rana. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Built with React, Vite & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
