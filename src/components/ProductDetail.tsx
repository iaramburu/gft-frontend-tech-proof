import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { Product } from '../api/Products';
import { getProduct } from '../api/Products';
import { Panel } from './panel/Panel';

import './ProductDetail.scss';
import { MeasuresPanel } from "./measures-panel/MeasuresPanel";
import { CompositionPanel } from "./composition-panel/CompositionPanel";
import { AvailabilityPanel } from "./availability-panel/AvailabilityPanel";
import { SendPanel } from "./send-panel/SendPanel";

const ProductDetail: React.FC = () => {
    const { productId } = useParams<{ productId: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [panelContent, setPanelContent] = useState<React.ReactNode | null>(null);

    const navigate = useNavigate();

    useEffect(() => {
        if (!productId) return;

        getProduct(productId)
            .then(setProduct)
            .catch((error: unknown) =>
                console.error(`Error retrieving product: ${productId}`, error)
            );
    }, [productId]);

    const backClickHandler = () => {
        navigate('/');
    };

    if (!product) return null;

    const measuresClickHandler = () => {
        setPanelContent(<MeasuresPanel />);
    };

    const availabilityClickHandler = () => {
        setPanelContent(<AvailabilityPanel />);
    };

    const compositionClickHandler = () => {
        setPanelContent(<CompositionPanel />);
    };

    const sendClickHandler = () => {
        setPanelContent(<SendPanel />);
    };

    const closePanel = () => setPanelContent(null);

    return (
        <div className="product-detail-container container">
            <div className="row">
                <div className="col-12 col-md-6 mr-3">
                    <img
                        className="card-img"
                        src={`/assets/products/${product.id}.jpg`}
                        alt={product.name}
                    />
                </div>
                <div className="col-12 col-md-6 mt-3 mt-md-0">
                    <p className="product-detail-container-name">{product.name}</p>
                    <hr />
                    <p className="product-detail-container-desc">{product.description}</p>
                    <br />
                    <p className="product-detail-container-action measures" onClick={() => measuresClickHandler()}>Medidas del producto</p>
                    <p className="product-detail-container-action composition" onClick={() => compositionClickHandler()}>Composición, cuidados & origen</p>
                    <p className="product-detail-container-action availability" onClick={() => availabilityClickHandler()}>Ver disponibilidad en tienda</p>
                    <p className="product-detail-container-action send" onClick={() => sendClickHandler()}>Envíos, cambios y devoluciones</p>
                    <br />
                    <div className="product-detail-container-back">
                        <button className="boton-volver" onClick={backClickHandler}>
                            VOLVER
                        </button>
                    </div>
                </div>
            </div>
            {<Panel content={panelContent} onClose={closePanel} />}
        </div>
    );
};

export default ProductDetail;
