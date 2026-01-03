export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold mb-4">Swift Mart</h3>
            <p>Fresh groceries delivered fast.</p>
          </div>
          <div>
            <h3 className="font-bold mb-4">Shop</h3>
            <ul>
              <li><a href="/products">All Products</a></li>
              <li><a href="/categories">Categories</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Company</h3>
            <ul>
              <li><a href="/about">About Us</a></li>
              <li><a href="/careers">Careers</a></li>
              <li><a href="/blog">Blog</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Support</h3>
            <ul>
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/help">Help Center</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
        </div>
        <p className="text-center mt-8">&copy; 2026 Swift Mart. All rights reserved.</p>
      </div>
    </footer>
  );
}