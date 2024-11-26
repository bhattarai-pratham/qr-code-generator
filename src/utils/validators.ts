// src/utils/validators.ts

export const isValidURL = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch (_) {
      return false;
    }
  };
  
  export const isValidEmail = (email: string): boolean => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };
  
  export const isValidPhoneNumber = (phone: string): boolean => {
    // Simple regex for international phone numbers
    const regex = /^\+?[1-9]\d{1,14}$/;
    return regex.test(phone);
  };
  