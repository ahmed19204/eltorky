import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, MapPin, Phone, Mail } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const Footer: React.FC = () => {
  const { content } = useContent();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      className="bg-black/20 backdrop-blur-md border-t border-white/20 mt-16"
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 space-x-reverse mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <Scissors className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white">{content.siteName}</h3>
            </div>
            <p className="text-white/80 mb-6 max-w-md">
              {content.siteDescription}
            </p>
            <div className="flex space-x-4 space-x-reverse">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <span className="text-white font-bold">ف</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <span className="text-white font-bold">ت</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <span className="text-white font-bold">ي</span>
              </motion.div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">معلومات التواصل</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 space-x-reverse">
                <MapPin className="w-5 h-5 text-blue-300" />
                <span className="text-white/80">{content.address}</span>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <Phone className="w-5 h-5 text-blue-300" />
                <span className="text-white/80">{content.phone}</span>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <Mail className="w-5 h-5 text-blue-300" />
                <span className="text-white/80">{content.email}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">روابط سريعة</h4>
            <div className="space-y-2">
              <a href="/" className="block text-white/80 hover:text-white transition-colors">الرئيسية</a>
              <a href="/booking" className="block text-white/80 hover:text-white transition-colors">حجز موعد</a>
              <a href="/services" className="block text-white/80 hover:text-white transition-colors">خدماتنا</a>
              <a href="/about" className="block text-white/80 hover:text-white transition-colors">من نحن</a>
              <a href="/contact" className="block text-white/80 hover:text-white transition-colors">اتصل بنا</a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-white/60">
            © 2024 {content.siteName}. جميع الحقوق محفوظة. تم التطوير بـ ❤️
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer; 