import React from 'react'

const Category = () => {
  const { slug } = useParams();
  const categoryProducts = products.filter((p) => p.category === slug);

  return (
    <div className="py-8 max-w-7xl mx-auto px-4">
      <h1 className="text-3xl font-bold mb-6 capitalize">{slug.replace('-', ' ')}</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categoryProducts.map((prod) => <ProductCard key={prod.id} product={prod} />)}
      </div>
    </div>
  );
}

export default Category