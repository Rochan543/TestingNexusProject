'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Mail, 
  Phone, 
  MapPin,
  ArrowUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white/90 backdrop-blur-md border-t border-orange-200 shadow-sm">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg"></div>
              <span className="text-xl font-bold text-gray-900">RKTECHGROUP</span>
            </div> */}
               <div className="flex items-center space-x-2 mb-4">
  <img 
    src="/RKTECHGROUPLOGO2.jpg"  // <-- replace this with your actual logo path (e.g. /images/logo.png)
    alt="RKTECHGROUP Logo"
    className="w-10 h-10 rounded-lg object-contain"
  />
  <span className="text-xl font-bold text-gray-900">RKTECHGROUP</span>
</div>
            <p className="text-gray-600 mb-4">
              Transform your career with AI-powered digital services. 
              Empowering students and professionals to achieve excellence in the digital world.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-orange-600 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-orange-600 transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-orange-600 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-orange-600 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-600 hover:text-orange-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/jobs" className="text-gray-600 hover:text-orange-600 transition-colors">
                  Job Opportunities
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 hover:text-orange-600 transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/admin-login" className="text-gray-600 hover:text-orange-600 transition-colors">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Services */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <span className="text-gray-300">Portfolio Making</span>
              </li>
              <li>
                <span className="text-gray-300">Website Development</span>
              </li>
              <li>
                <span className="text-gray-300">AI Agents Creation</span>
              </li>
              <li>
                <span className="text-gray-300">Project Support</span>
              </li>
              <li>
                <span className="text-gray-300">Career Guidance</span>
              </li>
            </ul>
          </motion.div> */}

          {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Services</h3>
              <ul className="space-y-2">
                <li><span className="text-gray-600 hover:text-orange-600 transition-colors">Portfolio Making</span></li>
                <li><span className="text-gray-600 hover:text-orange-600 transition-colors">Website Development</span></li>
                <li><span className="text-gray-600 hover:text-orange-600 transition-colors">AI Agents Creation</span></li>
                <li><span className="text-gray-600 hover:text-orange-600 transition-colors">Project Support</span></li>
                <li><span className="text-gray-600 hover:text-orange-600 transition-colors">Career Guidance</span></li>
              </ul>
            </motion.div>


          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-gray-600">
                <Mail className="h-4 w-4 text-orange-500" />
                <span>Repatikosamrk@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Phone className="h-4 w-4 text-orange-500" />
                <span>+91 9390207696</span>
                <span>+91 9392350441</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <MapPin className="h-4 w-4 text-orange-500" />
                <span>Vishakapatnam, India</span>
              </div>
            </div>
            
            <div className="mt-6">
              <a
                href="https://wa.me/919390207696"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-orange-200 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-gray-600 text-sm mb-4 md:mb-0"
            >
              © 2025 RKTECHGROUP. All rights reserved.
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap items-center space-x-6 text-sm"
            >
              <Link 
                href="/privacy-policy" 
                className="text-gray-600 hover:text-orange-600 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link 
                href="/terms-conditions" 
                className="text-gray-600 hover:text-orange-600 transition-colors"
              >
                Terms & Conditions
              </Link>
              <Link 
                href="/adsense-policy" 
                className="text-gray-600 hover:text-orange-600 transition-colors"
              >
                AdSense Policy
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <Button
        onClick={scrollToTop}
        className="fixed bottom-24 right-6 z-40 bg-orange-600 hover:bg-orange-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
        size="sm"
      >
        <ArrowUp className="h-4 w-4" />
      </Button>
    </footer>
  );
}