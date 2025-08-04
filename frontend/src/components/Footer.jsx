import { Link } from 'react-router-dom'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa'
import logo from '../assets/logo.png';

const COLORS = {
  background: '#F9F7F7',
  section: '#DBE2EF',
  accent: '#3F72AF',
  text: '#112D4E',
};

const Footer = () => {
  return (
    <footer style={{ background: COLORS.section, color: COLORS.text }} className="pt-12 pb-6 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-10">
          {/* Brand & About */}
          <div className="flex-1 flex flex-col items-center md:items-start mb-8 md:mb-0">
            <div className="flex items-center space-x-3 mb-4">
              <img src={logo} alt="KhatraKicks Logo" className="w-12 h-12 object-contain rounded-full border-2 border-white shadow" />
              <span style={{ color: COLORS.text }} className="text-2xl font-extrabold tracking-tight">KhatraKicks</span>
            </div>
            <p className="text-gray-600 mb-4 max-w-xs text-center md:text-left">
              Discover the most creative, authentic, and exclusive sneakers. Minimal design, maximum impact. Fast delivery, always.
            </p>
            <div className="flex space-x-4 justify-center md:justify-start">
              <a href="#" className="text-gray-400 hover:text-[#3F72AF] transition-colors" aria-label="Facebook">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#3F72AF] transition-colors" aria-label="Twitter">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#3F72AF] transition-colors" aria-label="Instagram">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#3F72AF] transition-colors" aria-label="LinkedIn">
                <FaLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex-1 flex flex-col items-center md:items-start mb-8 md:mb-0">
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="text-gray-600 hover:text-[#3F72AF] transition-colors">Products</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 hover:text-[#3F72AF] transition-colors">Contact Us</Link>
              </li>
              <li>
                <Link to="/favorites" className="text-gray-600 hover:text-[#3F72AF] transition-colors">Favorites</Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="flex-1 flex flex-col items-center md:items-start">
            <h3 className="text-lg font-bold mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-600 hover:text-[#3F72AF] transition-colors">Shipping Info</a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-[#3F72AF] transition-colors">Returns & Exchanges</a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-[#3F72AF] transition-colors">FAQ</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-300 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} <span style={{ color: COLORS.accent, fontWeight: 700 }}>KhatraKicks</span>. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-[#3F72AF] text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-[#3F72AF] text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 