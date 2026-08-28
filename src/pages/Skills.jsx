import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import yetenekVerisi from '../data/skills.json';
import SkillBar from '../components/SkillBar';
import { motion } from 'framer-motion';

const Skills = () => {
    const { t } = useLanguage();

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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto"
        >
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
                    <span className="bg-gradient-to-r from-brand-dark to-brand bg-clip-text text-transparent">
                        {t('skills.title')}
                    </span>
                </h2>
                <div className="w-32 h-1.5 bg-gradient-to-r from-brand to-accent mx-auto rounded-full"></div>
            </div>

            <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="grid md:grid-cols-2 gap-8 md:gap-10"
            >
                {yetenekVerisi.map((kategoriGrubu, index) => (
                    <motion.div 
                        variants={itemVariants}
                        key={index} 
                        className="glass-card p-8 rounded-3xl"
                    >
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 pb-4 border-b border-gray-200/50 dark:border-gray-700/50 flex items-center">
                            <span className="w-2 h-8 bg-brand rounded-full mr-4 shadow-[0_0_10px_rgba(168,85,247,0.5)]"></span>
                            {kategoriGrubu.category}
                        </h3>

                        <div className="space-y-2">
                            {kategoriGrubu.items.map((yetenek, skillIndex) => (
                                <SkillBar key={skillIndex} yetenek={yetenek} delayIndex={skillIndex} />
                            ))}
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </motion.div>
    );
};

export default Skills;
