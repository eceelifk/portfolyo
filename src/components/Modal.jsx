import React, { useEffect } from 'react';
import { X, Github, ExternalLink, Code } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Modal = ({ acikMi, kapat, proje }) => {
    const { t, dil } = useLanguage();

    // Escape tuşu ile kapatma
    useEffect(() => {
        const escYakalayici = (e) => {
            if (e.key === 'Escape') kapat();
        };
        window.addEventListener('keydown', escYakalayici);
        return () => window.removeEventListener('keydown', escYakalayici);
    }, [kapat]);

    if (!acikMi || !proje) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={kapat}
            ></div>

            {/* Modal Content */}
            <div className="bg-white dark:bg-dark-card w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden relative z-10 transform transition-all scale-100">
                <button
                    onClick={kapat}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white/80 dark:bg-black/50 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                >
                    <X className="w-5 h-5" />
                </button>

                <img
                    src={proje.image}
                    alt={proje.title[dil]}
                    className="w-full h-64 object-cover"
                />

                <div className="p-6 md:p-8">
                    <div className="flex justify-between items-start mb-4">
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-lila-light">
                            {proje.title[dil]}
                        </h2>
                        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-300 border border-pink-200 dark:border-pink-800">
                            {proje.category}
                        </span>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                        {proje.description[dil]}
                    </p>

                    <div className="mb-6">
                        <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                            Kullanılan Teknolojiler
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {proje.technologies.map((tech, idx) => (
                                <span key={idx} className="flex items-center text-sm px-3 py-1 bg-lila-light/20 dark:bg-lila-dark/20 text-lila-dark dark:text-lila-light rounded-md">
                                    <Code className="w-3 h-3 mr-1" /> {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex space-x-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                        {proje.githubUrl && (
                            <a
                                href={proje.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 flex items-center justify-center px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition shadow-md"
                            >
                                <Github className="w-4 h-4 mr-2" /> {t('projects.sourceCode')}
                            </a>
                        )}
                        {proje.demoUrl && (
                            <a
                                href={proje.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 flex items-center justify-center px-4 py-2 bg-gradient-to-r from-lila-dark to-lila text-white rounded-lg hover:opacity-90 transition shadow-md"
                            >
                                <ExternalLink className="w-4 h-4 mr-2" /> {t('projects.liveDemo')}
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Modal;
