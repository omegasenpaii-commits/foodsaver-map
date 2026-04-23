import { useState, useEffect } from 'react';

export const useReverseGeocode = (lat, lng) => {
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!lat || !lng) return;

    const fetchAddress = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&addressdetails=1`,
          {
            headers: {
              'Accept-Language': 'en',
            },
          }
        );

        if (!response.ok) {
          throw new Error('Failed to fetch address');
        }

        const data = await response.json();
        const parts = [];
        
        if (data.address) {
          if (data.address.road) parts.push(data.address.road);
          if (data.address.suburb) parts.push(data.address.suburb);
          else if (data.address.neighbourhood) parts.push(data.address.neighbourhood);
          if (data.address.city) parts.push(data.address.city);
          else if (data.address.town) parts.push(data.address.town);
        }

        if (parts.length > 0) {
          setAddress(parts.slice(0, 2).join(', '));
        } else if (data.display_name) {
          const shortName = data.display_name.split(',').slice(0, 2).join(',');
          setAddress(shortName);
        }
      } catch (err) {
        setError(err.message);
        setAddress('Location detected');
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(fetchAddress, 300);
    return () => clearTimeout(debounce);
  }, [lat, lng]);

  return { address, loading, error };
};