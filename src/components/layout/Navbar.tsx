'use client';

import { useState, useEffect, useRef, type JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';

import RequestModal from '../RequestModal';

type SubSubcategory = { text: string; href: string };

type Subcategory = {
  text: string;
  href: string;
  hasSubcategories: boolean;
  subcategories?: SubSubcategory[];
};

type NavItem = {
  id: number;
  text: string;
  href: string;
  subcategories?: Subcategory[];
};

const Navbar = (): JSX.Element => {
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  const navRef = useRef<HTMLDivElement>(null);

  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
        setActiveSubmenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navigationPages: NavItem[] = [
    { id: 1, text: '회사소개', href: '/about' },
    { id: 9, text: '질문', href: '/qna' },
  ];

  const categoryPages: NavItem[] = [
    {
      id: 2,
      text: '오피스',
      href: '/gallery/office',
      subcategories: [
        {
          text: '아이소메트릭 공간',
          href: '/gallery/isometric',
          hasSubcategories: true,
          subcategories: [
            { text: '1칸', href: '/gallery/1-square' },
            { text: '2칸', href: '/gallery/2-square' },
            { text: '3칸', href: '/gallery/3-square' },
            { text: '4칸', href: '/gallery/4-square' },
            { text: '5칸', href: '/gallery/5-square' },
            { text: '복층 구조', href: '/gallery/duplex-structure' },
          ],
        },
        {
          text: '이미지 월',
          href: '/gallery/image-wall',
          hasSubcategories: false,
        },
        { text: '파사드', href: '/gallery/facade', hasSubcategories: false },
        {
          text: '임원 공간',
          href: '/gallery/ceo-conference',
          hasSubcategories: false,
        },
      ],
    },
    { id: 3, text: '주거 공간', href: '/gallery/residence' },
    { id: 4, text: '상업 공간', href: '/gallery/commercial' },
    { id: 5, text: '전시 공간', href: '/gallery/exhibition' },
    {
      id: 6,
      text: '공간 제안',
      href: '/gallery/proposal',
      subcategories: [
        {
          text: 'Amnare Korea',
          href: '/gallery/amnare-korea',
          hasSubcategories: false,
        },
        {
          text: 'Life Wave Korea',
          href: '/gallery/life-wave-korea',
          hasSubcategories: false,
        },
        {
          text: 'Thermo Fisher',
          href: '/gallery/thermo-fisher',
          hasSubcategories: false,
        },
        {
          text: 'Xendurance Korea',
          href: '/gallery/xendurance-korea',
          hasSubcategories: false,
        },
      ],
    },
    { id: 7, text: '건축 외관', href: '/gallery/exterior' },
    { id: 8, text: '공간 미디어 (VR)', href: '/gallery/space-media-vr' },
  ];

  const allMobilePages = [
    navigationPages[0],
    ...categoryPages,
    navigationPages[1],
  ];

  const handleDropdownToggle = (id: number) => {
    setActiveDropdown(activeDropdown === id ? null : id);
    setActiveSubmenu(null);
  };

  const handleSubmenuToggle = (menuText: string) => {
    setActiveSubmenu(activeSubmenu === menuText ? null : menuText);
  };

  const handleNavClick = (href: string) => {
    setActiveDropdown(null);
    setActiveSubmenu(null);
    setTimeout(() => router.push(href), 0);
  };

  const handleMobileNavClick = (href: string) => {
    closeMobileMenu();
    setTimeout(() => router.push(href), 0);
  };

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
    setActiveSubmenu(null);
  };

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-10 bg-white shadow-md">
        {/* 1행: 로고 + 주요 메뉴 */}
        <div className="mx-auto px-5 sm:px-8 md:px-16 lg:px-32 xl:px-48 py-3 h-14 flex items-center">
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/design-k-korea-logo.png"
              alt="design-k-korea logo"
              width={123}
              height={36}
              priority
            />
          </Link>

          {/* Desktop: 회사소개 + 질문 */}
          <div className="hidden md:flex flex-1 items-center justify-center space-x-8">
            {navigationPages.map(page => (
              <Link
                key={page.id}
                href={page.href}
                className="text-[#465A6E] font-bold hover:text-gray-800 transition-colors text-sm lg:text-base">
                {page.text}
              </Link>
            ))}
          </div>

          {/* 로고 너비만큼 우측 균형 맞춤 (데스크톱) */}
          <div className="hidden md:block flex-shrink-0 w-[123px]" />

          {/* Mobile: 햄버거 */}
          <div className="md:hidden flex flex-1 justify-end items-center">
            <button
              onClick={toggleMobileMenu}
              className="p-2 text-[#465A6E] hover:text-gray-800 transition-colors"
              aria-label="메뉴 열기">
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* 2행: 갤러리 카테고리 */}
        <div className="hidden md:block border-t border-gray-100 bg-gray-50">
          <div
            ref={navRef}
            className="mx-auto px-5 sm:px-8 md:px-16 lg:px-32 xl:px-48 flex items-center justify-center gap-2">
            {categoryPages.map(navPage => (
              <div key={navPage.id} className="relative">
                <div className="flex items-center">
                  <Link
                    href={navPage.href}
                    className="text-[#465A6E] hover:text-gray-900 transition-colors text-sm px-3 py-3 font-semibold whitespace-nowrap">
                    {navPage.text}
                  </Link>
                  {navPage.subcategories && (
                    <button
                      onClick={() => handleDropdownToggle(navPage.id)}
                      className="pr-2 text-[#465A6E] hover:text-gray-800 -ml-2">
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${
                          activeDropdown === navPage.id ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>

                {/* Dropdown */}
                {navPage.subcategories && activeDropdown === navPage.id && (
                  <div className="absolute top-full left-0 mt-0 w-48 bg-white border border-gray-200 rounded-b-md shadow-lg z-50">
                    <div className="py-1">
                      {navPage.subcategories.map((subcategory, index) => (
                        <div key={index}>
                          <div className="flex items-center justify-between">
                            <button
                              onClick={() => handleNavClick(subcategory.href)}
                              className="flex-1 text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                              {subcategory.text}
                            </button>
                            {subcategory.hasSubcategories && (
                              <button
                                onClick={() =>
                                  handleSubmenuToggle(subcategory.text)
                                }
                                className="px-2 py-2 text-gray-400 hover:text-gray-600">
                                <ChevronDown
                                  className={`w-3.5 h-3.5 transition-transform ${
                                    activeSubmenu === subcategory.text
                                      ? 'rotate-180'
                                      : ''
                                  }`}
                                />
                              </button>
                            )}
                          </div>
                          {subcategory.hasSubcategories &&
                            activeSubmenu === subcategory.text && (
                              <div className="bg-gray-50 border-t border-gray-100">
                                {subcategory.subcategories?.map(
                                  (subSub, subIndex) => (
                                    <button
                                      key={subIndex}
                                      onClick={() =>
                                        handleNavClick(subSub.href)
                                      }
                                      className="block w-full text-left px-8 py-2 text-xs text-gray-600 hover:bg-gray-100">
                                      {subSub.text}
                                    </button>
                                  ),
                                )}
                              </div>
                            )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-50 md:hidden transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
        <div
          className="absolute inset-0 bg-black/50"
          onClick={closeMobileMenu}
        />

        <div className="absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-xl">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">메뉴</h2>
            <button
              onClick={closeMobileMenu}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="메뉴 닫기">
              <X className="w-6 h-6 cursor-pointer" />
            </button>
          </div>

          <nav className="flex-1 px-4 py-6 overflow-y-auto">
            <div className="space-y-1">
              {allMobilePages.map(navPage => (
                <div key={navPage.id}>
                  <div className="flex items-center justify-between">
                    <Link
                      href={navPage.href}
                      onClick={closeMobileMenu}
                      className="text-[#465A6E] font-bold text-base hover:text-gray-800 transition-colors flex-1 py-2">
                      {navPage.text}
                    </Link>
                    {navPage.subcategories && (
                      <button
                        onClick={() => handleDropdownToggle(navPage.id)}
                        className="p-2 text-[#465A6E] hover:text-gray-800 transition-colors">
                        <ChevronDown
                          className={`w-5 h-5 transition-transform ${
                            activeDropdown === navPage.id ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {navPage.subcategories && activeDropdown === navPage.id && (
                    <div className="pl-4 border-l-2 border-gray-200 mb-2">
                      {navPage.subcategories.map((subcategory, index) => (
                        <div key={index}>
                          <div className="flex items-center justify-between">
                            <button
                              onClick={() =>
                                handleMobileNavClick(subcategory.href)
                              }
                              className="flex-1 text-left text-sm text-gray-600 hover:text-gray-800 py-1.5">
                              {subcategory.text}
                            </button>
                            {subcategory.hasSubcategories && (
                              <button
                                onClick={() =>
                                  handleSubmenuToggle(subcategory.text)
                                }
                                className="px-2 py-1 text-gray-400 hover:text-gray-600">
                                <ChevronDown
                                  className={`w-4 h-4 transition-transform ${
                                    activeSubmenu === subcategory.text
                                      ? 'rotate-180'
                                      : ''
                                  }`}
                                />
                              </button>
                            )}
                          </div>
                          {subcategory.hasSubcategories &&
                            activeSubmenu === subcategory.text && (
                              <div className="pl-4 space-y-1 mb-1">
                                {subcategory.subcategories?.map(
                                  (subSub, subIndex) => (
                                    <button
                                      key={subIndex}
                                      onClick={() =>
                                        handleMobileNavClick(subSub.href)
                                      }
                                      className="block w-full text-left text-xs text-gray-500 hover:text-gray-700 py-1">
                                      {subSub.text}
                                    </button>
                                  ),
                                )}
                              </div>
                            )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </nav>
        </div>
      </div>

      <RequestModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default Navbar;
