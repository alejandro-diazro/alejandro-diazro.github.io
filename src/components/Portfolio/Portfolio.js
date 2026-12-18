import React, { useState } from 'react';
import MainBanner from '../Header/MainBanner';
import { useLanguage, Rich } from '../../LanguageContext';
import './portfolio.css';
import projects, { localise } from './projectsData';
import ProjectDetail from './ProjectDetail';

const Portfolio = () => {
    const { t, language } = useLanguage();
    const [selectedProject, setSelectedProject] = useState(null);

    const select = (project) => {
        setSelectedProject(project);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const index = selectedProject ? projects.indexOf(selectedProject) : -1;
    const previous = projects[(index - 1 + projects.length) % projects.length];
    const next = projects[(index + 1) % projects.length];

    return (
        <>
            <MainBanner
                title={t('portfolioTitle')}
                description=""
                showButton={true}
                buttonText={selectedProject ? t('backToPortfolio') : t('goHome')}
                onButtonClick={selectedProject ? () => select(null) : null}
            />

            {selectedProject ? (
                <ProjectDetail
                    project={selectedProject}
                    previous={previous}
                    next={next}
                    onBack={() => select(null)}
                    onSelect={select}
                />
            ) : (
                <>
                    <div className="portfolio about-me">
                        <h2>{t('aboutMe')}</h2>
                        <p><Rich text={t('about1')} /></p>
                        <p><Rich text={t('about2')} /></p>
                    </div>
                    <div className="project-grid">
                        {projects.map((project) => (
                            <div
                                key={project.id}
                                className={`header-grid-card card project-card${project.featured ? ' featured' : ''}`}
                                role="button"
                                tabIndex={0}
                                onClick={() => select(project)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        select(project);
                                    }
                                }}
                            >
                                <img src={project.image} alt={project.title} className={`card-image${project.fit === 'contain' ? ' fit-contain' : ''}`} style={project.imageBackground ? { background: project.imageBackground } : undefined} loading="lazy" />
                                <h3>{project.title}</h3>
                                <ul className="tags">
                                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                                </ul>
                                <p>{localise(project.summary, language)}</p>
                                <span className="card-link" aria-hidden="true">{t('seeMoreProject')}</span>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </>
    );
};

export default Portfolio;
