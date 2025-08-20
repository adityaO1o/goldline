
import { Award, Users, Gem, Shield } from 'lucide-react';

const AboutSection = () => {
  const features = [
    {
      icon: Award,
      title: "Premium Quality",
      description: "Every piece is crafted with precision and attention to detail, ensuring lasting beauty."
    },
    {
      icon: Shield,
      title: "Trusted Since 2012",
      description: "Over a decade of excellence in the jewelry industry with countless satisfied customers."
    },
    {
      icon: Gem,
      title: "Exquisite Collections",
      description: "From natural gems to artificial jewelry, we offer diverse collections for every taste."
    },
    {
      icon: Users,
      title: "Expert Craftsmanship",
      description: "Our skilled artisans bring years of experience to create truly exceptional pieces."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-beige-light to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gray-900">
                About <span className="text-gold">Goldline Intertrade</span>
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Established in 2012, Goldline Intertrade Pvt Ltd has been a beacon of excellence 
                in the jewelry industry, specializing in gems, stones, and artificial jewelry.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our commitment to quality craftsmanship and customer satisfaction has made us 
                a trusted name in the industry. We pride ourselves on offering exquisite pieces 
                that celebrate life's precious moments and enhance your natural beauty.
              </p>
            </div>

            {/* Directors Section */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-4">Our Leadership</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Sujeet Subhash Goswami</p>
                    <p className="text-sm text-gray-600">Director</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Sanyam Jain</p>
                    <p className="text-sm text-gray-600">Director</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-gold to-gold-light rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-playfair font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
