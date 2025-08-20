
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Privacy = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-beige-light to-pink-pastel py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-playfair font-bold text-gray-900 mb-4 animate-fade-in">
            Privacy <span className="text-gold">Policy</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Your privacy is important to us. Learn how we collect, use, and protect your information.
          </p>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">1. Information We Collect</h2>
              <p className="text-gray-600 mb-4">
                We collect information you provide directly to us, such as:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-6">
                <li>Name and contact information</li>
                <li>Shipping and billing addresses</li>
                <li>Phone number and email address</li>
                <li>Order and transaction history</li>
                <li>Communication preferences</li>
              </ul>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">2. How We Use Your Information</h2>
              <p className="text-gray-600 mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-6">
                <li>Process and fulfill your orders</li>
                <li>Communicate with you about your orders</li>
                <li>Provide customer service and support</li>
                <li>Send promotional offers (with your consent)</li>
                <li>Improve our products and services</li>
              </ul>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">3. Information Sharing</h2>
              <p className="text-gray-600 mb-6">
                We do not sell, trade, or rent your personal information to third parties. We may share your 
                information only in the following circumstances: with shipping partners for order delivery, 
                with payment processors for transaction processing, or when required by law.
              </p>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">4. Data Security</h2>
              <p className="text-gray-600 mb-6">
                We implement appropriate security measures to protect your personal information against 
                unauthorized access, alteration, disclosure, or destruction. However, no method of transmission 
                over the internet is 100% secure.
              </p>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">5. Cookies and Tracking</h2>
              <p className="text-gray-600 mb-6">
                Our website may use cookies to enhance your browsing experience. Cookies are small files 
                stored on your device that help us improve our website's functionality and remember your 
                preferences.
              </p>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">6. Your Rights</h2>
              <p className="text-gray-600 mb-4">
                You have the right to:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-6">
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Request deletion of your information</li>
                <li>Opt-out of marketing communications</li>
                <li>Data portability</li>
              </ul>

              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">7. Contact Us</h2>
              <p className="text-gray-600 mb-2">
                If you have any questions about this Privacy Policy, please contact us:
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

export default Privacy;
