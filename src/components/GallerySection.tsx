
const GallerySection = () => {
  const galleryImages = [
  {
      id: 1,
      image: "/images/product11.jpg",
      title: "Diamond Cascade"
    },
    {
      id: 2,
      image: "/uploads/3ca59ab2-ffdd-40a1-8ebc-b7794974f84c.png",
      title: "Royal Ruby"
    },
    {
      id: 3,
      image: "/images/reddiamond.jpg",
      title: "Emerald Elegance"
    },
    {
      id: 4,
      image: "/images/product2.jpg",
      title: "Amethyst Beauty"
    },
    {
      id: 5,
      image: "/uploads/c79a5067-5ecb-4a18-9f0f-df3fd8f3a9fa.png",
      title: "Temple Artistry"
    },
    {
      id: 6,
      image: "/images/product9.jpg",
      title: "Polki Perfection"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-beige-light to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4">
            Our <span className="text-gold">Gallery</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A glimpse into our world of exquisite craftsmanship and timeless beauty.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {galleryImages.map((item, index) => (
            <div 
              key={item.id}
              className={`group cursor-pointer animate-fade-in ${
                index === 0 || index === 3 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
                <img
                  src={item.image}
                  alt={item.title}
                  className={`w-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                    index === 0 || index === 3 ? 'h-48 md:h-80' : 'h-32 md:h-40'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-3 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h4 className="font-playfair font-semibold text-sm">{item.title}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="/gallery"
            className="inline-flex items-center px-8 py-3 bg-gold hover:bg-gold-dark text-white font-medium rounded-full transition-all hover:shadow-lg group"
          >
            View Full Gallery
            <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
