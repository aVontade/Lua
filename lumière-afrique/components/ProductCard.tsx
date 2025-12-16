import React, { useState } from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onQuickView }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group cursor-pointer flex flex-col gap-3"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 w-full">
        <img 
          src={isHovered ? product.hoverImage : product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
        />
        
        {/* Center Quick View Button */}
        <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    onQuickView(product);
                }}
                className="bg-white/90 backdrop-blur-sm text-luxury-black px-8 py-3 uppercase text-xs tracking-widest font-semibold hover:bg-black hover:text-white transition-colors shadow-lg transform translate-y-4 group-hover:translate-y-0 duration-300"
            >
                Quick View
            </button>
        </div>

        {/* Quick Add Overlay */}
        <div className={`absolute bottom-0 left-0 w-full bg-white/95 backdrop-blur-sm p-4 transform transition-transform duration-300 border-t border-gray-100 ${isHovered ? 'translate-y-0' : 'translate-y-full'}`}>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="w-full bg-black text-white py-3 text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors"
          >
            Add to Bag
          </button>
        </div>
      </div>

      <div className="space-y-1">
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">{product.designer}</h4>
        <h3 className="font-serif text-lg text-gray-900 leading-tight group-hover:underline decoration-1 underline-offset-2">{product.name}</h3>
        <p className="text-sm text-gray-500 italic">{product.material}</p>
        <p className="text-md font-medium mt-1">R {product.price.toLocaleString()}</p>
      </div>
    </div>
  );
};