import React, { createContext, useContext, useEffect, useState } from 'react';

const BIRTHDAY = { year: 2002, month: 10, day: 7 }; // month is zero-based (November)

export const getAge = (today = new Date()) => {
    let age = today.getFullYear() - BIRTHDAY.year;
    const hadBirthday =
        today.getMonth() > BIRTHDAY.month ||
        (today.getMonth() === BIRTHDAY.month && today.getDate() >= BIRTHDAY.day);
    return hadBirthday ? age : age - 1;
};

const translations = {
    en: {
        navHome: 'Home',
        navPortfolio: 'Portfolio',
        navBlog: 'Blog',
        navJourney: 'Journey',
        footer: 'Made with React by Diazro <3 Tenerife',
        switchToDark: 'Switch to dark theme',
        switchToLight: 'Switch to light theme',
        switchLanguage: 'Cambiar a español',
        hi: 'Hi!',
        intro: 'I am Alejandro, a programmer, and at this moment I’m probably sleeping, programming or studying law.',
        seeMore: 'See more',
        seeMoreProject: 'See project',
        goHome: 'Go to Home',
        backToPortfolio: 'Back to Portfolio',
        cardPortfolio: 'My portfolio',
        cardPortfolioDesc: 'Know more about me and my projects',
        cardBlog: 'Blog',
        cardBlogDesc: 'Sometimes I feel like writing',
        cardTeidokuDesc: 'Sudoku roguelike, play it free on itch.io',
        cardJourney: 'My journey',
        cardJourneyDesc: 'Where I have worked',
        journeyTitle: 'My journey',
        journeyIntro: 'The places I have worked and volunteered, and what I did there.',
        year: 'year',
        years: 'years',
        month: 'month',
        months: 'months',
        present: 'Present',
        upcoming: 'Upcoming',
        cardLastGame: 'My last game',
        cardLastGameDesc: 'Shelley Manor on Steam',
        cardArchery: 'Archery Scorer',
        cardArcheryDesc: 'Web for archery scoring',
        cardHicrewDesc: 'Virtual airline management system website',
        cardNextGame: 'My next game',
        cardNextGameDesc: 'Add it to the wishlist',
        cardResume: 'Resume (CV)',
        portfolioTitle: 'Portfolio',
        aboutMe: 'About Me',
        about1: 'My name is **Alejandro Díaz Rodríguez**, I\'m **{age} years old** and I\'m from Tenerife, in the beautiful **Canary Islands**. I am a videogame programmer, a field in which I find immense satisfaction. Since I was a child, I have felt a deep passion for videogames, and this passion has been divided into two main areas: **gameplay and graphics**.',
        about2: 'I am constantly looking for **new ways to improve my skills and expand my knowledge in the field of game development**, and I am always willing to face new challenges that allow me to grow professionally and contribute to the evolution of this exciting industry.',
        blogTitle: 'Blog',
        blogIntro: 'Thoughts on game development, design and whatever else I feel like writing about.',
        readMore: 'Read post',
        backToBlog: 'Back to Blog',
        minRead: 'min read',
        overview: 'Overview',
        myRole: 'My role in this project',
        gallery: 'Gallery',
        team: 'Team',
        duration: 'Duration',
        dates: 'Dates',
        visit: 'Visit',
    },
    es: {
        navHome: 'Inicio',
        navPortfolio: 'Portfolio',
        navBlog: 'Blog',
        navJourney: 'Trayectoria',
        footer: 'Hecho con React por Diazro <3 Tenerife',
        switchToDark: 'Cambiar a tema oscuro',
        switchToLight: 'Cambiar a tema claro',
        switchLanguage: 'Switch to English',
        hi: '¡Hola!',
        intro: 'Soy Alejandro, programador, y ahora mismo probablemente estoy durmiendo, programando o estudiando Derecho.',
        seeMore: 'Ver más',
        seeMoreProject: 'Ver proyecto',
        goHome: 'Ir al inicio',
        backToPortfolio: 'Volver al portfolio',
        cardPortfolio: 'Mi portfolio',
        cardPortfolioDesc: 'Conoce más sobre mí y mis proyectos',
        cardBlog: 'Blog',
        cardBlogDesc: 'A veces me apetece escribir',
        cardTeidokuDesc: 'Roguelike de sudoku, juégalo gratis en itch.io',
        cardJourney: 'Mi trayectoria',
        cardJourneyDesc: 'Dónde he trabajado',
        journeyTitle: 'Mi trayectoria',
        journeyIntro: 'Los lugares donde he trabajado y colaborado como voluntario, y lo que hice en ellos.',
        year: 'año',
        years: 'años',
        month: 'mes',
        months: 'meses',
        present: 'Actualidad',
        upcoming: 'Próximamente',
        cardLastGame: 'Mi último juego',
        cardLastGameDesc: 'Shelley Manor en Steam',
        cardArchery: 'Archery Scorer',
        cardArcheryDesc: 'Web para puntuar en tiro con arco',
        cardHicrewDesc: 'Sitio web de gestión de aerolíneas virtuales',
        cardNextGame: 'Mi próximo juego',
        cardNextGameDesc: 'Añádelo a tu lista de deseados',
        cardResume: 'Currículum (CV)',
        portfolioTitle: 'Portfolio',
        aboutMe: 'Sobre mí',
        about1: 'Me llamo **Alejandro Díaz Rodríguez**, tengo **{age} años** y soy de Tenerife, en las preciosas **Islas Canarias**. Soy programador de videojuegos, un campo en el que encuentro una enorme satisfacción. Desde pequeño siento una profunda pasión por los videojuegos, y esa pasión se ha dividido en dos áreas principales: **jugabilidad y gráficos**.',
        about2: 'Busco constantemente **nuevas formas de mejorar mis habilidades y ampliar mis conocimientos en el desarrollo de videojuegos**, y siempre estoy dispuesto a afrontar nuevos retos que me permitan crecer profesionalmente y contribuir a la evolución de esta apasionante industria.',
        blogTitle: 'Blog',
        blogIntro: 'Reflexiones sobre desarrollo y diseño de videojuegos, y lo que me apetezca escribir.',
        readMore: 'Leer entrada',
        backToBlog: 'Volver al blog',
        minRead: 'min de lectura',
        overview: 'Resumen',
        myRole: 'Mi papel en este proyecto',
        gallery: 'Galería',
        team: 'Equipo',
        duration: 'Duración',
        dates: 'Fechas',
        visit: 'Visitar',
    },
};

const LanguageContext = createContext();

const getInitialLanguage = () => {
    const saved = localStorage.getItem('language');
    if (saved === 'es' || saved === 'en') return saved;
    return (navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en';
};

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(getInitialLanguage);

    useEffect(() => {
        localStorage.setItem('language', language);
        document.documentElement.lang = language;
    }, [language]);

    const toggleLanguage = () => setLanguage(language === 'en' ? 'es' : 'en');

    const t = (key) =>
        (translations[language][key] ?? translations.en[key] ?? key).replace('{age}', getAge());

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);

// Renders **bold** markers and [text](url) links from a string.
export const Rich = ({ text }) =>
    text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
        const italic = part.match(/^\*([^*]+)\*$/);
        if (italic && !part.startsWith('**')) return <i key={i}>{italic[1]}</i>;
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <b key={i}>{bold[1]}</b>;
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
            const external = /^https?:\/\//.test(link[2]);
            return external
                ? <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">{link[1]}</a>
                : <a key={i} href={link[2]}>{link[1]}</a>;
        }
        return part;
    });
