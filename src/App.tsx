import { useState, useEffect } from "react";
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useLocation, 
  useNavigate,
  useParams
} from "react-router-dom";
import { 
  Search, 
  ShoppingCart, 
  User, 
  Menu, 
  X, 
  ChevronRight, 
  Star, 
  ArrowRight,
  Package,
  Heart,
  LogOut,
  CreditCard,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Check,
  ShieldCheck,
  Truck,
  Minus,
  Plus
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";

// --- Types ---
interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  rating: number;
  sales: number;
  tags: string[];
}

interface CartItem extends Product {
  cartItemId: string;
  quantity: number;
  selected: boolean;
  spec?: string;
}

interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'pending_payment' | 'pending_shipment' | 'pending_receipt' | 'pending_review' | 'completed' | 'cancelled';
}

// --- Mock Data ---
const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "简约极简主义陶瓷花瓶",
    price: 128,
    originalPrice: 199,
    image: "https://picsum.photos/seed/vase/400/400",
    category: "家居装饰",
    description: "手工打造，磨砂质感，适合各种现代家居风格。",
    rating: 4.8,
    sales: 1200,
    tags: ["热销", "新品"]
  },
  {
    id: "2",
    name: "智能降噪无线蓝牙耳机",
    price: 899,
    originalPrice: 1299,
    image: "https://picsum.photos/seed/headphone/400/400",
    category: "数码科技",
    description: "主动降噪，40小时超长续航，高保真音质。",
    rating: 4.9,
    sales: 3500,
    tags: ["数码", "极客"]
  },
  {
    id: "3",
    name: "北欧风实木餐桌椅套装",
    price: 2599,
    originalPrice: 3200,
    image: "https://picsum.photos/seed/table/400/400",
    category: "家具用品",
    description: "进口橡木，环保喷漆，稳固耐用。",
    rating: 4.7,
    sales: 450,
    tags: ["大件", "品质"]
  },
  {
    id: "4",
    name: "便携式手冲咖啡套装",
    price: 358,
    originalPrice: 450,
    image: "https://picsum.photos/seed/coffee/400/400",
    category: "厨房电器",
    description: "包含磨豆机、滤杯、分享壶，随时随地享受好咖啡。",
    rating: 4.6,
    sales: 800,
    tags: ["生活", "精致"]
  },
  {
    id: "5",
    name: "复古机械键盘 87键",
    price: 499,
    originalPrice: 699,
    image: "https://picsum.photos/seed/keyboard/400/400",
    category: "数码科技",
    description: "青轴手感，RGB背光，多设备连接。",
    rating: 4.8,
    sales: 2100,
    tags: ["办公", "游戏"]
  },
  {
    id: "6",
    name: "纯棉亲肤四件套",
    price: 299,
    originalPrice: 450,
    image: "https://picsum.photos/seed/bed/400/400",
    category: "床上用品",
    description: "100%长绒棉，柔软透气，不褪色不缩水。",
    rating: 4.9,
    sales: 5000,
    tags: ["爆款", "舒适"]
  }
];

const CATEGORIES = ["全部", "数码科技", "家居装饰", "家具用品", "厨房电器", "床上用品", "个人护理"];

// --- Components ---

const Header = ({ cartCount, user, onLoginClick }: { cartCount: number, user: any, onLoginClick: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
    )}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-orange-200 group-hover:scale-110 transition-transform">
            郝
          </div>
          <span className="text-2xl font-bold tracking-tight text-gray-800">有郝物</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className={cn("font-medium transition-colors", location.pathname === '/' ? "text-orange-500 font-bold" : "text-gray-600 hover:text-orange-500")}>首页</Link>
          <Link to="/category" className={cn("font-medium transition-colors", location.pathname === '/category' ? "text-orange-500 font-bold" : "text-gray-600 hover:text-orange-500")}>全部分类</Link>
          <Link to="/orders" className={cn("font-medium transition-colors", location.pathname === '/orders' ? "text-orange-500 font-bold" : "text-gray-600 hover:text-orange-500")}>我的订单</Link>
        </nav>

        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block">
            <input 
              type="text" 
              placeholder="搜索好物..." 
              className="pl-10 pr-4 py-2 bg-gray-100 border-none rounded-full w-48 lg:w-64 focus:ring-2 focus:ring-orange-500 transition-all outline-none text-sm"
              onKeyDown={(e) => e.key === 'Enter' && navigate(`/search?q=${(e.target as HTMLInputElement).value}`)}
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
          
          <Link to="/cart" className="relative p-2 text-gray-600 hover:text-orange-500 transition-colors">
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-orange-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <Link to="/profile" className="flex items-center gap-2 p-1 pl-2 pr-4 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                <User className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium text-gray-700 hidden lg:block">{user.name}</span>
            </Link>
          ) : (
            <button 
              onClick={onLoginClick}
              className="px-6 py-2 bg-orange-500 text-white rounded-full font-medium hover:bg-orange-600 transition-all shadow-md shadow-orange-100 active:scale-95"
            >
              登录
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-gray-50 pt-16 pb-8 border-t border-gray-100">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold">郝</div>
            <span className="text-xl font-bold">有郝物</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed">
            发现生活中的美好，为您精选全球好物。简约、清新、高品质的购物体验。
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-gray-800">购物指南</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><Link to="#" className="hover:text-orange-500 transition-colors">购物流程</Link></li>
            <li><Link to="#" className="hover:text-orange-500 transition-colors">支付方式</Link></li>
            <li><Link to="#" className="hover:text-orange-500 transition-colors">配送政策</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-gray-800">售后服务</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><Link to="#" className="hover:text-orange-500 transition-colors">退换货政策</Link></li>
            <li><Link to="#" className="hover:text-orange-500 transition-colors">常见问题</Link></li>
            <li><Link to="#" className="hover:text-orange-500 transition-colors">联系客服</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-gray-800">关注我们</h4>
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-orange-500 hover:border-orange-500 cursor-pointer transition-all">
              <Package className="w-5 h-5" />
            </div>
            <div className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-orange-500 hover:border-orange-500 cursor-pointer transition-all">
              <Heart className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
      <div className="pt-8 border-t border-gray-200 text-center text-gray-400 text-sm">
        &copy; 2026 有郝物商城. All rights reserved.
      </div>
    </div>
  </footer>
);

const LoginModal = ({ isOpen, onClose, onLogin }: { isOpen: boolean, onClose: () => void, onLogin: (user: any) => void }) => {
  const [mode, setMode] = useState<'code' | 'password'>('code');
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
      >
        <button onClick={onClose} className="absolute top-6 right-6 p-2 text-gray-400 hover:text-gray-600 transition-colors">
          <X className="w-6 h-6" />
        </button>

        <div className="p-10">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4 shadow-lg shadow-orange-200">
              郝
            </div>
            <h2 className="text-2xl font-bold text-gray-800">欢迎回来</h2>
            <p className="text-gray-500 mt-2">登录 “有郝物” 开启美好生活</p>
          </div>

          <div className="flex bg-gray-100 p-1 rounded-xl mb-8">
            <button 
              onClick={() => setMode('code')}
              className={cn(
                "flex-1 py-2 text-sm font-medium rounded-lg transition-all",
                mode === 'code' ? "bg-white text-orange-500 shadow-sm" : "text-gray-500 hover:text-gray-700"
              )}
            >
              验证码登录
            </button>
            <button 
              onClick={() => setMode('password')}
              className={cn(
                "flex-1 py-2 text-sm font-medium rounded-lg transition-all",
                mode === 'password' ? "bg-white text-orange-500 shadow-sm" : "text-gray-500 hover:text-gray-700"
              )}
            >
              密码登录
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">手机号</label>
              <input 
                type="text" 
                placeholder="请输入手机号" 
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            {mode === 'code' ? (
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">验证码</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="6位验证码" 
                    className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                  />
                  <button className="px-4 py-3 text-sm font-medium text-orange-500 hover:text-orange-600 transition-colors">
                    获取验证码
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">密码</label>
                <input 
                  type="password" 
                  placeholder="请输入密码" 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                />
              </div>
            )}
          </div>

          <button 
            onClick={() => onLogin({ name: "郝物达人", id: "user123" })}
            className="w-full mt-8 py-4 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-100 active:scale-95"
          >
            立即登录
          </button>

          <p className="text-center text-sm text-gray-400 mt-6">
            登录即代表同意 <Link to="#" className="text-orange-500 hover:underline">用户协议</Link> 和 <Link to="#" className="text-orange-500 hover:underline">隐私政策</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

function ProductCard({ product, onAddToCart }: { product: Product, onAddToCart: (p: Product) => void, key?: string | number }) {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:shadow-gray-100 transition-all group"
    >
      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.tags.map(tag => (
            <span key={tag} className="px-2 py-1 bg-white/90 backdrop-blur-sm text-orange-500 text-[10px] font-bold rounded-md shadow-sm">
              {tag}
            </span>
          ))}
        </div>
      </Link>
      <div className="p-5">
        <div className="text-xs text-gray-400 mb-2">{product.category}</div>
        <Link to={`/product/${product.id}`} className="block font-bold text-gray-800 mb-3 line-clamp-1 hover:text-orange-500 transition-colors">
          {product.name}
        </Link>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-orange-500">¥{product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">¥{product.originalPrice}</span>
            )}
          </div>
          <button 
            onClick={() => onAddToCart(product)}
            className="p-2 bg-gray-50 text-gray-400 hover:bg-orange-500 hover:text-white rounded-xl transition-all active:scale-90"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// --- Pages ---

