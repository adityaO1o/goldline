
import { Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-playfair font-bold mb-4 text-gold">GOLDLINE INTERTRADE</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1 text-gold flex-shrink-0" />
                <p className="text-sm">
                  A.320 ANSAL CHAMBER 1,<br />
                  Third Floor, Bhikaji Cama Place,<br />
                  New Delhi - 110066
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-gold" />
                <p className="text-sm">cgems2024@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-playfair font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-gold transition-colors">Home</a></li>
              <li><a href="/products" className="text-gray-300 hover:text-gold transition-colors">Products</a></li>
              <li><a href="/gallery" className="text-gray-300 hover:text-gold transition-colors">Gallery</a></li>
              <li><a href="/about" className="text-gray-300 hover:text-gold transition-colors">About</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-gold transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Our Products */}
          <div>
            <h3 className="text-lg font-playfair font-semibold mb-4">Our Products</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>• Artificial Gold Jewelry</li>
              <li>• Fashion Jewelry</li>
              <li>• Designer Artificial Pieces</li>
              <li>• Traditional Jewelry</li>
              <li>• Custom Designs</li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="text-lg font-playfair font-semibold mb-4">Policies</h3>
            <ul className="space-y-2">
              <li><a href="/terms" className="text-gray-300 hover:text-gold transition-colors">Terms & Conditions</a></li>
              <li><a href="/privacy" className="text-gray-300 hover:text-gold transition-colors">Privacy Policy</a></li>
              <li><a href="/refund" className="text-gray-300 hover:text-gold transition-colors">Refund & Cancellation</a></li>
              <li><a href="/shipping" className="text-gray-300 hover:text-gold transition-colors">Shipping & Delivery</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2024 Goldline Intertrade Pvt Ltd. All rights reserved.</p>
          <p className="mt-1">CIN: U51909DL2012PTC241198 | PAN: AAECG8626R</p>
          <p className="mt-2">Specializing in Premium Artificial Jewelry</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
