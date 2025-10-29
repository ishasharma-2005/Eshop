import React from 'react';
import ProductCard from './ProductCard';
import './ProductList.css';

function ProductList({ products, addToCart, buyNow }) {
  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
          buyNow={buyNow}
        />
      ))}
    </div>
  );
}

export default ProductList;