import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const LanguageSwitcher = () => {
    const { dil, diliDegistir } = useLanguage();

    return (
        <div className="flex items-center space-x-2 bg-lila-light/30 dark:bg-gray-800/50 rounded-lg p-1">
            <button
                onClick={() => diliDegistir('tr')}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition-all duration-300 ${dil === 'tr'
                        ? 'bg-lila dark:bg-lila-dark text-white shadow-sm'
                        : 'text-gray-600 dark:text-gray-400 hover:text-lila-dark'
                    }`}
            >
                TR
            </button>
            <button
                onClick={() => diliDegistir('en')}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition-all duration-300 ${dil === 'en'
                        ? 'bg-lila dark:bg-lila-dark text-white shadow-sm'
                        : 'text-gray-600 dark:text-gray-400 hover:text-lila-dark'
                    }`}
            >
                EN
            </button>
        </div>
    );
};

export default LanguageSwitcher;
