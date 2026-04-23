import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown, MapPin, Clock } from 'lucide-react';
import { getRestaurantsWithDeals, getDealsForRestaurant } from '../data/mockData';

const BottomSheetItem = ({ restaurant, userLocation, onClick }) => {
  const deals = getDealsForRestaurant(restaurant.id);
  const primaryDeal = deals[0];
  
  const calculateDistance = () => {
    if (!userLocation?.lat || !restaurant?.lat) return null;
    
    const R = 6371;
    const dLat = (restaurant.lat - userLocation.lat) * Math.PI / 180;
    const dLon = (restaurant.lng - userLocation.lng) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(userLocation.lat * Math.PI / 180) * Math.cos(restaurant.lat * Math.PI / 180) *
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c;
    
    if (distance < 1) {
      return `${Math.round(distance * 1000)}m`;
    }
    return `${distance.toFixed(1)}km`;
  };

  return (
    <motion.button
      onClick={() => onClick(restaurant)}
      className="w-full text-left bg-surface rounded-xl p-4 mb-3 hover:-translate-y-0.5 transition-transform duration-200"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-text truncate">{restaurant.name}</h3>
          <p className="text-sm text-text-muted truncate">{restaurant.address}</p>
        </div>
        <span className="text-sm font-medium text-primary bg-primary-light px-2 py-0.5 rounded-full ml-2 flex-shrink-0">
          {calculateDistance()}
        </span>
      </div>
      
      {primaryDeal && (
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-semibold text-primary">
              ${primaryDeal.discountedPrice.toFixed(2)}
            </span>
            <span className="text-sm text-text-light line-through">
              ${primaryDeal.originalPrice.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-text-muted">
            <Clock className="w-3 h-3" />
            {primaryDeal.pickupTime}
          </div>
        </div>
      )}
    </motion.button>
  );
};

export const BottomSheet = ({ userLocation, onRestaurantSelect, selectedRestaurantId }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [sheetHeight, setSheetHeight] = useState(280);
  const startYRef = useRef(0);
  const startHeightRef = useRef(280);
  const restaurants = getRestaurantsWithDeals();

  const handleTouchStart = (e) => {
    startYRef.current = e.touches[0].clientY;
    startHeightRef.current = sheetHeight;
  };

  const handleTouchMove = (e) => {
    const deltaY = startYRef.current - e.touches[0].clientY;
    const newHeight = Math.max(180, Math.min(startHeightRef.current + deltaY, 500));
    setSheetHeight(newHeight);
    setIsExpanded(newHeight > 320);
  };

  const handleTouchEnd = () => {
    if (sheetHeight > 350) {
      setIsExpanded(true);
      setSheetHeight(500);
    } else {
      setIsExpanded(false);
      setSheetHeight(280);
    }
  };

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      transition={{ duration: 300, ease: 'easeOut' }}
      className="fixed bottom-0 left-0 right-0 z-[150] bg-surface md:bg-transparent"
      style={{
        height: `${sheetHeight}px`,
        borderRadius: isExpanded ? '0' : '24px 24px 0 0',
        boxShadow: '0 -4px 24px rgba(0,0,0,0.08)',
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div 
        className="flex items-center justify-center py-3 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="w-10 h-1 bg-border rounded-full" />
      </div>

      <div className="flex items-center justify-between px-6 pb-2">
        <h2 className="text-base font-semibold text-text">
          Nearby Deals
        </h2>
        <span className="text-sm text-text-muted">
          {restaurants.length} restaurants
        </span>
        {isExpanded ? (
          <ChevronDown className="w-5 h-5 text-text-muted" />
        ) : (
          <ChevronUp className="w-5 h-5 text-text-muted" />
        )}
      </div>

      <div 
        className="overflow-y-auto px-4 pb-4"
        style={{ height: `calc(100% - 80px)` }}
      >
        <AnimatePresence>
          {restaurants.map((restaurant, index) => (
            <motion.div
              key={restaurant.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <BottomSheetItem
                restaurant={restaurant}
                userLocation={userLocation}
                onClick={onRestaurantSelect}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};