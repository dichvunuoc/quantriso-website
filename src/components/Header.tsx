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
      // { label: 'Công nghệ Giáo dục', href: 'cong-nghe-giao-duc' },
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
      // { label: 'Dịch vụ', href: 'dich-vu' },
      // { label: 'Bán lẻ & eCommerce', href: 'ban-le-ecommerce' },
      // { label: 'Xây dựng', href: 'xay-dung' },
    ],
  },
  { label: 'Tin tức', href: 'news' },
  { label: 'Liên hệ', href: 'contact' },
];

// Optional per-route header config
const headerRouteConfig: Record<string, { transparent?: boolean; transparentColor?: string, logoColor?: string}> = {
  '/': { transparent: true, transparentColor: 'text-white' },
  '/he-sinh-thai/cho-ung-dung': { transparent: true, transparentColor: 'text-white', logoColor: '#ffffff' },
  '/he-sinh-thai/qts-iot': { transparent: true, transparentColor: 'text-white', logoColor: '#ffffff' },
  '/he-sinh-thai/dao-tao': { transparent: true, transparentColor: 'text-white', logoColor: '#ffffff' },
  '/he-sinh-thai/tu-van': { transparent: true, transparentColor: 'text-white', logoColor: '#ffffff' },
  '/news': { transparent: true, transparentColor: 'text-white', logoColor: '#ffffff' },
  '/ve-chung-toi': { transparent: true, transparentColor: 'text-white', logoColor: '#ffffff' },
  '/giai-phap/doanh-nghiep': { transparent: true, transparentColor: 'text-white', logoColor: '#ffffff' },
  '/giai-phap/truong-hoc': { transparent: true, transparentColor: 'text-white', logoColor: '#ffffff' },
  '/giai-phap/chinh-quyen-dia-phuong': { transparent: true, transparentColor: 'text-white', logoColor: '#ffffff' },
};

const getHeaderClass = (isTop: boolean, transparent?: boolean) => {
  if (transparent == false) return 'bg-white/80 backdrop-blur-md border-b border-gray-100';
  return isTop
    ? 'bg-transparent backdrop-blur-none border-transparent'
    : 'bg-white/100 backdrop-blur-md border-b border-gray-100';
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
  const config = headerRouteConfig[pathname] || { transparent: true, transparentColor: 'text-blue-900' };
  const getTextColor = (isTop: boolean, transparent?: boolean) => {
    if (transparent) {
      return isTop ? config.transparentColor : 'text-blue-900';
    }
    return 'text-blue-900';
  }

  const getLogoColor = (isTop: boolean, transparent?: boolean) => {
    if (!transparent) {
      return config.logoColor??"#2d53be";
    }
    return isTop ? config.logoColor : "#2d53be";
  }
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${getHeaderClass(isTop, config.transparent)}`}>
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href={"/"}>
            <div className="flex items-center space-x-3">
              <Logo width={28} color1={getLogoColor(isTop, config.transparent)} />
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
                        <NavigationMenuTrigger asChild className={`${getTextColor(isTop, config.transparent)} transition-colors duration-200 cursor-pointer`}>
                          <span className={`${getTextColor(isTop, config.transparent)} transition-colors duration-200`}>{item.label}</span>
                        </NavigationMenuTrigger>
                        <NavigationMenuContent className='bg-white'>
                          <div className="grid w-[400px] gap-3 p-4">
                            {item.submenu.map((sub) => {
                              const subRoute = `/${item.href}/${sub.href}`;
                              return (
                                <Link
                                  key={sub.label}
                                  href={subRoute}
                                  className={`block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-blue-50 hover:text-blue-600`}
                                >
                                  <div className="text-sm font-medium leading-none">{sub.label}</div>
                                </Link>
                              );
                            })}
                          </div>
                        </NavigationMenuContent>
                      </>
                    ) : (
                      <Link href={navRoute} className={`font-medium ${getTextColor(isTop, config.transparent)} hover:text-blue-600 transition-colors duration-200`}>
                        {item.label}
                      </Link>
                    )}
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>
          {/* Search and Mobile Menu */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setSearchOpen(!searchOpen)}
              className={`p-2 ${getTextColor(isTop, config.transparent)} hover:text-blue-600 transition-colors`}
            >
              <Search size={20} />
            </button>
            <button 
              className={`lg:hidden p-2 z-20`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24}/> : <Menu size={24} className={`${getTextColor(isTop, config.transparent)}`} />}
            </button>
          </div>
        </div>
        {/* Search Bar */}
        {searchOpen && (
          <div className="mt-4 pb-4">
            <input
              type="text"
              placeholder="Tìm kiếm..."
              className="w-full px-4 py-2 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        )}
      </div>
       {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="absolute top-0 w-[100vw] h-[100vh] lg:hidden border-t border-blue-100 bg-white">
            <div className="flex flex-col space-y-4 p-6">
              {headerNav.map((item) => {
                const navRoute = `/${item.href}`;
                return item.submenu ? (
                  <div key={item.label}>
                    <div onClick={() => setIsMenuOpen(false)} className={`font-medium mb-2 block text-black hover:text-blue-600 transition-colors`}>{item.label}</div>
                    <div className="pl-4 space-y-2">
                      {item.submenu.map((sub) => {
                        const subRoute = `/${item.href}/${sub.href}`;
                        return (
                          <Link key={sub.label} href={subRoute} onClick={() => setIsMenuOpen(false)} className={`block text-black hover:text-blue-600 transition-colors`}>{sub.label}</Link>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <Link key={item.label} href={navRoute} onClick={() => setIsMenuOpen(false)} className={`font-medium text-black hover:text-blue-600 transition-colors`}>{item.label}</Link>
                );
              })}
            </div>
          </nav>
        )}
    </header>
  );
};

export default Header;
