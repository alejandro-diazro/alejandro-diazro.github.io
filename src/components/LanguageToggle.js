import React from 'react';
import { useLanguage } from '../LanguageContext';

const LanguageToggle = () => {
    const { language, toggleLanguage, t } = useLanguage();

    return (
        <button
            type="button"
            onClick={toggleLanguage}
            className="lang-toggle"
            aria-label={t('switchLanguage')}
            title={t('switchLanguage')}
        >
            <span className={language === 'es' ? 'active' : ''}>ES</span>
            <span className={language === 'en' ? 'active' : ''}>EN</span>
        </button>
    );
};

export default LanguageToggle;
