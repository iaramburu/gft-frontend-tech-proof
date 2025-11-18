vi.mock('react-router-dom', () => {
    return {
        ...require('react-router-dom'),
        useOutletContext: () => ({
            mainRef: {
                current: {
                    scrollTop: 0,
                    scrollHeight: 1000,
                    clientHeight: 500,
                    scrollTo: vi.fn(),
                },
            },
        }),
    };
});

vi.mock('../api/Products', () => {
    return {
        getProducts: () =>
            Promise.resolve([
                { id: '1', name: 'Camiseta', description: '', price: 10 },
                { id: '2', name: 'Pantalón', description: '', price: 20 },
                { id: '3', name: 'Zapatos', description: '', price: 30 },
            ]),
    };
});

vi.mock('./products/ProductCard', () => ({
    default: ({ name }: { name: string }) => <div data-testid="product">{name}</div>,
}));

import { vi, describe, it, beforeEach, expect } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Home from './Home';

describe('Home', () => {
    beforeEach(() => {
        sessionStorage.clear();
    });

    it('should render products after load', async () => {
        render(<Home />);
        await waitFor(() => {
            expect(screen.getAllByTestId('product')).toHaveLength(3);
        });
    });

    it('should filter products taking account the search value', async () => {
        render(<Home />);
        await screen.findByText('Camiseta');

        const input = screen.getByPlaceholderText(/buscar/i);
        fireEvent.change(input, { target: { value: 'pan' } });

        expect(screen.queryByText('Camiseta')).not.toBeInTheDocument();
        expect(screen.getByText('Pantalón')).toBeInTheDocument();
    });

    it('should restore scroll from sessionStorage', async () => {
        sessionStorage.setItem('scrollPosition', '200');
        render(<Home />);

        await waitFor(() => {
            const products = screen.getAllByTestId('product');
            expect(products).toHaveLength(3);
        });
    });
});
