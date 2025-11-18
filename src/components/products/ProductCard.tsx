import React from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import type { Product } from '../../api/Products';
import './ProductCard.scss';

type OutletContextType = {
    mainRef: React.RefObject<HTMLDivElement>;
};

const ProductCard: React.FC<Product> = (product) => {
    const navigate = useNavigate();
    const { mainRef } = useOutletContext<OutletContextType>();

    const cardClickHandler = () => {
        requestAnimationFrame(() => {
            if (mainRef?.current) {
                sessionStorage.setItem('scrollPosition', mainRef.current.scrollTop.toString());
            }

            navigate(`/product/${product.id}`);
        });
    };

    return (
        <div className="card-container col-12 col-sm-6 col-md-4 col-lg-3 mt-3 mr-3" key={product.id}>
            <div className="card" onClick={cardClickHandler}>
                <img
                    className="card-img"
                    src={`/assets/products/${product.id}.jpg`}
                    alt={product.name}
                />
                <div className="card-footer">
                    <p className="card-text">{product.name}</p>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
