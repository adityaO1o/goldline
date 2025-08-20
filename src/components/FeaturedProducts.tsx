
const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      image: "/images/goldmine.jpg",
      title: "Golden Elegance Collection",
      description: "Premium artificial gold jewelry with 10+1 monthly installment plan - Starting from ₹899",
      price: "₹899"
    },
    {
      id: 2,
      image: "/images/evileye.webp",
      title: "Evil Eye Protection",
      description: "Stylish artificial protective jewelry with modern design - Only ₹599",
      price: "₹599"
    },
    {
      id: 3,
      image: "/uploads/5f654f22-2d67-441f-bc56-9a690ec419c3.png",
      title: "Barbie Collection",
      description: "Playful artificial jewelry pieces inspired by contemporary fashion - ₹750",
      price: "₹750"
    },
    {
      id: 4,
      image: "/images/sol.jpg",
      title: "Solitaire Style",
      description: "Artificial solitaire rings with premium finish - Special price ₹1299",
      price: "₹1299"
    }
  ];

  return (
    <section id="featured-products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4">
            Featured <span className="text-gold">Artificial Jewelry</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our handpicked selection of premium artificial jewelry pieces, 
            each offering exceptional quality and style at affordable prices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className="group cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white text-gold px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                  {product.price}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-playfair font-semibold mb-2">{product.title}</h3>
                  <p className="text-sm opacity-90">{product.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="/products"
            className="inline-flex items-center px-8 py-3 bg-gold hover:bg-gold-dark text-white font-medium rounded-full transition-all hover:shadow-lg group"
          >
            View All Products
            <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
