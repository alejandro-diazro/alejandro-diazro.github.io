import React, { useContext } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa6';
import { ThemeContext } from '../ThemeContext';
import { useLanguage } from '../LanguageContext';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const { t } = useLanguage();
    const isDark = theme === 'dark';
    const label = isDark ? t('switchToLight') : t('switchToDark');

    return (
        <button
            type="button"
            role="switch"
            aria-checked={isDark}
            onClick={toggleTheme}
            className={`theme-switch ${isDark ? 'is-dark' : 'is-light'}`}
            aria-label={label}
            title={label}
        >
            <FaSun className="switch-icon sun" aria-hidden="true" />
            <FaMoon className="switch-icon moon" aria-hidden="true" />
            <span className="switch-thumb" />
        </button>
    );
};

export default ThemeToggle;
