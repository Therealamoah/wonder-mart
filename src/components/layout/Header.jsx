import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBagIcon, UserIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { AppContext } from '../../context/AppContext';

export default function Header() {
  const { cart, user, searchQuery, setSearchQuery } = useContext(AppContext);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-primary">
          Swift Mart
        </Link>
        <nav className="hidden md:flex space-x-6">
          <Link to="/products" className="hover:text-primary">Shop</Link>
          <Link to="/categories" className="hover:text-primary">Categories</Link>
          <Link to="/about" className="hover:text-primary">About</Link>
          <Link to="/blog" className="hover:text-primary">Blog</Link>
          <Link to="/contact" className="hover:text-primary">Contact</Link>
        </nav>
        <div className="flex items-center space-x-4">
          <button onClick={() => setIsSearchOpen(!isSearchOpen)}>
            <MagnifyingGlassIcon className="h-6 w-6" />
          </button>
          <Link to="/cart" className="relative">
            <ShoppingBagIcon className="h-6 w-6" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">
                {cartCount}
              </span>
            )}
          </Link>
          <Link to={user ? '/myitems' : '/login'}>
            <UserIcon className="h-6 w-6" />
          </Link>
        </div>
      </div>
      {isSearchOpen && (
        <div className="bg-gray-100 p-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for products..."
            className="w-full p-2 border rounded"
          />
        </div>
      )}
    </header>
  );
}