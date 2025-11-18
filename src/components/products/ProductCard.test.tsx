const mocks = {
    navigate: vi.fn(),
};

vi.mock('react-router-dom', () => {
    return {
        ...require('react-router-dom'),
        useNavigate: () => mocks.navigate,
        useOutletContext: () => ({
            mainRef: { current: { scrollTop: 123 } },
        }),
    };
});

import { vi, describe, beforeEach, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ProductCard from './ProductCard';

describe('ProductCard', () => {
    const product = {
        id: 'abc123',
        name: 'Test Product',
        description: '',
        price: 0,
    };

    beforeEach(() => {
        sessionStorage.clear();
        mocks.navigate.mockClear();
    });

    it('should render the product card properly', () => {
        render(
            <MemoryRouter>
                <ProductCard {...product} />
            </MemoryRouter>
        );

        const img = screen.getByRole('img', { name: /test product/i });
        expect(img).toHaveAttribute('src', '/assets/products/abc123.jpg');
        expect(screen.getByText('Test Product')).toBeInTheDocument();
    });

    it('should save the scrollTop and navigates click', () => {
        render(
            <MemoryRouter>
                <ProductCard {...product} />
            </MemoryRouter>
        );

        const card = screen.getByRole('img', { name: /test product/i }).closest('.card')!;
        fireEvent.click(card);

        // Esperamos al próximo frame
        return new Promise((resolve) => {
            requestAnimationFrame(() => {
                expect(sessionStorage.getItem('scrollPosition')).toBe('123');
                expect(mocks.navigate).toHaveBeenCalledWith('/product/abc123');
                resolve(undefined);
            });
        });
    });
});
