import React, { useRef } from 'react';
import { Outlet } from 'react-router-dom';

const Body: React.FC = () => {
    const mainRef = useRef<HTMLDivElement>(null);

    return (
        <>
            <header>
                <a href="/">
                    <img alt="logo" src="/assets/gft-logo.svg" />
                </a>
            </header>
            <main ref={mainRef} style={{ overflowY: 'auto', height: '100vh' }}>
                <Outlet context={{ mainRef }} />
            </main>
        </>
    );
};

export default Body;
