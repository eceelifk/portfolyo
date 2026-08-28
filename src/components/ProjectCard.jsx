import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const ProjectCard = ({ proje, detayAc }) => {
    const { t, dil } = useLanguage();

    return (
        <motion.div 
            whileHover={{ y: -10 }}
            className="group glass-card rounded-2xl overflow-hidden cursor-pointer"
            onClick={() => detayAc(proje)}
        >
            <div className="relative overflow-hidden h-56">
                <div className="absolute inset-0 bg-brand/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <img
                    src={proje.image}
                    alt={proje.title[dil] || proje.title.tr}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-20 flex items-end p-6">
                    <span className="text-white font-medium px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-sm tracking-wide shadow-lg border border-white/20">
                        {proje.category}
                    </span>
                </div>
            </div>

            <div className="p-6 md:p-8 relative">
                <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent"></div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-brand dark:group-hover:text-brand-light transition-colors">
                    {proje.title[dil]}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-base line-clamp-3 mb-6 font-light leading-relaxed">
                    {proje.description[dil]}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {proje.technologies.slice(0, 4).map((tech, idx) => (
                        <span key={idx} className="text-xs font-medium px-3 py-1.5 bg-gray-100/80 dark:bg-dark-bg/80 text-gray-700 dark:text-gray-300 rounded-lg border border-gray-200 dark:border-gray-700">
                            {tech}
                        </span>
                    ))}
                    {proje.technologies.length > 4 && (
                        <span className="text-xs font-medium px-3 py-1.5 bg-brand/10 text-brand dark:text-brand-light rounded-lg border border-brand/20">
                            +{proje.technologies.length - 4}
                        </span>
                    )}
                </div>

                <div className="flex items-center text-brand font-semibold group-hover:translate-x-2 transition-transform duration-300">
                    {t('projects.viewProject')} <ArrowRight className="w-5 h-5 ml-2" />
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
