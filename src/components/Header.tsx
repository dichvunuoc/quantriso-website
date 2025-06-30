"use client";
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Search } from 'lucide-react';
import Link from 'next/link';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';

const headerNav = [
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
      { label: 'Công nghệ Giáo dục', href: 'cong-nghe-giao-duc' },
      { label: 'QTS iOT', href: 'qts-iot' },
    ],
  },
  {
    label: 'Giải pháp',
    href: 'giai-phap',
    submenu: [
      { label: 'Sản xuất', href: 'san-xuat' },
      { label: 'Giáo dục', href: 'giao-duc' },
      { label: 'Dịch vụ', href: 'dich-vu' },
      { label: 'Bán lẻ & eCommerce', href: 'ban-le-ecommerce' },
      { label: 'Xây dựng', href: 'xay-dung' },
    ],
  },
  { label: 'Tin tức', href: 'news' },
  { label: 'Liên hệ', href: 'contact' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isTop, setIsTop] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsTop(window.scrollY < 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isTop ? 'bg-transparent backdrop-blur-none border-transparent' : 'bg-white/80 backdrop-blur-md border-b border-gray-100'}`}>
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-blue-600">
            Quản trị số
          </div>
          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList className="space-x-6">
              {headerNav.map((item) => (
                <NavigationMenuItem key={item.label}>
                  {item.submenu ? (
                    <>
                      <Link href={`/${item.href}`} className="text-gray-700 hover:text-blue-600 font-medium">
                        <NavigationMenuTrigger asChild>
                          <span>{item.label}</span>
                        </NavigationMenuTrigger>
                      </Link>
                      <NavigationMenuContent className='bg-white'>
                        <div className="grid w-[400px] gap-3 p-4">
                          {item.submenu.map((sub) => (
                            <Link
                              key={sub.label}
                              href={`/${item.href}/${sub.href}`}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-blue-50 hover:text-blue-600"
                            >
                              <div className="text-sm font-medium leading-none">{sub.label}</div>
                            </Link>
                          ))}
                        </div>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <Link href={`/${item.href}`} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                      {item.label}
                    </Link>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
          {/* Search and Mobile Menu */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-gray-700 hover:text-blue-600 transition-colors"
            >
              <Search size={20} />
            </button>
            <button 
              className="lg:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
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
          <nav className="w-[100vw] lg:hidden pb-4 border-t border-blue-100 pt-4 bg-white">
            <div className="flex flex-col space-y-4 p-6">
              {headerNav.map((item) =>
                item.submenu ? (
                  <div key={item.label}>
                    <Link href={`/${item.href}`} className="text-gray-700 font-medium mb-2 block hover:text-blue-600 transition-colors">{item.label}</Link>
                    <div className="pl-4 space-y-2">
                      {item.submenu.map((sub) => (
                        <Link key={sub.label} href={`/${item.href}/${sub.href}`} className="block text-gray-600 hover:text-blue-600 transition-colors">{sub.label}</Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link key={item.label} href={`/${item.href}`} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">{item.label}</Link>
                )
              )}
            </div>
          </nav>
        )}
    </header>
  );
};

export default Header;
