
import { Gem, Sparkles } from 'lucide-react';

const CreativeLogo = () => {
  return (
    <div className="flex items-center space-x-3 group cursor-pointer">
      <div className="relative">
        <div className="w-12 h-12 bg-gradient-to-br from-gold via-gold-light to-gold-dark rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-105">
          <Gem className="w-6 h-6 text-white transform group-hover:rotate-12 transition-transform duration-300" />
        </div>
        <Sparkles className="w-4 h-4 text-gold absolute -top-1 -right-1 animate-pulse" />
      </div>
      <div className="flex flex-col">
        <h1 className="text-2xl font-playfair font-bold bg-gradient-to-r from-gold-dark via-gold to-gold-light bg-clip-text text-transparent leading-tight">
          GOLDLINE
        </h1>
        <div className="flex items-center space-x-1">
          <div className="w-8 h-0.5 bg-gradient-to-r from-gold to-gold-light"></div>
          <p className="text-xs font-light text-gold-dark tracking-wider">INTERTRADE</p>
          <div className="w-8 h-0.5 bg-gradient-to-l from-gold to-gold-light"></div>
        </div>
      </div>
    </div>
  );
};

export default CreativeLogo;
