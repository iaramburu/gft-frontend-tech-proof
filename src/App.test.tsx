import { vi, describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

// Mocks opcionales si quieres aislar los componentes
vi.mock('./components/Home', () => ({
    default: () => <div data-testid="home">Home Component</div>,
}));

vi.mock('./components/ProductDetail', () => ({
    default: () => <div data-testid="product-detail">Product Detail Component</div>,
}));

vi.mock('./Body', () => {
    const { Outlet } = require('react-router-dom');
    return {
        default: () => (
            <div data-testid="layout">
                Layout
                <Outlet />
            </div>
        ),
    };
});

describe('App routing', () => {
    it('should render the Home in the root path', () => {
        window.history.pushState({}, '', '/'); // ✅ cambia la URL antes de renderizar
        render(<App />);
        expect(screen.getByTestId('layout')).toBeInTheDocument();
        expect(screen.getByTestId('home')).toBeInTheDocument();

    });

    it('should render ProductDetail in the path /product/:productId', () => {
        window.history.pushState({}, '', '/product/123');
        render(<App />);
        expect(screen.getByTestId('layout')).toBeInTheDocument();
        expect(screen.getByTestId('product-detail')).toBeInTheDocument();
    });
});
