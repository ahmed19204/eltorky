import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Users, Settings, Plus, Trash2, LogOut, FileText, Upload, Eye } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { getDatabase, ref, onValue, update } from "firebase/database";

interface Booking {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  service: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
}

const AdminPanel: React.FC = () => {
  const { content, updateContent, isAdmin, logout } = useContent();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'bookings' | 'schedule' | 'content' | 'settings'>('bookings');
  const [bookings, setBookings] = useState<Booking[]>([]);

  const [editingService, setEditingService] = useState<string | null>(null);
  const [newService, setNewService] = useState({ name: '', price: '', duration: '' });
  const [showImagePreview, setShowImagePreview] = useState(false);
  const [showLogoPreview, setShowLogoPreview] = useState(false);
  
  const backgroundFileInputRef = useRef<HTMLInputElement>(null);
  const logoFileInputRef = useRef<HTMLInputElement>(null);

  // 1. أضف state محلي لبيانات المحتوى والألوان:
  const [localContent, setLocalContent] = useState(content);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-500';
      case 'pending': return 'bg-yellow-500';
      case 'completed': return 'bg-blue-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed': return 'مؤكد';
      case 'pending': return 'في الانتظار';
      case 'completed': return 'مكتمل';
      case 'cancelled': return 'ملغي';
      default: return 'غير معروف';
    }
  };

  const updateBookingStatus = (id: string, status: Booking['status']) => {
    const db = getDatabase();
    update(ref(db, `bookings/${id}`), { status });
  };

  const toggleWorkingDay = (id: string) => {
    const updatedDays = content.workingDays.map(day => 
      day.id === id ? { ...day, isOpen: !day.isOpen } : day
    );
    updateContent({ ...content, workingDays: updatedDays });
  };

  const updateWorkingDay = (id: string, field: string, value: string) => {
    const updatedDays = content.workingDays.map(day => 
      day.id === id ? { ...day, [field]: value } : day
    );
    updateContent({ ...content, workingDays: updatedDays });
  };

  const addService = () => {
    if (newService.name && newService.price && newService.duration) {
      const service = {
        id: Date.now().toString(),
        name: newService.name,
        price: newService.price,
        duration: newService.duration
      };
      updateContent({ ...content, services: [...content.services, service] });
      setNewService({ name: '', price: '', duration: '' });
    }
  };

  const removeService = (id: string) => {
    updateContent({ ...content, services: content.services.filter(s => s.id !== id) });
  };

  const updateService = (id: string, field: string, value: string) => {
    const updatedServices = content.services.map(service => 
      service.id === id ? { ...service, [field]: value } : service
    );
    updateContent({ ...content, services: updatedServices });
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>, type: 'background' | 'logo') => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        if (type === 'background') {
          updateContent({ ...content, backgroundImage: imageUrl });
        } else {
          updateContent({ ...content, logoImage: imageUrl });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileUpload = (type: 'background' | 'logo') => {
    if (type === 'background') {
      backgroundFileInputRef.current?.click();
    } else {
      logoFileInputRef.current?.click();
    }
  };

  // 4. عند تغيير التبويب أو تحديث content من Firebase، حدث localContent:
  useEffect(() => { setLocalContent(content); }, [content, activeTab]);

  useEffect(() => {
    const db = getDatabase();
    const bookingsRef = ref(db, 'bookings');
    const unsubscribe = onValue(bookingsRef, (snapshot) => {
      const data = snapshot.val() || {};
      const bookingsList = Object.entries(data).map(([id, value]: any) => ({ id, ...value }));
      setBookings(bookingsList);
    });
    return () => unsubscribe();
  }, []);

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center bg-white/10 backdrop-blur-md rounded-2xl p-12 max-w-md mx-auto">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <span className="text-white text-2xl">🔒</span>
          </motion.div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">غير مصرح لك بالوصول</h2>
          <p className="text-gray-900/80 mb-6">يرجى تسجيل الدخول أولاً</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/login')}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
          >
            تسجيل الدخول
          </motion.button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">لوحة التحكم</h1>
            <p className="text-gray-900/80">إدارة الحجوزات والمواعيد والمحتوى</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={logout}
            className="flex items-center space-x-2 space-x-reverse bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>تسجيل خروج</span>
          </motion.button>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-1">
            {[
              { id: 'bookings', label: 'الحجوزات', icon: Users },
              { id: 'schedule', label: 'المواعيد', icon: Calendar },
              { id: 'content', label: 'المحتوى', icon: FileText },
              { id: 'settings', label: 'الإعدادات', icon: Settings }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <motion.button
                  key={tab.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 space-x-reverse px-6 py-3 rounded-md transition-all ${
                    activeTab === tab.id
                      ? 'bg-white/20 text-white shadow-lg'
                      : 'text-gray-900/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-8"
        >
          {activeTab === 'bookings' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">الحجوزات</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-gray-900">
                  <thead>
                    <tr className="border-b border-gray-900/20">
                      <th className="text-right py-3">الاسم</th>
                      <th className="text-right py-3">الهاتف</th>
                      <th className="text-right py-3">التاريخ</th>
                      <th className="text-right py-3">الوقت</th>
                      <th className="text-right py-3">الخدمة</th>
                      <th className="text-right py-3">الحالة</th>
                      <th className="text-right py-3">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => (
                      <motion.tr
                        key={booking.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="border-b border-gray-900/10 hover:bg-gray-900/5"
                      >
                        <td className="py-3">{booking.name}</td>
                        <td className="py-3">{booking.phone}</td>
                        <td className="py-3">{booking.date}</td>
                        <td className="py-3">{booking.time}</td>
                        <td className="py-3">{booking.service}</td>
                        <td className="py-3">
                          <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(booking.status)}`}>
                            {getStatusText(booking.status)}
                          </span>
                        </td>
                        <td className="py-3">
                          <select
                            value={booking.status}
                            onChange={(e) => updateBookingStatus(booking.id, e.target.value as Booking['status'])}
                            className="bg-white/20 border border-gray-900/30 rounded px-2 py-1 text-sm"
                          >
                            <option value="pending">في الانتظار</option>
                            <option value="confirmed">مؤكد</option>
                            <option value="completed">مكتمل</option>
                            <option value="cancelled">ملغي</option>
                          </select>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'schedule' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">إدارة أيام العمل</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {content.workingDays.map((day) => (
                  <motion.div
                    key={day.id}
                    whileHover={{ scale: 1.02 }}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      day.isOpen
                        ? 'border-green-400 bg-green-500/20'
                        : 'border-red-400 bg-red-500/20'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-gray-900 font-semibold">{day.day}</h3>
                      <label className="flex items-center space-x-2 space-x-reverse">
                        <input
                          type="checkbox"
                          checked={day.isOpen}
                          onChange={() => toggleWorkingDay(day.id)}
                          className="w-4 h-4"
                        />
                        <span className="text-gray-900 text-sm">مفتوح</span>
                      </label>
                      <button
                        className="ml-2 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                        onClick={() => {
                          const updatedDays = content.workingDays.filter(d => d.id !== day.id);
                          updateContent({ ...content, workingDays: updatedDays });
                        }}
                      >
                        حذف اليوم
                      </button>
                    </div>
                    {day.isOpen && (
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-gray-900/80 text-sm mb-1">وقت البداية</label>
                          <input
                            type="time"
                            value={day.startTime}
                            onChange={(e) => updateWorkingDay(day.id, 'startTime', e.target.value)}
                            className="w-full px-3 py-2 bg-white/20 border border-gray-900/30 rounded text-gray-900"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-900/80 text-sm mb-1">وقت النهاية</label>
                          <input
                            type="time"
                            value={day.endTime}
                            onChange={(e) => updateWorkingDay(day.id, 'endTime', e.target.value)}
                            className="w-full px-3 py-2 bg-white/20 border border-gray-900/30 rounded text-gray-900"
                          />
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'content' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">إدارة المحتوى</h2>
              
              {/* Site Info */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">معلومات الموقع</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-900/80 mb-2">اسم الموقع</label>
                    <input
                      type="text"
                      value={localContent.siteName}
                      onChange={e => setLocalContent({ ...localContent, siteName: e.target.value })}
                      className="w-full px-4 py-3 bg-white/20 border border-gray-900/30 rounded-lg text-gray-900"
                    />
                    <button
                      className="ml-2 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      onClick={() => setLocalContent({ ...localContent, siteName: "" })}
                    >
                      حذف
                    </button>
                  </div>
                  <div>
                    <label className="block text-gray-900/80 mb-2">وصف الموقع</label>
                    <input
                      type="text"
                      value={localContent.siteDescription}
                      onChange={e => setLocalContent({ ...localContent, siteDescription: e.target.value })}
                      className="w-full px-4 py-3 bg-white/20 border border-gray-900/30 rounded-lg text-gray-900"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">معلومات التواصل</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-gray-900/80 mb-2">العنوان</label>
                    <input
                      type="text"
                      value={localContent.address}
                      onChange={e => setLocalContent({ ...localContent, address: e.target.value })}
                      className="w-full px-4 py-3 bg-white/20 border border-gray-900/30 rounded-lg text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-900/80 mb-2">الهاتف</label>
                    <input
                      type="tel"
                      value={localContent.phone}
                      onChange={e => setLocalContent({ ...localContent, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-white/20 border border-gray-900/30 rounded-lg text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-900/80 mb-2">البريد الإلكتروني</label>
                    <input
                      type="email"
                      value={localContent.email}
                      onChange={e => setLocalContent({ ...localContent, email: e.target.value })}
                      className="w-full px-4 py-3 bg-white/20 border border-gray-900/30 rounded-lg text-gray-900"
                    />
                  </div>
                </div>
              </div>

              {/* Services */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">الخدمات</h3>
                
                {/* Add New Service */}
                <div className="bg-white/5 rounded-lg p-4 mb-6">
                  <h4 className="text-gray-900 font-semibold mb-4">إضافة خدمة جديدة</h4>
                  <div className="grid md:grid-cols-4 gap-4">
                    <input
                      type="text"
                      placeholder="اسم الخدمة"
                      value={newService.name}
                      onChange={(e) => setNewService(prev => ({ ...prev, name: e.target.value }))}
                      className="px-4 py-2 bg-white/20 border border-gray-900/30 rounded text-gray-900"
                    />
                    <input
                      type="text"
                      placeholder="السعر"
                      value={newService.price}
                      onChange={(e) => setNewService(prev => ({ ...prev, price: e.target.value }))}
                      className="px-4 py-2 bg-white/20 border border-gray-900/30 rounded text-gray-900"
                    />
                    <input
                      type="text"
                      placeholder="المدة"
                      value={newService.duration}
                      onChange={(e) => setNewService(prev => ({ ...prev, duration: e.target.value }))}
                      className="px-4 py-2 bg-white/20 border border-gray-900/30 rounded text-gray-900"
                    />
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={addService}
                      className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors"
                    >
                      إضافة
                    </motion.button>
                  </div>
                </div>

                {/* Existing Services */}
                <div className="space-y-4">
                  {content.services.map((service) => (
                    <div key={service.id} className="bg-white/5 rounded-lg p-4">
                      <div className="grid md:grid-cols-4 gap-4 items-center">
                        <input
                          type="text"
                          value={service.name}
                          onChange={(e) => updateService(service.id, 'name', e.target.value)}
                          className="px-4 py-2 bg-white/20 border border-gray-900/30 rounded text-gray-900"
                        />
                        <input
                          type="text"
                          value={service.price}
                          onChange={(e) => updateService(service.id, 'price', e.target.value)}
                          className="px-4 py-2 bg-white/20 border border-gray-900/30 rounded text-gray-900"
                        />
                        <input
                          type="text"
                          value={service.duration}
                          onChange={(e) => updateService(service.id, 'duration', e.target.value)}
                          className="px-4 py-2 bg-white/20 border border-gray-900/30 rounded text-gray-900"
                        />
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => removeService(service.id)}
                          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
                        >
                          حذف
                        </motion.button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Colors Management */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">ألوان الموقع</h3>
                <div className="bg-white/5 rounded-lg p-6">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-gray-900/80 mb-2">اللون الأساسي</label>
                      <div className="flex items-center space-x-3 space-x-reverse">
                        <input
                          type="color"
                          value={localContent.primaryColor}
                          onChange={e => setLocalContent({ ...localContent, primaryColor: e.target.value })}
                          className="w-12 h-12 rounded-lg border-2 border-gray-900/30 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={localContent.primaryColor}
                          onChange={e => setLocalContent({ ...localContent, primaryColor: e.target.value })}
                          className="flex-1 px-4 py-3 bg-white/20 border border-gray-900/30 rounded-lg text-gray-900 font-mono"
                          placeholder="#007bff"
                        />
                      </div>
                      <p className="text-gray-900/60 text-sm mt-1">يستخدم للأزرار والعناصر الأساسية</p>
                    </div>
                    
                    <div>
                      <label className="block text-gray-900/80 mb-2">اللون الثانوي</label>
                      <div className="flex items-center space-x-3 space-x-reverse">
                        <input
                          type="color"
                          value={localContent.secondaryColor}
                          onChange={e => setLocalContent({ ...localContent, secondaryColor: e.target.value })}
                          className="w-12 h-12 rounded-lg border-2 border-gray-900/30 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={localContent.secondaryColor}
                          onChange={e => setLocalContent({ ...localContent, secondaryColor: e.target.value })}
                          className="flex-1 px-4 py-3 bg-white/20 border border-gray-900/30 rounded-lg text-gray-900 font-mono"
                          placeholder="#6c757d"
                        />
                      </div>
                      <p className="text-gray-900/60 text-sm mt-1">يستخدم للنصوص الثانوية</p>
                    </div>
                    
                    <div>
                      <label className="block text-gray-900/80 mb-2">لون التمييز</label>
                      <div className="flex items-center space-x-3 space-x-reverse">
                        <input
                          type="color"
                          value={localContent.accentColor}
                          onChange={e => setLocalContent({ ...localContent, accentColor: e.target.value })}
                          className="w-12 h-12 rounded-lg border-2 border-gray-900/30 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={localContent.accentColor}
                          onChange={e => setLocalContent({ ...localContent, accentColor: e.target.value })}
                          className="flex-1 px-4 py-3 bg-white/20 border border-gray-900/30 rounded-lg text-gray-900 font-mono"
                          placeholder="#28a745"
                        />
                      </div>
                      <p className="text-gray-900/60 text-sm mt-1">يستخدم للعناصر المميزة</p>
                    </div>
                  </div>
                  
                  {/* Background Colors */}
                  <div className="mt-6">
                    <h4 className="text-gray-900 font-semibold mb-4">ألوان خلفية الموقع</h4>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-gray-900/80 mb-2">اللون الأول للخلفية</label>
                        <div className="flex items-center space-x-3 space-x-reverse">
                          <input
                            type="color"
                            value={localContent.backgroundColor1}
                            onChange={e => setLocalContent({ ...localContent, backgroundColor1: e.target.value })}
                            className="w-12 h-12 rounded-lg border-2 border-gray-900/30 cursor-pointer"
                          />
                          <input
                            type="text"
                            value={localContent.backgroundColor1}
                            onChange={e => setLocalContent({ ...localContent, backgroundColor1: e.target.value })}
                            className="flex-1 px-4 py-3 bg-white/20 border border-gray-900/30 rounded-lg text-gray-900 font-mono"
                            placeholder="#667eea"
                          />
                        </div>
                        <p className="text-gray-900/60 text-sm mt-1">اللون الأول في التدرج</p>
                      </div>
                      
                      <div>
                        <label className="block text-gray-900/80 mb-2">اللون الثاني للخلفية</label>
                        <div className="flex items-center space-x-3 space-x-reverse">
                          <input
                            type="color"
                            value={localContent.backgroundColor2}
                            onChange={e => setLocalContent({ ...localContent, backgroundColor2: e.target.value })}
                            className="w-12 h-12 rounded-lg border-2 border-gray-900/30 cursor-pointer"
                          />
                          <input
                            type="text"
                            value={localContent.backgroundColor2}
                            onChange={e => setLocalContent({ ...localContent, backgroundColor2: e.target.value })}
                            className="flex-1 px-4 py-3 bg-white/20 border border-gray-900/30 rounded-lg text-gray-900 font-mono"
                            placeholder="#764ba2"
                          />
                        </div>
                        <p className="text-gray-900/60 text-sm mt-1">اللون الثاني في التدرج</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Color Preview */}
                  <div className="mt-6 p-4 bg-white/10 rounded-lg">
                    <h4 className="text-gray-900 font-semibold mb-3">معاينة الألوان</h4>
                    <div className="flex items-center space-x-4 space-x-reverse flex-wrap">
                      <div 
                        className="w-8 h-8 rounded-full border-2 border-gray-900/30"
                        style={{ backgroundColor: localContent.primaryColor }}
                      ></div>
                      <span className="text-gray-900/80">أساسي</span>
                      
                      <div 
                        className="w-8 h-8 rounded-full border-2 border-gray-900/30"
                        style={{ backgroundColor: localContent.secondaryColor }}
                      ></div>
                      <span className="text-gray-900/80">ثانوي</span>
                      
                      <div 
                        className="w-8 h-8 rounded-full border-2 border-gray-900/30"
                        style={{ backgroundColor: localContent.accentColor }}
                      ></div>
                      <span className="text-gray-900/80">تمييز</span>
                      
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <div 
                          className="w-8 h-4 rounded border-2 border-gray-900/30"
                          style={{ 
                            background: `linear-gradient(135deg, ${localContent.backgroundColor1} 0%, ${localContent.backgroundColor2} 100%)`
                          }}
                        ></div>
                        <span className="text-gray-900/80">خلفية</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Images Management */}
              <div className="space-y-8">
                {/* Logo Image */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">لوجو الموقع</h3>
                  <div className="bg-white/5 rounded-lg p-6">
                    <div className="flex items-center space-x-4 space-x-reverse mb-4">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => triggerFileUpload('logo')}
                        className="flex items-center space-x-2 space-x-reverse bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                      >
                        <Upload className="w-5 h-5" />
                        <span>رفع لوجو جديد</span>
                      </motion.button>
                      {content.logoImage && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setShowLogoPreview(!showLogoPreview)}
                          className="flex items-center space-x-2 space-x-reverse bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                        >
                          <Eye className="w-5 h-5" />
                          <span>{showLogoPreview ? 'إخفاء' : 'معاينة'}</span>
                        </motion.button>
                      )}
                    </div>
                    
                    <input
                      ref={logoFileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, 'logo')}
                      className="hidden"
                    />
                    
                    {content.logoImage && showLogoPreview && (
                      <div className="mt-4 p-4 bg-white/10 rounded-lg">
                        <img 
                          src={content.logoImage} 
                          alt="Logo Preview" 
                          className="max-w-xs max-h-32 object-contain mx-auto"
                        />
                        <button
                          className="mt-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                          onClick={() => updateContent({ ...content, logoImage: "" })}
                        >
                          حذف اللوجو
                        </button>
                      </div>
                    )}
                    
                    <div className="mt-4">
                      <label className="block text-gray-900/80 mb-2">أو أدخل رابط اللوجو</label>
                      <input
                        type="url"
                        value={content.logoImage}
                        onChange={(e) => updateContent({ ...content, logoImage: e.target.value })}
                        placeholder="https://example.com/logo.png"
                        className="w-full px-4 py-3 bg-white/20 border border-gray-900/30 rounded-lg text-gray-900"
                      />
                    </div>
                  </div>
                </div>

                {/* Background Image */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">صورة الخلفية</h3>
                  <div className="bg-white/5 rounded-lg p-6">
                    <div className="flex items-center space-x-4 space-x-reverse mb-4">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => triggerFileUpload('background')}
                        className="flex items-center space-x-2 space-x-reverse bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                      >
                        <Upload className="w-5 h-5" />
                        <span>رفع صورة خلفية جديدة</span>
                      </motion.button>
                      {content.backgroundImage && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setShowImagePreview(!showImagePreview)}
                          className="flex items-center space-x-2 space-x-reverse bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                        >
                          <Eye className="w-5 h-5" />
                          <span>{showImagePreview ? 'إخفاء' : 'معاينة'}</span>
                        </motion.button>
                      )}
                    </div>
                    
                    <input
                      ref={backgroundFileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, 'background')}
                      className="hidden"
                    />
                    
                    {content.backgroundImage && showImagePreview && (
                      <div className="mt-4 p-4 bg-white/10 rounded-lg">
                        <img 
                          src={content.backgroundImage} 
                          alt="Background Preview" 
                          className="w-full max-h-64 object-cover rounded-lg"
                        />
                        <button
                          className="mt-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                          onClick={() => updateContent({ ...content, backgroundImage: "" })}
                        >
                          حذف الخلفية
                        </button>
                      </div>
                    )}
                    
                    <div className="mt-4">
                      <label className="block text-gray-900/80 mb-2">أو أدخل رابط صورة الخلفية</label>
                      <input
                        type="url"
                        value={content.backgroundImage}
                        onChange={(e) => updateContent({ ...content, backgroundImage: e.target.value })}
                        placeholder="https://example.com/background.jpg"
                        className="w-full px-4 py-3 bg-white/20 border border-gray-900/30 rounded-lg text-gray-900"
                      />
                      <p className="text-gray-900/60 text-sm mt-2">اترك الحقل فارغاً لاستخدام الخلفية الافتراضية</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">الإعدادات</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-900/80 mb-2">رقم فودافون كاش</label>
                  <input
                    type="tel"
                    value={localContent.vodafoneNumber}
                    onChange={e => setLocalContent({ ...localContent, vodafoneNumber: e.target.value })}
                    className="w-full px-4 py-3 bg-white/20 border border-gray-900/30 rounded-lg text-gray-900"
                    placeholder="01xxxxxxxxx"
                  />
                </div>
                <div className="flex items-center space-x-3 space-x-reverse">
                  <input
                    type="checkbox"
                    id="cashAccepted"
                    checked={localContent.cashAccepted}
                    onChange={e => setLocalContent({ ...localContent, cashAccepted: e.target.checked })}
                    className="w-5 h-5"
                  />
                  <label htmlFor="cashAccepted" className="text-gray-900">قبول الدفع كاش</label>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => updateContent(localContent)}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold"
                >
                  حفظ الإعدادات
                </motion.button>
              </div>
            </div>
          )}
          {activeTab === 'content' && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => updateContent(localContent)}
              className="mt-8 w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-lg text-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              حفظ التعديلات
            </motion.button>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AdminPanel; 