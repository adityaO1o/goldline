
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Mail, Building, CreditCard, Users } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple form validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Please fill in all fields",
        description: "All fields are required to submit the form.",
        variant: "destructive"
      });
      return;
    }

    // Here you would typically send the form data to your backend
    toast({
      title: "Message sent successfully!",
      description: "We'll get back to you as soon as possible.",
    });

    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-beige-light to-pink-pastel py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-playfair font-bold text-gray-900 mb-4 animate-fade-in">
            Contact <span className="text-gold">Us</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            We'd love to hear from you. Get in touch with us for any inquiries about our jewelry collections.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="animate-fade-in">
              <h2 className="text-3xl font-playfair font-bold text-gray-900 mb-8">Send us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent resize-none"
                    placeholder="Tell us about your inquiry..."
                  />
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-gold hover:bg-gold-dark text-white py-3 rounded-lg font-medium transition-all hover:shadow-lg"
                >
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-3xl font-playfair font-bold text-gray-900 mb-8">Get in Touch</h2>
              
              <div className="space-y-8">
                {/* Company Details */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-4 flex items-center">
                    <Building className="w-5 h-5 text-gold mr-2" />
                    Company Information
                  </h3>
                  <div className="space-y-3 text-gray-600">
                    <p><span className="font-semibold text-gray-900">Name:</span> GOLDLINE INTERTRADE PVT LTD</p>
                    <p><span className="font-semibold text-gray-900">CIN:</span> U51909DL2012PTC241198</p>
                    <p><span className="font-semibold text-gray-900">PAN:</span> AAECG8626R</p>
                  </div>
                </div>

                {/* Contact Details */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-4 flex items-center">
                    <Mail className="w-5 h-5 text-gold mr-2" />
                    Contact Details
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-gray-900">Address</p>
                        <p className="text-gray-600">
                          A.320 ANSAL CHAMBER 1<br />
                          Third Floor, Bhikaji Cama Place<br />
                          New Delhi - 110066
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-gold" />
                      <div>
                        <p className="font-semibold text-gray-900">Email</p>
                        <a href="mailto:cgems2024@gmail.com" className="text-gold hover:text-gold-dark transition-colors">
                          cgems2024@gmail.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Directors */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-4 flex items-center">
                    <Users className="w-5 h-5 text-gold mr-2" />
                    Directors
                  </h3>
                  <div className="space-y-2 text-gray-600">
                    <p>• Sujeet Subhash Goswami</p>
                    <p>• Sanyam Jain</p>
                  </div>
                </div>

                {/* Bank Details */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-4 flex items-center">
                    <CreditCard className="w-5 h-5 text-gold mr-2" />
                    Bank Details
                  </h3>
                  <div className="space-y-3 text-gray-600">
                    <p><span className="font-semibold text-gray-900">Bank:</span> IDFC First Bank</p>
                    <p><span className="font-semibold text-gray-900">Account No:</span> 52808201217</p>
                    <p><span className="font-semibold text-gray-900">IFSC:</span> IDFB0020219</p>
                    <p><span className="font-semibold text-gray-900">Account Type:</span> Current Account</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
