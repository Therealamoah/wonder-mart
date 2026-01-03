import React from 'react'
import { Link } from 'react-router-dom'

const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="border rounded-lg p-4 text-center"
    >
      <img
        src={category.image}
        alt={category.name}
        className="mx-auto h-24"
      />
      <h3 className="font-bold mt-2">{category.name}</h3>
    </Link>
  )
}

export default CategoryCard
