import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Youtube, Twitter, Facebook } from 'lucide-react';
import BrandMark from './BrandMark.jsx';

const COLUMNS = [
  {
    heading: 'Shop',
    links: [
      { label: 'Eyeglasses', to: '/eyeglasses' },
      { label: 'Sunglasses', to: '/sunglasses' },
      { label: 'Contact Lenses', to: '/contact-lenses' },
      { label: 'All Frames', to: '/shop' },
      { label: 'FrameFit Matcher', to: '/framefit' },
      { label: 'LensLab Studio', to: '/lenslab' },
    ],
  },
  {
    heading: 'Collections',
    links: [
      { label: 'Lenskart Hustlr', to: '/shop?brand=Lenskart+Hustlr' },
      { label: 'John Jacobs', to: '/shop?brand=John+Jacobs' },
      { label: 'Vincent Chase', to: '/shop?brand=Vincent+Chase' },
      { label: 'OWNDAYS Titanium', to: '/shop?brand=OWNDAYS' },
      { label: 'Meller Bio-Acetate', to: '/shop?brand=Meller' },
    ],
  },
  {
    heading: 'Help',
    links: [
      { label: 'My Orders', to: '/profile?tab=orders' },
      { label: 'Wishlist', to: '/wishlist' },
      { label: 'Shopping Cart', to: '/cart' },
      { label: 'Frame Sizing Guide', to: '/framefit' },
      { label: 'Store Locator', to: '/stores' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About This Demo', to: '/stores' },
      { label: 'In-Store Services', to: '/stores' },
      { label: 'Material Stories', to: '/#materials' },
      { label: 'House of Brands', to: '/#brands' },
    ],
  },
  {
    heading: 'Legal & Notes',
    links: [
      { label: 'Demo Auth Notice', to: '/profile' },
      { label: 'Illustrative Pricing', to: '/lenslab' },
      { label: 'Sizing Disclaimer', to: '/framefit' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-16 pb-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-10 pb-14 border-b border-white/15">
          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50">
                {col.heading}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[13px] text-white/80 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Brand App Block */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1 flex flex-col justify-between">
            <div>
              <p className="font-editorial text-xl">Do More. Be More.</p>
              <p className="mt-2 text-[12px] text-white/60 leading-relaxed">
                High-fidelity hackathon reconstruction showcasing FrameFit &amp; LensLab.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Link
                  to="/framefit"
                  className="inline-flex items-center justify-between border border-white/25 px-3.5 py-2 text-[11px] uppercase tracking-[0.1em] hover:bg-white hover:text-black transition-colors"
                >
                  Try FrameFit <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/lenslab"
                  className="inline-flex items-center justify-between border border-white/25 px-3.5 py-2 text-[11px] uppercase tracking-[0.1em] hover:bg-white hover:text-black transition-colors"
                >
                  Open LensLab <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <BrandMark wordmark className="w-10 h-6" />
            <p className="text-[11.5px] text-white/55">
              Independent hackathon reconstruction for educational &amp; judging demonstration. Not an official Lenskart storefront.
            </p>
          </div>

          <div className="flex items-center gap-4 text-white/70">
            <a href="#top" aria-label="Instagram" className="hover:text-white transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#top" aria-label="YouTube" className="hover:text-white transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
            <a href="#top" aria-label="Twitter" className="hover:text-white transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#top" aria-label="Facebook" className="hover:text-white transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
