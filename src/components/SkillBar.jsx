import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const PythonIcon = (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2c-3.5 0-4.5 1.5-4.5 3.5V7h6V5.5c0-1.5.5-2 2.5-2h.5V12h-4.5M12 22c3.5 0 4.5-1.5 4.5-3.5V17h-6v1.5c0 1.5-.5 2-2.5 2h-.5V12h4.5" />
        <circle cx="10.5" cy="4.5" r="1" fill="currentColor" stroke="none" />
        <circle cx="13.5" cy="19.5" r="1" fill="currentColor" stroke="none" />
    </svg>
);

const customIcons = { Py: PythonIcon };

const SkillBar = ({ yetenek, delayIndex = 0 }) => {
    const IconComponent = customIcons[yetenek.icon] || Icons[yetenek.icon] || Icons.Circle;

    return (
        <div className="mb-6 group">
            <div className="flex justify-between items-center mb-2">
                <div className="flex items-center text-gray-700 dark:text-gray-200 font-medium">
                    <IconComponent className="w-5 h-5 mr-3 text-brand dark:text-brand-light group-hover:scale-125 transition-transform duration-300" />
                    <span className="tracking-wide text-sm">{yetenek.name}</span>
                </div>
                <span className="text-sm font-bold text-gray-400 dark:text-gray-500">
                    %{yetenek.level}
                </span>
            </div>
            <div className="w-full bg-gray-200/50 dark:bg-gray-800 rounded-full h-2 overflow-hidden shadow-inner border border-gray-300/20 dark:border-gray-700">
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${yetenek.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: delayIndex * 0.1, ease: 'easeOut' }}
                    className="bg-gradient-to-r from-brand-dark via-brand to-accent h-full rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)] relative"
                >
                    <div className="absolute inset-0 bg-white/20 w-full h-full transform -skew-x-12 animate-pulse-slow"></div>
                </motion.div>
            </div>
        </div>
    );
};

export default SkillBar;
