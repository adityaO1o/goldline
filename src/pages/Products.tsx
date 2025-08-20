
import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const products = [
    {
      id: 1,
      image: "/images/goldmine.jpg",
      title: "Golden Elegance Collection",
      description: "Beautiful artificial gold jewelry with premium finish. 10+1 monthly installment plan available.",
      category: "Artificial Gold",
      price: "₹899"
    },
    {
      id: 2,
      image: "/images/evileye.webp",
      title: "Evil Eye Protection Jewelry",
      description: "Stylish protective artificial jewelry featuring the traditional evil eye design.",
      category: "Fashion Jewelry",
      price: "₹599"
    },
    {
      id: 3,
      image: "/uploads/5f654f22-2d67-441f-bc56-9a690ec419c3.png",
      title: "Barbie Collection",
      description: "Playful and vibrant artificial jewelry pieces inspired by contemporary fashion.",
      category: "Fashion Jewelry",
      price: "₹750"
    },
    {
      id: 4,
      image: "/images/sol.jpg",
      title: "Elegant Solitaire Style",
      description: "Artificial solitaire rings with premium finish. Perfect for special occasions.",
      category: "Artificial Rings",
      price: "₹1299"
    },
    {
      id: 5,
      image: "/images/reddiamond.jpg",
      title: "Heart Collection",
      description: "Romantic artificial jewelry pieces featuring heart motifs and delicate chain work.",
      category: "Fashion Jewelry",
      price: "₹649"
    },
    {
      id: 6,
      image: "/images/product12.jpg",
      title: "Designer Collection",
      description: "High-end artificial designer pieces with luxury finish and elegant styling.",
      category: "Designer Artificial",
      price: "₹2499"
    },
    {
      id: 7,
      image: "/images/product6.jpg",
      title: "Cascade Necklace Set",
      description: "Stunning artificial cascade necklace with matching earrings. Premium quality finish.",
      category: "Artificial Sets",
      price: "₹1899"
    },
    {
      id: 8,
      image: "/images/product9.jpg",
      title: "Royal Ruby Style",
      description: "Magnificent artificial ruby-style necklace set with royal appeal.",
      category: "Artificial Sets",
      price: "₹3299"
    },
    {
      id: 9,
      image: "/images/gallery4.jpg",
      title: "Chandbali Earrings",
      description: "Traditional style artificial chandbali earrings with intricate work.",
      category: "Artificial Earrings",
      price: "₹799"
    },
    {
      id: 10,
      image: "/uploads/7413da60-863c-483e-ad63-4a201c5f2f7d.png",
      title: "Kundan Style Nose Ring",
      description: "Elegant artificial kundan-style nose ring with premium finish.",
      category: "Fashion Jewelry",
      price: "₹549"
    },
    {
      id: 11,
      image: "/images/product6.jpg",
      title: "Amethyst Style Necklace",
      description: "Luxurious artificial necklace featuring amethyst-style stones with detailed work.",
      category: "Artificial Sets",
      price: "₹1799"
    },
    {
      id: 12,
      image: "/uploads/c79a5067-5ecb-4a18-9f0f-df3fd8f3a9fa.png",
      title: "Temple Style Choker",
      description: "Traditional artificial temple jewelry choker with deity motifs.",
      category: "Traditional Artificial",
      price: "₹1349"
    },
    {
      id: 13,
      image: "/uploads/aa2990a9-161f-4221-9610-13d5dc089417.png",
      title: "Colorful Bangles Set",
      description: "Set of colorful artificial bangles with intricate work and premium finish.",
      category: "Artificial Bangles",
      price: "₹999"
    },
    {
      id: 14,
      image: "/uploads/17f6c24f-d9e9-43ea-8e08-7d9b589cddc8.png",
      title: "Polki Style Earrings",
      description: "Stunning artificial polki-style earrings with traditional design.",
      category: "Artificial Earrings",
      price: "₹1149"
    },
    {
      id: 15,
      image: "/images/product4.jpg",
      title: "Statement Necklace",
      description: "Bold artificial statement necklace perfect for special occasions.",
      category: "Artificial Sets",
      price: "₹2799"
    }
  ];

  const categories = ["All", "Artificial Gold", "Fashion Jewelry", "Artificial Rings", "Designer Artificial", "Artificial Sets", "Traditional Artificial", "Artificial Earrings", "Artificial Bangles"];

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-beige-light to-pink-pastel py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-playfair font-bold text-gray-900 mb-4 animate-fade-in">
            Artificial <span className="text-gold">Jewelry</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Explore our premium collection of artificial jewelry with exceptional quality and affordable prices.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-gold text-white shadow-lg' 
                    : 'bg-white text-gray-700 hover:bg-gold hover:text-white border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <div 
                key={product.id}
                className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-gold text-white px-3 py-1 rounded-full text-sm font-medium">
                    {product.category}
                  </div>
                  <div className="absolute top-4 right-4 bg-white text-gold px-3 py-1 rounded-full text-lg font-bold shadow-lg">
                    {product.price}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-playfair font-bold text-gray-900 mb-2">{product.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{product.description}</p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-2xl font-bold text-gold">{product.price}</span>
                    <button 
                      className="bg-gold text-white px-6 py-2 rounded-full font-medium hover:bg-gold-dark transition-all flex items-center group"
                      onClick={() => window.location.href = '/contact'}
                    >
                      Contact to Buy
                      <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-gold to-gold-light rounded-2xl p-8 text-white">
              <h2 className="text-2xl font-playfair font-bold mb-4">Love Our Artificial Jewelry?</h2>
              <p className="mb-6">Contact us to place your order. We offer premium quality artificial jewelry at affordable prices with quick delivery.</p>
              <button 
                className="bg-white text-gold px-8 py-3 rounded-full font-medium hover:shadow-lg transition-all"
                onClick={() => window.location.href = '/contact'}
              >
                Contact Us to Order
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Products;
