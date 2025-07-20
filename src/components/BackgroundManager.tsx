import React, { useEffect } from 'react';
import { useContent } from '../context/ContentContext';

const BackgroundManager: React.FC = () => {
  const { content } = useContent();

  useEffect(() => {
    const body = document.body;
    
    if (content.backgroundImage && content.backgroundImage.trim() !== '') {
      console.log('Setting background image:', content.backgroundImage);
      body.setAttribute('data-background-image', 'true');
      body.style.setProperty('--background-image', `url(${content.backgroundImage})`);
    } else {
      console.log('Removing background image');
      body.removeAttribute('data-background-image');
      body.style.removeProperty('--background-image');
    }
  }, [content.backgroundImage]);

  return null; // This component doesn't render anything
};

export default BackgroundManager; 