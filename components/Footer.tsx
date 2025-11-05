import Link from "next/link";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-16 max-w-7xl">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* About Section */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold mb-4 text-primary-400">C.A.M.C</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Christ Apostolic Mission Church - A place to connect, grow, and serve together in faith.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="bg-gray-800 hover:bg-primary-600 p-3 rounded-full transition-all duration-300 transform hover:scale-110" 
                aria-label="Facebook"
              >
                <FaFacebook className="text-xl" />
              </a>
              <a 
                href="#" 
                className="bg-gray-800 hover:bg-primary-600 p-3 rounded-full transition-all duration-300 transform hover:scale-110" 
                aria-label="Twitter"
              >
                <FaTwitter className="text-xl" />
              </a>
              <a 
                href="#" 
                className="bg-gray-800 hover:bg-primary-600 p-3 rounded-full transition-all duration-300 transform hover:scale-110" 
                aria-label="Instagram"
              >
                <FaInstagram className="text-xl" />
              </a>
              <a 
                href="#" 
                className="bg-gray-800 hover:bg-primary-600 p-3 rounded-full transition-all duration-300 transform hover:scale-110" 
                aria-label="YouTube"
              >
                <FaYoutube className="text-xl" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-primary-400 transition-colors flex items-center group">
                  <span className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/sermons" className="text-gray-300 hover:text-primary-400 transition-colors flex items-center group">
                  <span className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  Sermons
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-gray-300 hover:text-primary-400 transition-colors flex items-center group">
                  <span className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  Events
                </Link>
              </li>
              <li>
                <Link href="/ministries" className="text-gray-300 hover:text-primary-400 transition-colors flex items-center group">
                  <span className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  Ministries
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-primary-400 transition-colors flex items-center group">
                  <span className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Times */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-white">Service Times</h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start">
                <span className="text-primary-400 mr-2 mt-1">•</span>
                <div>
                  <p className="font-semibold text-white">Sunday Worship</p>
                  <p className="text-sm">9:00 AM & 11:00 AM</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-400 mr-2 mt-1">•</span>
                <div>
                  <p className="font-semibold text-white">Bible Study</p>
                  <p className="text-sm">Wednesday 7:00 PM</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-400 mr-2 mt-1">•</span>
                <div>
                  <p className="font-semibold text-white">Youth Group</p>
                  <p className="text-sm">Friday 6:30 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start text-gray-300 hover:text-primary-400 transition-colors">
                <FaMapMarkerAlt className="text-primary-400 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <p>123 Church Street</p>
                  <p>City, State 12345</p>
                </div>
              </li>
              <li className="flex items-center text-gray-300 hover:text-primary-400 transition-colors">
                <FaPhone className="text-primary-400 mr-3 flex-shrink-0" />
                <a href="tel:+15551234567">(555) 123-4567</a>
              </li>
              <li className="flex items-center text-gray-300 hover:text-primary-400 transition-colors">
                <FaEnvelope className="text-primary-400 mr-3 flex-shrink-0" />
                <a href="mailto:info@camchurch.com">info@camchurch.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Christ Apostolic Mission Church. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-primary-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-primary-400 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
