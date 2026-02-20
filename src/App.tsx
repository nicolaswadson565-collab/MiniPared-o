/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShoppingCart, 
  Menu, 
  X, 
  Star, 
  Truck, 
  CreditCard, 
  Battery, 
  Volume2, 
  Hammer, 
  Palette,
  Instagram,
  Youtube,
  Facebook,
  ChevronRight,
  ChevronLeft,
  Plus,
  Minus,
  Trash2,
  Search,
  Home,
  Package,
  User,
  Heart
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  badge?: string;
  rating: number;
  reviews: number;
  description: string;
}

interface CartItem extends Product {
  quantity: number;
  variant: string;
}

// --- Data ---

const PRODUCTS: Product[] = [
  {
    id: 13,
    name: "Mini Paredão #13",
    price: 137.90,
    originalPrice: 249.99,
    image: "https://picsum.photos/seed/p13/600/600",
    badge: "Promoção",
    rating: 4.8,
    reviews: 312,
    description: "Design exclusivo e som potente."
  },
  {
    id: 10,
    name: "Mini Paredão #10",
    price: 225.99,
    originalPrice: 249.99,
    image: "https://picsum.photos/seed/p10/600/600",
    badge: "Promoção",
    rating: 4.9,
    reviews: 425,
    description: "O gigante das miniaturas."
  },
  {
    id: 9,
    name: "Mini Paredão #9",
    price: 139.99,
    originalPrice: 249.99,
    image: "https://picsum.photos/seed/p9/600/600",
    badge: "Promoção",
    rating: 5.0,
    reviews: 156,
    description: "Som cristalino em qualquer lugar."
  },
  {
    id: 1,
    name: "Mini Paredão #1",
    price: 127.90,
    originalPrice: 249.99,
    image: "https://picsum.photos/seed/p1/600/600",
    badge: "Promoção",
    rating: 4.7,
    reviews: 203,
    description: "O clássico que você já conhece."
  },
  {
    id: 8,
    name: "Mini Paredão #8",
    price: 179.00,
    originalPrice: 249.99,
    image: "https://picsum.photos/seed/p8/600/600",
    badge: "Promoção",
    rating: 4.9,
    reviews: 89,
    description: "Edição limitada com acabamento premium."
  },
  {
    id: 11,
    name: "Mini Paredão #11",
    price: 160.29,
    originalPrice: 249.99,
    image: "https://picsum.photos/seed/p11/600/600",
    badge: "Promoção",
    rating: 4.8,
    reviews: 120,
    description: "Potência e estilo em um só lugar."
  },
  {
    id: 7,
    name: "Mini Paredão #7",
    price: 168.89,
    originalPrice: 249.99,
    image: "https://picsum.photos/seed/p7/600/600",
    badge: "Promoção",
    rating: 4.9,
    reviews: 145,
    description: "O queridinho dos eventos."
  },
  {
    id: 6,
    name: "Mini Paredão #6",
    price: 149.99,
    originalPrice: 249.99,
    image: "https://picsum.photos/seed/p6/600/600",
    badge: "Promoção",
    rating: 4.7,
    reviews: 98,
    description: "Compacto e barulhento."
  },
  {
    id: 5,
    name: "Mini Paredão #5",
    price: 120.28,
    originalPrice: 249.99,
    image: "https://picsum.photos/seed/p5/600/600",
    badge: "Promoção",
    rating: 4.8,
    reviews: 76,
    description: "Custo-benefício imbatível."
  },
  {
    id: 4,
    name: "Mini Paredão #4",
    price: 149.99,
    originalPrice: 249.99,
    image: "https://picsum.photos/seed/p4/600/600",
    badge: "Promoção",
    rating: 4.9,
    reviews: 112,
    description: "Som de alta fidelidade."
  },
  {
    id: 2,
    name: "Mini Paredão #2",
    price: 155.58,
    originalPrice: 249.99,
    image: "https://picsum.photos/seed/p2/600/600",
    badge: "Promoção",
    rating: 4.8,
    reviews: 88,
    description: "Grave que faz tremer."
  },
  {
    id: 12,
    name: "Mini Paredão #12",
    price: 115.00,
    originalPrice: 249.99,
    image: "https://picsum.photos/seed/p12/600/600",
    badge: "Promoção",
    rating: 4.7,
    reviews: 65,
    description: "A porta de entrada para o mundo dos paredões."
  }
];

