import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun } from 'lucide-react';

const ThemeToggle = () => {
    const { tema, temayiDegistir } = useTheme();

    return (
        <button
            onClick={temayiDegistir}
            className="p-2 rounded-full transition-colors duration-300 hover:bg-lila-light dark:hover:bg-dark-card focus:outline-none"
            aria-label="Temayı Değiştir"
        >
            {tema === 'light' ? (
                <Moon className="w-5 h-5 text-lila-dark" />
            ) : (
                <Sun className="w-5 h-5 text-yellow-400" />
            )}
        </button>
    );
};

export default ThemeToggle;
