vi.mock('./AxiosClient', () => {
    return {
        default: {
            get: vi.fn(),
        },
    };
});

import { vi, describe, beforeEach, it, expect } from 'vitest';
import { getProducts, getProduct } from './Products';
import AxiosClient from './AxiosClient';

describe('Products API', () => {
    const mockData = [
        { id: '1', name: 'Camiseta' },
        { id: '2', name: 'Pantalón' },
    ];

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('getProducts from API', async () => {
        vi.mocked(AxiosClient.get).mockResolvedValue({ data: mockData });

        const result = await getProducts();
        expect(AxiosClient.get).toHaveBeenCalledWith('/products');
        expect(result).toEqual(mockData);
    });

    it('getProduct from API', async () => {
        const product = { id: '2', name: 'Pantalón' };
        vi.mocked(AxiosClient.get).mockResolvedValue({ data: product });

        const result = await getProduct('2');
        expect(AxiosClient.get).toHaveBeenCalledWith('/products/2');
        expect(result).toEqual(product);
    });
});
