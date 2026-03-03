import { ChevronDown, Menu, Moon, Search, ShoppingBag, User, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import '../styles/site-header.css';

const desktopPrimaryLinks = [
  { label: 'Shop', path: '/category' },
  { label: 'Sale', path: '/category' },
  { label: 'Collections', path: '/category' },
  { label: 'Features', path: '/product' },
];

const desktopSecondaryLinks = [
  { label: 'About', path: '/home' },
  { label: 'Stories', path: '/home' },
];

const mobileLinks = [
  { label: 'Shop', path: '/category', expandable: true },
  { label: 'Sale', path: '/category', expandable: true },
  { label: 'Collections', path: '/category', expandable: true },
  { label: 'Features', path: '/product', expandable: true },
  { label: 'About', path: '/home', expandable: false },
  { label: 'Stories', path: '/home', expandable: false },
];

function SiteHeader() {
  const { navigate, cartCount } = useAppContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState({});

  const toggleMobileMenu = () => {
    setIsMenuOpen((current) => !current);
  };

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
  };

  const toggleMobileSubmenu = (label) => {
    setExpandedMenus((current) => ({
      ...current,
      [label]: !current[label],
    }));
  };

  const handleNavigate = (path) => {
    closeMobileMenu();
    navigate(path);
  };

  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') closeMobileMenu();
    };

    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = isMenuOpen ? 'hidden' : previousOverflow;

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  return (
    <header className="ayur-MiniMal-siteHeaderEl ayur-MiniMal-siteHeader siteHeader sticky top-0 z-50 border-b border-[#dcdcdc] bg-[#f3f3f3]">
      <div className="ayur-MiniMal-siteHeaderEl mx-auto flex h-[82px] w-full max-w-[1920px] items-center px-4 md:px-8 lg:h-[102px]">
        <div className="ayur-MiniMal-siteHeaderEl flex w-full items-center justify-between lg:hidden">
          <button
            type="button"
            onClick={toggleMobileMenu}
            className="ayur-MiniMal-siteHeaderEl inline-flex h-10 w-10 items-center justify-center text-[#34363a]"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={27} strokeWidth={1.9} /> : <Menu size={27} strokeWidth={1.9} />}
          </button>

          <button
            type="button"
            onClick={() => handleNavigate('/home')}
            className="ayur-MiniMal-siteHeaderEl siteHeader__brand text-[32px] leading-none text-[#282a2f]"
          >
            Rejuvenate
          </button>

          <div className="ayur-MiniMal-siteHeaderEl flex items-center gap-2">
            <button
              type="button"
              className="ayur-MiniMal-siteHeaderEl inline-flex h-10 w-10 items-center justify-center text-[#34363a]"
              aria-label="Search"
            >
              <Search size={24} strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('/cart')}
              className="ayur-MiniMal-siteHeaderEl siteHeader__bagButton inline-flex h-10 w-10 items-center justify-center text-[#34363a]"
              aria-label="Open cart"
            >
              <ShoppingBag size={24} strokeWidth={1.8} />
              <span className="ayur-MiniMal-siteHeaderEl siteHeader__bagCount">{cartCount}</span>
            </button>
          </div>
        </div>

        <div className="ayur-MiniMal-siteHeaderEl hidden w-full items-center justify-between lg:flex">
          <div className="ayur-MiniMal-siteHeaderEl flex items-center gap-16 xl:gap-20">
            <button
              type="button"
              onClick={() => navigate('/home')}
              className="ayur-MiniMal-siteHeaderEl siteHeader__brand text-[32px] leading-none text-[#282a2f]"
            >
              Rejuvenate
            </button>

            <nav className="ayur-MiniMal-siteHeaderEl flex items-center gap-8">
              {desktopPrimaryLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => navigate(link.path)}
                  className="ayur-MiniMal-siteHeaderEl text-[16px] font-normal leading-none text-[#2f3238] transition-colors duration-200 hover:text-[#15181d]"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="ayur-MiniMal-siteHeaderEl flex items-center gap-10 xl:gap-12">
            <nav className="ayur-MiniMal-siteHeaderEl flex items-center gap-8">
              {desktopSecondaryLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => navigate(link.path)}
                  className="ayur-MiniMal-siteHeaderEl text-[16px] font-normal leading-none text-[#2f3238] transition-colors duration-200 hover:text-[#15181d]"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="ayur-MiniMal-siteHeaderEl flex items-center gap-6">
              <button
                type="button"
                className="ayur-MiniMal-siteHeaderEl inline-flex items-center gap-2 text-[16px] font-normal leading-none text-[#2f3238]"
              >
                CAD $
                <ChevronDown size={20} strokeWidth={1.9} />
              </button>
              <button
                type="button"
                className="ayur-MiniMal-siteHeaderEl inline-flex items-center gap-2 text-[16px] font-normal leading-none text-[#2f3238]"
              >
                EN
                <ChevronDown size={20} strokeWidth={1.9} />
              </button>
            </div>

            <div className="ayur-MiniMal-siteHeaderEl flex items-center">
              <button
                type="button"
                className="ayur-MiniMal-siteHeaderEl inline-flex h-10 w-10 items-center justify-center text-[#2f3238]"
                aria-label="Toggle theme"
              >
                <Moon size={23} strokeWidth={1.8} />
              </button>
              <button
                type="button"
                className="ayur-MiniMal-siteHeaderEl ml-2 inline-flex h-10 w-10 items-center justify-center text-[#2f3238]"
                aria-label="Search"
              >
                <Search size={23} strokeWidth={1.8} />
              </button>
              <span className="ayur-MiniMal-siteHeaderEl mx-4 h-6 w-px bg-[#d9d9d9]" aria-hidden="true" />
              <button
                type="button"
                onClick={() => navigate('/orderhistory')}
                className="ayur-MiniMal-siteHeaderEl inline-flex h-10 w-10 items-center justify-center text-[#2f3238]"
                aria-label="Account"
              >
                <User size={23} strokeWidth={1.8} />
              </button>
              <button
                type="button"
                onClick={() => navigate('/cart')}
                className="ayur-MiniMal-siteHeaderEl siteHeader__bagButton ml-2 inline-flex h-10 w-10 items-center justify-center text-[#2f3238]"
                aria-label="Open cart"
              >
                <ShoppingBag size={23} strokeWidth={1.8} />
                <span className="ayur-MiniMal-siteHeaderEl siteHeader__bagCount">{cartCount}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`ayur-MiniMal-siteHeaderEl siteHeader__overlay lg:hidden ${
          isMenuOpen ? 'siteHeader__overlay--open' : ''
        }`}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      <div className={`siteHeader__mobileDrawer lg:hidden ${isMenuOpen ? 'siteHeader__mobileDrawer--open' : ''}`}>
        <div className="ayur-MiniMal-siteHeaderEl flex h-full flex-col justify-between overflow-y-auto">
          <nav className="ayur-MiniMal-siteHeaderEl px-6 pb-6 pt-4">
            {mobileLinks.map((link) => {
              const isExpanded = Boolean(expandedMenus[link.label]);

              return (
                <div key={link.label} className="ayur-MiniMal-siteHeaderEl border-b border-[#ececec] last:border-b-0">
                  <button
                    type="button"
                    onClick={() => {
                      if (link.expandable) toggleMobileSubmenu(link.label);
                      handleNavigate(link.path);
                    }}
                    className="ayur-MiniMal-siteHeaderEl flex w-full items-center justify-between py-4 text-left text-[16px] font-normal leading-none text-[#3a3d42]"
                    aria-expanded={link.expandable ? isExpanded : undefined}
                  >
                    {link.label}
                    {link.expandable ? (
                      <ChevronDown
                        size={20}
                        strokeWidth={1.9}
                        className={`ayur-MiniMal-siteHeaderEl transition-transform duration-300 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    ) : null}
                  </button>

                  {link.expandable ? (
                    <div
                      className={`ayur-MiniMal-siteHeaderEl siteHeader__submenu ${
                        isExpanded ? 'siteHeader__submenu--open' : ''
                      }`}
                    >
                      <div className="ayur-MiniMal-siteHeaderEl pb-3 pl-1 text-[13px] text-[#767a81]">
                        Featured {link.label}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="ayur-MiniMal-siteHeaderEl border-t border-[#e3e3e3] px-6 pb-7 pt-5">
            <button
              type="button"
              onClick={() => handleNavigate('/orderhistory')}
              className="ayur-MiniMal-siteHeaderEl inline-flex min-h-[60px] min-w-[142px] items-center justify-center rounded-[6px] bg-[#1f2124] px-8 py-4 text-[14px] font-semibold text-white"
            >
              My Account
            </button>
            <p className="ayur-MiniMal-siteHeaderEl mt-5 text-[13px] font-normal text-[#4d5259]">
              No account yet?{' '}
              <button type="button" onClick={() => handleNavigate('/orderhistory')} className="ayur-MiniMal-siteHeaderEl underline">
                Create My Account
              </button>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
