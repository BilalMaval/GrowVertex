import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer data-testid="main-footer" className="bg-[#0A1628] border-t border-gray-800">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-3">
              <img 
                src="/growvertex-logo.png" 
                alt="GrowVertex" 
                className="h-10 w-auto"
                style={{ filter: 'brightness(1.1)' }}
              />
            </Link>
            <p className="text-sm text-gray-400">
              Accelerate Growth With Intelligence. AI automation solutions for local businesses in USA & Canada.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/ai-automation" className="text-sm text-gray-400 hover:text-[#00D9FF] transition-colors" data-testid="footer-link-ai">
                  AI Automation
                </Link>
              </li>
              <li>
                <Link to="/local-seo" className="text-sm text-gray-400 hover:text-[#00D9FF] transition-colors" data-testid="footer-link-seo">
                  Local SEO
                </Link>
              </li>
              <li>
                <Link to="/website-development" className="text-sm text-gray-400 hover:text-[#00D9FF] transition-colors" data-testid="footer-link-web">
                  Website Development
                </Link>
              </li>
              <li>
                <Link to="/crm-automation" className="text-sm text-gray-400 hover:text-[#00D9FF] transition-colors" data-testid="footer-link-crm">
                  CRM Automation
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/blog" className="text-sm text-gray-400 hover:text-[#00D9FF] transition-colors" data-testid="footer-link-blog">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/booking" className="text-sm text-gray-400 hover:text-[#00D9FF] transition-colors" data-testid="footer-link-booking">
                  Book Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-sm text-gray-400">
                <Mail size={16} className="text-[#00D9FF]" />
                <a href="mailto:info@growvertex.online" className="hover:text-[#00D9FF] transition-colors">
                  info@growvertex.online
                </a>
              </li>
              <li className="flex items-center space-x-2 text-sm text-gray-400">
                <MessageCircle size={16} className="text-[#00D9FF]" />
                <a href="https://wa.me/19027078554" target="_blank" rel="noopener noreferrer" className="hover:text-[#00D9FF] transition-colors">
                  +1 (902) 707-8554
                </a>
              </li>
              <li className="flex items-start space-x-2 text-sm text-gray-400">
                <MapPin size={16} className="text-[#00D9FF] mt-1" />
                <span>
                  1001 S. Main St. STE 500<br />
                  Kalispell, MT 59901<br />
                  USA
                </span>
              </li>
            </ul>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-[#00D9FF] transition-colors" data-testid="footer-social-linkedin">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#00D9FF] transition-colors" data-testid="footer-social-twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#00D9FF] transition-colors" data-testid="footer-social-facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#00D9FF] transition-colors" data-testid="footer-social-instagram">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            &copy; {currentYear} GrowVertex. All rights reserved. | AI Automation Agency for USA & Canada
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
