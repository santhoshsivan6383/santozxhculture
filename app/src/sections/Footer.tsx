import { motion } from 'framer-motion';
import { Instagram, Linkedin, Heart, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 border-t border-purple-500/20">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <motion.a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="font-orbitron text-2xl font-bold gradient-text inline-block mb-2"
              whileHover={{ scale: 1.05 }}
            >
              SANTOZXH
            </motion.a>
            <p className="text-gray-500 text-sm flex items-center gap-1 justify-center md:justify-start">
              Made with <Heart className="w-4 h-4 text-pink-500 fill-pink-500" /> in India
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex items-center gap-6">
            {['Home', 'Videos', 'Services', 'About', 'Contact'].map((link) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-gray-400 hover:text-white transition-colors text-sm"
                whileHover={{ y: -2 }}
              >
                {link}
              </motion.a>
            ))}
          </div>

          {/* Social & Back to Top */}
          <div className="flex items-center gap-4">
            <motion.a
              href="https://instagram.com/santozxh"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full glass hover:bg-pink-500/20 transition-colors"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Instagram className="w-5 h-5 text-pink-400" />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/santozxh"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full glass hover:bg-blue-500/20 transition-colors"
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Linkedin className="w-5 h-5 text-blue-400" />
            </motion.a>
            <motion.button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowUp className="w-5 h-5 text-white" />
            </motion.button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} SANTOZXH. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
