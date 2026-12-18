import React from 'react';
import MainBanner from '../Header/MainBanner';
import { useLanguage } from '../../LanguageContext';
import { localise } from '../Portfolio/projectsData';
import experience from './experience';
import './journey.css';

const toMonthIndex = (value) => {
    if (!value) {
        const today = new Date();
        return today.getFullYear() * 12 + today.getMonth();
    }
    const [year, month] = value.split('-').map(Number);
    return year * 12 + (month - 1);
};

const Role = ({ role, language, t }) => {
    const l = (value) => localise(value, language);
    const locale = language === 'es' ? 'es-ES' : 'en-GB';

    const formatMonth = (value) => {
        const [year, month] = value.split('-').map(Number);
        return new Date(year, month - 1).toLocaleDateString(locale, { month: 'short', year: 'numeric' });
    };

    // Counts both the first and last month, the same way LinkedIn does
    const formatDuration = (start, end) => {
        const months = toMonthIndex(end) - toMonthIndex(start) + 1;
        const years = Math.floor(months / 12);
        const remainder = months % 12;
        return [
            years && `${years} ${t(years === 1 ? 'year' : 'years')}`,
            remainder && `${remainder} ${t(remainder === 1 ? 'month' : 'months')}`,
        ].filter(Boolean).join(' ');
    };

    const isUpcoming = toMonthIndex(role.start) > toMonthIndex(null);

    return (
        <li className="journey-role">
            <h3>{l(role.title)}</h3>
            <p className="journey-meta">
                {formatMonth(role.start)} - {role.end ? formatMonth(role.end) : t('present')}
                {!isUpcoming && <> · {formatDuration(role.start, role.end)}</>}
                {isUpcoming && <span className="journey-badge">{t('upcoming')}</span>}
            </p>
            {role.type && <p className="journey-meta">{l(role.type)}</p>}
            {role.summary && <p>{l(role.summary)}</p>}
            {role.highlights && (
                <ul className="journey-highlights">
                    {role.highlights.map(([name, text], i) => (
                        <li key={i}><b>{l(name)}:</b> {l(text)}</li>
                    ))}
                </ul>
            )}
            {role.skills && (
                <div className="journey-skills">
                    {role.skills.map((skill, i) => <span key={i}>{l(skill)}</span>)}
                </div>
            )}
        </li>
    );
};

const Journey = () => {
    const { t, language } = useLanguage();
    const l = (value) => localise(value, language);

    const organisationDuration = (roles) => {
        if (roles.length < 2) return '';
        const start = roles.map((role) => role.start).sort()[0];
        const end = roles.some((role) => !role.end) ? null : roles.map((role) => role.end).sort().pop();
        const months = toMonthIndex(end) - toMonthIndex(start) + 1;
        const years = Math.floor(months / 12);
        const remainder = months % 12;
        return ' · ' + [
            years && `${years} ${t(years === 1 ? 'year' : 'years')}`,
            remainder && `${remainder} ${t(remainder === 1 ? 'month' : 'months')}`,
        ].filter(Boolean).join(' ');
    };

    return (
        <>
            <MainBanner
                title={t('journeyTitle')}
                description={t('journeyIntro')}
                showButton={true}
            />

            {experience.map((organisation) => (
                <section className="portfolio journey-organisation" key={organisation.organisation}>
                    <h2>
                        {organisation.link ? (
                            <a href={organisation.link} target="_blank" rel="noopener noreferrer">
                                {organisation.organisation}
                            </a>
                        ) : organisation.organisation}
                    </h2>
                    <p className="journey-meta">
                        {l(organisation.subtitle)}
                        {organisationDuration(organisation.roles)}
                    </p>
                    <ul className="journey-roles">
                        {organisation.roles.map((role) => (
                            <Role role={role} language={language} t={t} key={`${role.start}-${role.title.en}`} />
                        ))}
                    </ul>
                </section>
            ))}
        </>
    );
};

export default Journey;
