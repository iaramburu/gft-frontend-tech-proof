import React, { useState, useEffect } from 'react';
import type { ChangeEvent } from 'react';
import { useOutletContext } from 'react-router-dom';
import ProductCard from './products/ProductCard';
import type { Product } from '../api/Products';
import { getProducts } from '../api/Products';
import './Home.scss';

type OutletContextType = {
    mainRef: React.RefObject<HTMLDivElement>;
};

const Home: React.FC = () => {
    const { mainRef } = useOutletContext<OutletContextType>();
    const [products, setProducts] = useState<Product[]>([]);
    const [searchValue, setSearchValue] = useState<string>('');
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

    useEffect(() => {
        getProducts()
            .then((data: Product[] | undefined) => setProducts(data || []))
            .catch((error: unknown) => console.error('Error retrieving products:', error));
    }, []);

    useEffect(() => {
        setFilteredProducts(products);
    }, [products]);

    useEffect(() => {
        const saved = sessionStorage.getItem('scrollPosition');
        if (!mainRef?.current || !saved) return;

        const target = parseInt(saved, 10);
        let attempts = 0;

        const tryScroll = () => {
            const el = mainRef.current!;
            const maxScroll = el.scrollHeight - el.clientHeight;

            if (maxScroll >= target || attempts > 10) {
                el.scrollTo({ top: target, behavior: 'auto' });
                sessionStorage.removeItem('scrollPosition');
            } else {
                attempts++;
                setTimeout(tryScroll, 50);
            }
        };

        tryScroll();
    }, [mainRef, products]);

    const inputChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchValue(value);

        if (value.length >= 1) {
            setFilteredProducts(
                products.filter((p) =>
                    p.name.toLowerCase().includes(value.toLowerCase())
                )
            );
        } else {
            setFilteredProducts(products);
        }
    };

    return (
        <div className="home-container container">
            <div className="row">
                <div className="col-12 col-sm-6"></div>
                <div className="col-12 col-sm-6">
                    <input placeholder="BUSCAR" value={searchValue} onChange={inputChangeHandler} />
                </div>
            </div>
            <div className="row">
                {filteredProducts.map((product) => (
                    <ProductCard key={product.id} {...product} />
                ))}
            </div>
        </div>
    );
};

export default Home;
