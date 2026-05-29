"use client";
import { useState, useEffect } from 'react';
import { Menu, X, Search, ChevronDown, Store, MessageSquare, GraduationCap, Bot, Cpu, Building2, School, Briefcase } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';

interface NavItem {
  label: string;
  href: string;
  submenu?: (NavItem & { description?: string; icon?: React.ElementType })[];
  description?: string;
  icon?: React.ElementType;
}

const headerNav: NavItem[] = [
  { label: 'Trang chủ', href: '' },
  { label: 'Về chúng tôi', href: 've-chung-toi' },
  {
    label: 'Hệ sinh thái',
    href: 'he-sinh-thai',
    submenu: [
      { label: 'Chợ Ứng dụng', href: 'cho-ung-dung', description: '30+ mini-app nghiệp vụ', icon: Store },
      { label: 'Tư vấn', href: 'tu-van', description: 'Chuyên gia đồng hành', icon: MessageSquare },
      { label: 'Đào tạo', href: 'dao-tao', description: 'Lộ trình học tập số', icon: GraduationCap },
      { label: 'AI Agent', href: 'ai-agent', description: 'Trợ lý ảo thông minh', icon: Bot },
      { label: 'QTS iOT', href: 'qts-iot', description: 'Kết nối thiết bị thực', icon: Cpu },
    ],
  },
  {
    label: 'Giải pháp',
    href: 'giai-phap',
    submenu: [
      { label: 'Chính quyền địa phương', href: 'chinh-quyen-dia-phuong', description: 'Quản trị hành chính số', icon: Building2 },
      { label: 'Trường học', href: 'truong-hoc', description: 'Giáo dục thông minh', icon: School },
      { label: 'Doanh nghiệp', href: 'doanh-nghiep', description: 'Tự động hóa vận hành', icon: Briefcase },
    ],
  },
  { label: 'Tin tức', href: 'news' },
  { label: 'Liên hệ', href: 'contact' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isTop, setIsTop] = useState(true);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsTop(window.scrollY < 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const headerBg = isTop
    ? 'bg-transparent border-transparent'
    : 'bg-[#0A0F1E]/92 backdrop-blur-xl border-[#1E2D4A] shadow-[0_4px_30px_rgba(0,0,0,0.4)]';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 border-b ${headerBg}`}>
      <div className="container mx-auto px-4 py-3.5">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <Logo width={26} color1="#60a5fa" />
            <span className="text-[1.25rem] font-bold text-white tracking-tight">Quản trị số</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {headerNav.map((item) => {
              const navRoute = `/${item.href}`;
              const isActive = pathname === navRoute || pathname.startsWith(`/${item.href}/`);

              if (item.submenu) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                        isActive ? 'text-blue-400' : 'text-[#8BA3C7] hover:text-white'
                      }`}
                    >
                      {item.label}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === item.label ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Dropdown */}
                    {openDropdown === item.label && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-64 z-50">
                        <div className="nav-dropdown p-2 space-y-0.5">
                          {item.submenu.map((sub) => {
                            const subRoute = `/${item.href}/${sub.href}`;
                            const SubIcon = sub.icon;
                            return (
                              <Link
                                key={sub.label}
                                href={subRoute}
                                className="nav-dropdown-item"
                              >
                                {SubIcon && (
                                  <div className="w-8 h-8 rounded-lg bg-[#1E2D4A] flex items-center justify-center flex-shrink-0">
                                    <SubIcon className="w-4 h-4 text-blue-400" />
                                  </div>
                                )}
                                <div>
                                  <div className="font-semibold text-[#F0F6FF] text-sm leading-none mb-1">{sub.label}</div>
                                  {sub.description && (
                                    <div className="text-[11px] text-[#4A6080]">{sub.description}</div>
                                  )}
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={navRoute}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 ${
                    isActive ? 'text-blue-400' : 'text-[#8BA3C7] hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-[#8BA3C7] hover:text-white transition-colors cursor-pointer rounded-lg hover:bg-[#1E2D4A]"
              aria-label="Tìm kiếm"
            >
              <Search size={18} />
            </button>

            <Link href="/contact" className="hidden sm:block">
              <button className="btn-enterprise px-5 py-2.5 rounded-xl text-sm font-bold text-white cursor-pointer">
                Yêu cầu demo
              </button>
            </Link>

            <button
              className="lg:hidden p-2 text-[#8BA3C7] hover:text-white transition-colors cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menu"
            >
              {isMenuOpen ? <X size={22} className="text-white" /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="mt-3 pb-3 animate-fade-in">
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm, giải pháp..."
              className="w-full px-4 py-2.5 rounded-xl bg-[#0D1526] border border-[#1E2D4A] text-[#F0F6FF] placeholder-[#4A6080] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 text-sm"
              autoFocus
            />
          </div>
        )}
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="absolute top-0 left-0 w-full h-screen lg:hidden bg-[#0A0F1E] border-t border-[#1E2D4A] z-10 pt-20 animate-fade-in overflow-y-auto">
          <div className="flex flex-col p-6 gap-2">
            {headerNav.map((item) => {
              const navRoute = `/${item.href}`;
              return item.submenu ? (
                <div key={item.label}>
                  <button
                    onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                    className="w-full flex items-center justify-between py-3 px-4 rounded-xl text-[#F0F6FF] font-semibold hover:bg-[#1E2D4A] transition-colors cursor-pointer"
                  >
                    {item.label}
                    <ChevronDown className={`w-4 h-4 text-[#8BA3C7] transition-transform ${mobileExpanded === item.label ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileExpanded === item.label && (
                    <div className="pl-4 mt-1 space-y-1 border-l border-[#1E2D4A] ml-4">
                      {item.submenu.map((sub) => {
                        const subRoute = `/${item.href}/${sub.href}`;
                        const SubIcon = sub.icon;
                        return (
                          <Link
                            key={sub.label}
                            href={subRoute}
                            onClick={() => setIsMenuOpen(false)}
                            className="flex items-center gap-3 py-2.5 px-3 rounded-lg text-[#8BA3C7] hover:text-white hover:bg-[#1E2D4A] transition-colors"
                          >
                            {SubIcon && <SubIcon className="w-4 h-4 text-blue-400 flex-shrink-0" />}
                            <div>
                              <div className="text-sm font-semibold">{sub.label}</div>
                              {sub.description && <div className="text-[11px] text-[#4A6080]">{sub.description}</div>}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={navRoute}
                  onClick={() => setIsMenuOpen(false)}
                  className="py-3 px-4 rounded-xl text-[#F0F6FF] font-semibold hover:bg-[#1E2D4A] transition-colors"
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-4 mt-2 border-t border-[#1E2D4A]">
              <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                <button className="w-full py-3.5 rounded-xl btn-enterprise text-white font-bold cursor-pointer text-sm">
                  Yêu cầu demo miễn phí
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
