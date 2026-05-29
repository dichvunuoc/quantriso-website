"use client";
import { useState, useEffect } from 'react';
import { Menu, X, Search } from 'lucide-react';
import Link from 'next/link';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { usePathname } from 'next/navigation';
import Logo from './Logo';

interface NavItem {
  label: string;
  href: string;
  submenu?: NavItem[];
}

const headerNav: NavItem[] = [
  { label: 'Home', href: '' },
  { label: 'Về chúng tôi', href: 've-chung-toi' },
  {
    label: 'Hệ sinh thái',
    href: 'he-sinh-thai',
    submenu: [
      { label: 'Chợ Ứng dụng', href: 'cho-ung-dung' },
      { label: 'Tư vấn', href: 'tu-van' },
      { label: 'Đào tạo', href: 'dao-tao' },
      { label: 'AI Agent', href: 'ai-agent' },
      { label: 'QTS iOT', href: 'qts-iot' },
    ],
  },
  {
    label: 'Giải pháp',
    href: 'giai-phap',
    submenu: [
      { label: 'Chính quyền địa phương', href: 'chinh-quyen-dia-phuong' },
      { label: 'Trường học', href: 'truong-hoc' },
      { label: 'Doanh nghiệp', href: 'doanh-nghiep' },
    ],
  },
  { label: 'Tin tức', href: 'news' },
  { label: 'Liên hệ', href: 'contact' },
];

const headerRouteConfig: Record<string, { transparent?: boolean; transparentColor?: string; logoColor?: string }> = {
  '/': { transparent: true, transparentColor: 'text-slate-100', logoColor: '#60a5fa' },
  '/he-sinh-thai/cho-ung-dung': { transparent: true, transparentColor: 'text-slate-100', logoColor: '#60a5fa' },
  '/he-sinh-thai/qts-iot': { transparent: true, transparentColor: 'text-slate-100', logoColor: '#60a5fa' },
  '/he-sinh-thai/dao-tao': { transparent: true, transparentColor: 'text-slate-100', logoColor: '#60a5fa' },
  '/he-sinh-thai/tu-van': { transparent: true, transparentColor: 'text-slate-100', logoColor: '#60a5fa' },
  '/news': { transparent: true, transparentColor: 'text-slate-100', logoColor: '#60a5fa' },
  '/ve-chung-toi': { transparent: true, transparentColor: 'text-slate-100', logoColor: '#60a5fa' },
  '/giai-phap/doanh-nghiep': { transparent: true, transparentColor: 'text-slate-100', logoColor: '#60a5fa' },
  '/giai-phap/truong-hoc': { transparent: true, transparentColor: 'text-slate-100', logoColor: '#60a5fa' },
  '/giai-phap/chinh-quyen-dia-phuong': { transparent: true, transparentColor: 'text-slate-100', logoColor: '#60a5fa' },
};

