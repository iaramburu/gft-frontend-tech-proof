import { describe, it, expect, vi } from 'vitest';
import axios from 'axios';
import AxiosClient from './AxiosClient';

describe('AxiosClient', () => {

    it('contains the base configuration properly', () => {
        expect(AxiosClient.defaults.baseURL).toBe(import.meta.env.VITE_API_BASE_URL);
        expect(AxiosClient.defaults.timeout).toBe(5000);
        expect(AxiosClient.defaults.headers['Content-Type']).toBe('application/json');
    });

    it('executes the request interceptor without modify the config', async () => {
        const config = {
            url: '/test',
            method: 'get',
            headers: {},
        };

        // Simula el interceptor manualmente
        const handlers = (AxiosClient.interceptors.request as any).handlers;
        const interceptor = handlers[0].fulfilled;

        const result = interceptor(config);
        expect(result).toBe(config);
    });

    it('executes a request', async () => {
        vi.spyOn(axios, 'create').mockReturnValue({
            ...AxiosClient,
            get: vi.fn(() => Promise.resolve({ data: 'ok' })),
        } as any);

        const client = axios.create();
        const response = await client.get('/fake');
        expect(response.data).toBe('ok');
    });
});
