import { Globe, Send, MessageCircle, Mail } from 'lucide-react';

export default function Footer() {
  const cols = [
    {
      title: 'Shop',
      links: ['Automatic', 'Chronograph', 'Limited Edition', 'Straps & Accessories', 'Gift Cards'],
    },
    {
      title: 'Support',
      links: ['Contact Us', 'Shipping & Returns', 'Warranty', 'Watch Care Guide', 'FAQ'],
    },
    {
      title: 'Company',
      links: ['Our Heritage', 'The Atelier', 'Careers', 'Press', 'Sustainability'],
    },
  ];

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="footer__logo-mark">T</span>
            <span>Temmo</span>
          </div>
          <p className="footer__tagline">
            Premium horology for collectors who understand that true luxury is
            measured in beats per hour. Designed and assembled in-house. Built to be
            passed down.
          </p>
          <div className="footer__social">
            <a href="#" aria-label="Website"><Globe size={18} /></a>
            <a href="#" aria-label="Send"><Send size={18} /></a>
            <a href="#" aria-label="Message"><MessageCircle size={18} /></a>
            <a href="#" aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>

        <div className="footer__cols">
          {cols.map(col => (
            <div key={col.title} className="footer__col">
              <h4>{col.title}</h4>
              {col.links.map(link => (
                <a key={link} href="#">{link}</a>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="footer__bottom">
        <span>© 2025 Temmo Horology. All rights reserved.</span>
        <span>Precision Engineered in Motion</span>
      </div>
    </footer>
  );
}