const VARIANTS = ["Paredão", "Paredão + Rack", "Paredão + Rack + Carretinha"];

// --- Components ---

const ProductDetail = ({ product, onAddToCart, onBack }: { product: Product, onAddToCart: (p: Product, v: string) => void, onBack: () => void }) => {
  const [selectedVariant, setSelectedVariant] = useState(VARIANTS[0]);
  const [placa, setPlaca] = useState('');
  const [letreiro, setLetreiro] = useState('');
  const [mainImage, setMainImage] = useState(product.image);

  const thumbnails = [
    product.image,
    `https://picsum.photos/seed/${product.id}-2/600/800`,
    `https://picsum.photos/seed/${product.id}-3/600/800`,
  ];

  return (
    <div className="bg-white min-h-screen pb-8">
      <div className="max-w-5xl mx-auto px-4 md:px-6 pt-2">
        {/* Breadcrumb / Top Info */}
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-1.5 text-[10px] text-zinc-500">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
            </div>
            <span className="font-bold">({product.reviews})</span>
          </div>
          <div className="border border-black px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-widest text-black">
            MAIS VENDIDO
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Image Gallery */}
          <div className="space-y-2">
            <div className="rounded-lg overflow-hidden bg-zinc-50 border border-zinc-100">
              <img src={mainImage} alt={product.name} className="w-full h-auto" />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {thumbnails.map((img, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setMainImage(img)}
                  className={`w-12 h-12 rounded-md overflow-hidden border-2 flex-shrink-0 transition-colors ${mainImage === img ? 'border-brand-green' : 'border-transparent'}`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 text-brand-green font-bold text-[10px]">
              <div className="w-1 h-1 rounded-full bg-brand-green animate-pulse" />
              <span>56 Pessoas vendo agora</span>
            </div>

            <h1 className="text-xl font-bold text-[#333] leading-tight">{product.name}</h1>

            <div className="flex items-center gap-2">
              <span className="text-base text-zinc-400 line-through">R$ {product.originalPrice.toFixed(2)}</span>
              <span className="text-lg font-bold text-[#333]">R$ {product.price.toFixed(2)}</span>
              <span className="bg-brand-green text-white text-[8px] font-bold px-1.5 py-0.5 rounded-sm uppercase">Promoção</span>
            </div>

            {/* Options */}
            <div className="space-y-1.5">
              <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">OPÇÕES: {selectedVariant.toUpperCase()}</p>
              <div className="flex flex-wrap gap-1">
                {VARIANTS.map(variant => (
                  <button 
                    key={variant}
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all border ${selectedVariant === variant ? 'bg-zinc-100 border-zinc-300 text-[#333]' : 'bg-white border-zinc-200 text-zinc-400'}`}
                  >
                    {variant}
                  </button>
                ))}
              </div>
            </div>

            {/* Personalization */}
            <div className="space-y-2 pt-1">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#333] block">Personalize a placa:</label>
                <div className="flex gap-1.5">
                  <input 
                    type="text" 
                    placeholder="Ex: ABC-1234" 
                    value={placa}
                    onChange={(e) => setPlaca(e.target.value)}
                    className="flex-1 border border-zinc-200 rounded px-2 py-1.5 text-[11px] focus:outline-none focus:border-brand-green"
                  />
                  <button className="bg-brand-green text-white px-3 py-1.5 rounded font-bold text-[9px] uppercase tracking-widest hover:bg-brand-green-dark transition-colors whitespace-nowrap">
                    Confirmar
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#333] block">Personalize o letreiro:</label>
                <div className="flex gap-1.5">
                  <input 
                    type="text" 
                    placeholder="Ex: ABC-1234" 
                    value={letreiro}
                    onChange={(e) => setLetreiro(e.target.value)}
                    className="flex-1 border border-zinc-200 rounded px-2 py-1.5 text-[11px] focus:outline-none focus:border-brand-green"
                  />
                  <button className="bg-brand-green text-white px-3 py-1.5 rounded font-bold text-[9px] uppercase tracking-widest hover:bg-brand-green-dark transition-colors whitespace-nowrap">
                    Confirmar
                  </button>
                </div>
              </div>
            </div>

            <button 
              onClick={() => onAddToCart(product, selectedVariant)}
              className="w-full bg-brand-green text-white py-2.5 rounded-full font-bold text-[11px] uppercase tracking-widest hover:bg-brand-green-dark transition-all shadow-sm hover:shadow-brand-green/10"
            >
              Adicionar ao carrinho
            </button>
          </div>
        </div>

        {/* More Details Section */}
        <div className="mt-8 space-y-6">
          <div className="text-center">
            <h2 className="text-xl font-bold text-[#333] uppercase tracking-tighter">MAIS DETALHES!</h2>
          </div>

          <div className="relative group">
            <div className="flex gap-2 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="snap-center flex-shrink-0 w-[200px] md:w-[260px] rounded-lg overflow-hidden bg-zinc-50 border border-zinc-100">
                  <img src={`https://picsum.photos/seed/detail-${product.id}-${i}/600/800`} className="w-full h-auto" alt={`Detail ${i}`} />
                </div>
              ))}
            </div>
            <button className="absolute left-1 top-1/2 -translate-y-1/2 w-7 h-7 bg-white/90 rounded-full flex items-center justify-center shadow-sm text-[#333] hover:bg-white transition-colors">
              <ChevronLeft size={16} />
            </button>
            <button className="absolute right-1 top-1/2 -translate-y-1/2 w-7 h-7 bg-white/90 rounded-full flex items-center justify-center shadow-sm text-[#333] hover:bg-white transition-colors">
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="max-w-lg mx-auto space-y-2 text-center py-4">
            <p className="font-bold text-zinc-600 uppercase tracking-widest text-[10px]">PAREDÃO QUE DÁ SURRA EM JBL BOOMBOX!!</p>
            <p className="font-bold text-zinc-600 uppercase tracking-widest text-[10px]">DURAÇÃO DE ATÉ 4 HORAS</p>
            <p className="font-bold text-zinc-600 uppercase tracking-widest text-[10px]">FEITO COM MDF, QUALIDADE INCRÍVEL!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product, v: string) => void;
  key?: React.Key;
}

const ProductCard = ({ product, onAddToCart, onClick }: ProductCardProps & { onClick: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onClick={onClick}
      className="bg-white group cursor-pointer flex flex-col border border-zinc-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="relative overflow-hidden bg-zinc-50">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-auto transition-transform duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        {product.badge && (
          <div className="absolute bottom-2 right-2 bg-brand-green text-white text-[10px] font-bold px-3 py-1 rounded-sm uppercase tracking-wider">
            {product.badge}
          </div>
        )}
      </div>

      <div className="p-4 space-y-2 text-center flex-1 flex flex-col justify-between">
        <h3 className="text-sm font-bold text-[#333]">
          {product.name}
        </h3>
        
        <div className="flex flex-col items-center">
          <span className="text-xs text-zinc-400 line-through">R$ {product.originalPrice.toFixed(2)}</span>
          <span className="text-sm font-medium text-[#333]">De R$ {product.price.toFixed(2)}</span>
        </div>

        <div className="pt-2">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product, "Paredão");
            }}
            className="w-full bg-brand-green text-white py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-brand-green-dark transition-colors rounded-md"
          >
            Adicionar
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [showNotification, setShowNotification] = useState(false);
  const [notificationData, setNotificationData] = useState({ name: '', location: '' });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    
    // Simulate purchase notifications
    const locations = ['São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Curitiba', 'Salvador', 'Fortaleza'];
    const names = ['Lucas', 'Mateus', 'Gabriel', 'Ana', 'Julia', 'Pedro', 'Rodrigo'];
    
    const interval = setInterval(() => {
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomLoc = locations[Math.floor(Math.random() * locations.length)];
      setNotificationData({ name: randomName, location: randomLoc });
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 5000);
    }, 15000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    // Scroll to top when product changes
    window.scrollTo(0, 0);
  }, [selectedProduct]);

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.quantity), 0), [cart]);

  const addToCart = (product: Product, variant: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.variant === variant);
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && item.variant === variant) 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, variant }];
    });
    
    // Show toast instead of opening cart immediately for better flow
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
    
    // Optional: provide haptic feedback if supported
    if (window.navigator.vibrate) {
      window.navigator.vibrate(50);
    }
  };

  const removeFromCart = (id: number, variant: string) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.variant === variant)));
  };

  const updateQuantity = (id: number, variant: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id && item.variant === variant) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  return (
    <div className="min-h-screen bg-white selection:bg-brand-green selection:text-white">
      {/* --- Top Banner --- */}
      <div className="bg-brand-green text-white py-2 text-center">
        <p className="text-[11px] font-bold uppercase tracking-wider">
          {selectedProduct ? "Entrega Grátis Para Sua Região!" : "Parcele Em Até 12x Vezes no Cartão."}
        </p>
      </div>

      {/* --- Header --- */}
      <header className={`sticky top-0 z-40 bg-white border-b border-zinc-100 transition-all duration-300 ${scrolled ? 'h-16' : 'h-20 md:h-24'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-full flex items-center justify-between">
          {/* Left: Menu */}
          <div className="flex-1">
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="p-2 hover:bg-zinc-50 rounded-full transition-colors"
              aria-label="Menu"
            >
              <Menu size={24} className="text-[#333]" />
            </button>
          </div>

          {/* Center: Logo */}
          <div className="flex flex-col items-center justify-center cursor-pointer" onClick={() => setSelectedProduct(null)}>
            <div className="flex flex-col items-center leading-none">
              <span className="font-display font-bold tracking-tighter text-[#121212] text-2xl md:text-3xl">
                PAREDÃO BRASIL
              </span>
              <span className="text-[8px] text-zinc-400 font-bold tracking-[0.4em] uppercase mt-1">
                Miniaturas Premium
              </span>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center justify-end gap-2 flex-1">
            <button className="p-2 hover:bg-zinc-50 rounded-full transition-colors">
              <Search size={22} className="text-[#333]" />
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:bg-zinc-50 rounded-full transition-colors group"
              aria-label="Cart"
            >
              <ShoppingCart size={22} className="text-[#333]" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-brand-green text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {selectedProduct ? (
        <ProductDetail 
          product={selectedProduct} 
          onAddToCart={addToCart} 
          onBack={() => setSelectedProduct(null)} 
        />
      ) : (
        <>
          {/* --- Hero Section --- */}
          <section id="home" className="relative h-[60vh] md:h-[80vh] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img 
                src="https://picsum.photos/seed/paredao-hero-main/1920/1080" 
                className="w-full h-full object-cover"
                alt="Hero Background"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>

            <div className="relative z-10 text-center space-y-4 px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="font-display text-5xl md:text-8xl font-bold uppercase text-white drop-shadow-lg leading-tight">
                  SEJA BEM VINDO!
                </h1>
                <div className="mt-8 space-y-2">
                  <p className="text-white text-lg md:text-2xl font-bold uppercase drop-shadow-md">
                    OS MELHORES PROJETOS
                  </p>
                  <p className="text-white text-lg md:text-2xl font-bold uppercase drop-shadow-md">
                    ESTÃO AQUI!
                  </p>
                </div>
              </motion.div>
            </div>
          </section>

          {/* --- Announcement Bar --- */}
          <div className="bg-brand-green-light py-3 text-center">
            <p className="text-brand-green-dark text-xs md:text-sm font-bold uppercase tracking-wide px-4">
              ATENÇÃO! Temos poucos projetos em estoque
            </p>
          </div>

          {/* --- Products Section --- */}
          <section id="produtos" className="py-12 bg-white">
            <div className="max-w-7xl mx-auto px-4 md:px-6">
              <div className="mb-10">
                <h2 className="text-3xl md:text-4xl font-bold text-brand-green">Projetos Disponíveis</h2>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {PRODUCTS.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={addToCart} 
                    onClick={() => setSelectedProduct(product)}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* --- Coupon Section --- */}
          <section className="py-12 bg-white text-center border-t border-zinc-100">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-brand-green mb-4">Novo por aqui?</h2>
              <p className="text-brand-green font-medium text-sm md:text-base">
                "CUPOM5" para 5% de desconto em suas compras!
              </p>
            </div>
          </section>

          {/* --- Second Banner --- */}
          <section className="relative h-[50vh] md:h-[70vh] flex items-center justify-end overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img 
                src="https://picsum.photos/seed/paredao-banner-2/1920/1080" 
                className="w-full h-full object-cover"
                alt="Banner 2"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/30" />
            </div>
            <div className="relative z-10 max-w-xl px-6 md:px-12 text-right">
              <h2 className="text-3xl md:text-5xl font-bold text-white uppercase leading-tight drop-shadow-lg">
                CONFIRA NOSSO CATÁLOGO DE PROJETOS A PRONTA ENTREGA!
              </h2>
            </div>
          </section>
        </>
      )}

      {/* --- Footer --- */}
      <footer id="contato" className="bg-brand-green text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div className="space-y-6">
              <h4 className="text-xl font-bold uppercase">Sobre nós</h4>
              <div className="space-y-4 text-sm leading-relaxed opacity-90">
                <p>
                  A <span className="font-bold">Paredão Brasil</span> nasceu da rua, da paixão pelo som alto e da vontade de levar a vibração do paredão pra qualquer lugar.
                </p>
                <p>
                  Aqui não tem brinquedo: tem <span className="font-bold">grave de verdade</span>, potência, estilo e presença.
                </p>
                <p>
                  Cada mini paredão, cada detalhe e cada acabamento é pensado pra quem vive o som dentro e fora dos eventos, seja no rolê, na garagem ou reunindo a galera.
                </p>
                <p>
                  Nosso propósito é fortalecer a cena do som automotivo, conectar quem é apaixonado por grave em todo o Brasil e mostrar que paredão não é só barulho — é <span className="font-bold">cultura</span>, é <span className="font-bold">lifestyle</span>, é <span className="font-bold">respeito</span>.
                </p>
                <p>Se você sente o grave no peito,</p>
                <p className="font-bold">bem-vindo à Paredão Brasil.</p>
                <p className="flex items-center gap-2 font-bold mt-4">
                  <Volume2 size={18} /> Grave ligado, respeito garantido
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-xl font-bold uppercase">Central de Atendimento</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex flex-col gap-1">
                  <span className="font-bold">Atendimento:</span>
                  <span>seg. à sáb. 10 às 19h</span>
                </li>
                <li className="flex flex-col gap-1">
                  <span className="font-bold">Email:</span>
                  <span>atendimento@paredaobrasil.com</span>
                </li>
                <li className="flex flex-col gap-1">
                  <span className="font-bold">CNPJ:</span>
                  <span>21.441.351/0001-08</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] uppercase font-bold tracking-widest opacity-80">
              © 2024 Paredão Brasil | Tecnologia da Shopify
            </p>
            <div className="flex gap-4">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4 brightness-0 invert" alt="Visa" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-4 brightness-0 invert" alt="Mastercard" />
            </div>
          </div>
        </div>
      </footer>

      {/* --- Purchase Notification --- */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="fixed bottom-6 left-6 z-50 bg-white rounded-lg shadow-xl p-3 flex items-center gap-4 border border-zinc-100 max-w-xs"
          >
            <div className="w-10 rounded bg-zinc-100 overflow-hidden flex-shrink-0">
              <img src="https://picsum.photos/seed/mini-p/100/100" className="w-full h-auto" alt="Product" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] text-[#333] leading-tight">
                <span className="font-bold">{notificationData.name}</span> acabou de comprar o produto <span className="font-bold">Mini Paredão</span> em <span className="font-bold">{notificationData.location}</span>
              </p>
              <p className="text-[9px] text-zinc-400 mt-1">há alguns segundos</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Mobile Menu --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="fixed inset-y-0 left-0 w-80 bg-white z-50 p-8 flex flex-col gap-10"
            >
              <div className="flex justify-between items-center">
                <span className="font-display text-2xl font-bold text-[#121212]">MENU</span>
                <button onClick={() => setIsMenuOpen(false)}><X size={24} /></button>
              </div>
              <nav className="flex flex-col gap-8">
                {['Home', 'Produtos', 'Sobre', 'Contato'].map(item => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`} 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-sm font-bold uppercase tracking-[0.2em] border-b border-zinc-100 pb-4 text-[#121212]"
                  >
                    {item}
                  </a>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- Cart Sidebar --- */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed inset-y-0 right-0 w-full md:w-[400px] bg-white z-50 flex flex-col shadow-2xl"
            >
              <div className="p-6 border-b border-zinc-100 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <ShoppingCart size={24} className="text-[#121212]" />
                  <h2 className="font-display text-2xl font-bold uppercase text-black">Seu Carrinho</h2>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-zinc-100 rounded-full transition-colors"
                >
                  <X size={24} className="text-black" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-20 h-20 bg-zinc-50 rounded-full flex items-center justify-center text-zinc-300">
                      <ShoppingCart size={40} />
                    </div>
                    <p className="text-zinc-400 font-medium">Seu carrinho está vazio.</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="text-[#121212] font-bold uppercase tracking-widest text-sm hover:underline"
                    >
                      Voltar às compras
                    </button>
                  </div>
                ) : (
                  cart.map((item, idx) => (
                    <div key={`${item.id}-${item.variant}`} className="flex gap-4 group">
                      <div className="w-16 rounded-lg overflow-hidden bg-zinc-100 flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-auto" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex justify-between">
                          <h4 className="font-display font-bold text-sm uppercase leading-tight text-black">{item.name}</h4>
                          <button 
                            onClick={() => removeFromCart(item.id, item.variant)}
                            className="text-zinc-300 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">{item.variant}</p>
                        <div className="flex justify-between items-center pt-2">
                          <div className="flex items-center gap-3 bg-zinc-50 rounded-lg px-2 py-1">
                            <button onClick={() => updateQuantity(item.id, item.variant, -1)} className="text-zinc-400 hover:text-black"><Minus size={14} /></button>
                            <span className="text-xs font-bold w-4 text-center text-black">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.variant, 1)} className="text-zinc-400 hover:text-black"><Plus size={14} /></button>
                          </div>
                          <span className="font-display font-bold text-[#d02e2e]">R$ {(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-zinc-100 bg-zinc-50/30 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-400 font-bold uppercase tracking-widest text-xs">Subtotal</span>
                    <span className="text-2xl font-display font-bold text-black">R$ {cartTotal.toFixed(2)}</span>
                  </div>
                  <p className="text-[10px] text-zinc-400 text-center uppercase font-bold tracking-widest">
                    Frete grátis aplicado automaticamente 🚚
                  </p>
                  <button className="w-full bg-[#121212] text-white py-4 rounded-xl font-display font-bold text-xl uppercase tracking-wider hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-xl">
                    Finalizar Compra
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
