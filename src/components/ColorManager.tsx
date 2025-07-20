import React, { useEffect } from 'react';
import { useContent } from '../context/ContentContext';

const ColorManager: React.FC = () => {
  const { content } = useContent();

  useEffect(() => {
    const root = document.documentElement;
    
    // تطبيق الألوان المخصصة كمتغيرات CSS
    root.style.setProperty('--primary-color', content.primaryColor);
    root.style.setProperty('--secondary-color', content.secondaryColor);
    root.style.setProperty('--accent-color', content.accentColor);
    root.style.setProperty('--background-color-1', content.backgroundColor1);
    root.style.setProperty('--background-color-2', content.backgroundColor2);
    
    // تطبيق خلفية الموقع
    const body = document.body;
    if (!body.hasAttribute('data-background-image')) {
      body.style.background = `linear-gradient(135deg, ${content.backgroundColor1} 0%, ${content.backgroundColor2} 100%)`;
    }
    
    console.log('Applied colors:', {
      primary: content.primaryColor,
      secondary: content.secondaryColor,
      accent: content.accentColor,
      background1: content.backgroundColor1,
      background2: content.backgroundColor2
    });
  }, [content.primaryColor, content.secondaryColor, content.accentColor, content.backgroundColor1, content.backgroundColor2]);

  return null; // This component doesn't render anything
};

export default ColorManager; 