import React from 'react';
import './Panel.scss';

interface PanelProps {
    content: React.ReactNode;
    onClose: () => void;
}

export const Panel: React.FC<PanelProps> = ({ content, onClose }) => {

    return (
        <div className={`panel ${content === null ? '' : 'show'}`}>
            <div className="panel-overlay" onClick={onClose} />
            <div className="panel-container">
                <div className="panel-close">
                    <button className="close-button" onClick={onClose}>
                        <img src="/assets/close.svg" alt="Close" />
                    </button>
                </div>
                <div className="panel-content">
                    {content}
                </div>
            </div>
        </div>
    )
}
