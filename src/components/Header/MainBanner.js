import profileItem from "../../assets/test.jpg";
import React from "react";
import {Link} from "react-router-dom";
import { useLanguage } from "../../LanguageContext";

const MainBanner = ({ title, description, showButton, buttonText, onButtonClick  }) => {
    const { t } = useLanguage();
    const label = buttonText || t('goHome');
    return (
        <div className="header-card card">
            <img src={profileItem} alt="Alejandro Díaz Rodríguez" className="profile-pic" />
            <div className="header-content">
                <h1>{title}</h1>
                <p>{description}</p>
                {showButton && (
                    onButtonClick ? (
                        <button className="btn info" onClick={onButtonClick}>
                            {label}
                        </button>
                    ) : (
                        <Link to="/" className="btn info linkforce">
                            {label}
                        </Link>
                    )
                )}
            </div>
        </div>
    );
};

export default MainBanner;