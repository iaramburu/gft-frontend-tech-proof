import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route, useOutletContext } from 'react-router-dom';
import Body from './Body';

describe('Body', () => {
    it('should render header and logo', () => {
        render(
            <MemoryRouter initialEntries={['/']}>
                <Routes>
                    <Route path="/" element={<Body />} />
                </Routes>
            </MemoryRouter>
        );

        expect(screen.getByRole('banner')).toBeInTheDocument();
        expect(screen.getByRole('img', { name: /logo/i })).toBeInTheDocument();
        expect(screen.getByRole('link')).toHaveAttribute('href', '/');
    });

    it('should send mainRef as context to Outlet', () => {
        const Child = () => {
            const { mainRef } = useOutletContext<{ mainRef: React.RefObject<HTMLDivElement> }>();
            return <div data-testid="child" data-ref={!!mainRef.current}></div>;
        };

        render(
            <MemoryRouter initialEntries={['/']}>
                <Routes>
                    <Route path="/" element={<Body />}>
                        <Route index element={<Child />} />
                    </Route>
                </Routes>
            </MemoryRouter>
        );

        expect(screen.getByTestId('child')).toBeInTheDocument();
    });
});
