import React, { createContext, useState, useEffect, useContext } from 'react';
import tr from '../data/locales/tr.json';
import en from '../data/locales/en.json';

// Dil Context oluşuu
const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }) => {
    // dil tercihi local storag'dan oku yanii  Ööce tarayıcıdan eski dili okur yok isee Türkçe başlatır

    const [dil, setDil] = useState(() => {
        return localStorage.getItem('dil') || 'tr';
    });


    const ceviriVerisi = dil === 'tr' ? tr : en;


    useEffect(() => {
        localStorage.setItem('dil', dil);
        document.documentElement.lang = dil;
    }, [dil]);


    const diliDegistir = (yeniDil) => {
        setDil(yeniDil);
    };


    const t = (anahtar) => {
        const anahtarlar = anahtar.split('.');
        let deger = ceviriVerisi;

        for (const k of anahtarlar) {
            if (deger && deger[k]) {
                deger = deger[k];
            } else {
                return anahtar;
            }
        }
        return deger;
    };

    return (
        <LanguageContext.Provider value={{ dil, diliDegistir, t }}>
            {children}
        </LanguageContext.Provider>
    );
};
