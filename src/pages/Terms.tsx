
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Terms = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-beige-light to-pink-pastel py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-playfair font-bold text-gray-900 mb-4 animate-fade-in">
            Terms & <span className="text-gold">Conditions</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Please read these terms and conditions carefully before using our services.
          </p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">1. Introduction</h2>
              <p className="text-gray-600 mb-6">
                Welcome to Goldline Intertrade. These terms and conditions outline the rules and regulations 
                for the use of our website and services. By accessing this website, we assume you accept these 
                terms and conditions. Do not continue to use our website if you do not agree to take all of the 
                terms and conditions stated on this page.
              </p>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">2. Products and Services</h2>
              <p className="text-gray-600 mb-4">
                We specialize in artificial jewelry products including:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-6">
                <li>Artificial Gold Jewelry</li>
                <li>Fashion Jewelry</li>
                <li>Designer Artificial Pieces</li>
                <li>Traditional Artificial Jewelry</li>
                <li>Artificial Rings and Sets</li>
              </ul>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">3. Ordering Process</h2>
              <p className="text-gray-600 mb-6">
                All orders are processed through direct contact with our team. Customers must contact us via 
                phone, email, or WhatsApp to place orders. We do not accept orders through automated systems. 
                Order confirmation will be provided within 24 hours of contact.
              </p>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">4. Pricing</h2>
              <p className="text-gray-600 mb-6">
                All prices displayed on our website are in Indian Rupees (INR) and are subject to change without 
                prior notice. Prices include applicable taxes unless otherwise specified. Final pricing will be 
                confirmed at the time of order placement.
              </p>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">5. Payment Terms</h2>
              <p className="text-gray-600 mb-4">
                We offer flexible payment options:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-6">
                <li>Full payment at the time of order</li>
                <li>10+1 monthly installment plans (for eligible products)</li>
                <li>50% advance payment with balance on delivery</li>
              </ul>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">6. Product Quality</h2>
              <p className="text-gray-600 mb-6">
                All our artificial jewelry products are made with high-quality materials and craftsmanship. 
                We ensure that each piece meets our quality standards before dispatch. Products are not made 
                from precious metals or genuine gemstones unless specifically mentioned.
              </p>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">7. Limitation of Liability</h2>
              <p className="text-gray-600 mb-6">
                Goldline Intertrade shall not be liable for any indirect, incidental, special, consequential, 
                or punitive damages resulting from your use of our products or services.
              </p>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">8. Contact Information</h2>
              <p className="text-gray-600 mb-2">
                For any questions regarding these terms, please contact us:
              </p>
              <p className="text-gray-600 mb-1">Email: cgems2024@gmail.com</p>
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

export default Terms;
