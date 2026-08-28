import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import profilVerisi from '../data/profile.json';
import { Download, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
    const { t, dil } = useLanguage();

    return (
        <div className="flex flex-col items-center justify-center min-h-[85vh] text-center px-4">
            <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="mb-10 relative group cursor-pointer"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-accent to-brand rounded-full blur-2xl opacity-40 group-hover:opacity-70 transition-opacity duration-700 animate-pulse-slow"></div>
                <img
                    src={profilVerisi.avatar}
                    alt={profilVerisi.name}
                    className="relative w-52 h-52 md:w-64 md:h-64 rounded-full border-[6px] border-white/50 dark:border-dark-bg/50 backdrop-blur-sm shadow-2xl object-cover transform transition-transform duration-700 group-hover:scale-105"
                />
            </motion.div>

            <motion.h1 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight text-gray-900 dark:text-white"
            >
                {t('hero.greeting')} <span className="bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent">{profilVerisi.name}</span>
            </motion.h1>

            <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-2xl md:text-3xl text-gray-600 dark:text-gray-300 font-light mb-8 tracking-wide"
            >
                {profilVerisi.title[dil]}
            </motion.p>

            <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="max-w-2xl text-gray-500 dark:text-gray-400 mb-12 text-lg md:text-xl leading-relaxed font-light"
            >
                {profilVerisi.bio[dil]}
            </motion.p>

            <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-6 justify-center w-full max-w-xl px-4"
            >
                <a
                    href={profilVerisi.cvFile}
                    download
                    className="flex-1 flex items-center justify-center py-4 px-8 bg-brand text-white rounded-full font-semibold shadow-[0_0_40px_rgba(168,85,247,0.4)] hover:shadow-[0_0_60px_rgba(168,85,247,0.6)] hover:-translate-y-1 transition-all duration-300"
                >
                    <Download className="w-5 h-5 mr-3" />
                    {t('hero.downloadCv')}
                </a>

                <Link
                    to="/iletisim"
                    className="flex-1 flex items-center justify-center py-4 px-8 glass text-gray-900 dark:text-white rounded-full font-semibold hover:-translate-y-1 hover:bg-white/90 dark:hover:bg-white/10 transition-all duration-300 group"
                >
                    {t('hero.contactMe')}
                    <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
            </motion.div>
        </div>
    );
};

export default Home;
