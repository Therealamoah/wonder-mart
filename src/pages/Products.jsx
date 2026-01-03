import React from 'react'
import { products } from '../data/products';
import ProductCard from '../components/product/ProductCard';

const Products = () => {
  return (
    <div className="py-8 max-w-7xl mx-auto px-4">
      <h1 className="text-3xl font-bold mb-6">All Products</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((prod) => <ProductCard key={prod.id} product={prod} />)}
      </div>
    </div>
  );
}

export default Products