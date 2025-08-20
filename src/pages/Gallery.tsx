import Header from '@/components/Header';
import Footer from '@/components/Footer';

const galleryImages = [
  {
    id: 1,
    image: "/images/hero.jpg",
    title: "Diamond Cascade Collection",
    category: "Necklaces",
    description: "A dazzling artificial necklace set featuring high-quality cubic zirconia stones for a luxurious look without the premium price."
  },
  {
    id: 2,
    image: "/uploads/3ca59ab2-ffdd-40a1-8ebc-b7794974f84c.png",
    title: "Royal Ruby Majesty",
    category: "Necklaces",
    description: "Elegant artificial ruby stones set in gold-plated metal, perfect for festive occasions and daily wear."
  },
  {
    id: 3,
    image: "/images/product5.jpg",
    title: "Royal Diamond Ring",
    category: "Rings",
    description: "Artificial diamond ring crafted for brilliance and durability, ideal for statement style."
  },
  {
    id: 4,
    image: "/images/gallery4.jpg",
    title: "Traditional Kundan",
    category: "Nose Rings",
    description: "Classic artificial kundan nose ring, blending traditional design with modern craftsmanship."
  },
  {
    id: 5,
    image: "/images/product6.jpg",
    title: "Emerald Statement",
    category: "Necklaces",
    description: "Artificial emerald stones and gold polish make this necklace a standout piece for celebrations."
  },
  {
    id: 6,
    image: "/uploads/c79a5067-5ecb-4a18-9f0f-df3fd8f3a9fa.png",
    title: "Temple Jewelry",
    category: "Chokers",
    description: "Inspired by temple motifs, this artificial choker adds a regal touch to any attire."
  },
  {
    id: 7,
    image: "/images/product2.jpg",
    title: "Majestique Golden Hairband",
    category: "Hairband",
    description: "A gold-finish artificial hairband with intricate detailing for a royal look."
  },
  {
    id: 8,
    image: "/uploads/17f6c24f-d9e9-43ea-8e08-7d9b589cddc8.png",
    title: "Polki Diamond Drops",
    category: "Earrings",
    description: "Artificial polki stones set in a timeless drop design for versatile elegance."
  },
  {
    id: 9,
    image: "/images/product7.jpg",
    title: "Emerald Statement",
    category: "Necklaces",
    description: "Statement artificial emerald necklace, designed for those who love bold, beautiful jewellery."
  },
  {
    id: 10,
    image: "/images/sol.jpg",
    title: "Designer Showcase",
    category: "Collections",
    description: "A curated collection of our finest artificial jewellery, combining style and affordability."
  },
  {
    id: 11,
    image: "/images/gallery5.jpg",
    title: "Antique Rings",
    category: "Rings",
    description: "Artificial antique-finish rings that bring vintage charm to modern outfits."
  },
  {
    id: 12,
    image: "/images/product10.jpg",
    title: "Polki Diamond Drops",
    category: "Earrings",
    description: "Classic artificial polki earrings, perfect for festive and formal occasions."
  },
  {
    id: 13,
    image: "/images/product12.jpg",
    title: "Amethyst Royalty",
    category: "Necklaces",
    description: "Artificial amethyst stones in a regal necklace, crafted for a majestic appearance."
  },
  {
    id: 14,
    image: "/images/product1.jpg",
    title: "Majestique Golden Hairband",
    category: "Hairband",
    description: "Elegant artificial golden hairband, ideal for weddings and special events."
  },
  {
    id: 15,
    image: "/images/reddiamond.jpg",
    title: "Diamond Drops",
    category: "Earrings",
    description: "Sparkling artificial diamond drop earrings to elevate your everyday look."
  }
];

const Gallery = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-beige-light to-pink-pastel py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-playfair font-bold text-gray-900 mb-4 animate-fade-in">
            Artificial <span className="text-gold">Jewellery</span> Gallery
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Explore our exclusive range of <b>artificial jewellery</b> — crafted with premium materials and designed to offer timeless elegance at affordable prices. Every piece you see here is artificial, blending style, durability, and beauty for every occasion.
          </p>
          <div className="mt-6 text-base text-gray-600">
            <span>
              <b>Note:</b> All products displayed are artificial jewellery, not made from real gold, diamonds, or precious stones.
            </span>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-10 md:py-20 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
            {galleryImages.map((item, index) => (
              <div 
                key={item.id}
                className={`group cursor-pointer animate-fade-in bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col`}
                style={{ animationDelay: `${index * 0.07}s` }}
              >
                <div className="relative overflow-hidden rounded-t-2xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg md:text-xl font-playfair font-semibold mb-1 text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gold font-medium mb-1">{item.category}</p>
                  <p className="text-sm text-gray-600 flex-1">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-beige-light py-8">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900">Why Choose Artificial Jewellery?</h2>
          <p className="text-base md:text-lg text-gray-700">
            Artificial jewellery offers the beauty and elegance of traditional ornaments at a fraction of the cost. Our products are hypoallergenic, lightweight, and crafted to last, making them perfect for weddings, parties, and daily wear. Discover the freedom to experiment with styles without compromising on quality or budget.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gallery;
