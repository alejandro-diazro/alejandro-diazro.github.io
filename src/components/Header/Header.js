import React from 'react';
import { Link } from 'react-router-dom';
import shelleyManorItem from '../../assets/shelleyManor.jpg';
import keyboardItem from '../../assets/keyboard-logo.png';
import teidokuItem from '../../assets/teidoku.png';
import './header.css'
import { useLanguage } from '../../LanguageContext';
import MainBanner from "./MainBanner";

const cards = [
    {
        title: 'cardPortfolio',
        description: 'cardPortfolioDesc',
        link: '/portfolio',
        size: 'medium',
    },
    {
        title: 'cardBlog',
        description: 'cardBlogDesc',
        link: '/blog',
        size: 'small',
    },
    {
        title: 'cardLastGame',
        description: 'cardLastGameDesc',
        link: 'https://store.steampowered.com/app/2999270/Shelley_Manor/',
        image: shelleyManorItem,
        size: 'large',
    },
    {
        title: 'cardArchery',
        description: 'cardArcheryDesc',
        link: 'https://score.arquerosdelcentenero.com/',
        size: 'small',
    },
    {
        title: 'HiCrew!',
        description: 'cardHicrewDesc',
        link: 'https://alejandro-diazro.github.io/hicrew/',
        size: 'small',
    },
    {
        title: 'Teidoku',
        description: 'cardTeidokuDesc',
        link: 'https://diazro.itch.io/teidoku',
        image: teidokuItem,
        size: 'medium',
    },
    {
        title: 'cardNextGame',
        description: 'cardNextGameDesc',
        link: 'https://store.steampowered.com/app/3754830/Keyboard_Party/',
        image: keyboardItem,
        size: 'small',
    },
    {
        title: 'GitHub',
        link: 'https://github.com/alejandro-diazro',
        size: 'small',
    },
    {
        title: 'X',
        link: 'https://x.com/DiazroDev',
        size: 'small',
    },
    {
        title: 'LinkedIn',
        link: 'https://www.linkedin.com/in/alejandro-diazro/',
        size: 'small',
    },
    {
        title: 'cardResume',
        link: 'https://alejandro-diazro.github.io/CV.pdf',
        size: 'small',
    },
    {
        title: 'cardJourney',
        description: 'cardJourneyDesc',
        link: '/journey',
        size: 'small',
    },

];

const Header = () => {
    const { t } = useLanguage();
    const isAbsoluteUrl = (url) => {
        return /^https?:\/\//.test(url);
    };

    return (
        <>
            <MainBanner
                title={t('hi')}
                description={t('intro')}
                showButton={false}
            />
                <div className="header-grid">
                    {cards.map((card, index) => (
                        <div
                            key={index}
                            className={`header-grid-card card ${card.size === 'large' ? 'large' : card.size === 'medium' ? 'medium' : 'small'}`}
                        >
                            {card.image && (
                                <img src={card.image} alt={t(card.title)} className="card-image"/>
                            )}
                            <h3>{t(card.title)}</h3>
                            {card.description && <p>{t(card.description)}</p>}
                            {isAbsoluteUrl(card.link) ? (
                                <a href={card.link} target="_blank" rel="noopener noreferrer" className="card-link">
                                    {t('seeMore')}
                                </a>
                            ) : (
                                <Link to={card.link} className="card-link">
                                    {t('seeMore')}
                                </Link>
                            )}
                        </div>
                    ))}
                </div>
            </>
            );
            };

            export default Header;