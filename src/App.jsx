import { useState, useMemo } from 'react';
import { MapView } from './components/MapView';
import { AddressSearchBar } from './components/AddressSearchBar';
import { RestaurantCard } from './components/RestaurantCard';
import { BottomSheet } from './components/BottomSheet';
import { useGeolocation } from './hooks/useGeolocation';
import { useReverseGeocode } from './hooks/useReverseGeocode';
import { getRestaurants, getDealsForRestaurant } from './data/mockData';

function App() {
  const { location, loading: geoLoading, updateLocation } = useGeolocation();
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  
  const { address, loading: addressLoading } = useReverseGeocode(
    location?.lat,
    location?.lng
  );

  const restaurantsWithDeals = useMemo(() => {
    const restaurants = getRestaurants();
    return restaurants.map(r => ({
      ...r,
      deals: getDealsForRestaurant(r.id),
    }));
  }, []);

  const handleLocationChange = (newLocation) => {
    if (newLocation.lat && newLocation.lng) {
      updateLocation({ lat: newLocation.lat, lng: newLocation.lng });
    }
  };

  const handleRestaurantSelect = (restaurant) => {
    const full = restaurantsWithDeals.find(r => r.id === restaurant.id);
    setSelectedRestaurant(full || restaurant);
  };

  const handleCloseCard = () => {
    setSelectedRestaurant(null);
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      <MapView
        center={location}
        onRestaurantSelect={handleRestaurantSelect}
        selectedRestaurant={selectedRestaurant}
      />

      <AddressSearchBar
        address={address}
        loading={addressLoading || geoLoading}
        onLocationChange={handleLocationChange}
        defaultAddress="Enter your location..."
      />

      {selectedRestaurant && (
        <RestaurantCard
          restaurant={selectedRestaurant}
          onClose={handleCloseCard}
          userLocation={location}
        />
      )}

      <BottomSheet
        userLocation={location}
        onRestaurantSelect={handleRestaurantSelect}
        selectedRestaurantId={selectedRestaurant?.id}
      />
    </div>
  );
}

export default App;