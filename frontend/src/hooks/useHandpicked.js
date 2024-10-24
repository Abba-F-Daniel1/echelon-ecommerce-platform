import { useState, useEffect } from 'react';
import { mockHandpickedItems } from '../data/handpicked';

export const useHandpicked = () => {
  const [handpickedItems, setHandpickedItems] = useState([]);

  useEffect(() => {
    // Simulating an API call
    setTimeout(() => {
      setHandpickedItems(mockHandpickedItems);
    }, 500);
  }, []);

  return handpickedItems;
};