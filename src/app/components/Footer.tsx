import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-orange-500 mb-4">Cafe O'Clock</h3>
            <p className="text-gray-400 mb-4">
              Serving delicious pure vegetarian food with love and passion. Your favorite cafe for quality meals and memorable moments.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4">Contact Us</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <p>123 Food Street, Cafe District, City Name - 400001</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} />
                <p>+91 98765 43210</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} />
                <p>info@cafeoclock.com</p>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="mb-4">Opening Hours</h4>
            <div className="space-y-2 text-gray-400">
              <div className="flex items-start gap-3">
                <Clock size={18} className="mt-1 flex-shrink-0" />
                <div>
                  <p className="mb-2">Monday - Saturday</p>
                  <p className="text-orange-400">11:00 AM - 11:00 PM</p>
                </div>
              </div>
              <div className="mt-4">
                <p className="mb-2">Sunday</p>
                <p className="text-orange-400">11:00 AM - 10:00 PM</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">About Us</a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">Menu</a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">Order Online</a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">Catering Services</a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">Terms & Conditions</a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2026 Cafe O'Clock. All rights reserved. | Made with ❤️ for food lovers</p>
        </div>
      </div>
    </footer>
  );
}
