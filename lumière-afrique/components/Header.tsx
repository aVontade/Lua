import React from 'react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAtelier: () => void;
  onOpenAdmin: () => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onShopAll: () => void;
  onShoes: () => void;
  onEditorial: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  cartCount, 
  onOpenCart, 
  onOpenAtelier,
  onOpenAdmin, 
  onOpenSearch,
  onOpenAccount,
  onShopAll,
  onShoes,
  onEditorial 
}) => {
  const scrollToDesigners = (e: React.MouseEvent) => {
    e.preventDefault();
    const section = document.getElementById('designers-section');
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
      <div className="bg-luxury-black text-white text-center py-2 text-xs uppercase tracking-widest">
        Complimentary Shipping to RSA on Orders Over R9000
      </div>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Left Nav */}
        <nav className="hidden md:flex space-x-8 text-sm font-medium tracking-wide text-gray-800">
          <button onClick={onOpenAtelier} className="hover:text-black hover:underline underline-offset-4 text-[#FF2800] font-semibold">Atelier</button>
          <a href="#designers" onClick={scrollToDesigners} className="hover:text-black hover:underline underline-offset-4">Designers</a>
          <button onClick={onShopAll} className="hover:text-black hover:underline underline-offset-4">Clothing</button>
          <button onClick={onShoes} className="hover:text-black hover:underline underline-offset-4">Shoes</button>
          <button onClick={onEditorial} className="hover:text-black hover:underline underline-offset-4">Editorial</button>
        </nav>

        {/* Mobile Menu Icon (Placeholder) */}
        <div className="md:hidden flex items-center gap-4">
            <button className="text-2xl">≡</button>
            <button onClick={onOpenAtelier} className="text-xs uppercase tracking-widest border border-black px-2 py-1">Atelier</button>
        </div>

        {/* Logo LUA */}
        <div className="absolute left-1/2 transform -translate-x-1/2 cursor-pointer flex flex-col items-center" onClick={onShopAll}>
          <div className="flex items-center gap-1">
             <span className="font-serif text-3xl font-bold tracking-tighter">L</span>
             <div className="relative">
                <span className="font-serif text-3xl font-bold tracking-tighter">U</span>
                {/* Crescent Moon Accent - Ferrari Red */}
                <svg className="absolute -top-1 -right-2 w-3 h-3 text-[#FF2800]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z" />
                </svg>
             </div>
             <span className="font-serif text-3xl font-bold tracking-tighter">A</span>
          </div>
          <span className="text-[0.55rem] uppercase tracking-[0.3em] text-gray-500 mt-1">LUMIÈRE AFRIQUE</span>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-6 text-sm">
          <button onClick={onOpenAdmin} className="hidden md:block hover:text-black text-gray-500 font-medium">Dashboard</button>
          <button onClick={onOpenSearch} className="hidden md:block hover:text-black hover:underline underline-offset-4 text-gray-600 transition-colors">Search</button>
          <button onClick={onOpenAccount} className="hidden md:block hover:text-black hover:underline underline-offset-4 text-gray-600 transition-colors">Account</button>
          <button onClick={onOpenCart} className="relative group">
            <span className="text-lg">Shopping Bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-black text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};