import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, MapPin, Phone, CreditCard, CheckCircle, Scissors } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { getDatabase, ref, push } from "firebase/database";

interface BookingForm {
  name: string;
  phone: string;
  address: string;
  date: string;
  time: string;
  service: string;
  paymentMethod: 'cash' | 'vodafone';
}

const BookingPage: React.FC = () => {
  const { content } = useContent();
  const [formData, setFormData] = useState<BookingForm>({
    name: '',
    phone: '',
    address: '',
    date: '',
    time: '',
    service: '',
    paymentMethod: 'cash'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  // Generate available times based on working days
  const generateAvailableTimes = () => {
    const times = [];
    for (let hour = 9; hour <= 20; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        times.push(time);
      }
    }
    return times;
  };

  const availableTimes = generateAvailableTimes();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // حفظ بيانات الحجز في Firebase
    const db = getDatabase();
    push(ref(db, 'bookings'), formData);
    setIsSubmitted(true);
  };

  const handleInputChange = (field: keyof BookingForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="min-h-screen flex items-center justify-center"
      >
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-12 text-center max-w-md mx-auto">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-10 h-10 text-white" />
          </motion.div>
          <h2 className="text-2xl font-bold text-white mb-4">تم الحجز بنجاح!</h2>
          <p className="text-white/80 mb-6">
            شكراً لك {formData.name}، تم تأكيد حجزك في {formData.date} الساعة {formData.time}
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsSubmitted(false)}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold"
          >
            حجز جديد
          </motion.button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">حجز موعد</h1>
          <p className="text-white/80">اختر الخدمة والموعد المناسب لك</p>
        </div>

        <motion.form
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-8"
        >
          {/* Personal Information */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
              <User className="w-5 h-5 ml-2" />
              المعلومات الشخصية
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/80 mb-2">الاسم</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-400"
                  placeholder="أدخل اسمك"
                  required
                />
              </div>
              <div>
                <label className="block text-white/80 mb-2">رقم الهاتف</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-400"
                  placeholder="01xxxxxxxxx"
                  required
                />
              </div>
            </div>
            <div className="mt-6">
              <label className="block text-white/80 mb-2">العنوان</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-400"
                placeholder="أدخل عنوانك"
                required
              />
            </div>
          </div>

          {/* Service Selection */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
              <Scissors className="w-5 h-5 ml-2" />
              اختر الخدمة
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {content.services.map((service) => (
                <motion.div
                  key={service.id}
                  whileHover={{ scale: 1.02 }}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    formData.service === service.id
                      ? 'border-blue-400 bg-blue-500/20'
                      : 'border-white/30 bg-white/10 hover:bg-white/20'
                  }`}
                  onClick={() => handleInputChange('service', service.id)}
                >
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-white">{service.name}</h4>
                    <span className="text-blue-300 font-bold">{service.price}</span>
                  </div>
                  <p className="text-white/70 text-sm">{service.duration}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Date and Time Selection */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
              <Calendar className="w-5 h-5 ml-2" />
              اختر التاريخ والوقت
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/80 mb-2">التاريخ</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:border-blue-400"
                  required
                />
              </div>
              <div>
                <label className="block text-white/80 mb-2">الوقت</label>
                <select
                  value={formData.time}
                  onChange={(e) => handleInputChange('time', e.target.value)}
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:border-blue-400"
                  required
                >
                  <option value="">اختر الوقت</option>
                  {availableTimes.map((time) => (
                    <option key={time} value={time} className="bg-gray-800">
                      {time}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
              <CreditCard className="w-5 h-5 ml-2" />
              طريقة الدفع
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {content.cashAccepted && (
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    formData.paymentMethod === 'cash'
                      ? 'border-blue-400 bg-blue-500/20'
                      : 'border-white/30 bg-white/10 hover:bg-white/20'
                  }`}
                  onClick={() => handleInputChange('paymentMethod', 'cash')}
                >
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center ml-3">
                      <span className="text-white font-bold">$</span>
                    </div>
                    <span className="text-white font-semibold">كاش</span>
                  </div>
                </motion.div>
              )}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  formData.paymentMethod === 'vodafone'
                    ? 'border-blue-400 bg-blue-500/20'
                    : 'border-white/30 bg-white/10 hover:bg-white/20'
                }`}
                onClick={() => handleInputChange('paymentMethod', 'vodafone')}
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center ml-3">
                    <span className="text-white font-bold">V</span>
                  </div>
                  <span className="text-white font-semibold">فودافون كاش</span>
                </div>
                {formData.paymentMethod === 'vodafone' && (
                  <p className="text-white/70 text-sm mt-2">رقم المحفظة: {content.vodafoneNumber}</p>
                )}
              </motion.div>
            </div>
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-lg text-lg font-semibold hover:shadow-lg transition-all duration-300"
          >
            تأكيد الحجز
          </motion.button>
        </motion.form>
      </motion.div>
    </div>
  );
};

export default BookingPage; 