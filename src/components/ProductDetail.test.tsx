import { vi, describe, it, expect } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ProductDetail from './ProductDetail';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

const mockProduct = {
    id: '123',
    name: 'Producto de prueba',
    description: 'Descripción de prueba',
};

vi.mock('../api/Products', async () => {
    const actual = await vi.importActual<typeof import('../api/Products')>('../api/Products');
    return {
        ...actual,
        getProduct: vi.fn(() => Promise.resolve(mockProduct)),
    };
});

describe('ProductDetail', () => {
    it('should render the product properly', async () => {
        render(
            <MemoryRouter initialEntries={['/products/123']}>
                <Routes>
                    <Route path="/products/:productId" element={<ProductDetail />} />
                </Routes>
            </MemoryRouter>
        );

        expect(screen.queryByText(/Producto de prueba/i)).not.toBeInTheDocument();

        await waitFor(() => {
            expect(screen.getByText('Producto de prueba')).toBeInTheDocument();
            expect(screen.getByText('Descripción de prueba')).toBeInTheDocument();
        });
    });

    it('should navigate to "/" on back click button', async () => {
        render(
            <MemoryRouter initialEntries={['/products/123']}>
                <Routes>
                    <Route path="/products/:productId" element={<ProductDetail />} />
                </Routes>
            </MemoryRouter>
        );

        await waitFor(() => screen.getByText('VOLVER'));
        fireEvent.click(screen.getByText('VOLVER'));

        expect(mockNavigate).toHaveBeenCalledWith('/');
    });
});