const HomePage = ({ products, onAddToCart }: { products: Product[], onAddToCart: (p: Product) => void }) => {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[1]);
  
  const getProductsByTag = (tag: string) => products.filter(p => p.tags.includes(tag));
  const getProductsByCategory = (cat: string) => products.filter(p => p.category === cat);

  return (
    <div className="pt-24 bg-white">
      {/* 1. Banner Area (Carousel Style) */}
      <section className="container mx-auto px-4 mb-16">
        <div className="relative h-[480px] rounded-[48px] overflow-hidden group">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0"
          >
            <img 
              src="https://picsum.photos/seed/shop-banner/1600/600" 
              alt="Banner" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
          </motion.div>
          
          <div className="absolute inset-0 flex items-center px-16 lg:px-32 z-10">
            <div className="max-w-2xl text-white">
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <span className="inline-block px-4 py-1 bg-orange-500 text-white text-xs font-bold rounded-full mb-6 tracking-widest uppercase">
                  Limited Edition
                </span>
                <h1 className="text-6xl lg:text-7xl font-black mb-8 leading-[1.1]">
                  有郝物<br />
                  <span className="text-orange-400">春季大促</span> 开启
                </h1>
                <p className="text-lg text-gray-100 mb-10 max-w-md leading-relaxed opacity-90">
                  全场满 ¥299 减 ¥50，更有会员专享 8.8 折优惠。发现生活中的每一份精致。
                </p>
                <div className="flex gap-4">
                  <Link to="/category" className="px-10 py-4 bg-orange-500 text-white rounded-2xl font-bold hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/20 active:scale-95">
                    立即抢购
                  </Link>
                  <button className="px-10 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-2xl font-bold hover:bg-white/20 transition-all active:scale-95">
                    了解详情
                  </button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Carousel Indicators */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
            {[0, 1, 2].map(i => (
              <div key={i} className={cn("h-1.5 rounded-full transition-all", i === 0 ? "w-8 bg-orange-500" : "w-2 bg-white/40")} />
            ))}
          </div>
        </div>
      </section>

      {/* 2. Category Navigation Area (Split Layout) */}
      <section className="container mx-auto px-4 mb-20">
        <div className="bg-gray-50 rounded-[40px] p-10 flex flex-col lg:flex-row gap-12 border border-gray-100">
          <div className="w-full lg:w-48 shrink-0">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Menu className="w-5 h-5 text-orange-500" />
              全部分类
            </h3>
            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 no-scrollbar">
              {CATEGORIES.slice(1).map(cat => (
                <button 
                  key={cat}
                  onMouseEnter={() => setActiveCategory(cat)}
                  className={cn(
                    "whitespace-nowrap px-6 py-3 rounded-xl font-bold text-sm transition-all text-left",
                    activeCategory === cat ? "bg-white text-orange-500 shadow-sm" : "text-gray-500 hover:text-gray-800"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <h4 className="text-lg font-bold text-gray-800">{activeCategory} · 热门推荐</h4>
              <Link to={`/category?type=${activeCategory}`} className="text-sm font-bold text-orange-500 hover:underline">查看全部</Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {getProductsByCategory(activeCategory).slice(0, 4).map(product => (
                <Link key={product.id} to={`/product/${product.id}`} className="group">
                  <div className="aspect-square rounded-2xl overflow-hidden bg-white mb-3 border border-gray-100 group-hover:shadow-md transition-all">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                  </div>
                  <div className="text-xs font-bold text-gray-800 line-clamp-1 group-hover:text-orange-500 transition-colors">{product.name}</div>
                  <div className="text-sm font-bold text-orange-500 mt-1">¥{product.price}</div>
                </Link>
              ))}
              {getProductsByCategory(activeCategory).length === 0 && (
                <div className="col-span-4 py-12 text-center text-gray-400 italic">该分类下暂无商品推荐</div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Product Recommendation Area (4 Sections) */}
      
      {/* Section 1: 首页推荐 (Home Recommendation) */}
      <section className="container mx-auto px-4 mb-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-orange-500 font-bold text-sm tracking-widest uppercase mb-2 block">Editor's Choice</span>
            <h2 className="text-4xl font-bold text-gray-800">首页推荐</h2>
          </div>
          <Link to="/category" className="text-gray-400 hover:text-orange-500 font-bold flex items-center gap-1 transition-all">
            查看更多 <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </section>

      {/* Section 2: 爆款专区 (Hot Zone) */}
      <section className="container mx-auto px-4 mb-20">
        <div className="bg-orange-500 rounded-[48px] p-12 lg:p-16 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-4xl font-bold text-white flex items-center gap-4">
                <Star className="w-10 h-10 fill-white" />
                爆款专区
              </h2>
              <div className="px-6 py-2 bg-white/20 backdrop-blur-md rounded-full text-white text-sm font-bold">
                全网销量 TOP 榜单
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {getProductsByTag("热销").concat(getProductsByTag("爆款")).slice(0, 4).map(product => (
                <div key={product.id} className="bg-white rounded-3xl p-4 shadow-xl shadow-orange-900/10">
                  <ProductCard product={product} onAddToCart={onAddToCart} />
                </div>
              ))}
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-[-10%] left-[-5%] w-64 h-64 bg-orange-400 rounded-full blur-3xl opacity-50" />
        </div>
      </section>

      {/* Section 3: 新品上线 (New Arrivals) */}
      <section className="container mx-auto px-4 mb-20">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-4xl font-bold text-gray-800">新品上线</h2>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-50 transition-colors">
              <ArrowRight className="w-5 h-5 rotate-180" />
            </div>
            <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-50 transition-colors">
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {getProductsByTag("新品").slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </section>

      {/* Section 4: 猜你喜欢 (Guess You Like) */}
      <section className="container mx-auto px-4 mb-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">猜你喜欢</h2>
          <div className="w-20 h-1.5 bg-orange-500 mx-auto rounded-full" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
        <div className="mt-16 text-center">
          <button className="px-12 py-4 bg-gray-50 text-gray-500 border border-gray-200 rounded-2xl font-bold hover:bg-gray-100 hover:text-gray-800 transition-all active:scale-95">
            加载更多商品
          </button>
        </div>
      </section>
    </div>
  );
};

const CategoryPage = ({ onAddToCart }: { onAddToCart: (p: Product) => void }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get('type') || "全部";
  
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  
  // Filter states
  const [priceRange, setPriceRange] = useState<[string, string]>(['', '']);
  const [tempPriceRange, setTempPriceRange] = useState<[string, string]>(['', '']);
  const [sortBy, setSortBy] = useState("综合排序");
  const [stockStatus, setStockStatus] = useState("仅看有货");
  const [comprehensiveFilters, setComprehensiveFilters] = useState<string[]>([]);
  
  // Applied filters (when clicking confirm)
  const [appliedFilters, setAppliedFilters] = useState({
    priceRange: ['', ''],
    sortBy: "综合排序",
    stockStatus: "仅看有货",
    comprehensiveFilters: [] as string[]
  });

  useEffect(() => {
    const type = new URLSearchParams(location.search).get('type');
    if (type) setSelectedCategory(type);
  }, [location.search]);

  const handleConfirmFilter = () => {
    setAppliedFilters({
      priceRange: tempPriceRange,
      sortBy,
      stockStatus,
      comprehensiveFilters
    });
  };

  const handleResetFilter = () => {
    setTempPriceRange(['', '']);
    setSortBy("综合排序");
    setStockStatus("仅看有货");
    setComprehensiveFilters([]);
    setAppliedFilters({
      priceRange: ['', ''],
      sortBy: "综合排序",
      stockStatus: "仅看有货",
      comprehensiveFilters: []
    });
  };

  const toggleComprehensiveFilter = (filter: string) => {
    setComprehensiveFilters(prev => 
      prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
    );
  };

  const filteredProducts = MOCK_PRODUCTS
    .filter(p => selectedCategory === "全部" || p.category === selectedCategory)
    .filter(p => {
      const min = Number(appliedFilters.priceRange[0]) || 0;
      const max = Number(appliedFilters.priceRange[1]) || Infinity;
      return p.price >= min && p.price <= max;
    })
    .filter(p => {
      if (appliedFilters.comprehensiveFilters.length === 0) return true;
      return appliedFilters.comprehensiveFilters.every(f => p.tags.includes(f));
    })
    .sort((a, b) => {
      if (appliedFilters.sortBy === "价格从低到高") return a.price - b.price;
      if (appliedFilters.sortBy === "价格从高到低") return b.price - a.price;
      if (appliedFilters.sortBy === "销量从高到低") return b.sales - a.sales;
      return 0; // 综合排序
    });

  return (
    <div className="pt-20 bg-white min-h-screen">
      {/* 1. Page Title Area */}
      <div className="w-full h-[60px] px-5 flex items-center justify-between border-b border-gray-100">
        <h1 className="text-[20px] font-bold text-orange-500">
          {selectedCategory === "全部" ? "全部分类" : selectedCategory}
        </h1>
        <button 
          onClick={() => navigate('/')}
          className="text-gray-600 hover:text-orange-500 hover:underline transition-all text-sm"
        >
          返回上一级
        </button>
      </div>

      <div className="container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        {/* 2. Left Filter Sidebar */}
        <aside className="w-full lg:w-[240px] shrink-0">
          <div className="bg-[#F5F5F5] rounded-lg p-[15px] sticky top-28">
            <div className="text-sm text-gray-500 mb-4 pb-4 border-b border-gray-200">
              共找到 <span className="text-orange-500 font-bold">{filteredProducts.length}</span> 件商品
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-gray-800 mb-3">价格区间</h3>
              <select 
                className="w-full mb-3 p-2 rounded bg-white border border-gray-200 text-sm outline-none"
                onChange={(e) => {
                  const val = e.target.value;
                  if (val) {
                    const [min, max] = val.split('-');
                    setTempPriceRange([min, max || '']);
                  } else {
                    setTempPriceRange(['', '']);
                  }
                }}
              >
                <option value="">全部价格</option>
                <option value="0-50">0-50</option>
                <option value="50-100">50-100</option>
                <option value="100-200">100-200</option>
                <option value="200-500">200-500</option>
                <option value="500-">500以上</option>
              </select>
              <div className="flex items-center gap-2">
                <input 
                  type="number" 
                  placeholder="最低价" 
                  value={tempPriceRange[0]}
                  onChange={(e) => setTempPriceRange([e.target.value, tempPriceRange[1]])}
                  onKeyDown={(e) => e.key === 'Enter' && handleConfirmFilter()}
                  className="w-full p-2 rounded bg-white text-sm outline-none text-center"
                />
                <span className="text-gray-400">-</span>
                <input 
                  type="number" 
                  placeholder="最高价" 
                  value={tempPriceRange[1]}
                  onChange={(e) => setTempPriceRange([tempPriceRange[0], e.target.value])}
                  onKeyDown={(e) => e.key === 'Enter' && handleConfirmFilter()}
                  className="w-full p-2 rounded bg-white text-sm outline-none text-center"
                />
              </div>
            </div>

            {/* Sales Sort */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-gray-800 mb-3">销量排序</h3>
              <div className="space-y-2">
                {["综合排序", "销量从高到低", "价格从低到高", "价格从高到低"].map(sort => (
                  <label key={sort} className="flex items-center gap-2 cursor-pointer">
                    <div className={cn(
                      "w-4 h-4 rounded-full border flex items-center justify-center",
                      sortBy === sort ? "border-orange-500" : "border-gray-300"
                    )}>
                      {sortBy === sort && <div className="w-2 h-2 rounded-full bg-orange-500" />}
                    </div>
                    <input 
                      type="radio" 
                      name="sort" 
                      value={sort} 
                      checked={sortBy === sort}
                      onChange={() => setSortBy(sort)}
                      className="hidden" 
                    />
                    <span className="text-sm text-gray-700">{sort}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-gray-800 mb-3">库存状态</h3>
              <div className="space-y-2">
                {["仅看有货", "包含无货"].map(status => (
                  <label key={status} className="flex items-center gap-2 cursor-pointer">
                    <div className={cn(
                      "w-4 h-4 rounded border flex items-center justify-center",
                      stockStatus === status ? "bg-orange-500 border-orange-500" : "border-gray-300 bg-white"
                    )}>
                      {stockStatus === status && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <input 
                      type="radio" 
                      name="stock" 
                      value={status} 
                      checked={stockStatus === status}
                      onChange={() => setStockStatus(status)}
                      className="hidden" 
                    />
                    <span className="text-sm text-gray-700">{status}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Comprehensive Filter */}
            <div className="mb-8">
              <h3 className="text-sm font-bold text-gray-800 mb-3">综合筛选</h3>
              <div className="space-y-2">
                {["包邮", "新品", "特惠"].map(filter => (
                  <label key={filter} className="flex items-center gap-2 cursor-pointer">
                    <div className={cn(
                      "w-4 h-4 rounded border flex items-center justify-center",
                      comprehensiveFilters.includes(filter) ? "bg-orange-500 border-orange-500" : "border-gray-300 bg-white"
                    )}>
                      {comprehensiveFilters.includes(filter) && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <input 
                      type="checkbox" 
                      checked={comprehensiveFilters.includes(filter)}
                      onChange={() => toggleComprehensiveFilter(filter)}
                      className="hidden" 
                    />
                    <span className="text-sm text-gray-700">{filter}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button 
                onClick={handleConfirmFilter}
                className="flex-1 py-2 bg-orange-500 text-white rounded text-sm font-bold hover:bg-orange-600 transition-colors"
              >
                确认筛选
              </button>
              <button 
                onClick={handleResetFilter}
                className="flex-1 py-2 bg-gray-200 text-gray-700 rounded text-sm font-bold hover:bg-gray-300 transition-colors"
              >
                重置筛选
              </button>
            </div>
          </div>
        </aside>

        {/* 3. Right Product List Area */}
        <main className="flex-1 lg:w-[75%] px-[10px]">
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-32 bg-gray-50 rounded-2xl">
              <Package className="w-16 h-16 text-gray-300 mb-4" />
              <p className="text-gray-500 mb-6">暂无符合条件的商品，可重置筛选条件哦</p>
              <button 
                onClick={handleResetFilter}
                className="px-6 py-2 bg-orange-500 text-white rounded-lg font-bold hover:bg-orange-600 transition-colors"
              >
                重置筛选
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[20px]">
                {filteredProducts.map(product => (
                  <div 
                    key={product.id} 
                    className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:shadow-orange-100/50 transition-all duration-300 cursor-pointer flex flex-col"
                    onClick={() => navigate(`/product/${product.id}`)}
                  >
                    <div className="relative aspect-square overflow-hidden bg-gray-50">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      {/* Hover Actions */}
                      <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2 translate-y-4 group-hover:translate-y-0">
                        <button 
                          onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
                          className="flex-1 bg-white text-gray-900 py-2 rounded-xl font-bold text-sm hover:bg-orange-50 transition-colors flex items-center justify-center gap-1"
                        >
                          <ShoppingCart className="w-4 h-4" /> 加入购物车
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); onAddToCart(product); navigate('/checkout'); }}
                          className="flex-1 bg-orange-500 text-white py-2 rounded-xl font-bold text-sm hover:bg-orange-600 transition-colors"
                        >
                          立即购买
                        </button>
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <div className="text-xs font-bold text-orange-500 mb-2 tracking-wider">{product.category}</div>
                      <h3 className="font-bold text-gray-800 text-lg mb-2 line-clamp-2 group-hover:text-orange-500 transition-colors" title={product.name}>
                        {product.name}
                      </h3>
                      <div className="mt-auto flex flex-col gap-1">
                        <div>
                          <span className="text-2xl font-black text-orange-500">¥{product.price}</span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-400 line-through ml-2">¥{product.originalPrice}</span>
                          )}
                        </div>
                        <span className="text-xs text-red-500">已售 {product.sales} 件</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Infinite Scroll Loader Mock */}
              <div className="mt-12 py-8 flex items-center justify-center text-gray-400 gap-2">
                <div className="w-4 h-4 border-2 border-gray-300 border-t-orange-500 rounded-full animate-spin" />
                <span className="text-sm">加载更多商品...</span>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

const CartPage = ({ 
  cart, 
  onUpdateQuantity, 
  onRemove, 
  onToggleSelect, 
  onToggleAll,
  onClear,
  onCheckout 
}: { 
  cart: CartItem[], 
  onUpdateQuantity: (id: string, q: number) => void,
  onRemove: (id: string) => void,
  onToggleSelect: (id: string) => void,
  onToggleAll: (selected: boolean) => void,
  onClear: () => void,
  onCheckout: () => void
}) => {
  const selectedItems = cart.filter(item => item.selected);
  const totalPrice = selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const isAllSelected = cart.length > 0 && cart.every(item => item.selected);

  return (
    <div className="pt-24 bg-gray-50 min-h-screen">
      {/* 1. Page Title Area */}
      <section className="bg-white border-b border-gray-100 py-12 mb-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">我的购物车</h1>
              <p className="text-gray-400 font-medium">共 {cart.length} 件好物，已选择 {selectedItems.length} 件</p>
            </div>
            {cart.length > 0 && (
              <button 
                onClick={onClear}
                className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition-colors font-bold text-sm"
              >
                <Trash2 className="w-4 h-4" />
                清空购物车
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-24">
        {cart.length === 0 ? (
          /* 2. Empty Cart Area */
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[48px] p-24 text-center border border-gray-100 shadow-xl shadow-gray-200/50"
          >
            <div className="w-32 h-32 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-10 relative">
              <ShoppingCart className="w-12 h-12 text-orange-500" />
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 bg-orange-200 rounded-full -z-10"
              />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">购物车空空如也</h2>
            <p className="text-gray-400 mb-12 text-lg max-w-md mx-auto">
              您的购物车还没有任何商品，快去商城挑选一些心仪的好物吧！
            </p>
            <Link 
              to="/" 
              className="inline-flex items-center gap-3 px-10 py-5 bg-orange-500 text-white rounded-[24px] font-bold hover:bg-orange-600 transition-all shadow-2xl shadow-orange-200 active:scale-95"
            >
              立即去逛逛
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        ) : (
          /* 3. Main Cart Area (Product List + Checkout) */
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left: Product List */}
            <div className="flex-1 space-y-6">
              {/* Select All Bar */}
              <div className="bg-white rounded-3xl p-6 flex items-center justify-between border border-gray-100 shadow-sm">
                <button 
                  onClick={() => onToggleAll(!isAllSelected)}
                  className="flex items-center gap-4 group"
                >
                  <div className={cn(
                    "w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all",
                    isAllSelected ? "bg-orange-500 border-orange-500 text-white" : "border-gray-200 group-hover:border-orange-300"
                  )}>
                    {isAllSelected && <Check className="w-4 h-4 stroke-[3]" />}
                  </div>
                  <span className="font-bold text-gray-700">全选</span>
                </button>
                <div className="text-sm text-gray-400 font-medium">
                  商品信息
                </div>
              </div>

              {/* Items */}
              <div className="space-y-4">
                {cart.map((item, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={item.id} 
                    className="bg-white rounded-[32px] p-6 flex items-center gap-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow group"
                  >
                    <button 
                      onClick={() => onToggleSelect(item.id)}
                      className={cn(
                        "w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all shrink-0",
                        item.selected ? "bg-orange-500 border-orange-500 text-white" : "border-gray-200 group-hover:border-orange-300"
                      )}
                    >
                      {item.selected && <Check className="w-4 h-4 stroke-[3]" />}
                    </button>
                    
                    <div className="w-28 h-28 rounded-2xl overflow-hidden shrink-0 bg-gray-50 border border-gray-100">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-gray-800 text-lg truncate pr-4">{item.name}</h3>
                        <button 
                          onClick={() => onRemove(item.id)}
                          className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">{item.category}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-baseline gap-1">
                          <span className="text-xs font-bold text-orange-500">¥</span>
                          <span className="text-xl font-black text-orange-500">{item.price}</span>
                        </div>
                        
                        <div className="flex items-center gap-4 bg-gray-50 rounded-2xl p-1 border border-gray-100">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-orange-500 hover:bg-white rounded-xl transition-all text-xl"
                          >
                            -
                          </button>
                          <span className="w-8 text-center font-bold text-gray-800">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-orange-500 hover:bg-white rounded-xl transition-all text-xl"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Checkout Area */}
            <div className="w-full lg:w-[400px] shrink-0">
              <div className="bg-white rounded-[48px] p-10 border border-gray-100 shadow-xl shadow-gray-200/30 sticky top-32">
                <h2 className="text-2xl font-black text-gray-900 mb-8">订单结算</h2>
                
                <div className="space-y-6 mb-10">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 font-medium">商品总额</span>
                    <span className="text-gray-800 font-bold">¥{totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 font-medium">运费</span>
                    <span className="text-green-500 font-bold">免运费</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 font-medium">活动优惠</span>
                    <span className="text-orange-500 font-bold">-¥0.00</span>
                  </div>
                  
                  <div className="pt-8 border-t border-dashed border-gray-200 flex justify-between items-end">
                    <div>
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">应付总额</div>
                      <div className="text-gray-400 text-xs">已包含税费</div>
                    </div>
                    <div className="text-right">
                      <span className="text-4xl font-black text-orange-500">¥{totalPrice.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <button 
                    disabled={selectedItems.length === 0}
                    onClick={onCheckout}
                    className="w-full py-6 bg-orange-500 text-white rounded-[24px] font-bold text-lg hover:bg-orange-600 transition-all shadow-2xl shadow-orange-200 disabled:opacity-50 disabled:shadow-none active:scale-95 flex items-center justify-center gap-3"
                  >
                    立即结算 ({selectedItems.length})
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <p className="text-center text-[10px] text-gray-300 font-bold uppercase tracking-widest">
                    安全支付保障 · 极速物流配送
                  </p>
                </div>

                {/* Extra Info */}
                <div className="mt-10 pt-10 border-t border-gray-50 grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-gray-400">
                    <ShieldCheck className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase">正品保证</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Truck className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase">全场包邮</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const HighlightedText = ({ text, terms }: { text: string, terms: string[] }) => {
  if (!terms.length || !terms[0].trim()) return <span>{text}</span>;
  // Escape terms for regex
  const escapedTerms = terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escapedTerms.join('|')})`, 'gi');
  const parts = text.split(regex);
  return (
    <span>
      {parts.map((part, i) => 
        regex.test(part) ? <span key={i} className="text-red-500 font-bold">{part}</span> : <span key={i}>{part}</span>
      )}
    </span>
  );
};

const SearchResultPage = ({ onAddToCart }: { onAddToCart: (p: Product) => void }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialQuery = queryParams.get('q') || "";
  
  const [query, setQuery] = useState(initialQuery);
  const [searchInput, setSearchInput] = useState(initialQuery);

  // Filter states (same as CategoryPage)
  const [priceRange, setPriceRange] = useState<[string, string]>(['', '']);
  const [tempPriceRange, setTempPriceRange] = useState<[string, string]>(['', '']);
  const [sortBy, setSortBy] = useState("综合排序");
  const [stockStatus, setStockStatus] = useState("仅看有货");
  const [comprehensiveFilters, setComprehensiveFilters] = useState<string[]>([]);
  
  // Applied filters
  const [appliedFilters, setAppliedFilters] = useState({
    priceRange: ['', ''],
    sortBy: "综合排序",
    stockStatus: "仅看有货",
    comprehensiveFilters: [] as string[]
  });

  useEffect(() => {
    const q = new URLSearchParams(location.search).get('q') || "";
    setQuery(q);
    setSearchInput(q);
  }, [location.search]);

  const handleSearch = () => {
    if (searchInput.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchInput.trim())}`);
    }
  };

  const handleClearSearch = () => {
    setSearchInput("");
  };

  const handleConfirmFilter = () => {
    setAppliedFilters({
      priceRange: tempPriceRange,
      sortBy,
      stockStatus,
      comprehensiveFilters
    });
  };

  const handleResetFilter = () => {
    setTempPriceRange(['', '']);
    setSortBy("综合排序");
    setStockStatus("仅看有货");
    setComprehensiveFilters([]);
    setAppliedFilters({
      priceRange: ['', ''],
      sortBy: "综合排序",
      stockStatus: "仅看有货",
      comprehensiveFilters: []
    });
  };

  const toggleComprehensiveFilter = (filter: string) => {
    setComprehensiveFilters(prev => 
      prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
    );
  };

  // Synonym matching logic
  const synonyms: Record<string, string[]> = {
    "水杯": ["杯子", "水杯", "保温杯"],
    "纸巾": ["抽纸", "纸巾", "卷纸"],
    "零食": ["饼干", "薯片", "零食", "糖果"]
  };
  
  const searchTerms = synonyms[query] || [query];

  // Calculate relevance and filter
  const searchResults = MOCK_PRODUCTS
    .map(p => {
      let relevance = 0;
      const nameLower = p.name.toLowerCase();
      const queryLower = query.toLowerCase();
      
      if (nameLower.includes(queryLower)) {
        relevance = 2; // Exact match
      } else if (searchTerms.some(term => nameLower.includes(term.toLowerCase()) || p.category.toLowerCase().includes(term.toLowerCase()))) {
        relevance = 1; // Synonym or category match
      }
      
      return { ...p, relevance };
    })
    .filter(p => p.relevance > 0)
    .filter(p => {
      const min = Number(appliedFilters.priceRange[0]) || 0;
      const max = Number(appliedFilters.priceRange[1]) || Infinity;
      return p.price >= min && p.price <= max;
    })
    .filter(p => {
      if (appliedFilters.comprehensiveFilters.length === 0) return true;
      return appliedFilters.comprehensiveFilters.every(f => p.tags.includes(f));
    })
    .sort((a, b) => {
      if (appliedFilters.sortBy === "价格从低到高") return a.price - b.price;
      if (appliedFilters.sortBy === "价格从高到低") return b.price - a.price;
      if (appliedFilters.sortBy === "销量从高到低") return b.sales - a.sales;
      // Default: Relevance + Sales
      if (b.relevance !== a.relevance) return b.relevance - a.relevance;
      return b.sales - a.sales;
    });

  return (
    <div className="pt-20 bg-white min-h-screen">
      {/* 1. Search Result Title Area */}
      <div className="w-full h-[60px] px-5 flex items-center justify-between border-b border-gray-100">
        <div className="text-gray-600 text-sm">
          为你找到「<span className="text-red-500 font-bold text-base">{query}</span>」相关商品共 <span className="font-bold">{searchResults.length}</span> 件
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex items-center">
            <input 
              type="text" 
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="搜索好物，应有尽有"
              className="w-64 h-9 pl-4 pr-8 bg-gray-100 rounded-full text-sm outline-none focus:ring-2 focus:ring-orange-500 transition-all"
            />
            {searchInput && (
              <button 
                onClick={handleClearSearch}
                className="absolute right-3 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button 
            onClick={handleSearch}
            className="h-9 px-5 bg-orange-500 text-white rounded-full text-sm font-bold hover:bg-orange-600 transition-colors"
          >
            搜索
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        {/* 2. Left Filter Sidebar (Same as CategoryPage) */}
        <aside className="w-full lg:w-[240px] shrink-0">
          <div className="bg-[#F5F5F5] rounded-lg p-[15px] sticky top-28">
            <div className="text-sm text-gray-500 mb-4 pb-4 border-b border-gray-200">
              共找到 <span className="text-orange-500 font-bold">{searchResults.length}</span> 件商品
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-gray-800 mb-3">价格区间</h3>
              <select 
                className="w-full mb-3 p-2 rounded bg-white border border-gray-200 text-sm outline-none"
                onChange={(e) => {
                  const val = e.target.value;
                  if (val) {
                    const [min, max] = val.split('-');
                    setTempPriceRange([min, max || '']);
                  } else {
                    setTempPriceRange(['', '']);
                  }
                }}
              >
                <option value="">全部价格</option>
                <option value="0-50">0-50</option>
                <option value="50-100">50-100</option>
                <option value="100-200">100-200</option>
                <option value="200-500">200-500</option>
                <option value="500-">500以上</option>
              </select>
              <div className="flex items-center gap-2">
                <input 
                  type="number" 
                  placeholder="最低价" 
                  value={tempPriceRange[0]}
                  onChange={(e) => setTempPriceRange([e.target.value, tempPriceRange[1]])}
                  onKeyDown={(e) => e.key === 'Enter' && handleConfirmFilter()}
                  className="w-full p-2 rounded bg-white text-sm outline-none text-center"
                />
                <span className="text-gray-400">-</span>
                <input 
                  type="number" 
                  placeholder="最高价" 
                  value={tempPriceRange[1]}
                  onChange={(e) => setTempPriceRange([tempPriceRange[0], e.target.value])}
                  onKeyDown={(e) => e.key === 'Enter' && handleConfirmFilter()}
                  className="w-full p-2 rounded bg-white text-sm outline-none text-center"
                />
              </div>
            </div>

            {/* Sales Sort */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-gray-800 mb-3">销量排序</h3>
              <div className="space-y-2">
                {["综合排序", "销量从高到低", "价格从低到高", "价格从高到低"].map(sort => (
                  <label key={sort} className="flex items-center gap-2 cursor-pointer">
                    <div className={cn(
                      "w-4 h-4 rounded-full border flex items-center justify-center",
                      sortBy === sort ? "border-orange-500" : "border-gray-300"
                    )}>
                      {sortBy === sort && <div className="w-2 h-2 rounded-full bg-orange-500" />}
                    </div>
                    <input 
                      type="radio" 
                      name="sort" 
                      value={sort} 
                      checked={sortBy === sort}
                      onChange={() => setSortBy(sort)}
                      className="hidden" 
                    />
                    <span className="text-sm text-gray-700">{sort}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-gray-800 mb-3">库存状态</h3>
              <div className="space-y-2">
                {["仅看有货", "包含无货"].map(status => (
                  <label key={status} className="flex items-center gap-2 cursor-pointer">
                    <div className={cn(
                      "w-4 h-4 rounded border flex items-center justify-center",
                      stockStatus === status ? "bg-orange-500 border-orange-500" : "border-gray-300 bg-white"
                    )}>
                      {stockStatus === status && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <input 
                      type="radio" 
                      name="stock" 
                      value={status} 
                      checked={stockStatus === status}
                      onChange={() => setStockStatus(status)}
                      className="hidden" 
                    />
                    <span className="text-sm text-gray-700">{status}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Comprehensive Filter */}
            <div className="mb-8">
              <h3 className="text-sm font-bold text-gray-800 mb-3">综合筛选</h3>
              <div className="space-y-2">
                {["包邮", "新品", "特惠"].map(filter => (
                  <label key={filter} className="flex items-center gap-2 cursor-pointer">
                    <div className={cn(
                      "w-4 h-4 rounded border flex items-center justify-center",
                      comprehensiveFilters.includes(filter) ? "bg-orange-500 border-orange-500" : "border-gray-300 bg-white"
                    )}>
                      {comprehensiveFilters.includes(filter) && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <input 
                      type="checkbox" 
                      checked={comprehensiveFilters.includes(filter)}
                      onChange={() => toggleComprehensiveFilter(filter)}
                      className="hidden" 
                    />
                    <span className="text-sm text-gray-700">{filter}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button 
                onClick={handleConfirmFilter}
                className="flex-1 py-2 bg-orange-500 text-white rounded text-sm font-bold hover:bg-orange-600 transition-colors"
              >
                确认筛选
              </button>
              <button 
                onClick={handleResetFilter}
                className="flex-1 py-2 bg-gray-200 text-gray-700 rounded text-sm font-bold hover:bg-gray-300 transition-colors"
              >
                重置筛选
              </button>
            </div>
          </div>
        </aside>

        {/* 3. Right Product List Area */}
        <main className="flex-1 lg:w-[75%] px-[10px]">
          {searchResults.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-32 bg-gray-50 rounded-2xl">
              <Package className="w-16 h-16 text-gray-300 mb-4" />
              <p className="text-gray-500 mb-6">暂无符合条件的商品，可重置筛选条件哦</p>
              <button 
                onClick={handleResetFilter}
                className="px-6 py-2 bg-orange-500 text-white rounded-lg font-bold hover:bg-orange-600 transition-colors"
              >
                重置筛选
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[20px]">
                {searchResults.map(product => (
                  <div 
                    key={product.id} 
                    className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:shadow-orange-100/50 transition-all duration-300 cursor-pointer flex flex-col relative"
                    onClick={() => navigate(`/product/${product.id}`)}
                  >
                    {/* Relevance Label */}
                    <div className="absolute top-2 left-2 z-10 bg-blue-50 text-blue-500 border border-blue-100 text-[10px] px-2 py-1 rounded font-bold shadow-sm">
                      {product.relevance === 2 ? "高度相关" : "一般相关"}
                    </div>
                    
                    <div className="relative aspect-square overflow-hidden bg-gray-50">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      {/* Hover Actions */}
                      <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2 translate-y-4 group-hover:translate-y-0">
                        <button 
                          onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
                          className="flex-1 bg-white text-gray-900 py-2 rounded-xl font-bold text-sm hover:bg-orange-50 transition-colors flex items-center justify-center gap-1"
                        >
                          <ShoppingCart className="w-4 h-4" /> 加入购物车
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); onAddToCart(product); navigate('/checkout'); }}
                          className="flex-1 bg-orange-500 text-white py-2 rounded-xl font-bold text-sm hover:bg-orange-600 transition-colors"
                        >
                          立即购买
                        </button>
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <div className="text-xs font-bold text-orange-500 mb-2 tracking-wider">{product.category}</div>
                      <h3 className="font-bold text-gray-800 text-lg mb-2 line-clamp-2 group-hover:text-orange-500 transition-colors" title={product.name}>
                        <HighlightedText text={product.name} terms={searchTerms} />
                      </h3>
                      <div className="mt-auto flex flex-col gap-1">
                        <div>
                          <span className="text-2xl font-black text-orange-500">¥{product.price}</span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-400 line-through ml-2">¥{product.originalPrice}</span>
                          )}
                        </div>
                        <span className="text-xs text-red-500">已售 {product.sales} 件</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Infinite Scroll Loader Mock */}
              <div className="mt-12 py-8 flex items-center justify-center text-gray-400 gap-2">
                <div className="w-4 h-4 border-2 border-gray-300 border-t-orange-500 rounded-full animate-spin" />
                <span className="text-sm">加载更多商品...</span>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

const ProductDetailPage = ({ onAddToCart }: { onAddToCart: (p: Product, q?: number, s?: string) => void }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = MOCK_PRODUCTS.find(p => p.id === id) || MOCK_PRODUCTS[0];
  
  // Mock data for new requirements
  let stock = 15; // Mock stock
  const sales = product.sales || 1200;
  const specs = ["标准款", "升级版", "豪华套装"];
  
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("商品详情");
  const [selectedSpec, setSelectedSpec] = useState<string | null>(null);
  const [mainImage, setMainImage] = useState(product.image);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomStyle, setZoomStyle] = useState({});
  const [isFavorited, setIsFavorited] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const thumbnails = [
    product.image,
    `https://picsum.photos/seed/${product.id}1/800/800`,
    `https://picsum.photos/seed/${product.id}2/800/800`,
    `https://picsum.photos/seed/${product.id}3/800/800`,
    `https://picsum.photos/seed/${product.id}4/800/800`,
  ];

  useEffect(() => {
    setMainImage(thumbnails[currentImageIndex]);
  }, [currentImageIndex]);

  useEffect(() => {
    if (isZoomed) return;
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % thumbnails.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isZoomed, thumbnails.length]);

  const handleMouseMove = (e: any) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(2)'
    });
  };

  const handleMouseLeave = () => {
    setIsZoomed(false);
    setZoomStyle({ transform: 'scale(1)' });
  };

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleAddToCart = () => {
    if (!selectedSpec) return;
    onAddToCart({ ...product }, quantity, selectedSpec);
    showNotification("加入购物车成功");
  };

  const handleBuyNow = () => {
    if (!selectedSpec) return;
    onAddToCart({ ...product }, quantity, selectedSpec);
    navigate('/checkout');
  };

  const toggleFavorite = () => {
    setIsFavorited(!isFavorited);
    showNotification(isFavorited ? "已取消收藏" : "收藏成功");
  };

  return (
    <div className="pt-16 bg-white min-h-screen">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-gray-800 text-white px-6 py-3 rounded-full shadow-lg z-50 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-green-400" />
          {toastMessage}
        </div>
      )}

      {/* 1. Page Title Area */}
      <section className="w-full h-[50px] px-5 flex items-center border-b border-gray-100">
        <h1 
          className="text-gray-800 font-bold text-[18px] truncate w-full" 
          title={product.name}
        >
          {product.name}
        </h1>
      </section>

      <div className="container mx-auto px-5 pt-6 pb-24">
        <div className="flex flex-col lg:flex-row gap-8 mb-16">
          {/* 2. Left Product Image Area (40%) */}
          <div className="w-full lg:w-[40%] h-[550px] flex gap-4">
            {/* Thumbnails (20%) */}
            <div className="w-[20%] flex flex-col gap-3 overflow-y-auto scrollbar-hide pb-2">
              {thumbnails.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={cn(
                    "w-full aspect-square shrink-0 rounded-[4px] overflow-hidden border-2 transition-all",
                    currentImageIndex === idx ? "border-orange-500" : "border-gray-200 hover:border-gray-300"
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
            
            {/* Main Image (80%) */}
            <div 
              className="w-[80%] h-full relative overflow-hidden bg-gray-100 rounded-lg cursor-zoom-in group"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <img 
                src={mainImage} 
                alt={product.name} 
                className={cn(
                  "w-full h-full object-cover transition-transform duration-200 ease-out",
                  !isZoomed && "transition-none" // Disable transition when not zoomed to avoid lag on enter
                )}
                style={isZoomed ? zoomStyle : {}}
                referrerPolicy="no-referrer"
              />
              {!isZoomed && (
                <>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImageIndex((prev) => (prev - 1 + thumbnails.length) % thumbnails.length);
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white shadow-md"
                  >
                    <ChevronRight className="w-6 h-6 rotate-180 text-gray-600" />
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImageIndex((prev) => (prev + 1) % thumbnails.length);
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white shadow-md"
                  >
                    <ChevronRight className="w-6 h-6 text-gray-600" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* 3. Right Product Info Area (55%) */}
          <div className="w-full lg:w-[55%]">
            <div className="sticky top-24 bg-[#F8F9FA] p-5 rounded-lg h-[550px] flex flex-col">
              
              {/* Price Area */}
              <div className="mb-4">
                <div className="flex items-baseline gap-3">
                  {product.originalPrice && (
                    <span className="text-[24px] text-gray-400 line-through">¥{product.originalPrice}</span>
                  )}
                  <span className="text-[36px] font-bold text-orange-500">¥{product.price}</span>
                  <div className="flex gap-2 ml-2">
                    <span className="px-2 py-0.5 bg-red-100 text-red-500 text-xs rounded">立减 20 元</span>
                    <span className="px-2 py-0.5 bg-red-100 text-red-500 text-xs rounded">特惠</span>
                  </div>
                </div>
              </div>

              {/* Stock & Sales */}
              <div className="mb-4 text-gray-600 text-sm flex items-center gap-2">
                {stock > 0 ? (
                  <>
                    <span>库存：{stock} 件</span>
                    <span className="text-gray-300">|</span>
                    <span>已售：{sales} 件</span>
                    {stock < 10 && (
                      <span className="text-orange-500 ml-2">仅剩 {stock} 件，手慢无</span>
                    )}
                  </>
                ) : (
                  <span className="text-red-500 font-bold">库存：无货</span>
                )}
              </div>

              {/* Specs Selection */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-3">
                  {specs.map(spec => (
                    <button 
                      key={spec}
                      onClick={() => setSelectedSpec(spec)}
                      className={cn(
                        "px-4 py-2 rounded text-sm transition-all border",
                        selectedSpec === spec 
                          ? "border-orange-500 bg-orange-50 text-orange-500" 
                          : "border-gray-200 text-gray-600 hover:border-orange-300"
                      )}
                    >
                      {spec}
                    </button>
                  ))}
                </div>
                {!selectedSpec && (
                  <p className="text-gray-400 text-xs mt-2">请选择商品规格</p>
                )}
              </div>

              {/* Quantity Selection */}
              <div className="mb-6 flex items-center gap-4">
                <div className="flex items-center bg-gray-100 rounded-full p-1">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1 || stock === 0}
                    className="w-8 h-8 flex items-center justify-center bg-orange-500 text-white rounded-full disabled:bg-gray-300 disabled:text-gray-500 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input 
                    type="number" 
                    value={quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      if (!isNaN(val)) {
                        setQuantity(Math.min(Math.max(1, val), stock));
                      }
                    }}
                    className="w-12 text-center bg-transparent font-bold text-gray-800 outline-none"
                    min="1"
                    max={stock}
                    disabled={stock === 0}
                  />
                  <button 
                    onClick={() => setQuantity(Math.min(stock, quantity + 1))}
                    disabled={quantity >= stock || stock === 0}
                    className="w-8 h-8 flex items-center justify-center bg-orange-500 text-white rounded-full disabled:bg-gray-300 disabled:text-gray-500 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Spacer to push buttons to bottom if needed, or just let them sit */}
              <div className="flex-grow"></div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 mb-4">
                <button 
                  onClick={handleAddToCart}
                  disabled={stock === 0 || !selectedSpec}
                  className="w-full py-3 bg-gray-200 text-orange-500 rounded-[8px] font-bold text-[18px] hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 transition-colors"
                >
                  加入购物车
                </button>
                <button 
                  onClick={handleBuyNow}
                  disabled={stock === 0 || !selectedSpec}
                  className="w-full py-3 bg-orange-500 text-white rounded-[8px] font-bold text-[18px] hover:bg-orange-600 disabled:bg-gray-300 disabled:text-gray-500 transition-colors"
                >
                  立即购买
                </button>
              </div>

              {/* Favorite & Services */}
              <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                <button 
                  onClick={toggleFavorite}
                  className="flex items-center gap-1 text-gray-600 hover:text-orange-500 transition-colors"
                >
                  <Star className={cn("w-5 h-5", isFavorited ? "fill-orange-500 text-orange-500" : "")} />
                  <span className="text-sm">收藏商品</span>
                </button>
                
                <div className="flex items-center gap-4 text-gray-500 text-xs">
                  <div className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> 包邮</div>
                  <div className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> 7天无理由退换</div>
                  <div className="flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> 假一赔十</div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* 4. Bottom Detailed Description Area */}
        <div className="w-full">
          {/* Tabs */}
          <div className="flex gap-2 mb-6 border-b border-gray-200 pb-2">
            {["商品详情", "规格参数", "用户评价", "售后保障"].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-6 py-2 rounded-t-lg text-sm transition-colors",
                  activeTab === tab 
                    ? "bg-orange-500 text-white" 
                    : "bg-gray-100 text-gray-600 hover:bg-orange-100"
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="min-h-[400px]">
            {activeTab === "商品详情" && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
                <img src={`https://picsum.photos/seed/${product.id}desc1/1200/600`} alt="Detail 1" className="w-full rounded-lg" referrerPolicy="no-referrer" />
                <img src={`https://picsum.photos/seed/${product.id}desc2/1200/600`} alt="Detail 2" className="w-full rounded-lg" referrerPolicy="no-referrer" />
              </div>
            )}
            
            {activeTab === "规格参数" && (
              <div className="animate-in fade-in duration-300">
                <table className="w-full border-collapse">
                  <tbody>
                    {[
                      { label: "商品名称", value: product.name },
                      { label: "商品编号", value: `SKU${product.id}987654` },
                      { label: "商品毛重", value: "1.2kg" },
                      { label: "商品产地", value: "中国大陆" },
                      { label: "材质", value: "优质环保材料" },
                      { label: "适用场景", value: "日常、送礼" },
                    ].map((item, idx) => (
                      <tr key={idx} className="border-b border-gray-100">
                        <td className="py-4 px-6 bg-gray-50 text-gray-500 w-1/3">{item.label}</td>
                        <td className="py-4 px-6 text-gray-800">{item.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === "用户评价" && (
              <div className="animate-in fade-in duration-300">
                <div className="space-y-6">
                  {[1, 2, 3].map((review) => (
                    <div key={review} className="border-b border-gray-100 pb-6">
                      <div className="flex items-center gap-4 mb-3">
                        <img src={`https://picsum.photos/seed/user${review}/40/40`} alt="User" className="w-10 h-10 rounded-full" referrerPolicy="no-referrer" />
                        <div>
                          <div className="text-sm font-medium text-gray-800">用户_183***{review}</div>
                          <div className="text-xs text-gray-400">2023-10-1{review} 14:30</div>
                        </div>
                        <div className="ml-auto flex text-orange-400">
                          {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">东西收到了，质量非常好，与卖家描述的完全一致，非常满意，真的很喜欢，完全超出期望值，发货速度非常快，包装非常仔细、严实。</p>
                      <div className="flex gap-2">
                        <img src={`https://picsum.photos/seed/review${review}1/100/100`} alt="Review img" className="w-20 h-20 rounded object-cover" referrerPolicy="no-referrer" />
                        <img src={`https://picsum.photos/seed/review${review}2/100/100`} alt="Review img" className="w-20 h-20 rounded object-cover" referrerPolicy="no-referrer" />
                      </div>
                    </div>
                  ))}
                  <div className="flex justify-center pt-4">
                    <button className="px-6 py-2 border border-gray-200 rounded-full text-gray-600 hover:border-orange-500 hover:text-orange-500 transition-colors">
                      下一页
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "售后保障" && (
              <div className="space-y-6 text-gray-600 animate-in fade-in duration-300">
                <div className="flex gap-4">
                  <ShieldCheck className="w-6 h-6 text-orange-500 shrink-0" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">正品行货</h3>
                    <p className="text-sm">有郝物向您保证所售商品均为正品行货，自带机打发票，与商品一起寄送。凭质保证书及有郝物发票，可享受全国联保服务。</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Heart className="w-6 h-6 text-orange-500 shrink-0" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">7天无理由退换货</h3>
                    <p className="text-sm">客户购买商品7日内（含7日，自客户收到商品之日起计算），在保证商品完好的前提下，可无理由退换货。（部分商品除外，详情请见各商品细则）</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const CheckoutPage = ({ cart, onPlaceOrder }: { cart: CartItem[], onPlaceOrder: () => void }) => {
  const navigate = useNavigate();
  const selectedItems = cart.filter(item => item.selected);
  const totalPrice = selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const [selectedAddress, setSelectedAddress] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('wechat');

  const addresses = [
    { id: 0, name: "张三", phone: "138****1234", address: "北京市朝阳区建国路88号SOHO现代城", isDefault: true },
    { id: 1, name: "李四", phone: "139****5678", address: "上海市浦东新区世纪大道100号", isDefault: false }
  ];

  if (selectedItems.length === 0) {
    return (
      <div className="pt-32 pb-20 text-center min-h-screen bg-gray-50">
        <h2 className="text-2xl font-bold mb-4">暂无结算商品</h2>
        <button onClick={() => navigate('/cart')} className="text-orange-500 font-bold">返回购物车</button>
      </div>
    );
  }

  return (
    <div className="pt-24 bg-gray-50 min-h-screen pb-40">
      {/* 1. Page Title Area */}
      <section className="bg-white border-b border-gray-100 py-8 mb-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">确认订单</h1>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-4xl space-y-8">
        {/* 2. Address Area */}
        <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-orange-500" />
              收货地址
            </h2>
            <button className="text-sm font-bold text-orange-500 hover:text-orange-600">新增地址</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {addresses.map((addr, idx) => (
              <div 
                key={addr.id}
                onClick={() => setSelectedAddress(idx)}
                className={cn(
                  "p-6 rounded-2xl border-2 cursor-pointer transition-all relative",
                  selectedAddress === idx ? "border-orange-500 bg-orange-50/50" : "border-gray-100 hover:border-orange-200"
                )}
              >
                {selectedAddress === idx && (
                  <div className="absolute top-0 right-0 bg-orange-500 text-white rounded-bl-xl rounded-tr-xl px-2 py-1">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                )}
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-bold text-gray-800 text-lg">{addr.name}</span>
                  <span className="text-gray-500 font-medium">{addr.phone}</span>
                  {addr.isDefault && <span className="text-[10px] bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full font-bold">默认</span>}
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{addr.address}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Order Items Area */}
        <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Package className="w-5 h-5 text-orange-500" />
            商品信息
          </h2>
          
          <div className="space-y-6">
            {selectedItems.map(item => (
              <div key={item.id} className="flex gap-6 py-4 border-b border-gray-50 last:border-0 last:pb-0">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-50 shrink-0 border border-gray-100">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <h3 className="font-bold text-gray-800 truncate mb-1">{item.name}</h3>
                  <p className="text-xs text-gray-400 mb-2">{item.category}</p>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-orange-500">¥{item.price}</span>
                    <span className="text-gray-500 font-medium">x{item.quantity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 pt-6 border-t border-dashed border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-500">商品总额</span>
              <span className="font-bold text-gray-800">¥{totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500">运费</span>
              <span className="font-bold text-green-500">免运费</span>
            </div>
          </div>
        </div>

        {/* 4. Payment Method Area */}
        <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-orange-500" />
            支付方式
          </h2>
          <div className="flex gap-4">
            <button 
              onClick={() => setPaymentMethod('wechat')}
              className={cn(
                "flex-1 py-4 rounded-2xl border-2 font-bold transition-all flex items-center justify-center gap-2",
                paymentMethod === 'wechat' ? "border-[#07C160] text-[#07C160] bg-[#07C160]/5" : "border-gray-100 text-gray-500 hover:border-gray-200"
              )}
            >
              微信支付
            </button>
            <button 
              onClick={() => setPaymentMethod('alipay')}
              className={cn(
                "flex-1 py-4 rounded-2xl border-2 font-bold transition-all flex items-center justify-center gap-2",
                paymentMethod === 'alipay' ? "border-[#1677FF] text-[#1677FF] bg-[#1677FF]/5" : "border-gray-100 text-gray-500 hover:border-gray-200"
              )}
            >
              支付宝
            </button>
          </div>
        </div>
      </div>

      {/* 5. Bottom Fixed Checkout Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] z-40">
        <div className="container mx-auto px-4 max-w-4xl flex items-center justify-between">
          <div>
            <span className="text-gray-500 mr-2">实付款:</span>
            <span className="text-3xl font-black text-orange-500">¥{totalPrice.toFixed(2)}</span>
          </div>
          <button 
            onClick={onPlaceOrder}
            className="px-12 py-4 bg-orange-500 text-white rounded-2xl font-bold text-lg hover:bg-orange-600 transition-all shadow-xl shadow-orange-200 active:scale-95"
          >
            提交订单
          </button>
        </div>
      </div>
    </div>
  );
};

const OrdersPage = ({ orders }: { orders: Order[] }) => {
  const [activeTab, setActiveTab] = useState('all');
  
  const tabs = [
    { id: 'all', label: '全部' },
    { id: 'pending_payment', label: '待付款' },
    { id: 'pending_shipment', label: '待发货' },
    { id: 'pending_receipt', label: '待收货' },
    { id: 'pending_review', label: '待评价' },
  ];

  const filteredOrders = activeTab === 'all' 
    ? orders 
    : orders.filter(order => order.status === activeTab);

  const getStatusText = (status: string) => {
    switch(status) {
      case 'pending_payment': return '待付款';
      case 'pending_shipment': return '待发货';
      case 'pending_receipt': return '待收货';
      case 'pending_review': return '待评价';
      case 'completed': return '已完成';
      case 'cancelled': return '已取消';
      default: return status;
    }
  };

  const renderActionButtons = (status: string) => {
    switch(status) {
      case 'pending_payment':
        return (
          <>
            <button className="px-4 py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors">取消订单</button>
            <button className="px-4 py-2 bg-orange-500 text-white rounded-xl text-sm font-bold hover:bg-orange-600 transition-colors shadow-md shadow-orange-200">立即付款</button>
          </>
        );
      case 'pending_shipment':
        return (
          <>
            <button className="px-4 py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors">申请退款</button>
            <button className="px-4 py-2 border border-orange-200 text-orange-500 rounded-xl text-sm font-bold hover:bg-orange-50 transition-colors">催发货</button>
          </>
        );
      case 'pending_receipt':
        return (
          <>
            <button className="px-4 py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors">查看物流</button>
            <button className="px-4 py-2 bg-orange-500 text-white rounded-xl text-sm font-bold hover:bg-orange-600 transition-colors shadow-md shadow-orange-200">确认收货</button>
          </>
        );
      case 'pending_review':
        return (
          <>
            <button className="px-4 py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors">申请售后</button>
            <button className="px-4 py-2 border border-orange-200 text-orange-500 rounded-xl text-sm font-bold hover:bg-orange-50 transition-colors">评价商品</button>
          </>
        );
      case 'completed':
      case 'cancelled':
        return (
          <button className="px-4 py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors">删除订单</button>
        );
      default:
        return null;
    }
  };

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Page Title */}
        <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-8">我的订单</h1>
        
        {/* Status Tabs */}
        <div className="bg-white rounded-2xl p-2 mb-6 shadow-sm flex overflow-x-auto hide-scrollbar">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-6 py-3 rounded-xl font-bold text-sm whitespace-nowrap transition-all",
                activeTab === tab.id 
                  ? "bg-gray-900 text-white shadow-md" 
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Order List */}
        {filteredOrders.length === 0 ? (
          <div className="text-center py-32 bg-white rounded-[32px] shadow-sm border border-gray-100">
            <Package className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">暂无相关订单</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map(order => (
              <div key={order.id} className="bg-white border border-gray-100 rounded-[32px] p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow">
                {/* Order Header */}
                <div className="flex flex-wrap justify-between items-center mb-6 pb-6 border-b border-gray-50 gap-4">
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="font-bold text-gray-800">{order.date}</span>
                    <span className="hidden md:inline text-gray-200">|</span>
                    <span className="hidden md:inline">订单号: {order.id}</span>
                  </div>
                  <span className={cn(
                    "px-4 py-1.5 text-xs font-bold rounded-full",
                    order.status === 'pending_payment' ? "bg-red-50 text-red-500" :
                    order.status === 'pending_shipment' ? "bg-orange-50 text-orange-500" :
                    order.status === 'pending_receipt' ? "bg-blue-50 text-blue-500" :
                    order.status === 'pending_review' ? "bg-green-50 text-green-500" :
                    "bg-gray-100 text-gray-600"
                  )}>
                    {getStatusText(order.status)}
                  </span>
                </div>
                
                {/* Order Items */}
                <div className="space-y-4 mb-6">
                  {order.items.map(item => (
                    <div key={item.id} className="flex items-center gap-4 group cursor-pointer">
                      <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden bg-gray-50 shrink-0 border border-gray-100 group-hover:border-orange-200 transition-colors">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-gray-800 text-base md:text-lg truncate group-hover:text-orange-500 transition-colors">{item.name}</h4>
                        <p className="text-sm text-gray-400 mt-1">{item.category}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-bold text-gray-800 text-lg">¥{item.price}</div>
                        <div className="text-sm text-gray-400 mt-1">x {item.quantity}</div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Order Footer & Actions */}
                <div className="pt-6 border-t border-gray-50 flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
                  <div className="text-gray-500 text-sm w-full md:w-auto text-right md:text-left">
                    共 {order.items.reduce((sum, item) => sum + item.quantity, 0)} 件商品，实付金额：
                    <span className="text-2xl font-black text-orange-500 ml-1">¥{order.total.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                    {renderActionButtons(order.status)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// --- Main App ---

const AppContent = () => {
  const [user, setUser] = useState<any>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([
    {
      id: `ORD${Math.floor(Math.random() * 1000000)}`,
      date: '2026/03/28',
      items: [{ ...MOCK_PRODUCTS[0], quantity: 1, selected: true }],
      total: MOCK_PRODUCTS[0].price,
      status: 'pending_payment'
    },
    {
      id: `ORD${Math.floor(Math.random() * 1000000)}`,
      date: '2026/03/25',
      items: [{ ...MOCK_PRODUCTS[1], quantity: 1, selected: true }, { ...MOCK_PRODUCTS[2], quantity: 1, selected: true }],
      total: MOCK_PRODUCTS[1].price + MOCK_PRODUCTS[2].price,
      status: 'pending_receipt'
    },
    {
      id: `ORD${Math.floor(Math.random() * 1000000)}`,
      date: '2026/03/20',
      items: [{ ...MOCK_PRODUCTS[3], quantity: 2, selected: true }],
      total: MOCK_PRODUCTS[3].price * 2,
      status: 'completed'
    }
  ]);
  const navigate = useNavigate();

  const handleAddToCart = (product: Product, quantity = 1, spec?: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.spec === spec);
      if (existing) {
        return prev.map(item => item.id === product.id && item.spec === spec ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { ...product, quantity, selected: true, spec }];
    });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleToggleSelect = (id: string) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, selected: !item.selected } : item));
  };

  const handleToggleAll = (selected: boolean) => {
    setCart(prev => prev.map(item => ({ ...item, selected })));
  };

  const handleClearCart = () => {
    if (window.confirm("确定要清空购物车吗？")) {
      setCart([]);
    }
  };

  const handleCheckout = () => {
    if (!user) {
      setIsLoginModalOpen(true);
      return;
    }
    navigate('/checkout');
  };

  const handlePlaceOrder = () => {
    const selectedItems = cart.filter(item => item.selected);
    const newOrder: Order = {
      id: `ORD${Math.floor(Math.random() * 1000000)}`,
      date: new Date().toLocaleDateString(),
      items: selectedItems,
      total: selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
      status: 'pending_shipment'
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart(prev => prev.filter(item => !item.selected));
    alert("支付成功！");
    navigate('/orders');
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-orange-100 selection:text-orange-600">
      <Header 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} 
        user={user} 
        onLoginClick={() => setIsLoginModalOpen(true)} 
      />
      
      <main>
        <Routes>
          <Route path="/" element={<HomePage products={MOCK_PRODUCTS} onAddToCart={handleAddToCart} />} />
          <Route path="/category" element={<CategoryPage onAddToCart={handleAddToCart} />} />
          <Route path="/search" element={<SearchResultPage onAddToCart={handleAddToCart} />} />
          <Route path="/product/:id" element={<ProductDetailPage onAddToCart={handleAddToCart} />} />
          <Route path="/cart" element={
            <CartPage 
              cart={cart} 
              onUpdateQuantity={handleUpdateQuantity} 
              onRemove={handleRemoveFromCart} 
              onToggleSelect={handleToggleSelect}
              onToggleAll={handleToggleAll}
              onClear={handleClearCart}
              onCheckout={handleCheckout}
            />
          } />
          <Route path="/checkout" element={<CheckoutPage cart={cart} onPlaceOrder={handlePlaceOrder} />} />
          <Route path="/orders" element={<OrdersPage orders={orders} />} />
        </Routes>
      </main>

      <Footer />

      <AnimatePresence>
        {isLoginModalOpen && (
          <LoginModal 
            isOpen={isLoginModalOpen} 
            onClose={() => setIsLoginModalOpen(false)} 
            onLogin={(u) => {
              setUser(u);
              setIsLoginModalOpen(false);
            }} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
