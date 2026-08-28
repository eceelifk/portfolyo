import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import ContactForm from '../components/ContactForm';
import { Mail, MapPin, Phone, Github, Linkedin, Instagram } from 'lucide-react';
import profilVerisi from '../data/profile.json';
import { motion } from 'framer-motion';

const Contact = () => {
    const { t, dil } = useLanguage();

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
        >
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
                    <span className="bg-gradient-to-r from-brand-dark to-brand bg-clip-text text-transparent">
                        {t('contact.title')}
                    </span>
                </h2>
                <div className="w-32 h-1.5 bg-gradient-to-r from-brand to-accent mx-auto rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <motion.div 
                        whileHover={{ y: -5 }}
                        className="glass-card p-8 rounded-3xl"
                    >
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">{t('contact.infoTitle')}</h3>

                        <div className="space-y-8">
                            <div className="flex items-center group">
                                <div className="p-4 bg-accent/10 dark:bg-accent/20 rounded-2xl mr-5 group-hover:scale-110 transition-transform duration-300">
                                    <Mail className="w-6 h-6 text-accent" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('contact.emailLabel')}</p>
                                    <p className="font-bold text-gray-900 dark:text-white">{profilVerisi.email}</p>
                                </div>
                            </div>

                            <div className="flex items-center group">
                                <div className="p-4 bg-brand/10 dark:bg-brand/20 rounded-2xl mr-5 group-hover:scale-110 transition-transform duration-300">
                                    <MapPin className="w-6 h-6 text-brand" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('contact.locationLabel')}</p>
                                    <p className="font-bold text-gray-900 dark:text-white">{profilVerisi.location[dil]}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 pt-8 border-t border-gray-200/50 dark:border-gray-700/50">
                            <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 mb-6 uppercase tracking-wider">{t('contact.social')}</h4>
                            <div className="flex space-x-4">
                                {profilVerisi.social.github && (
                                    <a href={profilVerisi.social.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-100 dark:bg-gray-800 rounded-2xl text-gray-700 dark:text-gray-300 hover:bg-brand hover:text-white dark:hover:bg-brand transition-all duration-300 hover:-translate-y-1 shadow-sm">
                                        <Github className="w-6 h-6" />
                                    </a>
                                )}
                                {profilVerisi.social.linkedin && (
                                    <a href={profilVerisi.social.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-100 dark:bg-gray-800 rounded-2xl text-gray-700 dark:text-gray-300 hover:bg-brand hover:text-white dark:hover:bg-brand transition-all duration-300 hover:-translate-y-1 shadow-sm">
                                        <Linkedin className="w-6 h-6" />
                                    </a>
                                )}
                            </div>
                        </div>
                    </motion.div>

                    <motion.div 
                        whileHover={{ y: -5 }}
                        className="glass-card p-8 rounded-3xl relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl transform translate-x-10 -translate-y-10 group-hover:bg-accent/20 transition-all duration-500"></div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white relative z-10">{t('contact.workTogether')}</h3>
                        <p className="opacity-90 text-gray-600 dark:text-gray-300 leading-relaxed font-light relative z-10">
                            {t('contact.workDescription')}
                        </p>
                    </motion.div>
                </div>

                <div className="glass-card p-8 rounded-3xl">
                    <ContactForm />
                </div>
            </div>
        </motion.div>
    );
};

export default Contact;
