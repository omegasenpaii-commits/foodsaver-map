import { X, Clock, MapPin, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const DealItem = ({ deal }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-light rounded-xl p-4 mb-3"
    >
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-medium text-text">{deal.itemName}</h4>
        <div className="flex items-center gap-1 text-xs text-primary bg-primary-light px-2 py-0.5 rounded-full font-medium">
          <Tag className="w-3 h-3" />
          {deal.quantity} left
        </div>
      </div>
      
      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-xl font-semibold text-primary">
          ${deal.discountedPrice.toFixed(2)}
        </span>
        <span className="text-sm text-text-light line-through">
          ${deal.originalPrice.toFixed(2)}
        </span>
        <span className="text-sm text-primary font-medium">
          {Math.round((1 - deal.discountedPrice / deal.originalPrice) * 100)}% off
        </span>
      </div>
      
      <div className="flex items-center gap-2 text-sm text-text-muted mb-4">
        <Clock className="w-4 h-4" />
        <span>Pickup: {deal.pickupTime}</span>
      </div>
      
      <button className="w-full h-11 bg-primary text-white font-medium rounded-xl hover:bg-primary-dark transition-colors">
        Reserve
      </button>
    </motion.div>
  );
};

export const RestaurantCard = ({ restaurant, onClose, userLocation }) => {
  if (!restaurant) return null;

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

  const deals = restaurant.deals || [];
  const distance = calculateDistance();

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="fixed bottom-0 left-0 right-0 z-[200] md:z-[150] md:left-auto md:right-4 md:top-20 md:bottom-auto md:w-[380px] md:max-h-[calc(100vh-120px)] md:rounded-2xl md:shadow-2xl bg-surface card-container"
      >
        <div className="flex flex-col h-full overflow-hidden">
          <div className="flex items-center justify-center py-3 md:hidden">
            <div className="w-10 h-1 bg-border rounded-full" />
          </div>
          
          <div className="flex-shrink-0 px-6 pb-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-text">{restaurant.name}</h2>
                <p className="text-sm text-text-muted flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3" />
                  {restaurant.address}
                </p>
              </div>
              {distance && (
                <span className="text-sm font-medium text-primary bg-primary-light px-3 py-1 rounded-full">
                  {distance}
                </span>
              )}
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto px-6 pb-6">
            {deals.length > 0 ? (
              <div className="space-y-3">
                <h3 className="text-base font-medium text-text mb-1">Available Deals</h3>
                {deals.map((deal, index) => (
                  <DealItem key={deal.id || index} deal={deal} />
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-text-muted">
                No deals available at this moment
              </div>
            )}
          </div>
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-light transition-colors md:top-4"
          >
            <X className="w-5 h-5 text-text-muted" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};