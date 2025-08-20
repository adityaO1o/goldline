import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Award, Users, Gem, Shield, Calendar, MapPin } from 'lucide-react';

const About = () => {
  const stats = [
    { number: "12+", label: "Years of Excellence" },
    { number: "1000+", label: "Happy Customers" },
    { number: "500+", label: "Unique Designs" },
    { number: "100%", label: "Quality Assured" }
  ];

  const values = [
    {
      icon: Award,
      title: "Quality Craftsmanship",
      description: "Every piece is meticulously crafted by skilled artisans who understand the art of jewelry making."
    },
    {
      icon: Shield,
      title: "Trust & Reliability",
      description: "Built on a foundation of trust, we ensure transparency in all our business dealings."
    },
    {
      icon: Gem,
      title: "Premium Materials",
      description: "We use the finest artificial stones, metals, and materials to create stunning jewellery that is both durable and beautiful."
    },
    {
      icon: Users,
      title: "Customer First",
      description: "Our customers are at the heart of everything we do, ensuring their satisfaction is our priority."
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-beige-light to-pink-pastel py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-playfair font-bold text-gray-900 mb-6">
                Our <span className="text-gold">Story</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-6">
                Since 2012, Goldline Intertrade Pvt Ltd has been crafting exceptional <b>artificial jewellery</b> that celebrates life's precious moments. 
                Our journey began with a simple vision: to create beautiful, high-quality artificial jewellery that everyone can treasure and afford.
              </p>
              <div className="mt-4 p-4 bg-gold/10 border-l-4 border-gold text-gold font-semibold rounded-lg shadow-sm">
                <span>
                  <b>Note:</b> We specialize exclusively in <b>artificial jewellery</b> — all our products are made with premium imitation stones, metals, and materials. 
                  This means you get the look and feel of luxury jewellery at a fraction of the cost, with no use of real gold, diamonds, or precious stones.
                </span>
              </div>
              <div className="flex items-center space-x-4 text-gray-600 mt-6">
                <Calendar className="w-5 h-5 text-gold" />
                <span>Established in 2012</span>
              </div>
            </div>
            
            <div className="animate-scale-in">
              <img
                src="/images/about.jpg"
                alt="Our artificial jewelry collection"
                className="w-full h-96 object-cover rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl md:text-4xl font-playfair font-bold text-gold mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section: Artificial Jewellery Highlight */}
      <section className="py-10 bg-beige-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900">Why Choose Artificial Jewellery?</h2>
          <p className="text-base md:text-lg text-gray-700">
            Artificial jewellery offers the beauty and elegance of traditional ornaments at a fraction of the cost. 
            Our products are <b>hypoallergenic, lightweight, and crafted to last</b>, making them perfect for weddings, parties, and daily wear. 
            Discover the freedom to experiment with styles without compromising on quality or budget.
          </p>
          <div className="mt-4 text-gold font-semibold">
            <b>All jewellery displayed and sold by Goldline Intertrade Pvt Ltd is artificial and imitation, not made from real gold, diamonds, or precious stones.</b>
          </div>
        </div>
      </section>

      {/* Company Details */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Company Information */}
            <div className="animate-fade-in">
              <h2 className="text-3xl font-playfair font-bold text-gray-900 mb-8">Company Information</h2>
              
              <div className="bg-white rounded-2xl p-8 shadow-lg space-y-6">
                <div>
                  <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-4">Legal Details</h3>
                  <div className="space-y-3 text-gray-600">
                    <p><span className="font-semibold text-gray-900">Company Name:</span> GOLDLINE INTERTRADE PVT LTD</p>
                    <p><span className="font-semibold text-gray-900">CIN:</span> U51909DL2012PTC241198</p>
                    <p><span className="font-semibold text-gray-900">PAN:</span> AAECG8626R</p>
                    <p><span className="font-semibold text-gray-900">Nature of Business:</span> Gems, Stones, <b>Artificial Jewellery</b></p>
                  </div>
                </div>
                <div className="border-t pt-6">
                  <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-4">Our Location</h3>
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                    <div className="text-gray-600">
                      <p>A.320 ANSAL CHAMBER 1</p>
                      <p>Third Floor, Bhikaji Cama Place</p>
                      <p>New Delhi - 110066</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Leadership */}
            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-3xl font-playfair font-bold text-gray-900 mb-8">Our Leadership</h2>
              
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-gold to-gold-light rounded-full flex items-center justify-center">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-playfair font-bold text-gray-900">Sujeet Subhash Goswami</h3>
                      <p className="text-gold font-semibold">Director</p>
                      <p className="text-gray-600 text-sm">Leading with vision and expertise in artificial jewelry craftsmanship</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-gold to-gold-light rounded-full flex items-center justify-center">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-playfair font-bold text-gray-900">Sanyam Jain</h3>
                      <p className="text-gold font-semibold">Director</p>
                      <p className="text-gray-600 text-sm">Driving innovation and business excellence in the artificial jewellery industry</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-playfair font-bold text-gray-900 mb-4">
              Our <span className="text-gold">Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do and make us who we are.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="text-center group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-gold to-gold-light rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-playfair font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Artificial Jewellery Disclaimer */}
      <section className="py-8 bg-gold/10">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-base md:text-lg text-gold font-semibold">
            <b>Disclaimer:</b> Goldline Intertrade Pvt Ltd deals exclusively in artificial jewellery. All items are imitation and not made from real gold, diamonds, or precious stones. 
            Our focus is on delivering high-quality, stylish, and affordable artificial jewellery for every occasion.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
