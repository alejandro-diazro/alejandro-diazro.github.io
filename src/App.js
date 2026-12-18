import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import Header from './components/Header/Header';
import Portfolio from './components/Portfolio/Portfolio';
import Blog from './components/Blog';
import Journey from './components/Journey/Journey';
import ThemeToggle from './components/ThemeToggle';
import LanguageToggle from './components/LanguageToggle';
import { useLanguage } from './LanguageContext';
import './App.css';

const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
};

function App() {
    const { t } = useLanguage();

    return (
        <Router>
            <ScrollToTop />
            <div className="App">
                <div className="topbar">
                    <nav className="site-nav" aria-label="Main">
                        <NavLink to="/" end>{t('navHome')}</NavLink>
                        <NavLink to="/portfolio">{t('navPortfolio')}</NavLink>
                        <NavLink to="/journey">{t('navJourney')}</NavLink>
                        <NavLink to="/blog">{t('navBlog')}</NavLink>
                    </nav>
                    <div className="controls">
                        <LanguageToggle />
                        <ThemeToggle />
                    </div>
                </div>

                <Routes>
                    <Route path="/" element={<Header />} />
                    <Route path="/portfolio" element={<Portfolio />} />
                    <Route path="/journey" element={<Journey />} />
                    <Route path="/blog" element={<Blog />} />
                </Routes>

                <footer className="site-footer">
                    <p>{t('footer')}</p>
                </footer>
            </div>
        </Router>
    );
}

export default App;
