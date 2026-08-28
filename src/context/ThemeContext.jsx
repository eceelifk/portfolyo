import React, { createContext, useState, useEffect, useContext } from 'react';


const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {

    const [tema, setTema] = useState(() => {
        return localStorage.getItem('tema') || 'light';
    }); //Sayfa yenilense bile:
     //tarayıcıdan eski tema okunur  yoksa light ile


    useEffect(() => {
        const root = window.document.documentElement;
        if (tema === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
        localStorage.setItem('tema', tema);
    }, [tema]);

    const temayiDegistir = () => {
        setTema((oncekiTema) => (oncekiTema === 'light' ? 'dark' : 'light'));
    };

    return (
        <ThemeContext.Provider value={{ tema, temayiDegistir }}>
            {children}
        </ThemeContext.Provider>
    );
};
