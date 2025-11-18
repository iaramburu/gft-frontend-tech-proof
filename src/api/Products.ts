import AxiosClient from './AxiosClient';

export type Product = {
    id: string;
    name: string;
    category?: string;
    description?: string;
};

export const getProducts = async (): Promise<Product[]> => {
    const response = await AxiosClient.get<Product[]>('/products');
    return response.data;
};

export const getProduct = async (productId: string): Promise<Product> => {
    const response = await AxiosClient.get<Product>(`/products/${productId}`);
    return response.data;
};
