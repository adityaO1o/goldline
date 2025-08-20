
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Shipping = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-beige-light to-pink-pastel py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-playfair font-bold text-gray-900 mb-4 animate-fade-in">
            Shipping & <span className="text-gold">Delivery</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Fast and secure delivery of your artificial jewelry orders across India.
          </p>
        </div>
      </section>

      {/* Shipping Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">1. Delivery Timeline</h2>
              <div className="bg-beige-light p-6 rounded-xl mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Standard Delivery Times:</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li><strong>Delhi NCR:</strong> 1-2 business days</li>
                  <li><strong>Metro Cities:</strong> 2-4 business days</li>
                  <li><strong>Tier 2 Cities:</strong> 4-6 business days</li>
                  <li><strong>Remote Areas:</strong> 6-8 business days</li>
                </ul>
              </div>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">2. Order Processing</h2>
              <p className="text-gray-600 mb-4">
                Order processing timeline:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-6">
                <li>Order confirmation: Within 2 hours of contact</li>
                <li>Payment verification: 1-2 hours</li>
                <li>Packaging and dispatch: 24-48 hours</li>
                <li>Ready-to-ship items: Same day dispatch (if ordered before 2 PM)</li>
              </ul>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">3. Shipping Methods</h2>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Standard Shipping</h3>
                  <p className="text-gray-600 mb-2">Free for orders above ₹1000</p>
                  <p className="text-gray-600 mb-2">₹50 for orders below ₹1000</p>
                  <p className="text-sm text-gray-500">Delivered via reliable courier partners</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Express Shipping</h3>
                  <p className="text-gray-600 mb-2">₹150 (all orders)</p>
                  <p className="text-gray-600 mb-2">50% faster delivery</p>
                  <p className="text-sm text-gray-500">Priority handling and dispatch</p>
                </div>
              </div>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">4. Delivery Areas</h2>
              <p className="text-gray-600 mb-4">
                We deliver to:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-6">
                <li>All major cities and towns across India</li>
                <li>PIN codes serviceable by our courier partners</li>
                <li>Cash on Delivery available in most locations</li>
                <li>Remote areas (may have extended delivery times)</li>
              </ul>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">5. Order Tracking</h2>
              <p className="text-gray-600 mb-4">
                Stay updated on your order:
              </p>
              <ol className="list-decimal list-inside text-gray-600 mb-6">
                <li>Receive tracking number via SMS/Email after dispatch</li>
                <li>Track your order on courier partner's website</li>
                <li>Get delivery updates via notifications</li>
                <li>Contact us for any tracking issues</li>
              </ol>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">6. Delivery Instructions</h2>
              <p className="text-gray-600 mb-4">
                To ensure smooth delivery:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-6">
                <li>Provide complete and accurate address</li>
                <li>Include landmark for easy location</li>
                <li>Ensure someone is available to receive the package</li>
                <li>Verify your contact number is active</li>
                <li>Check package contents before accepting delivery</li>
              </ul>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">7. Special Delivery Services</h2>
              <div className="bg-gold/10 p-6 rounded-xl mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Premium Delivery</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>White glove delivery for high-value orders</li>
                  <li>Signature confirmation required</li>
                  <li>Insurance coverage included</li>
                  <li>Available for orders above ₹5000</li>
                </ul>
              </div>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">8. Delivery Issues</h2>
              <p className="text-gray-600 mb-4">
                If you face any delivery issues:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-6">
                <li>Contact us immediately</li>
                <li>We'll coordinate with courier partners</li>
                <li>Provide alternative delivery options</li>
                <li>Ensure your order reaches you safely</li>
              </ul>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">9. Contact for Shipping Queries</h2>
              <p className="text-gray-600 mb-2">
                For shipping and delivery support:
              </p>
              <p className="text-gray-600 mb-1">Email: cgems2024@gmail.com</p>
              <p className="text-gray-600 mb-1">Subject: Shipping Query - Order #[Your Order Number]</p>
              <p className="text-gray-600 mb-1">Address: A.320 Ansal Chamber 1, Third Floor, Bhikaji Cama Place, New Delhi - 110066</p>
              
              <p className="text-sm text-gray-500 mt-8">
                Last updated: {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Shipping;
