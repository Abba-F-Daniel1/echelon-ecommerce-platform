import { useState, useEffect } from 'react';
import { mockOffers } from '../data/offers';

export const useOffers = () => {
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    // Simulating an API call
    setTimeout(() => {
      setOffers(mockOffers);
    }, 500);
  }, []);

  return offers;
};