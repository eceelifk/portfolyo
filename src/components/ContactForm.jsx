import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

const ContactForm = () => {
    const { t } = useLanguage();
    const [formVerisi, setFormVerisi] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    }); //Formdaki tüm inputların değerlerini tutar.
    const [durum, setDurum] = useState('idle');
    const veriDegisimi = (e) => {
        const { name, value } = e.target;
        setFormVerisi(prev => ({ ...prev, [name]: value }));
    }; //inputa yazdıkça state’i güncelle

    const formGonder = (e) => {
        e.preventDefault(); //Sayfa yenilenmesin diye
        setDurum('sending');


        setTimeout(() => {
            setDurum('success');
            setFormVerisi({ name: '', email: '', subject: '', message: '' });


            setTimeout(() => setDurum('idle'), 3000);
        }, 1500);
    };

    return (
        <form onSubmit={formGonder} className="bg-white dark:bg-dark-card p-6 md:p-8 rounded-2xl shadow-lg border border-gray-50 dark:border-gray-800">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('contact.name')}
                    </label>
                    <input
                        type="text"
                        name="name"
                        required
                        value={formVerisi.name}
                        onChange={veriDegisimi}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-lila-dark focus:border-transparent outline-none transition-all"
                        placeholder={t('contact.name')}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('contact.email')}
                    </label>
                    <input
                        type="email"
                        name="email"
                        required
                        value={formVerisi.email}
                        onChange={veriDegisimi}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-lila-dark focus:border-transparent outline-none transition-all"
                        placeholder="example@mail.com"
                    />
                </div>
            </div>

            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('contact.subject')}
                </label>
                <input
                    type="text"
                    name="subject"
                    required
                    value={formVerisi.subject}
                    onChange={veriDegisimi}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-lila-dark focus:border-transparent outline-none transition-all"
                />
            </div>

            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('contact.message')}
                </label>
                <textarea
                    name="message"
                    rows="4"
                    required
                    value={formVerisi.message}
                    onChange={veriDegisimi}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-lila-dark focus:border-transparent outline-none transition-all resize-none"
                ></textarea>
            </div>

            <button
                type="submit"
                disabled={durum === 'sending' || durum === 'success'}
                className={`w-full py-3 px-6 rounded-lg font-bold text-white shadow-md transform transition-all hover:translate-y-px ${durum === 'success' ? 'bg-green-500' : 'bg-gradient-to-r from-lila to-pink hover:from-lila-dark hover:to-pink-dark'
                    } disabled:opacity-70 disabled:cursor-not-allowed`}
            >
                {durum === 'sending' ? (
                    <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        {t('contact.sending')}
                    </span>
                ) : durum === 'success' ? (
                    <span className="flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 mr-2" /> {t('contact.success')}
                    </span>
                ) : (
                    <span className="flex items-center justify-center">
                        <Send className="w-5 h-5 mr-2" /> {t('contact.send')}
                    </span>
                )}
            </button>
        </form>
    );
};

export default ContactForm;
