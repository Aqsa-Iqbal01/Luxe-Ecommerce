'use client';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/images (1).png" alt="LUXE Logo" className="w-10 h-10 object-contain" />
              <div>
                <h3 className="font-bold text-white">LUXE</h3>
                <p className="text-xs text-gray-400">Premium Fashion</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your destination for premium fashion and lifestyle products. Discover curated collections from the world's finest brands.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wide">Shop</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">Women's Collection</a></li>
              <li><a href="#" className="hover:text-white transition">Men's Collection</a></li>
              <li><a href="#" className="hover:text-white transition">Shoes</a></li>
              <li><a href="#" className="hover:text-white transition">Accessories</a></li>
              <li><a href="#" className="hover:text-white transition">Bags</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wide">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition">Shipping Info</a></li>
              <li><a href="#" className="hover:text-white transition">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-white transition">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition">Size Guide</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wide">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <span>📧</span>
                <a href="mailto:support@luxe.com" className="hover:text-white transition">support@luxe.com</a>
              </li>
              <li className="flex items-start gap-2">
                <span>📱</span>
                <a href="tel:+923001234567" className="hover:text-white transition">+92-300-1234567</a>
              </li>
              <li className="flex items-start gap-2">
                <span>📍</span>
                <span>Karachi, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            <div>
              <p className="text-gray-400 text-sm">© 2026 LUXE. All rights reserved.</p>
              <div className="flex gap-4 mt-3 text-xs text-gray-400">
                <a href="#" className="hover:text-white transition">Privacy Policy</a>
                <a href="#" className="hover:text-white transition">Terms of Service</a>
                <a href="#" className="hover:text-white transition">Cookie Policy</a>
              </div>
            </div>

            <div className="flex gap-4 justify-start sm:justify-end">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition text-lg font-bold">
                f
              </a>
              <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition text-lg">
                💬
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-sky-500 transition text-lg font-bold">
                𝕏
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition text-lg font-bold">
                in
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-white">15+</p>
              <p className="text-xs text-gray-400 mt-1">Premium Brands</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">50K+</p>
              <p className="text-xs text-gray-400 mt-1">Happy Customers</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">100%</p>
              <p className="text-xs text-gray-400 mt-1">Authentic</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">24/7</p>
              <p className="text-xs text-gray-400 mt-1">Support</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
