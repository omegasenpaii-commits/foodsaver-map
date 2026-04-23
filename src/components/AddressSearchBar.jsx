import { useState, useRef, useEffect } from 'react';
import { MapPin, Loader2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AddressSearchBar = ({ 
  address, 
  loading: addressLoading, 
  onLocationChange,
  defaultAddress = 'Detect my location'
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [suggestionLoading, setSuggestionLoading] = useState(false);
  const inputRef = useRef(null);
  const debounceRef = useRef(null);

  useEffect(() => {
    if (address) {
      setInputValue(address);
    }
  }, [address]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (value.length < 3) {
      setSuggestions([]);
      return;
    }

    setSuggestionLoading(true);
    debounceRef.current = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(value)}&limit=5&addressdetails=1`,
          {
            headers: {
              'Accept-Language': 'en',
            },
          }
        );

        if (!response.ok) throw new Error('Search failed');
        
        const data = await response.json();
        const results = data.map(item => ({
          display: item.display_name.split(',').slice(0, 3).join(', '),
          lat: parseFloat(item.lat),
          lng: parseFloat(item.lon),
        }));
        setSuggestions(results);
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setSuggestionLoading(false);
      }
    }, 300);
  };

  const handleSelectSuggestion = (suggestion) => {
    setInputValue(suggestion.display);
    setSuggestions([]);
    setIsEditing(false);
    onLocationChange({ lat: suggestion.lat, lng: suggestion.lng, address: suggestion.display });
  };

  const handleDetectLocation = () => {
    setInputValue('Detecting location...');
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          onLocationChange({ lat: latitude, lng: longitude });
        },
        (err) => {
          console.error('Geolocation error:', err);
          setInputValue(address || defaultAddress);
        }
      );
    }
  };

  const handleClear = () => {
    setInputValue('');
    setSuggestions([]);
    inputRef.current?.focus();
  };

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[600px] z-[100]">
      <motion.div 
        className="glass rounded-2xl border border-border/50 overflow-hidden"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 300, ease: 'easeOut' }}
      >
        <div className="flex items-center px-4 h-[52px]">
          <div className="flex-shrink-0 text-primary">
            {addressLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <MapPin className="w-5 h-5" />
            )}
          </div>
          
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onFocus={() => setIsEditing(true)}
            onBlur={() => setTimeout(() => setIsEditing(false), 200)}
            placeholder={defaultAddress}
            className="flex-1 mx-3 text-[15px] text-text bg-transparent placeholder:text-text-light"
          />
          
          {inputValue && !addressLoading && (
            <button 
              onClick={handleClear}
              className="flex-shrink-0 p-1 rounded-full hover:bg-gray-light transition-colors"
            >
              <X className="w-4 h-4 text-text-muted" />
            </button>
          )}
        </div>

        <AnimatePresence>
          {isEditing && suggestions.length > 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 200, ease: 'easeOut' }}
              className="border-t border-border/50 overflow-hidden"
            >
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSelectSuggestion(suggestion)}
                  className="w-full px-4 py-3 text-left text-sm text-text-muted hover:bg-gray-light transition-colors flex items-center gap-3"
                >
                  <MapPin className="w-4 h-4 flex-shrink-0 text-primary" />
                  <span className="line-clamp-2">{suggestion.display}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};