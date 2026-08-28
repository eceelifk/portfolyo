import React, { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import projectsData from '../data/projects.json';
import ProjectCard from '../components/ProjectCard';
import Modal from '../components/Modal';
import { Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Projects = () => {
    const { t } = useLanguage();
    const [secilenKategori, setSecilenKategori] = useState("All");
    const [secilenProje, setSecilenProje] = useState(null);

    const kategoriler = useMemo(() => {
        const cats = new Set(projectsData.map(p => p.category));
        return ["All", ...Array.from(cats)];
    }, []);

    const filtrelenenProjeler = useMemo(() => {
        if (secilenKategori === "All") return projectsData;
        return projectsData.filter(p => p.category === secilenKategori);
    }, [secilenKategori]);

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
                    <span className="bg-gradient-to-r from-brand-dark to-brand bg-clip-text text-transparent">
                        {t('projects.title')}
                    </span>
                </h2>
                <div className="w-32 h-1.5 bg-gradient-to-r from-brand to-accent mx-auto rounded-full mb-10"></div>

                <div className="flex flex-wrap justify-center gap-4 overflow-x-auto pb-4 hide-scrollbar">
                    <Filter className="w-5 h-5 text-gray-400 mr-2 md:hidden" />
                    {kategoriler.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSecilenKategori(cat)}
                            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 transform hover:scale-105 border ${
                                secilenKategori === cat
                                ? 'bg-brand text-white border-brand shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                                : 'glass text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-brand/50'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                <AnimatePresence>
                    {filtrelenenProjeler.map(project => (
                        <motion.div 
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            key={project.id}
                        >
                            <ProjectCard
                                proje={project}
                                detayAc={setSecilenProje}
                            />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {filtrelenenProjeler.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-gray-500 dark:text-gray-400 text-lg">Bu kategoride henüz proje bulunmuyor.</p>
                </div>
            )}

            <Modal
                acikMi={!!secilenProje}
                kapat={() => setSecilenProje(null)}
                proje={secilenProje}
            />
        </motion.div>
    );
};

export default Projects;
