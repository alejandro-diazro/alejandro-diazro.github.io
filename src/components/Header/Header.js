import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaFileLines, FaXTwitter } from 'react-icons/fa6';
import shelleyManorItem from '../../assets/shelleyManor.jpg';
import keyboardItem from '../../assets/keyboard-logo.png';
import teidokuItem from '../../assets/teidoku.png';
import hicrewItem from '../../assets/hicrew.png';
import archeryItem from '../../assets/archeryscorer.png';
import './header.css'
import { useLanguage } from '../../LanguageContext';
import MainBanner from "./MainBanner";

// `span` is the number of columns on desktop (the grid has 4).
// Rows are designed to add up to 4 columns so the grid never has holes.
const cards = [
    {
        title: 'cardPortfolio',
        description: 'cardPortfolioDesc',
        link: '/portfolio',
        span: 2,
    },
    {
        title: 'cardBlog',
        description: 'cardBlogDesc',
        link: '/blog',
        span: 1,
    },
    {
        title: 'cardJourney',
        description: 'cardJourneyDesc',
        link: '/journey',
        span: 1,
    },
    {
        title: 'cardLastGame',
        description: 'cardLastGameDesc',
        link: 'https://store.steampowered.com/app/2999270/Shelley_Manor/',
        image: shelleyManorItem,
        span: 2,
    },
    {
        title: 'Teidoku',
        description: 'cardTeidokuDesc',
        link: 'https://diazro.itch.io/teidoku',
        image: teidokuItem,
        imageBackground: '#fff5e1',
        fit: 'contain',
        span: 2,
    },
    {
        title: 'cardNextGame',
        description: 'cardNextGameDesc',
        link: 'https://store.steampowered.com/app/3754830/Keyboard_Party/',
        image: keyboardItem,
        imageBackground: '#f0d9a8',
        fit: 'contain',
        span: 2,
    },
    {
        title: 'HiCrew!',
        description: 'cardHicrewDesc',
        link: 'https://alejandro-diazro.github.io/hicrew/',
        image: hicrewItem,
        span: 1,
    },
    {
        title: 'cardArchery',
        description: 'cardArcheryDesc',
        link: 'https://score.arquerosdelcentenero.com/',
        image: archeryItem,
        fit: 'contain',
        span: 1,
    },
    {
        title: 'GitHub',
        link: 'https://github.com/alejandro-diazro',
        icon: FaGithub,
        span: 1,
    },
    {
        title: 'X',
        link: 'https://x.com/DiazroDev',
        icon: FaXTwitter,
        span: 1,
    },
    {
        title: 'LinkedIn',
        link: 'https://www.linkedin.com/in/alejandro-diazro/',
        icon: FaLinkedin,
        span: 1,
    },
    {
        title: 'cardResume',
        link: 'https://alejandro-diazro.github.io/CV.pdf',
        icon: FaFileLines,
        span: 1,
    },
];

const isAbsoluteUrl = (url) => /^https?:\/\//.test(url);

const Header = () => {
    const { t } = useLanguage();

    return (
        <>
            <MainBanner
                title={t('hi')}
                description={t('intro')}
                showButton={false}
            />
            <div className="home-grid">
                {cards.map((card) => {
                    const Icon = card.icon;
                    const title = t(card.title);
                    const linkProps = isAbsoluteUrl(card.link)
                        ? { href: card.link, target: '_blank', rel: 'noopener noreferrer' }
                        : { to: card.link };
                    const LinkTag = isAbsoluteUrl(card.link) ? 'a' : Link;

                    return (
                        <div
                            key={card.title}
                            className={`header-grid-card card home-card span-${card.span}${Icon ? ' compact' : ''}`}
                        >
                            {card.image && (
                                <img
                                    src={card.image}
                                    alt={title}
                                    className={`card-image${card.fit === 'contain' ? ' fit-contain' : ''}`}
                                    style={card.imageBackground ? { background: card.imageBackground } : undefined}
                                    loading="lazy"
                                />
                            )}
                            <div className="home-card-title">
                                {Icon && <Icon className="home-card-icon" aria-hidden="true" />}
                                <h3>{title}</h3>
                            </div>
                            {card.description && <p>{t(card.description)}</p>}
                            <LinkTag {...linkProps} className="card-link" aria-label={title}>
                                {t('seeMore')}
                            </LinkTag>
                        </div>
                    );
                })}
            </div>
        </>
    );
};

export default Header;
