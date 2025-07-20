import React, { createContext, useContext, useState, useEffect } from 'react';

interface WebsiteContent {
  // Header & Branding
  siteName: string;
  siteDescription: string;
  logoImage: string;
  
  // Contact Info
  address: string;
  phone: string;
  email: string;
  
  // Services
  services: Service[];
  
  // Working Hours
  workingDays: WorkingDay[];
  
  // Background
  backgroundImage: string;
  
  // Colors
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor1: string;
  backgroundColor2: string;
  
  // Payment Info
  vodafoneNumber: string;
  cashAccepted: boolean;
}

interface Service {
  id: string;
  name: string;
  price: string;
  duration: string;
}

interface WorkingDay {
  id: string;
  day: string;
  isOpen: boolean;
  startTime: string;
  endTime: string;
}

interface ContentContextType {
  content: WebsiteContent;
  updateContent: (updates: Partial<WebsiteContent>) => void;
  isAdmin: boolean;
  login: (password: string) => boolean;
  logout: () => void;
}

const defaultContent: WebsiteContent = {
  siteName: 'Eltorky',
  siteDescription: 'احصل على أفضل حلاقة في المدينة مع خدمة حجز سهلة وسريعة',
  logoImage: '',
  address: 'شارع النيل، وسط البلد، القاهرة',
  phone: '+20 123 456 7890',
  email: 'info@eltorky.com',
  services: [
    { id: 'hair', name: 'حلاقة شعر', price: '50 ج.م', duration: '30 دقيقة' },
    { id: 'beard', name: 'حلاقة لحية', price: '30 ج.م', duration: '20 دقيقة' },
    { id: 'both', name: 'حلاقة شعر ولحية', price: '70 ج.م', duration: '45 دقيقة' },
    { id: 'kids', name: 'قص شعر أطفال', price: '40 ج.م', duration: '25 دقيقة' }
  ],
  workingDays: [
    { id: '1', day: 'الأحد', isOpen: true, startTime: '09:00', endTime: '20:00' },
    { id: '2', day: 'الاثنين', isOpen: true, startTime: '09:00', endTime: '20:00' },
    { id: '3', day: 'الثلاثاء', isOpen: true, startTime: '09:00', endTime: '20:00' },
    { id: '4', day: 'الأربعاء', isOpen: true, startTime: '09:00', endTime: '20:00' },
    { id: '5', day: 'الخميس', isOpen: true, startTime: '09:00', endTime: '20:00' },
    { id: '6', day: 'الجمعة', isOpen: false, startTime: '09:00', endTime: '20:00' },
    { id: '7', day: 'السبت', isOpen: true, startTime: '09:00', endTime: '20:00' }
  ],
  backgroundImage: '',
  primaryColor: '#007bff',
  secondaryColor: '#6c757d',
  accentColor: '#28a745',
  backgroundColor1: '#f8f9fa',
  backgroundColor2: '#e9ecef',
  vodafoneNumber: '01234567890',
  cashAccepted: true
};

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<WebsiteContent>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('websiteContent');
      if (saved) {
        const parsed = JSON.parse(saved);
        // تأكد من وجود كل القيم الافتراضية إذا كانت ناقصة
        return { ...defaultContent, ...parsed };
      }
    }
    return defaultContent;
  });
  
  const [isAdmin, setIsAdmin] = useState(false);

  // Save content to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('websiteContent', JSON.stringify(content));
  }, [content]);

  const updateContent = (updates: Partial<WebsiteContent>) => {
    setContent(prev => ({ ...prev, ...updates }));
  };

  const login = (password: string): boolean => {
    // كلمة المرور: admin123
    if (password === 'admin123') {
      setIsAdmin(true);
      localStorage.setItem('isAdmin', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    localStorage.removeItem('isAdmin');
  };

  // Check if user is already logged in
  useEffect(() => {
    const adminStatus = localStorage.getItem('isAdmin');
    if (adminStatus === 'true') {
      setIsAdmin(true);
    }
  }, []);

  return (
    <ContentContext.Provider value={{
      content,
      updateContent,
      isAdmin,
      login,
      logout
    }}>
      {children}
    </ContentContext.Provider>
  );
}; 