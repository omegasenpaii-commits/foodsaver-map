import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, useMap, Marker, Popup, CircleMarker } from 'react-leaflet';
import L from 'leaflet';
import { getRestaurants, getDealsForRestaurant } from '../data/mockData';

const createDealIcon = (hasDeals) => {
  if (hasDeals) {
    return L.divIcon({
      className: 'custom-marker',
      html: `
        <div style="
          width: 16px;
          height: 16px;
          background: #22C55E;
          border-radius: 50%;
          border: 2px solid white;
          box-shadow: 0 2px 8px rgba(34, 197, 94, 0.4);
        "></div>
      `,
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });
  }
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        width: 12px;
        height: 12px;
        background: #9CA3AF;
        border-radius: 50%;
        opacity: 0.6;
      "></div>
    `,
    iconSize: [12, 12],
    iconAnchor: [6, 6],
  });
};

const MapController = ({ center, zoom }) => {
  const map = useMap();
  
  useEffect(() => {
    if (center?.lat && center?.lng) {
      map.flyTo([center.lat, center.lng], zoom || 15, {
        duration: 1,
        easeLinearity: 0.25,
      });
    }
  }, [center, zoom, map]);
  
  return null;
};

const RestaurantMarker = ({ restaurant, onClick, isSelected }) => {
  const deals = getDealsForRestaurant(restaurant.id);
  const hasDeals = deals.length > 0;
  
  return (
    <CircleMarker
      center={[restaurant.lat, restaurant.lng]}
      radius={isSelected ? 8 : hasDeals ? 7 : 5}
      pathOptions={{
        fillColor: hasDeals ? '#22C55E' : '#9CA3AF',
        fillOpacity: hasDeals ? 1 : 0.6,
        color: isSelected ? '#16A34A' : 'transparent',
        weight: isSelected ? 3 : 0,
      }}
      eventHandlers={{
        click: () => onClick(restaurant),
      }}
    >
      <Popup>
        <div className="p-2">
          <h3 className="font-medium text-text">{restaurant.name}</h3>
          <p className="text-sm text-text-muted">{restaurant.address}</p>
          {hasDeals && (
            <p className="text-sm text-primary mt-1 font-medium">
              {deals.length} deal{deals.length > 1 ? 's' : ''} available
            </p>
          )}
        </div>
      </Popup>
    </CircleMarker>
  );
};

export const MapView = ({ center, onRestaurantSelect, selectedRestaurant }) => {
  const restaurants = getRestaurants();
  const defaultCenter = center?.lat && center?.lng 
    ? [center.lat, center.lng] 
    : [40.7128, -74.006];

  return (
    <MapContainer
      center={defaultCenter}
      zoom={15}
      className="w-full h-full"
      zoomControl={false}
      attributionControl={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        maxZoom={19}
      />
      
      <MapController center={center} zoom={15} />
      
      {restaurants.map((restaurant) => (
        <RestaurantMarker
          key={restaurant.id}
          restaurant={restaurant}
          onClick={onRestaurantSelect}
          isSelected={selectedRestaurant?.id === restaurant.id}
        />
      ))}
    </MapContainer>
  );
};