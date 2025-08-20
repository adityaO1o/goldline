
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-beige-light to-pink-pastel overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gold rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-gold-light rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Content */}
        <div className="space-y-8 animate-fade-in">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-playfair font-bold text-gray-900 leading-tight">
              Premium
              <span className="text-gold block">Artificial Jewelry</span>
              <span className="text-3xl md:text-4xl font-light">Crafted with Love</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-lg">
              Discover our exquisite collection of artificial jewelry with premium quality 
              and affordable prices. Where style meets affordability in every piece.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              className="bg-gold hover:bg-gold-dark text-white px-8 py-3 rounded-full font-medium transition-all hover:shadow-lg group"
              onClick={() => document.getElementById('featured-products')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Collection
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              className="border-gold text-gold hover:bg-gold hover:text-white px-8 py-3 rounded-full font-medium transition-all"
              onClick={() => window.location.href = '/contact'}
            >
              Contact to Order
            </Button>
          </div>

          {/* Price Range Banner */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <p className="text-center text-gray-700">
              <span className="font-semibold text-gold">Price Range:</span> ₹500 - ₹4000
              <span className="block text-sm text-gray-500 mt-1">Premium quality at affordable prices</span>
            </p>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative animate-scale-in">
          <div className="relative">
            <img
              src="/images/hero.jpg"
              alt="Premium artificial jewelry collection"
              className="w-full h-[500px] object-cover rounded-3xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl"></div>
          </div>
          
          {/* Floating Elements */}
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-white rounded-2xl shadow-xl p-4 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="w-full h-full bg-gold rounded-xl flex items-center justify-center">
              <span className="text-white font-playfair font-bold text-xs">Artificial</span>
            </div>
          </div>
          
          <div className="absolute -bottom-6 -left-6 w-32 h-20 bg-white rounded-2xl shadow-xl p-4 animate-fade-in" style={{ animationDelay: '0.7s' }}>
            <p className="text-xs font-medium text-gray-800">Since 2012</p>
            <p className="text-xs text-gray-600">Quality Assured</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
