import React, { useContext } from 'react';
import Hero from 'src/components/layout/Hero.jsx';
import CategoryCard from '../components/category/CategoryCard';
import ProductCard from '../components/product/ProductCard';
import Newsletter from '../components/home/Newsletter';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { AppContext } from '../context/AppContext';

export default function Home() {
  const { searchQuery } = useContext(AppContext);
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Hero />
      <section className="py-8">
        <h2 className="text-2xl font-bold text-center mb-6">Shop By Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-7xl mx-auto px-4">
          {categories.map((cat) => <CategoryCard key={cat.slug} category={cat} />)}
        </div>
      </section>
      <section className="py-8 bg-gray-100">
        <h2 className="text-2xl font-bold text-center mb-6">Recommended for You</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto px-4">
          {filteredProducts.slice(0, 4).map((prod) => <ProductCard key={prod.id} product={prod} />)}
        </div>
      </section>
      <section className="py-8">
        <h2 className="text-2xl font-bold text-center mb-6">Trending Near You</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto px-4">
          {filteredProducts.slice(4).map((prod) => <ProductCard key={prod.id} product={prod} />)}
        </div>
      </section>
      <Newsletter />
    </>
  );
}