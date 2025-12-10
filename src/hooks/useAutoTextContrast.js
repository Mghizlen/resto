/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from 'react';

export const useAutoTextContrast = (backgroundColor) => {
  const [textColor, setTextColor] = useState('#2b2b28');

  useEffect(() => {
    if (!backgroundColor) return;

    const hexToRgb = (hex) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result
        ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16),
          }
        : null;
    };

    const getLuminance = (r, g, b) => {
      const [rs, gs, bs] = [r, g, b].map((c) => {
        const val = c / 255;
        return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
    };

    const rgb = hexToRgb(backgroundColor);
    if (rgb) {
      const luminance = getLuminance(rgb.r, rgb.g, rgb.b);
      
      if (luminance > 0.5) {
        setTextColor('#2b2b28'); // Dark text for light backgrounds
      } else if (luminance < 0.2) {
        setTextColor('#ffffff'); // White text for dark backgrounds
      } else {
        setTextColor('#111111'); // Very dark for mid-brightness
      }
    }
  }, [backgroundColor]);

  return textColor;
};

export const getContrastColor = (hexColor) => {
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null;
  };

  const getLuminance = (r, g, b) => {
    const [rs, gs, bs] = [r, g, b].map((c) => {
      const val = c / 255;
      return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  };

  const rgb = hexToRgb(hexColor);
  if (rgb) {
    const luminance = getLuminance(rgb.r, rgb.g, rgb.b);
    
    if (luminance > 0.5) {
      return '#2b2b28';
    } else if (luminance < 0.2) {
      return '#ffffff';
    } else {
      return '#111111';
    }
  }
  return '#2b2b28';
};
