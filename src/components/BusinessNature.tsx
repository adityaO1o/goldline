
import { Gem, Star, Sparkles } from 'lucide-react';

const BusinessNature = () => {
  const businessAreas = [
    {
      icon: Gem,
      title: "Premium Gems",
      description: "Carefully sourced natural gemstones including diamonds, rubies, emeralds, and sapphires.",
      features: ["Natural Diamonds", "Precious Gemstones", "Certified Quality", "Expert Selection"]
    },
    {
      icon: Star,
      title: "Natural Stones",
      description: "Beautiful semi-precious stones perfect for both jewelry making and collection.",
      features: ["Amethyst", "Turquoise", "Jade", "Custom Cuts"]
    },
    {
      icon: Sparkles,
      title: "Artificial Jewellery",
      description: "Fashion-forward artificial jewelry pieces that offer style and elegance at accessible prices.",
      features: ["Fashion Jewelry", "Statement Pieces", "Trendy Designs", "Affordable Luxury"]
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4">
            Our <span className="text-gold">Specializations</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We specialize in three main areas of the jewelry industry, 
            each representing our commitment to quality and craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {businessAreas.map((area, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 animate-fade-in group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-gold to-gold-light rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <area.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-playfair font-bold text-gray-900 mb-3">{area.title}</h3>
                <p className="text-gray-600 leading-relaxed">{area.description}</p>
              </div>

              <div className="space-y-3">
                {area.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-gold rounded-full"></div>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessNature;
