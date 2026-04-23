const mockRestaurants = [
  {
    id: '1',
    name: 'Pasta Paradise',
    address: '123 Main Street',
    lat: 40.7128,
    lng: -74.006,
    hasDeals: true,
  },
  {
    id: '2',
    name: 'Burger Barn',
    address: '456 Oak Avenue',
    lat: 40.7138,
    lng: -74.008,
    hasDeals: true,
  },
  {
    id: '3',
    name: 'Sushi Select',
    address: '789 Pine Road',
    lat: 40.7118,
    lng: -74.004,
    hasDeals: false,
  },
  {
    id: '4',
    name: 'Taco Town',
    address: '321 Elm Street',
    lat: 40.7148,
    lng: -74.002,
    hasDeals: true,
  },
  {
    id: '5',
    name: 'Pizza Palace',
    address: '654 Maple Lane',
    lat: 40.7108,
    lng: -74.01,
    hasDeals: true,
  },
  {
    id: '6',
    name: 'Curry Corner',
    address: '987 Cedar Drive',
    lat: 40.7158,
    lng: -74.006,
    hasDeals: false,
  },
  {
    id: '7',
    name: 'Ramen Realm',
    address: '147 Birch Boulevard',
    lat: 40.7098,
    lng: -74.008,
    hasDeals: true,
  },
  {
    id: '8',
    name: 'Wok & Roll',
    address: '258 Willow Way',
    lat: 40.7168,
    lng: -74.004,
    hasDeals: true,
  },
];

const mockDeals = {
  '1': [
    {
      id: 'd1',
      itemName: 'Large Carbonara',
      originalPrice: 18.99,
      discountedPrice: 7.99,
      pickupTime: '18:00 - 19:30',
      quantity: 3,
    },
    {
      id: 'd2',
      itemName: 'Bolognese Special',
      originalPrice: 16.99,
      discountedPrice: 6.99,
      pickupTime: '18:30 - 20:00',
      quantity: 2,
    },
  ],
  '2': [
    {
      id: 'd3',
      itemName: 'Classic Cheeseburger',
      originalPrice: 14.99,
      discountedPrice: 5.99,
      pickupTime: '17:30 - 19:00',
      quantity: 5,
    },
    {
      id: 'd4',
      itemName: 'Loaded Fries',
      originalPrice: 8.99,
      discountedPrice: 3.99,
      pickupTime: '17:30 - 19:00',
      quantity: 4,
    },
  ],
  '4': [
    {
      id: 'd5',
      itemName: '3 Tacos Mix',
      originalPrice: 12.99,
      discountedPrice: 4.99,
      pickupTime: '18:00 - 19:30',
      quantity: 6,
    },
  ],
  '5': [
    {
      id: 'd6',
      itemName: 'Large Pepperoni',
      originalPrice: 19.99,
      discountedPrice: 7.99,
      pickupTime: '19:00 - 20:30',
      quantity: 2,
    },
    {
      id: 'd7',
      itemName: 'Margherita',
      originalPrice: 15.99,
      discountedPrice: 5.99,
      pickupTime: '19:30 - 21:00',
      quantity: 3,
    },
  ],
  '7': [
    {
      id: 'd8',
      itemName: 'Spicy Miso Ramen',
      originalPrice: 15.99,
      discountedPrice: 6.99,
      pickupTime: '19:00 - 20:30',
      quantity: 4,
    },
  ],
  '8': [
    {
      id: 'd9',
      itemName: 'General Tso Chicken',
      originalPrice: 13.99,
      discountedPrice: 5.99,
      pickupTime: '18:30 - 20:00',
      quantity: 3,
    },
    {
      id: 'd10',
      itemName: 'Fried Rice',
      originalPrice: 9.99,
      discountedPrice: 3.99,
      pickupTime: '18:30 - 20:00',
      quantity: 5,
    },
  ],
};

export const getRestaurants = () => mockRestaurants;

export const getDealsForRestaurant = (restaurantId) => {
  return mockDeals[restaurantId] || [];
};

export const getRestaurantsWithDeals = () => {
  return mockRestaurants.filter(r => r.hasDeals);
};