import React from 'react';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'About Sikkim Tourism', href: '#about' },
    { name: 'Monastery Directory', href: '#monasteries' },
    { name: 'Cultural Programs', href: '#culture' },
    { name: 'Tour Packages', href: '#plan' },
    { name: 'Photo Gallery', href: '#gallery' },
    { name: 'Virtual Tours', href: '#virtual' },
  ];

  const touristInfo = [
    { name: 'Travel Guidelines', href: '#guidelines' },
    { name: 'Permits & Documentation', href: '#permits' },
    { name: 'Best Time to Visit', href: '#timing' },
    { name: 'Accommodation', href: '#hotels' },
    { name: 'Transportation', href: '#transport' },
    { name: 'Emergency Contacts', href: '#emergency' },
  ];

  const government = [
    { name: 'Tourism Department', href: '#department' },
    { name: 'Government Policies', href: '#policies' },
    { name: 'Press Releases', href: '#press' },
    { name: 'Tenders & Notices', href: '#tenders' },
    { name: 'RTI Information', href: '#rti' },
    { name: 'Feedback & Grievances', href: '#feedback' },
  ];

  return (
    <footer id="contact" className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center mr-4">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Sikkim Tourism</h3>
                <p className="text-gray-400 text-sm">Government of Sikkim</p>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Preserving and showcasing the sacred monasteries of Sikkim for cultural 
              heritage conservation and sustainable tourism development.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <MapPin size={18} className="mr-3 text-amber-600 flex-shrink-0" />
                <span className="text-sm">Tourism Department, Gangtok, Sikkim 737101</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone size={18} className="mr-3 text-amber-600 flex-shrink-0" />
                <span className="text-sm">+91-3592-202425</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Mail size={18} className="mr-3 text-amber-600 flex-shrink-0" />
                <span className="text-sm">tourism@sikkim.gov.in</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-6">
              <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-3">
                <a href="#" className="bg-gray-800 hover:bg-amber-600 p-3 rounded-full transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-amber-600 p-3 rounded-full transition-colors">
                  <Twitter size={20} />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-amber-600 p-3 rounded-full transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-amber-600 p-3 rounded-full transition-colors">
                  <Youtube size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-amber-400">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-amber-400 transition-colors text-sm leading-relaxed"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tourist Information */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-amber-400">Tourist Information</h4>
            <ul className="space-y-3">
              {touristInfo.map((info, index) => (
                <li key={index}>
                  <a
                    href={info.href}
                    className="text-gray-300 hover:text-amber-400 transition-colors text-sm leading-relaxed"
                  >
                    {info.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Government */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-amber-400">Government</h4>
            <ul className="space-y-3">
              {government.map((gov, index) => (
                <li key={index}>
                  <a
                    href={gov.href}
                    className="text-gray-300 hover:text-amber-400 transition-colors text-sm leading-relaxed"
                  >
                    {gov.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-gray-800 border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h4 className="text-lg font-semibold text-white mb-2">Stay Updated</h4>
              <p className="text-gray-400 text-sm">Get the latest updates on monastery events and tourism news</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-gray-700 text-white px-4 py-3 rounded-l-lg border border-gray-600 focus:border-amber-500 focus:outline-none flex-1 md:w-64"
              />
              <button className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-r-lg font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-900 border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              <p>© 2024 Government of Sikkim. All rights reserved.</p>
              <p className="mt-1">Smart India Hackathon 2025 - SIH25061</p>
            </div>
            <div className="flex flex-wrap items-center space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-amber-400 transition-colors">Accessibility</a>
              <a href="#" className="hover:text-amber-400 transition-colors">Site Map</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;