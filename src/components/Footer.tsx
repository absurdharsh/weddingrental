import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, MessageCircle, Youtube } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/policies';

const LOGO_STACKED = `${import.meta.env.BASE_URL}logo/wcr-ranchi-heritage-atelier-stacked-burgundy.svg`;
const LOGO_MARK = `${import.meta.env.BASE_URL}logo/wcr-ranchi-heritage-atelier-mark-burgundy.svg`;

const FOOTER_LINKS = [
  { label: 'PRIVACY POLICY', to: '/legal/privacy' },
  { label: 'CONSENT', to: '/legal/consent' },
  { label: 'STORIES', to: '/stories' },
  { label: 'FAQ', to: '/faq' },
  { label: 'HERITAGE', to: '/about' },
  { label: 'TERMS & POLICIES', to: '/legal/terms' },
  { label: 'SITEMAP', to: '/legal/sitemap' },
];

const PAYMENT_BADGES = ['UPI', 'BANK TRANSFER', 'CASH', 'VISA / MASTERCARD'];

export const Footer: React.FC = () => {
  const whatsappHref = buildWhatsAppUrl('Royal Wedding Fleet');

  return (
    <footer
      className="wcr-footer"
      style={{
        backgroundColor: '#152a16',
        position: 'relative',
        overflow: 'hidden',
        color: '#ffffff',
      }}
    >
      <style>{`
        .wcr-footer .wcr-ft-top {
          padding-bottom: 52px;
          position: relative;
        }
        .wcr-footer .wcr-ft-top::before {
          content: '';
          display: block;
          height: 2px;
          width: 100%;
          background-color: #c2a05b;
          margin-bottom: 56px;
        }
        .wcr-footer .wcr-ft-logo {
          text-align: center;
        }
        .wcr-footer .wcr-ft-logo a {
          display: inline-block;
        }
        footer.wcr-footer .wcr-ft-top .wcr-ft-logo img {
          height: 144px;
          width: auto;
          display: block;
          margin: 0 auto;
        }
        .wcr-footer .wcr-ft-nav {
          text-align: center;
        }
        .wcr-footer .wcr-ft-nav ul {
          margin: 34px 0 0;
          padding: 0 20px;
          list-style: none;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px 32px;
          font-family: 'DINCondensed', sans-serif;
          font-size: 1.15rem;
          letter-spacing: 1px;
          text-transform: uppercase;
        }
        .wcr-footer .wcr-ft-nav ul li a {
          color: #c2a05b;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        .wcr-footer .wcr-ft-nav ul li a:hover {
          color: #ffffff;
          text-decoration: none;
        }
        .wcr-footer .wcr-ft-payments {
          margin: 28px auto 0;
          padding: 0 20px;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          gap: 10px 14px;
        }
        .wcr-footer .wcr-ft-payment-badge {
          display: inline-flex;
          align-items: center;
          padding: 6px 14px 5px;
          border: 1px solid rgba(194, 160, 91, 0.45);
          background-color: rgba(12, 33, 13, 0.55);
          color: rgba(255, 255, 255, 0.88);
          font-family: 'DINMediumCondensed', 'DINCondensed', sans-serif;
          font-size: 0.82rem;
          letter-spacing: 1.4px;
          text-transform: uppercase;
        }
        footer.wcr-footer .wcr-ft-bottom {
          position: relative;
          max-width: 1240px;
          margin: 0 auto;
          padding: 58px 32px 72px;
          display: flex;
          flex-flow: row nowrap;
          gap: 32px;
          z-index: 2;
        }
        footer.wcr-footer .wcr-ft-bottom::before {
          display: none !important;
          content: none !important;
        }
        footer.wcr-footer .wcr-ft-divider {
          height: 2px;
          max-width: 1240px;
          width: calc(100% - 64px);
          margin: 0 auto;
          background-color: #c2a05b;
        }
        footer.wcr-footer .wcr-ft-bottom h4 {
          color: #c2a05b;
          font-family: 'DINCondensed', 'DINBoldCondensed', sans-serif;
          font-size: 1.45rem;
          line-height: 1;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          margin: 0 0 24px;
          text-wrap: balance;
        }
        footer.wcr-footer .wcr-ft-left {
          width: 50%;
          margin: 0;
          padding: 0 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        footer.wcr-footer .bottom .left ul.icons.wcr-ft-socials {
          list-style: none;
          margin: 0 auto 26px;
          padding: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
        }
        footer.wcr-footer .bottom .left ul.icons.wcr-ft-socials li {
          margin: 0;
          height: 44px;
          width: 44px;
          display: flex;
          flex-flow: row;
          justify-content: center;
          align-items: center;
        }
        footer.wcr-footer .bottom .left ul.icons.wcr-ft-socials li a {
          color: #ffffff;
          width: 44px;
          height: 44px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: color 0.25s ease, transform 0.25s ease;
        }
        footer.wcr-footer .wcr-ft-socials li svg path {
          fill: none;
        }
        footer.wcr-footer .wcr-ft-socials a:hover {
          color: #c2a05b;
          transform: translateY(-2px);
        }
        footer.wcr-footer .wcr-ft-right {
          width: 50%;
          margin: 0;
          padding: 0 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        footer.wcr-footer .wcr-ft-hours p {
          margin: 0 0 8px;
          color: rgba(255, 255, 255, 0.9);
          font-family: 'DINLight', sans-serif;
          font-size: 0.95rem;
          line-height: 1.6;
          text-wrap: pretty;
        }
        footer.wcr-footer .wcr-ft-hours .wcr-ft-hours-note {
          max-width: 340px;
          margin: 10px auto 0;
          opacity: 0.85;
          text-wrap: pretty;
        }
        footer.wcr-footer .wcr-ft-hours strong {
          color: #c2a05b;
          font-family: 'DINMediumCondensed', sans-serif;
          font-weight: 500;
          letter-spacing: 0.6px;
          text-transform: none;
        }
        footer.wcr-footer .wcr-ft-watermark {
          position: absolute;
          right: -95px;
          bottom: -110px;
          width: min(440px, 52vw);
          height: auto;
          pointer-events: none;
          user-select: none;
          z-index: 1;
          opacity: 0.07;
        }
        footer.wcr-footer .wcr-ft-copyright {
          position: relative;
          z-index: 2;
          border-top: 1px solid rgba(194, 160, 91, 0.22);
          padding: 18px 24px 26px;
          text-align: center;
          color: rgba(255, 255, 255, 0.85);
          font-family: 'DINLight', sans-serif;
          font-size: 0.82rem;
          letter-spacing: 0.6px;
          text-wrap: pretty;
        }
        @media only screen and (max-width: 1024px) {
          footer.wcr-footer .wcr-ft-copyright {
            padding: 18px 24px calc(96px + env(safe-area-inset-bottom));
          }
        }
        @media only screen and (max-width: 767px) {
          footer.wcr-footer .wcr-ft-divider {
            width: calc(100% - 40px);
          }
          footer.wcr-footer .wcr-ft-top .wcr-ft-logo img {
            height: 112px;
          }
          footer.wcr-footer .wcr-ft-nav ul {
            gap: 10px 20px;
            font-size: 1.05rem;
          }
          footer.wcr-footer .wcr-ft-bottom {
            flex-direction: column;
            padding: 48px 20px 44px;
            gap: 42px;
            text-align: center;
          }
          footer.wcr-footer .wcr-ft-left {
            width: 100%;
            margin: 0;
            padding: 0;
            order: 2;
          }
          footer.wcr-footer .wcr-ft-socials {
            margin: 0 auto 20px;
            justify-content: center;
          }
          footer.wcr-footer .wcr-ft-right {
            width: 100%;
            margin: 0;
            padding: 0;
            order: 1;
          }
          footer.wcr-footer .wcr-ft-watermark {
            width: 260px;
            right: -95px;
            bottom: -110px;
            opacity: 0.05;
          }
        }
      `}</style>

      <div className="top wcr-ft-top">
        <div className="logo-wrapper wcr-ft-logo">
          <Link to="/" aria-label="Wedding Car Rental Ranchi Home">
            <img src={LOGO_STACKED} alt="Wedding Car Rental Ranchi" />
          </Link>
        </div>

        <nav className="wcr-ft-nav" aria-label="Footer navigation">
          <ul>
            {FOOTER_LINKS.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="wcr-ft-payments" aria-label="Accepted payment methods">
          {PAYMENT_BADGES.map((badge) => (
            <span key={badge} className="wcr-ft-payment-badge">
              {badge}
            </span>
          ))}
        </div>
      </div>

      <div className="wcr-ft-divider" aria-hidden="true" />

      <div className="bottom wcr-ft-bottom">
        <div className="left wcr-ft-left">
          <h4>STAY UPDATED</h4>
          <ul className="icons wcr-ft-socials">
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={22} strokeWidth={1.7} />
              </a>
            </li>
            <li>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <Facebook size={22} strokeWidth={1.7} />
              </a>
            </li>
            <li>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <Youtube size={22} strokeWidth={1.7} />
              </a>
            </li>
            <li>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Concierge"
              >
                <MessageCircle size={22} strokeWidth={1.7} />
              </a>
            </li>
          </ul>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="button stroke gold"
            style={{ color: '#ffffff', display: 'inline-block' }}
          >
            WHATSAPP CONCIERGE
          </a>
        </div>

        <div className="right wcr-ft-right wcr-ft-hours">
          <h4>OPENING HOURS</h4>
          <p>
            <strong>Mon – Sun:</strong> 08:00 – 21:00
          </p>
          <p>
            <strong>Peak Lagan Season:</strong> 24/7{'\u00A0'}Dispatch
          </p>
          <p className="wcr-ft-hours-note">
            Advance showroom viewings at Kanke Road, Ranchi by{'\u00A0'}appointment.
          </p>
          <div className="links" style={{ marginTop: '20px' }}>
            <Link
              to="/legal/hours"
              style={{
                color: '#c2a05b',
                fontFamily: "'DINCondensed', sans-serif",
                fontSize: '1.05rem',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                textDecoration: 'none',
                borderBottom: '1px solid rgba(194,160,91,0.55)',
                paddingBottom: '2px',
              }}
            >
              View Dispatch &amp; Showroom{'\u00A0'}Hours
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle #0c210d watermark emblem */}
      <div
        className="wcr-ft-watermark-wrap"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      >
        <img src={LOGO_MARK} alt="" className="wcr-ft-watermark" />
      </div>

      <div className="wcr-ft-copyright">
        © {new Date().getFullYear()} Wedding Car Rental Ranchi · Operating in Ranchi Since{'\u00A0'}2002
      </div>
    </footer>
  );
};

export default Footer;
