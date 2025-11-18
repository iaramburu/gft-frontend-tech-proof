import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Body from './Body';
import Home from './components/Home';
import ProductDetail from './components/ProductDetail';

import './styles/main.scss';

const App: React.FC = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Body />}>
                    <Route index element={<Home />} />
                    <Route path="product/:productId" element={<ProductDetail />} />
                </Route>
            </Routes>
        </Router>
    );
};

export default App;
