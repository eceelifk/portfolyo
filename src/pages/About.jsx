import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import profilVerisi from '../data/profile.json';
import { GraduationCap, Briefcase, BookOpen, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
    const { t, dil } = useLanguage();

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    return (
        <motion.div 
            initial="hidden"
            animate="show"
            variants={containerVariants}
            className="max-w-4xl mx-auto"
        >
            <motion.div variants={itemVariants} className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
                    <span className="bg-gradient-to-r from-brand-dark to-brand bg-clip-text text-transparent">
                        {t('about.title')}
                    </span>
                </h2>
                <div className="w-32 h-1.5 bg-gradient-to-r from-brand to-accent mx-auto rounded-full"></div>
            </motion.div>

            <motion.div variants={itemVariants} className="glass-card rounded-3xl p-8 md:p-10 mb-12">
                <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-6 font-light">
                    {profilVerisi.bio[dil]}
                </p>
                <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed font-light">
                    {t('about.myBio')}
                </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 md:gap-10 mb-10">
                {/* Eğitim */}
                <motion.div variants={itemVariants} className="glass-card rounded-3xl p-8 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 rounded-full blur-2xl transform translate-x-10 -translate-y-10 group-hover:bg-brand/20 transition-all duration-500"></div>
                    <div className="flex items-center mb-8 relative z-10">
                        <div className="p-4 bg-brand/10 dark:bg-brand/20 rounded-2xl mr-5">
                            <GraduationCap className="w-8 h-8 text-brand" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{t('about.education')}</h3>
                    </div>

                    <div className="relative pl-6 border-l-2 border-brand/30 dark:border-brand/20 z-10">
                        <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-brand shadow-[0_0_10px_rgba(168,85,247,0.8)]"></div>
                        <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100">{t('about.department')}</h4>
                        <p className="text-sm text-accent font-semibold mt-1 uppercase tracking-wider">{t('about.year')}</p>
                        <p className="text-gray-600 dark:text-gray-400 mt-2 text-base font-light">{t('about.university')}</p>
                    </div>
                </motion.div>

                {/* Deneyim */}
                <motion.div variants={itemVariants} className="glass-card rounded-3xl p-8 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl transform translate-x-10 -translate-y-10 group-hover:bg-accent/20 transition-all duration-500"></div>
                    <div className="flex items-center mb-8 relative z-10">
                        <div className="p-4 bg-accent/10 dark:bg-accent/20 rounded-2xl mr-5">
                            <Briefcase className="w-8 h-8 text-accent" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{t('about.experience')}</h3>
                    </div>

                    <div className="relative pl-6 border-l-2 border-accent/30 dark:border-accent/20 z-10">
                        <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-accent shadow-[0_0_10px_rgba(236,72,153,0.8)]"></div>
                        <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100">{t('about.journey')}</h4>
                        <p className="text-sm text-brand font-semibold mt-1 uppercase tracking-wider">{t('about.beginning')}</p>
                        {t('about.journeyDesc') && <p className="text-gray-600 dark:text-gray-400 mt-2 text-base font-light">{t('about.journeyDesc')}</p>}
                    </div>
                </motion.div>
            </div>

            {/* Sertifikalar */}
            <motion.div variants={itemVariants} className="glass-card rounded-3xl p-8 md:p-10 mb-10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl transform translate-x-20 -translate-y-20 group-hover:bg-indigo-500/20 transition-all duration-500"></div>
                <div className="flex items-center mb-8 relative z-10">
                    <div className="p-4 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-2xl mr-5">
                        <Award className="w-8 h-8 text-indigo-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{t('about.certificates')}</h3>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6 relative z-10">
                    {t('about.certificatesList', { returnObjects: true }) && Array.isArray(t('about.certificatesList', { returnObjects: true })) ? (
                        t('about.certificatesList', { returnObjects: true }).map((cert, index) => (
                            <div key={index} className="flex items-start bg-white/40 dark:bg-dark-bg/40 p-4 rounded-xl border border-white/50 dark:border-gray-800 backdrop-blur-sm hover:-translate-y-1 transition-transform duration-300">
                                <div className="mt-1.5 w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0 mr-4 shadow-[0_0_8px_rgba(99,102,241,0.8)]"></div>
                                <p className="text-gray-800 dark:text-gray-200 font-medium leading-relaxed">{cert}</p>
                            </div>
                        ))
                    ) : null}
                </div>
            </motion.div>

            {/* İlgi Alanları */}
            <motion.div variants={itemVariants} className="glass-card rounded-3xl p-8 md:p-10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-48 h-48 bg-brand-dark/10 rounded-full blur-3xl transform translate-x-10 -translate-y-10 group-hover:bg-brand-dark/20 transition-all duration-500"></div>
                <div className="flex items-center mb-6 relative z-10">
                    <div className="p-4 bg-brand-dark/10 dark:bg-brand-dark/20 rounded-2xl mr-5">
                        <BookOpen className="w-8 h-8 text-brand-dark" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{t('about.interests')}</h3>
                </div>
                <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed font-light relative z-10">
                    {t('about.interestsDesc')}
                </p>
            </motion.div>
        </motion.div>
    );
};

export default About;
