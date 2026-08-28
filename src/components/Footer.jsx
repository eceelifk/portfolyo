import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Github, Linkedin, Instagram, Heart } from 'lucide-react';
import profilVerisi from '../data/profile.json';

const Footer = () => {
    const { t } = useLanguage();
    const yil = new Date().getFullYear();

    return (
        <footer className="bg-lila-light/20 dark:bg-dark-card mt-auto py-8 transition-colors duration-300">
            <div className="container mx-auto px-4 max-w-6xl flex flex-col items-center justify-center space-y-4">

                {/* Sosyal Medya İkonları */}
                <div className="flex space-x-6">
                    {profilVerisi.social.github && (
                        <a href={profilVerisi.social.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-lila-dark dark:text-gray-400 dark:hover:text-pink-400 transition-colors">
                            <Github className="w-6 h-6" />
                        </a>
                    )}
                    {profilVerisi.social.linkedin && (
                        <a href={profilVerisi.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
                            <Linkedin className="w-6 h-6" />
                        </a>
                    )}
                    {profilVerisi.social.instagram && (
                        <a href={profilVerisi.social.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400 transition-colors">
                            <Instagram className="w-6 h-6" />
                        </a>
                    )}
                </div>


                <div className="text-center text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <span>© {yil} {profilVerisi.name}.</span>
                    <span className="hidden sm:inline">Made with <Heart className="w-3 h-3 inline text-pink-500 animate-pulse" /> using React & Tailwind.</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
