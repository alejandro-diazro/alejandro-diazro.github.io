import React, { useState } from 'react';
import { FaArrowLeft, FaClock } from 'react-icons/fa6';
import MainBanner from './Header/MainBanner';
import { Rich, useLanguage } from '../LanguageContext';
import { localise } from './Portfolio/projectsData';
import blogPosts from './blogData';
import './blog.css';

const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));

const Blog = () => {
    const { t, language } = useLanguage();
    const [selected, setSelected] = useState(null);
    const l = (value) => localise(value, language);

    const formatDate = (iso) =>
        new Date(`${iso}T12:00:00`).toLocaleDateString(language === 'es' ? 'es-ES' : 'en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });

    const select = (post) => {
        setSelected(post);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const meta = (post) => (
        <p className="post-meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">&middot;</span>
            <span><FaClock aria-hidden="true" /> {post.minutes} {t('minRead')}</span>
        </p>
    );

    return (
        <>
            <MainBanner
                title={t('blogTitle')}
                description={selected ? '' : t('blogIntro')}
                showButton={true}
                buttonText={selected ? t('backToBlog') : t('goHome')}
                onButtonClick={selected ? () => select(null) : null}
            />

            {selected ? (
                <article className="portfolio post">
                    {meta(selected)}
                    <h1>{l(selected.title)}</h1>
                    <ul className="tags">
                        {selected.tags.map((tag, i) => <li key={i}>{l(tag)}</li>)}
                    </ul>
                    {selected.content.map((block, i) => {
                        if (block.type === 'h') return <h2 key={i}>{l(block.text)}</h2>;
                        if (block.type === 'list') {
                            return (
                                <ul className="post-list" key={i}>
                                    {block.items.map((item, j) => (
                                        <li key={j}><Rich text={l(item)} /></li>
                                    ))}
                                </ul>
                            );
                        }
                        if (block.type === 'img') {
                            return (
                                <img
                                    key={i}
                                    className="post-image"
                                    src={`${process.env.PUBLIC_URL}${block.src}`}
                                    alt={l(block.alt)}
                                    loading="lazy"
                                />
                            );
                        }
                        if (block.type === 'table') {
                            return (
                                <div className="post-table-wrap" key={i}>
                                    <table className="post-table">
                                        <thead>
                                            <tr>{block.head.map((cell, j) => <th key={j}>{l(cell)}</th>)}</tr>
                                        </thead>
                                        <tbody>
                                            {block.rows.map((row, r) => (
                                                <tr key={r}>{row.map((cell, j) => <td key={j}>{l(cell)}</td>)}</tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            );
                        }
                        return <p key={i}><Rich text={l(block.text)} /></p>;
                    })}
                    <button type="button" className="btn info post-back" onClick={() => select(null)}>
                        <FaArrowLeft aria-hidden="true" /> {t('backToBlog')}
                    </button>
                </article>
            ) : (
                <div className="post-list-grid">
                    {posts.map((post) => (
                        <div
                            key={post.id}
                            className="header-grid-card card post-card"
                            role="button"
                            tabIndex={0}
                            onClick={() => select(post)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    select(post);
                                }
                            }}
                        >
                            {meta(post)}
                            <h3>{l(post.title)}</h3>
                            <ul className="tags">
                                {post.tags.map((tag, i) => <li key={i}>{l(tag)}</li>)}
                            </ul>
                            <p>{l(post.excerpt)}</p>
                            <span className="card-link" aria-hidden="true">{t('readMore')}</span>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
};

export default Blog;
