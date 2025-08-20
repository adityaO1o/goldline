
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Akanksha Khanna",
      age: "27",
      location: "Delhi",
      rating: 5,
      text: "Delighted with my engagement ring from Goldline! The ring is stunning to look at. Thanks and helping us find the perfect symbol of our love!",
      image: "/images/44.jpg",
      productImage: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=300&h=300&fit=crop"
    },
    {
      id: 2,
      name: "Nutan Mishra",
      age: "33",
      location: "Mumbai",
      rating: 5,
      text: "I got a Nazariya for my baby boy from Goldline. It's so cute on my little one's wrist, and it gives me a sense of security knowing it's there. Thanks for making such lovely pieces for our little ones!",
      image: "/images/33.jpg",
      productImage: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&h=300&fit=crop"
    },
    {
      id: 3,
      name: "Divya Mishra",
      age: "26",
      location: "Bangalore",
      rating: 5,
      text: "On Valentine's Day, my husband gifted me a necklace from Goldline, and I haven't taken it off even once. Everyone asks me where it's from, and I just LOVE how nice it looks on me.",
      image: "/images/22.jpg",
      productImage: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=300&h=300&fit=crop"
    },
    {
      id: 4,
      name: "Anuska Ananya",
      age: "24",
      location: "Pune",
      rating: 5,
      text: "Goldline is my go-to place for jewellery. I love their pieces. It goes with everything. I love parties and it makes my outfits look stylish and trendy.",
      image: "/images/11.jpg",
      productImage: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=300&h=300&fit=crop"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-beige-light via-white to-pink-pastel overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4">
            Customer <span className="text-gold">Testimonials</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover why our customers love their jewelry from Goldline Intertrade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id}
              className="relative animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Polaroid-style card */}
              <div className="bg-white p-4 rounded-lg shadow-lg transform rotate-1 hover:rotate-0 transition-all duration-300 hover:shadow-2xl border border-gray-100">
                {/* Product image */}
                <div className="relative mb-4 rounded-lg overflow-hidden">
                  <img
                    src={testimonial.productImage}
                    alt="Product"
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-white/90 p-1 rounded">
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-gold fill-current" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Customer info */}
                <div className="flex items-center mb-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover mr-3"
                  />
                  <div>
                    <h4 className="font-playfair font-semibold text-gray-900 text-sm">
                      {testimonial.name}, {testimonial.age}
                    </h4>
                    <p className="text-gold text-xs">{testimonial.location}</p>
                  </div>
                </div>

                {/* Testimonial text */}
                <div className="relative">
                  <Quote className="w-4 h-4 text-gold absolute -top-1 -left-1" />
                  <p className="text-gray-600 text-xs leading-relaxed pl-4 italic">
                    {testimonial.text}
                  </p>
                </div>

                {/* Decorative clip */}
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                  <div className="w-6 h-8 bg-gray-300 rounded-sm opacity-70 shadow-sm"></div>
                  <div className="w-4 h-6 bg-gray-400 rounded-sm absolute top-1 left-1 opacity-50"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Editorial section */}
        <div className="text-center bg-white rounded-2xl p-8 shadow-lg animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <h3 className="text-2xl font-playfair font-bold mb-4 text-gray-900">Editorial</h3>
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            At Goldline Intertrade, we believe every piece of jewelry tells a story. Our customers' testimonials are a testament to our commitment to quality, craftsmanship, and creating memories that last a lifetime. From engagement rings to traditional pieces, we craft jewelry that becomes part of your most precious moments.
          </p>
          <button 
            className="mt-6 bg-gold text-white px-8 py-3 rounded-full font-medium hover:bg-gold-dark transition-all duration-300 hover:shadow-lg"
            onClick={() => window.location.href = '/contact'}
          >
            Share Your Story
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