const getHeaderClass = (isTop: boolean, transparent?: boolean) => {
  if (transparent === false) return 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-100/50 dark:border-slate-800/40 shadow-[0_2px_20px_rgba(15,23,42,0.02)]';
  return isTop
    ? 'bg-transparent backdrop-blur-none border-b border-transparent'
    : 'bg-white/85 dark:bg-slate-950/85 backdrop-blur-xl border-b border-slate-100/50 dark:border-slate-800/40 shadow-[0_4px_30px_rgba(15,23,42,0.03)]';
}

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isTop, setIsTop] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsTop(window.scrollY < 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const config = headerRouteConfig[pathname] || { transparent: true, transparentColor: 'text-slate-100' };
  
  const getTextColor = (isTop: boolean, transparent?: boolean) => {
    if (transparent) {
      return isTop ? (config.transparentColor ?? 'text-slate-100') : 'text-slate-100';
    }
    return 'text-slate-100';
  };

  const getLogoColor = () => '#60a5fa';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${getHeaderClass(isTop, config.transparent)}`}>
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href={"/"}>
            <div className="flex items-center space-x-3">
              <Logo width={28} color1={getLogoColor()} />
              <p className={`text-2xl font-bold ${getTextColor(isTop, config.transparent)} transition-colors duration-200`}>Quản trị số</p>
            </div>
          </Link>
          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList className="space-x-6">
              {headerNav.map((item) => {
                const navRoute = `/${item.href}`;
                return (
                  <NavigationMenuItem key={item.label}>
                    {item.submenu ? (
                      <>
                        <NavigationMenuTrigger asChild className={`${getTextColor(isTop, config.transparent)} hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 cursor-pointer`}>
                          <span className={`${getTextColor(isTop, config.transparent)} transition-colors duration-200`}>{item.label}</span>
                        </NavigationMenuTrigger>
                        <NavigationMenuContent className="bg-white dark:bg-slate-900 border dark:border-slate-800 shadow-xl rounded-2xl overflow-hidden">
                          <div className="grid w-[400px] gap-3 p-4">
                            {item.submenu.map((sub) => {
                              const subRoute = `/${item.href}/${sub.href}`;
                              return (
                                <Link
                                  key={sub.label}
                                  href={subRoute}
                                  className={`block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-slate-800/60 dark:hover:text-blue-400 text-slate-700 dark:text-slate-300`}
                                >
                                  <div className="text-sm font-semibold leading-none">{sub.label}</div>
                                </Link>
                              );
                            })}
                          </div>
                        </NavigationMenuContent>
                      </>
                    ) : (
                      <Link href={navRoute} className={`font-semibold ${getTextColor(isTop, config.transparent)} hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200`}>
                        {item.label}
                      </Link>
                    )}
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>
          {/* Search, Theme Switcher, CTA Button, and Mobile Menu */}
          <div className="flex items-center space-x-3.5">
            {/* Search Toggle */}
            <button 
              onClick={() => setSearchOpen(!searchOpen)}
              className={`p-2 ${getTextColor(isTop, config.transparent)} hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer`}
              aria-label="Tìm kiếm"
            >
              <Search size={20} />
            </button>

            <Link href="/contact" className="hidden sm:inline-block">
              <button className="px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 transform active:scale-95 cursor-pointer bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow-md hover:-translate-y-0.5">
                Yêu cầu demo
              </button>
            </Link>

            <button 
              className={`lg:hidden p-2 z-20 cursor-pointer`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menu"
            >
              {isMenuOpen ? <X size={24} className="text-slate-900 dark:text-slate-100" /> : <Menu size={24} className={`${getTextColor(isTop, config.transparent)}`} />}
            </button>
          </div>
        </div>
        {/* Search Bar */}
        {searchOpen && (
          <div className="mt-4 pb-4 animate-fade-in">
            <input
              type="text"
              placeholder="Tìm kiếm..."
              className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-900 dark:text-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        )}
      </div>
       {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="absolute top-0 left-0 w-[100vw] h-[100vh] lg:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 z-10 pt-20 animate-fade-in">
            <div className="flex flex-col space-y-5 p-6">
              {headerNav.map((item) => {
                const navRoute = `/${item.href}`;
                return item.submenu ? (
                  <div key={item.label} className="space-y-2">
                    <div className="font-bold text-slate-800 dark:text-slate-200">{item.label}</div>
                    <div className="pl-4 space-y-3 border-l border-slate-200 dark:border-slate-800">
                      {item.submenu.map((sub) => {
                        const subRoute = `/${item.href}/${sub.href}`;
                        return (
                          <Link 
                            key={sub.label} 
                            href={subRoute} 
                            onClick={() => setIsMenuOpen(false)} 
                            className="block text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-semibold transition-colors"
                          >
                            {sub.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <Link 
                    key={item.label} 
                    href={navRoute} 
                    onClick={() => setIsMenuOpen(false)} 
                    className="font-bold text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-4">
                <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors">
                    Yêu cầu demo
                  </button>
                </Link>
              </div>
            </div>
          </nav>
        )}
    </header>
  );
};

export default Header;
