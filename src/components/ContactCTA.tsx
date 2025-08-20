
import { Button } from '@/components/ui/button';
import { ArrowRight, Phone, Mail } from 'lucide-react';

const ContactCTA = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-gold to-gold-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Content */}
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900">
                Ready to Find Your Perfect Piece?
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Want to know more about our collections? Contact us for bespoke 
                jewelry solutions and personalized service.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="bg-gold hover:bg-gold-dark text-white px-8 py-3 rounded-full font-medium transition-all hover:shadow-lg group"
                  onClick={() => window.location.href = '/contact'}
                >
                  Get In Touch
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  variant="outline" 
                  className="border-gold text-gold hover:bg-gold hover:text-white px-8 py-3 rounded-full font-medium transition-all"
                  onClick={() => window.location.href = 'mailto:cgems2024@gmail.com'}
                >
                  <Mail className="mr-2 w-4 h-4" />
                  Email Us
                </Button>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-beige-light rounded-2xl p-6 space-y-4 animate-scale-in">
              <h3 className="text-xl font-playfair font-bold text-gray-900 mb-4">Contact Information</h3>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-gold mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <p className="text-gray-600">cgems2024@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 bg-gold rounded-full mt-1"></div>
                  <div>
                    <p className="font-semibold text-gray-900">Location</p>
                    <p className="text-gray-600 text-sm">
                      A.320 ANSAL CHAMBER 1,<br />
                      Bhikaji Cama Place, New Delhi
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
