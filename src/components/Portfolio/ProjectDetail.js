import React from 'react';
import {
    FaArrowLeft,
    FaArrowRight,
    FaArrowUpRightFromSquare,
    FaCalendarDays,
    FaHourglassHalf,
    FaUsers,
} from 'react-icons/fa6';
import { Rich, useLanguage } from '../../LanguageContext';
import { localise } from './projectsData';

const Video = ({ src, title }) => (
    <div className="video-frame">
        <iframe
            src={src}
            title={title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
        />
    </div>
);

const Feature = ({ feature, language, visitLabel }) => {
    const content = (
        <>
            <span className="feature-icon" aria-hidden="true">{feature.icon}</span>
            <h3>{localise(feature.title, language)}</h3>
            <p>{localise(feature.text, language)}</p>
            {feature.url && (
                <span className="feature-visit">
                    {visitLabel} <FaArrowUpRightFromSquare aria-hidden="true" />
                </span>
            )}
        </>
    );

    return feature.url ? (
        <a className="feature-card is-link" href={feature.url} target="_blank" rel="noopener noreferrer">
            {content}
        </a>
    ) : (
        <div className="feature-card">{content}</div>
    );
};

const ProjectDetail = ({ project, previous, next, onBack, onSelect }) => {
    const { language, t } = useLanguage();
    const l = (value) => localise(value, language);

    return (
        <article className="project">
            <header className="project-hero">
                <img src={project.image} alt={project.title} className={`project-cover${project.fit === 'contain' ? ' fit-contain' : ''}`} style={project.imageBackground ? { background: project.imageBackground } : undefined} />
                <div className="project-hero-body">
                    <h2>{project.title}</h2>
                    <ul className="tags">
                        {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                    <ul className="project-meta">
                        <li title={t('team')}><FaUsers aria-hidden="true" /> <span>{l(project.team)}</span></li>
                        <li title={t('duration')}><FaHourglassHalf aria-hidden="true" /> <span>{l(project.duration)}</span></li>
                        <li title={t('dates')}><FaCalendarDays aria-hidden="true" /> <span>{l(project.dates)}</span></li>
                    </ul>
                    {project.links.length > 0 && (
                        <div className="project-links">
                            {project.links.map((link) => (
                                <a key={link.url} className="btn info" href={link.url} target="_blank" rel="noopener noreferrer">
                                    {l(link.label)} <FaArrowUpRightFromSquare aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </header>

            <section className="portfolio">
                <h2>{t('overview')}</h2>
                {project.embed && (
                    <iframe className="itch-embed" src={project.embed.src} title={project.embed.title} loading="lazy" />
                )}
                {project.video && <Video src={project.video.src} title={project.video.title} />}
                {project.about.map((paragraph, i) => (
                    <p key={i}><Rich text={l(paragraph)} /></p>
                ))}
            </section>

            <section className="portfolio">
                <h2>{project.roleHeading ? l(project.roleHeading) : t('myRole')}</h2>
                <p><Rich text={l(project.role)} /></p>
                <div className="feature-grid">
                    {project.features.map((feature, i) => (
                        <Feature key={i} feature={feature} language={language} visitLabel={t('visit')} />
                    ))}
                </div>
            </section>

            {project.gallery && (
                <section className="portfolio">
                    <h2>{t('gallery')}</h2>
                    <div className="galery">
                        {project.gallery.map((image, i) => (
                            <div className="galery-card" key={i}>
                                <img src={image} alt={`${project.title} screenshot ${i + 1}`} loading="lazy" />
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {project.extraVideo && (
                <section className="portfolio">
                    <h2>{l(project.extraVideo.title)}</h2>
                    <Video src={project.extraVideo.src} title={l(project.extraVideo.title)} />
                </section>
            )}

            <nav className="project-nav" aria-label={t('navPortfolio')}>
                <button type="button" className="btn" onClick={() => onSelect(previous)}>
                    <FaArrowLeft aria-hidden="true" /> {previous.title}
                </button>
                <button type="button" className="btn info" onClick={onBack}>
                    {t('backToPortfolio')}
                </button>
                <button type="button" className="btn" onClick={() => onSelect(next)}>
                    {next.title} <FaArrowRight aria-hidden="true" />
                </button>
            </nav>
        </article>
    );
};

export default ProjectDetail;
