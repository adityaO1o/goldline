
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Refund = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-beige-light to-pink-pastel py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-playfair font-bold text-gray-900 mb-4 animate-fade-in">
            Refund & <span className="text-gold">Cancellation</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Our refund and cancellation policy for artificial jewelry products.
          </p>
        </div>
      </section>

      {/* Refund Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">1. Order Cancellation</h2>
              <p className="text-gray-600 mb-4">
                You can cancel your order under the following conditions:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-6">
                <li>Within 2 hours of placing the order</li>
                <li>Before the order has been processed for manufacturing/customization</li>
                <li>If the order hasn't been shipped</li>
              </ul>
              <p className="text-gray-600 mb-6">
                To cancel your order, please contact us immediately at cgems2024@gmail.com or call us directly.
              </p>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">2. Refund Policy</h2>
              <p className="text-gray-600 mb-4">
                We offer refunds in the following scenarios:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-6">
                <li>Defective or damaged products upon delivery</li>
                <li>Wrong product delivered</li>
                <li>Significant quality issues not matching product description</li>
                <li>Order cancelled within the allowed timeframe</li>
              </ul>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">3. Return Process</h2>
              <p className="text-gray-600 mb-4">
                To initiate a return:
              </p>
              <ol className="list-decimal list-inside text-gray-600 mb-6">
                <li>Contact us within 7 days of delivery</li>
                <li>Provide order details and reason for return</li>
                <li>Share clear photos of the product (if damaged/defective)</li>
                <li>Wait for return authorization</li>
                <li>Pack the item securely in original packaging</li>
                <li>Ship the item to our address (return shipping costs may apply)</li>
              </ol>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">4. Refund Timeline</h2>
              <p className="text-gray-600 mb-4">
                Refund processing times:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-6">
                <li>Order cancellation: 3-5 business days</li>
                <li>Product return (after receiving returned item): 7-10 business days</li>
                <li>Bank processing time: 2-7 business days (varies by bank)</li>
              </ul>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">5. Non-Refundable Items</h2>
              <p className="text-gray-600 mb-4">
                The following items are not eligible for refund:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-6">
                <li>Customized or personalized jewelry</li>
                <li>Items damaged due to misuse or normal wear</li>
                <li>Products returned after 7 days of delivery</li>
                <li>Items without original packaging</li>
              </ul>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">6. Exchange Policy</h2>
              <p className="text-gray-600 mb-6">
                We offer size exchanges for rings within 7 days of delivery. The item must be in original 
                condition and packaging. Exchange shipping costs will be borne by the customer unless the 
                wrong size was sent due to our error.
              </p>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">7. Contact for Returns</h2>
              <p className="text-gray-600 mb-2">
                For all return and refund queries:
              </p>
              <p className="text-gray-600 mb-1">Email: cgems2024@gmail.com</p>
              <p className="text-gray-600 mb-1">Subject: Return/Refund Request - Order #[Your Order Number]</p>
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

export default Refund;
