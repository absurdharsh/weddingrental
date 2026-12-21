import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone, Search } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/policies';

export interface NavigationProps {
  invert?: boolean;
  searchOpen?: boolean;
  onOpenSearch: () => void;
}

const LOGO_STACKED = `${import.meta.env.BASE_URL}logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg`;

const LEFT_LINKS = [
  { label: 'ABOUT US', to: '/about' },
  { label: 'FLEET', to: '/fleet' },
  { label: 'CONVOY & DECOR', to: '/convoy' },
];

const RIGHT_LINKS = [
  { label: 'BARAAT & EVENTS', to: '/events' },
  { label: 'VENUES', to: '/venues' },
  { label: 'CONTACT', to: '/contact' },
];

const MOBILE_LINKS = [
  { label: 'ABOUT US', to: '/about' },
  { label: 'FLEET', to: '/fleet' },
  { label: 'CONVOY & DECOR', to: '/convoy' },
  { label: 'BARAAT & EVENTS', to: '/events' },
  { label: 'VENUES', to: '/venues' },
  { label: 'VINTAGE FLEET', to: '/vintage' },
  { label: 'STORIES', to: '/stories' },
  { label: 'FAQ', to: '/faq' },
  { label: 'CONTACT', to: '/contact' },
];

export const Navigation: React.FC<NavigationProps> = ({
  invert = false,
  searchOpen = false,
  onOpenSearch,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const whatsappHref = buildWhatsAppUrl('Royal Wedding Fleet');

  // Close mobile drawer on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  // Close mobile drawer on Escape and lock body scroll when open
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    if (to === '/fleet') {
      return location.pathname === '/fleet' || location.pathname.startsWith('/car/');
    }
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  const utilityColor = searchOpen ? '#ffffff' : invert ? '#7C5F25' : '#c2a05b';
  const navLinkColor = searchOpen ? '#ffffff' : invert ? '#133922' : '#ffffff';
  const navHoverColor = searchOpen ? '#133922' : invert ? '#7C5F25' : '#c2a05b';
  const activeNavColor = searchOpen ? '#133922' : invert ? '#7C5F25' : '#c2a05b';
  const showLogoBadge = invert && !searchOpen;
  const showHeaderScrim = !invert && !searchOpen;

  return (
    <>
      <style>{`
        header.ds.wcr-ds-header {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 99;
        }
        header.ds.wcr-ds-header.has-scrim {
          background: linear-gradient(
            180deg,
            rgba(12, 27, 13, 0.82) 0%,
            rgba(12, 27, 13, 0.48) 65%,
            rgba(12, 27, 13, 0) 100%
          );
          padding-bottom: 18px;
        }
        header.ds.wcr-ds-header .wcr-ds-top {
          width: 100%;
          padding: 15px 40px;
          display: flex;
          flex-flow: row nowrap;
          justify-content: space-between;
          align-items: center;
          font-family: 'DINMediumCondensed', 'DINCondensed', sans-serif;
          letter-spacing: 1px;
          font-weight: 400;
          font-size: 1rem;
        }
        header.ds.wcr-ds-header .wcr-ds-phone {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        header.ds.wcr-ds-header .wcr-ds-phone .icon {
          margin-left: 0;
          padding-top: 0;
          display: inline-flex;
        }
        header.ds.wcr-ds-header .wcr-ds-phone .icon svg {
          height: 18px;
          width: 18px;
          stroke: currentColor;
        }
        header.ds.wcr-ds-header .wcr-ds-phone-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-left: 0;
          text-decoration: none;
          letter-spacing: 0.6px;
          transition: opacity 0.25s ease;
        }
        header.ds.wcr-ds-header .wcr-ds-phone-link:hover {
          opacity: 0.8;
          text-decoration: none;
        }
        header.ds.wcr-ds-header .wcr-ds-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 0;
          border: none;
          background: transparent;
          font-family: 'DINCondensed', sans-serif;
          font-size: 0.9rem;
          letter-spacing: 1.4px;
          line-height: 1;
          text-transform: uppercase;
          text-decoration: none;
          opacity: 0.85;
          transition: opacity 0.25s ease;
        }
        header.ds.wcr-ds-header .wcr-ds-badge:hover {
          opacity: 1;
          text-decoration: none;
        }
        header.ds.wcr-ds-header .wcr-ds-utils {
          display: flex;
          align-items: center;
          gap: 18px;
        }
        header.ds.wcr-ds-header .top .search-lang-wrapper a.wcr-ds-util-link {
          font-family: 'DINCondensed', sans-serif;
          font-size: 1.1rem;
          letter-spacing: 0.9px;
          line-height: 1;
          text-transform: uppercase;
          text-decoration: none;
          margin-right: 0;
          padding: 6px 2px 4px;
          transition: opacity 0.25s ease;
        }
        header.ds.wcr-ds-header .top .search-lang-wrapper a.wcr-ds-util-link:hover {
          opacity: 0.78;
          text-decoration: none;
        }
        header.ds.wcr-ds-header .top .search-lang-wrapper .wcr-ds-search-btn {
          width: 30px;
          height: 30px;
          padding: 0;
          margin: 0;
          border: none;
          background: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.25s ease, opacity 0.25s ease;
        }
        header.ds.wcr-ds-header .top .search-lang-wrapper .wcr-ds-search-btn svg {
          stroke: currentColor;
          transform: none;
        }
        header.ds.wcr-ds-header .top .search-lang-wrapper .wcr-ds-search-btn:hover {
          transform: scale(1.08);
          opacity: 0.85;
        }
        header.ds.wcr-ds-header.invert .top,
        header.ds.wcr-ds-header.invert .top .phone .number {
          color: #7C5F25;
        }
        header.ds.wcr-ds-header.invert .top .phone .icon svg,
        header.ds.wcr-ds-header.invert .top .search-lang-wrapper .wcr-ds-search-btn svg {
          stroke: #7C5F25;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav {
          height: 128px;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          column-gap: 36px;
          align-items: center;
          padding: 0 40px;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav .logo-wrapper {
          width: auto;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav ul {
          height: 100%;
          width: 100%;
          min-width: 0;
          margin: 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-flow: row nowrap;
          align-items: center;
          gap: 34px;
          font-family: 'DINMediumCondensed', 'DINCondensed', sans-serif;
          letter-spacing: 1.1px;
          font-weight: 400;
          font-size: 1.1rem;
          text-transform: uppercase;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav ul.left {
          justify-content: flex-end;
          padding-right: 0;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav ul.right {
          justify-content: flex-start;
          padding-left: 0;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav ul li {
          display: inline-flex;
          align-items: center;
          margin: 0;
          line-height: 1;
          white-space: nowrap;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav ul li a {
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          transition: color 0.3s ease;
          padding: 6px 0;
          border-top: 2px solid transparent;
        }
        header.ds.wcr-ds-header nav.wcr-ds-nav ul li a:hover {
          color: var(--wcr-nav-hover) !important;
          text-decoration: none;
        }
        header.ds.wcr-ds-header .wcr-ds-logo-link {
          position: relative;
          top: 0;
          height: 132px;
          min-width: 264px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          text-decoration: none;
          transition: transform 0.3s ease;
        }
        header.ds.wcr-ds-header .wcr-ds-logo-link:hover {
          transform: scale(1.025);
          text-decoration: none;
        }
        header.ds.wcr-ds-header .wcr-ds-logo-link.is-badged {
          background-color: #152a16;
          border: 1px solid rgba(194, 160, 91, 0.55);
          padding: 10px 20px 6px;
          height: 126px;
          align-items: center;
          box-shadow: 0 10px 24px -6px rgba(21, 42, 22, 0.28);
        }
        header.ds.wcr-ds-header .wcr-ds-logo-link img {
          height: 132px;
          width: auto;
          max-width: 264px;
          object-fit: contain;
          display: block;
        }
        header.ds.wcr-ds-header .wcr-ds-logo-link.is-badged img {
          height: 100%;
          max-width: 100%;
        }

        /* Compact desktop spacing so labels never wrap or collide around 1025-1260px */
        @media only screen and (min-width: 1025px) and (max-width: 1260px) {
          header.ds.wcr-ds-header .wcr-ds-top {
            padding: 15px 28px;
          }
          header.ds.wcr-ds-header nav.wcr-ds-nav {
            height: 108px;
            column-gap: 24px;
            padding: 0 28px;
          }
          header.ds.wcr-ds-header .wcr-ds-logo-link {
            height: 108px;
            min-width: 216px;
          }
          header.ds.wcr-ds-header .wcr-ds-logo-link.is-badged {
            height: 104px;
            padding: 8px 16px 4px;
          }
          header.ds.wcr-ds-header .wcr-ds-logo-link img {
            height: 108px;
            max-width: 216px;
          }
          header.ds.wcr-ds-header .wcr-ds-logo-link.is-badged img {
            height: 100%;
            max-width: 100%;
          }
          header.ds.wcr-ds-header nav.wcr-ds-nav ul {
            font-size: 0.96rem;
            letter-spacing: 0.7px;
            gap: 22px;
          }
        }

        /* Mobile chrome (hidden on desktop) */
        .wcr-mb-topbar,
        .wcr-mb-curtain,
        .wcr-mb-nav-btn,
        .wcr-mb-quick-btn {
          display: none;
        }

        @media only screen and (max-width: 1024px) {
          .wcr-ds-header {
            display: none !important;
          }
          .wcr-mb-topbar {
            display: flex;
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            justify-content: center;
            align-items: center;
            padding: 10px 16px 20px;
            background: linear-gradient(
              180deg,
              rgba(12, 27, 13, 0.72) 0%,
              rgba(12, 27, 13, 0.32) 55%,
              rgba(12, 27, 13, 0) 100%
            );
            z-index: 98;
            pointer-events: none;
          }
          .wcr-mb-topbar a {
            pointer-events: auto;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-height: 44px;
            text-decoration: none;
          }
          .wcr-mb-topbar a.is-badged {
            background-color: #152a16;
            border: 1px solid rgba(194, 160, 91, 0.55);
            padding: 6px 14px;
            box-shadow: 0 10px 24px -8px rgba(21, 42, 22, 0.35);
          }
          .wcr-mb-topbar .wcr-mb-logo-link img,
          .wcr-mb-topbar img {
            height: 76px;
            width: auto;
            max-width: 220px;
            object-fit: contain;
            display: block;
          }

          .wcr-mb-curtain {
            display: block;
            position: fixed;
            inset: 0;
            width: 100%;
            height: 100%;
            background-color: #152a16;
            z-index: 990;
            transform-origin: top center;
            transform: scaleY(0);
            pointer-events: none;
            visibility: hidden;
            transition: transform 0.45s cubic-bezier(0.77, 0, 0.175, 1), visibility 0s linear 0.45s;
            overflow-y: auto;
          }
          .wcr-mb-curtain.open {
            transform: scaleY(1);
            pointer-events: auto;
            visibility: visible;
            transition: transform 0.45s cubic-bezier(0.77, 0, 0.175, 1), visibility 0s linear 0s;
          }
          .wcr-mb-curtain-inner {
            min-height: 100%;
            width: 100%;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 28px 28px 110px;
            opacity: 0;
            transform: translateY(-16px);
            transition: opacity 0.3s ease 0.12s, transform 0.35s ease 0.12s;
          }
          .wcr-mb-curtain.open .wcr-mb-curtain-inner {
            opacity: 1;
            transform: translateY(0);
          }
          .wcr-mb-drawer-logo {
            display: flex;
            justify-content: center;
            margin-bottom: 22px;
          }
          .curtain__header .wcr-mb-drawer-logo img,
          .wcr-mb-drawer-logo img {
            height: 112px;
            width: auto;
            max-width: 250px;
            object-fit: contain;
          }
          .wcr-mb-contact-list {
            list-style: none;
            margin: 0 0 28px;
            padding: 0 0 22px;
            border-bottom: 1px solid rgba(194, 160, 91, 0.35);
            display: flex;
            flex-direction: column;
            gap: 10px;
          }
          .wcr-mb-contact-list li {
            display: flex;
            align-items: center;
            gap: 12px;
            color: #ffffff;
            font-family: 'DINRegular', sans-serif;
            font-size: 0.9rem;
            letter-spacing: 0.2px;
          }
          .wcr-mb-contact-list a {
            color: #ffffff;
            text-decoration: none;
          }
          .wcr-mb-contact-list a:hover {
            color: #c2a05b;
          }
          .wcr-mb-links {
            list-style: none;
            margin: 0;
            padding: 0;
            text-align: right;
            display: flex;
            flex-direction: column;
            gap: 10px;
          }
          .wcr-mb-links li a {
            font-family: 'DINCondensed', 'DINMediumCondensed', sans-serif;
            font-size: clamp(1.85rem, 6.2vw, 2.35rem);
            line-height: 1.05;
            letter-spacing: 1.4px;
            text-transform: uppercase;
            text-decoration: none;
            transition: color 0.25s ease;
          }
          .wcr-mb-links li a:hover {
            color: #c2a05b !important;
          }

          /* Floating bottom-right menu toggle matching mygarage.dk button.nav-button */
          .wcr-mb-nav-btn {
            position: fixed;
            bottom: max(18px, env(safe-area-inset-bottom));
            right: 16px;
            width: 55px;
            height: 55px;
            border-radius: 50%;
            background-color: #152a16;
            border: 1px solid rgba(194, 160, 91, 0.55);
            box-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            align-items: center;
            cursor: pointer;
            z-index: 995;
            padding: 0;
          }
          .wcr-mb-nav-btn .line {
            width: 25px;
            height: 2px;
            background-color: #c2a05b;
            margin: 3px 0;
            transition: all 0.35s cubic-bezier(0.9, 0, 0.33, 1);
          }
          .wcr-mb-nav-btn .line__1 {
            margin-top: 17px;
            transform-origin: left center;
          }
          .wcr-mb-nav-btn .line__2 {
            transform-origin: center;
          }
          .wcr-mb-nav-btn .line__3 {
            transform-origin: right center;
          }
          .wcr-mb-nav-btn.close .line__1 {
            transform: rotate(45deg) translate(2px, -3px);
          }
          .wcr-mb-nav-btn.close .line__2 {
            transform: rotate(-45deg);
          }
          .wcr-mb-nav-btn.close .line__3 {
            transform: rotate(45deg) translate(-2px, 3px);
          }

          /* Floating bottom-left quick button (WhatsApp normally, Search inside open drawer) */
          .wcr-mb-quick-btn {
            position: fixed;
            bottom: max(18px, env(safe-area-inset-bottom));
            left: 16px;
            width: 55px;
            height: 55px;
            border-radius: 50%;
            background-color: #152a16;
            border: 1px solid rgba(194, 160, 91, 0.55);
            box-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);
            display: flex;
            justify-content: center;
            align-items: center;
            color: #c2a05b;
            text-decoration: none;
            cursor: pointer;
            z-index: 995;
            padding: 0;
          }
          @media only screen and (max-width: 480px) {
            .wcr-mb-topbar .wcr-mb-logo-link img,
            .wcr-mb-topbar img {
              height: 70px;
            }
            button.nav-button.wcr-mb-nav-btn,
            .wcr-mb-quick-btn {
              width: 50px;
              height: 50px;
            }
            button.nav-button.wcr-mb-nav-btn .line {
              width: 22px;
            }
            button.nav-button.wcr-mb-nav-btn .line__1 {
              margin-top: 15px;
            }
          }
        }
      `}</style>

      {/* Desktop Header */}
      <header
        className={`ds wcr-ds-header${invert ? ' invert' : ''}${searchOpen ? ' search' : ''}${showHeaderScrim ? ' has-scrim' : ''}`}
      >
        <div className="top wcr-ds-top" style={{ color: utilityColor }}>
          <div className="phone wcr-ds-phone">
            <a
              href="tel:+919334224111"
              className="number wcr-ds-phone-link"
              style={{ color: utilityColor }}
            >
              <span className="icon" style={{ marginLeft: 0, paddingTop: 0, display: 'inline-flex' }}>
                <Phone size={18} strokeWidth={1.8} color={utilityColor} />
              </span>
              <span>+91 93342 24111</span>
            </a>
            <Link
              to="/vintage"
              className="wcr-ds-badge"
              style={{ color: utilityColor }}
            >
              <span>EST. 2002</span>
              <span style={{ opacity: 0.65 }}>·</span>
              <span>VINTAGE</span>
            </Link>
          </div>

          <div className="search-lang-wrapper wcr-ds-utils">
            <Link
              to="/stories"
              className="wcr-ds-util-link"
              style={{
                color: isActive('/stories') ? (invert && !searchOpen ? '#133922' : '#ffffff') : utilityColor,
                textDecoration: isActive('/stories') ? 'underline' : 'none',
              }}
            >
              STORIES
            </Link>
            <Link
              to="/faq"
              className="magasin__link wcr-ds-util-link"
              style={{
                color: isActive('/faq') ? (invert && !searchOpen ? '#133922' : '#ffffff') : utilityColor,
                textDecoration: isActive('/faq') ? 'underline' : 'none',
              }}
            >
              FAQ
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="shop__link wcr-ds-util-link"
              style={{ color: utilityColor }}
            >
              WHATSAPP
            </a>
            <button
              type="button"
              className="search wcr-ds-search-btn"
              onClick={onOpenSearch}
              aria-label="Search fleet, venues, and FAQ"
              style={{ color: utilityColor }}
            >
              <Search size={20} strokeWidth={2} color={utilityColor} />
            </button>
          </div>
        </div>

        <nav className="wcr-ds-nav" aria-label="Primary navigation">
          <ul className="left">
            {LEFT_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    style={
                      {
                        color: active ? activeNavColor : navLinkColor,
                        '--wcr-nav-hover': navHoverColor,
                        borderBottom: active ? `2px solid ${activeNavColor}` : '2px solid transparent',
                      } as React.CSSProperties
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="logo-wrapper">
            <Link
              to="/"
              className={`wcr-ds-logo-link${showLogoBadge ? ' is-badged' : ''}`}
              aria-label="Wedding Car Rental Ranchi Home"
            >
              <img src={LOGO_STACKED} alt="Wedding Car Rental Ranchi" />
            </Link>
          </div>

          <ul className="right">
            {RIGHT_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    style={
                      {
                        color: active ? activeNavColor : navLinkColor,
                        '--wcr-nav-hover': navHoverColor,
                        borderBottom: active ? `2px solid ${activeNavColor}` : '2px solid transparent',
                      } as React.CSSProperties
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

      {/* Mobile Top Centered Logo */}
      <div className="wcr-mb-topbar">
        <Link
          to="/"
          className={`wcr-mb-logo-link${showLogoBadge && !menuOpen ? ' is-badged' : ''}`}
          aria-label="Wedding Car Rental Ranchi Home"
        >
          <img src={LOGO_STACKED} alt="Wedding Car Rental Ranchi" />
        </Link>
      </div>

      {/* Mobile Fullscreen Curtain Navigation */}
      <div
        className={`curtain__header wcr-mb-curtain${menuOpen ? ' open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className={`mb wcr-mb-curtain-inner`}>
          <div>
            <div className="wcr-mb-drawer-logo">
              <Link to="/" onClick={() => setMenuOpen(false)}>
                <img src={LOGO_STACKED} alt="Wedding Car Rental Ranchi" />
              </Link>
            </div>

            <ul className="wcr-mb-contact-list">
              <li>
                <MapPin size={17} color="#c2a05b" strokeWidth={1.8} />
                <span>Kanke Road, Ranchi 834008, Jharkhand</span>
              </li>
              <li>
                <Phone size={17} color="#c2a05b" strokeWidth={1.8} />
                <a href="tel:+919334224111">+91 93342 24111</a>
              </li>
              <li>
                <Mail size={17} color="#c2a05b" strokeWidth={1.8} />
                <a href="mailto:concierge@weddingcarranchi.in">concierge@weddingcarranchi.in</a>
              </li>
            </ul>
          </div>

          <nav aria-label="Mobile navigation">
            <ul className="wcr-mb-links">
              {MOBILE_LINKS.map((item) => {
                const active = isActive(item.to);
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      style={{ color: active ? '#c2a05b' : '#ffffff' }}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>

      {/* Mobile Bottom-Left Quick Button: Search when drawer open, WhatsApp otherwise */}
      {menuOpen ? (
        <button
          type="button"
          className="cart-button wcr-mb-quick-btn"
          aria-label="Open global search"
          onClick={() => {
            setMenuOpen(false);
            onOpenSearch();
          }}
        >
          <Search size={22} color="#c2a05b" strokeWidth={2} />
        </button>
      ) : (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="cart-button wcr-mb-quick-btn"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={22} color="#c2a05b" strokeWidth={1.8} />
        </a>
      )}

      {/* Mobile Bottom-Right Floating Hamburger -> X */}
      <button
        type="button"
        className={`nav-button wcr-mb-nav-btn${menuOpen ? ' close' : ''}`}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span className="line line__1" />
        <span className="line line__2" />
        <span className="line line__3" />
      </button>
    </>
  );
};

export default Navigation;
