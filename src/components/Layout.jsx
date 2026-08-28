import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-dark-bg transition-colors duration-500 font-sans relative overflow-hidden">
            {/* Arka Plan Efektleri */}
            <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand/20 dark:bg-brand/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow mix-blend-multiply dark:mix-blend-screen"></div>
            <div className="fixed bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent/20 dark:bg-accent/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow mix-blend-multiply dark:mix-blend-screen" style={{ animationDelay: '2s' }}></div>
            
            <Navbar />
            <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl relative z-10">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
