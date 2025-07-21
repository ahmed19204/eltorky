import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Scissors, Clock, Star, MapPin, Phone, Calendar } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const HomePage: React.FC = () => {
  const { content } = useContent();

  const features = [
    {
      icon: Clock,
      title: 'مواعيد مرنة',
      description: 'اختر الوقت المناسب لك من جدولنا المحدث'
    },
    {
      icon: Star,
      title: 'خدمة متميزة',
      description: 'نقدم أفضل خدمات الحلاقة بأحدث التقنيات'
    },
    {
      icon: MapPin,
      title: 'موقع متميز',
      description: 'موقعنا في قلب المدينة سهل الوصول'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-12 md:py-20"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-16 h-16 md:w-24 md:h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 md:mb-8"
        >
          <Scissors className="w-8 h-8 md:w-12 md:h-12 text-white" />
        </motion.div>
        
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6 px-4">
          مرحباً بك في
          <span className="text-primary"> {content.siteName}</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-900/90 mb-6 md:mb-8 max-w-2xl mx-auto px-4">
          {content.siteDescription}
        </p>
        
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            to="/booking"
            className="inline-flex items-center space-x-2 space-x-reverse bg-primary text-white px-6 md:px-8 py-3 md:py-4 rounded-full text-base md:text-lg font-semibold hover:shadow-lg transition-all duration-300"
          >
            <Calendar className="w-5 h-5 md:w-6 md:h-6" />
            <span>احجز موعدك الآن</span>
          </Link>
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="py-12 md:py-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto px-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 text-center hover:bg-white/20 transition-all duration-300"
              >
                <div className="w-12 h-12 md:w-16 md:h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <Icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4">{feature.title}</h3>
                <p className="text-gray-900/80 text-sm md:text-base">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* Services Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="py-12 md:py-16"
      >
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8 md:mb-12">خدماتنا</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {content.services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                className="bg-white/10 backdrop-blur-md rounded-xl p-4 md:p-6 hover:bg-white/20 transition-all duration-300"
              >
                <div className="flex justify-between items-center mb-3 md:mb-4">
                  <h3 className="text-lg md:text-xl font-semibold text-gray-900">{service.name}</h3>
                  <span className="text-xl md:text-2xl font-bold text-primary">{service.price}</span>
                </div>
                <div className="flex items-center text-gray-900/70">
                  <Clock className="w-4 h-4 ml-2" />
                  <span className="text-sm md:text-base">{service.duration}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Working Hours Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.0 }}
        className="py-12 md:py-16"
      >
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8 md:mb-12">أوقات العمل</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {content.workingDays.map((day, index) => (
              <motion.div
                key={day.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
                className={`bg-white/10 backdrop-blur-md rounded-xl p-4 md:p-6 ${
                  day.isOpen ? 'border-l-4 border-green-400' : 'border-l-4 border-red-400 opacity-60'
                }`}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg md:text-xl font-semibold text-gray-900">{day.day}</h3>
                  <span className={`px-2 md:px-3 py-1 rounded-full text-xs md:text-sm ${
                    day.isOpen ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                  }`}>
                    {day.isOpen ? 'مفتوح' : 'مغلق'}
                  </span>
                </div>
                {day.isOpen && (
                  <p className="text-gray-900/70 mt-2 text-sm md:text-base">
                    {day.startTime} - {day.endTime}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="py-12 md:py-16"
      >
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8">تواصل معنا</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md rounded-xl p-4 md:p-6"
            >
              <MapPin className="w-6 h-6 md:w-8 md:h-8 text-primary mx-auto mb-3 md:mb-4" />
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">العنوان</h3>
              <p className="text-gray-900/80 text-sm md:text-base">{content.address}</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md rounded-xl p-4 md:p-6"
            >
              <Phone className="w-6 h-6 md:w-8 md:h-8 text-primary mx-auto mb-3 md:mb-4" />
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">الهاتف</h3>
              <p className="text-gray-900/80 text-sm md:text-base">{content.phone}</p>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default HomePage; 