import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';
import { Menu, X } from 'lucide-react'; // Hamburger menü ikonları için

const Navbar = () => {
    const { t } = useLanguage();
    const [menuAcik, setMenuAcik] = useState(false);

    // Aktif link stili
    const linkSinifi = ({ isActive }) =>
        `text-lg font-medium transition-colors ${isActive
            ? 'text-lila-dark dark:text-pink-400 border-b-2 border-lila-dark dark:border-pink-400'
            : 'text-gray-600 dark:text-gray-300 hover:text-lila-dark dark:hover:text-pink-400'
        }`;

    const menuGecis = () => setMenuAcik(!menuAcik);

    return (
        <nav className="bg-white/80 dark:bg-dark-card/80 backdrop-blur-md shadow-sm sticky top-0 z-50 transition-colors duration-300">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <NavLink to="/" className="text-2xl font-bold bg-gradient-to-r from-lila-dark to-pink-500 bg-clip-text text-transparent">
                            EK.
                        </NavLink>
                    </div>

                    {/* Desktop Menü */}
                    <div className="hidden md:flex items-center space-x-8">
                        <NavLink to="/" className={linkSinifi}>{t('nav.home')}</NavLink>
                        <NavLink to="/hakkimda" className={linkSinifi}>{t('nav.about')}</NavLink>
                        <NavLink to="/yetenekler" className={linkSinifi}>{t('nav.skills')}</NavLink>
                        <NavLink to="/projeler" className={linkSinifi}>{t('nav.projects')}</NavLink>
                        <NavLink to="/iletisim" className={linkSinifi}>{t('nav.contact')}</NavLink>

                        <div className="flex items-center space-x-4 border-l border-gray-200 dark:border-gray-700 pl-4">
                            <LanguageSwitcher />
                            <ThemeToggle />
                        </div>
                    </div>

                    {/* Mobile Menü Buton */}
                    <div className="md:hidden flex items-center space-x-4">
                        <LanguageSwitcher />
                        <ThemeToggle />
                        <button
                            onClick={menuGecis}
                            className="text-gray-600 dark:text-gray-300 hover:text-lila-dark focus:outline-none"
                        >
                            {menuAcik ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menü Dropdown */}
                {menuAcik && (
                    <div className="md:hidden pb-4 pt-2 border-t border-gray-100 dark:border-gray-800 animate-fade-in-up">
                        <div className="flex flex-col space-y-3 px-2">
                            <NavLink to="/" onClick={menuGecis} className="text-gray-700 dark:text-gray-300 hover:text-lila-dark dark:hover:text-pink-400 font-medium py-2">{t('nav.home')}</NavLink>
                            <NavLink to="/hakkimda" onClick={menuGecis} className="text-gray-700 dark:text-gray-300 hover:text-lila-dark dark:hover:text-pink-400 font-medium py-2">{t('nav.about')}</NavLink>
                            <NavLink to="/yetenekler" onClick={menuGecis} className="text-gray-700 dark:text-gray-300 hover:text-lila-dark dark:hover:text-pink-400 font-medium py-2">{t('nav.skills')}</NavLink>
                            <NavLink to="/projeler" onClick={menuGecis} className="text-gray-700 dark:text-gray-300 hover:text-lila-dark dark:hover:text-pink-400 font-medium py-2">{t('nav.projects')}</NavLink>
                            <NavLink to="/iletisim" onClick={menuGecis} className="text-gray-700 dark:text-gray-300 hover:text-lila-dark dark:hover:text-pink-400 font-medium py-2">{t('nav.contact')}</NavLink>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
