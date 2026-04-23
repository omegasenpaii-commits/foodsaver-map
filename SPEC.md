# FoodSaver Map - Technical Specification

## Project Overview
- **Name**: FoodSaver Map
- **Type**: Web Application (React SPA)
- **Core Functionality**: Discover nearby restaurants offering discounted leftover food
- **Target Users**: Environmentally-conscious consumers seeking affordable meals

## UI/UX Specification

### Layout Structure

#### Mobile-First Approach
- **Viewport**: 100vw x 100vh, no scroll on main container
- **Layers (z-index)**:
  - Map: 0
  - Address Bar: 100 (sticky top)
  - Restaurant Card: 200
  - Bottom Sheet: 150
  - Modal overlays: 300

#### Desktop Adaptation (>1024px)
- Side panel (400px) replaces bottom sheet
- Card appears as floating panel from right side

### Visual Design

#### Color Palette
```css
--color-bg: #F8F9FA;
--color-surface: #FFFFFF;
--color-primary: #22C55E; /* Green - deals */
--color-primary-dark: #16A34A;
--color-primary-light: #DCFCE7;
--color-text: #1F2937;
--color-text-muted: #6B7280;
--color-text-light: #9CA3AF;
--color-border: #E5E7EB;
--color-gray: #9CA3AF;
--color-gray-light: #F3F4F6;
--color-overlay: rgba(0, 0, 0, 0.4);
--color-shadow: rgba(0, 0, 0, 0.08);
```

#### Typography
- **Font Family**: "Inter", -apple-system, BlinkMacSystemFont, sans-serif
- **Scale**:
  - xs: 12px / 1.4
  - sm: 14px / 1.5
  - base: 16px / 1.5
  - lg: 18px / 1.5
  - xl: 20px / 1.4
  - 2xl: 24px / 1.3
- **Weights**: 400 (regular), 500 (medium), 600 (semibold)

#### Spacing System
- Base unit: 4px
- Scale: 4, 8, 12, 16, 20, 24, 32, 40, 48

### Components

#### 1. AddressSearchBar
- **Container**: 
  - Width: calc(100% - 32px)
  - Max-width: 600px
  - Height: 52px
  - Background: rgba(255,255,255,0.92)
  - Backdrop-filter: blur(12px)
  - Border-radius: 16px
  - Box-shadow: 0 4px 24px rgba(0,0,0,0.08)
- **Icon**: Location pin, 20px, left-aligned, color-primary
- **Input**: 
  - Flex: 1, no border, font-size: 15px
  - Placeholder: "Enter your location..."
- **States**:
  - Default: subtle border
  - Focus: ring-2 ring-primary/20
  - Loading: pulse animation on icon

#### 2. MapView
- **Implementation**: Leaflet.js with OpenStreetMap tiles
- **Tiles**: CartoDB Voyager (clean, minimal)
- **Center**: User location or default
- **Zoom**: 14-18 range
- **Controls**: Hidden (custom UI only)

#### 3. RestaurantMarker
- **Default (no deals)**: 
  - Circle, 12px, fill #9CA3AF, opacity 0.6
- **With Deals**: 
  - Circle, 14px, fill #22C55E
  - Pulse ring animation (subtle)
- **Hover**: Scale 1.15, shadow
- **Selected**: Scale 1.2, stroke 3px white

#### 4. RestaurantCard
- **Mobile**: Bottom sheet, border-radius 24px 24px 0 0
- **Desktop**: Floating panel, left 24px, right auto
- **Width**: 100% mobile, 380px desktop
- **Max-height**: 70vh mobile
- **Content**:
  - Header: Restaurant name, distance badge
  - Address: Muted text
  - Deals list: Scrollable
  - Footer: Close button
- **Animation**: Slide up 300ms ease-out

#### 5. DealItem
- **Container**: 
  - Padding: 16px
  - Background: gray-light
  - Border-radius: 12px
  - Margin-bottom: 12px
- **Layout**:
  - Item name: font-weight 500
  - Original price: strikethrough, muted
  - Discounted: bold, green, text-lg
  - Pickup window: text-sm, muted
  - Quantity: badge style
- **Reserve Button**:
  - Full width
  - Height: 44px
  - Background: primary
  - Border-radius: 12px
  - Text: white, medium weight

#### 6. BottomSheet
- **Handle**: 40px x 4px, rounded, gray
- **Header**: "Nearby Deals" + restaurant count
- **Content**: Virtualized list
- **Item**:
  - Height: 88px
  - Padding: 16px
  - Border-radius: 12px
  - Hover: translateY(-2px), shadow
- **Drag**: Vertical only, snap points

### Animations

#### Allowed Transitions
- **Duration**: 200-300ms
- **Easing**: ease-out (cubic-bezier(0.16, 1, 0.3, 1))
- **Properties**: opacity, transform, scale

#### Specific Animations
1. **Page load**: Fade in 200ms
2. **Bottom sheet**: Slide up 300ms
3. **Card appear**: Slide + fade 250ms
4. **Marker hover**: Scale 1.05, 150ms
5. **List item hover**: translateY(-2px), shadow, 200ms

#### NOT Allowed
- Bounce effects
- Elastic easing
- Duration > 400ms

## Functionality Specification

### Geolocation
- Auto-detect on load via navigator.geolocation
- Request permission gracefully
- Fallback: Default city center

### Reverse Geocoding
- Use Nominatim API (free)
- Cache results
- Display formatted address

### Restaurant Data
- Source: OpenStreetMap via Overpass API
- Query: amenity=restaurant within 5km
- Cache for session

### Deal Data (Mock)
- Generate mock deals per restaurant
- Fields: item_name, original_price, discounted_price, pickup_time, quantity

### Matching Logic
- Direct proximity (same location)
- Name similarity (>70%)

## Technical Stack

### Dependencies
- React 18+
- Vite
- Leaflet + react-leaflet
- Framer Motion
- Tailwind CSS
- Lucide React (icons)

### File Structure
```
/src
  /components
    AddressSearchBar.jsx
    MapView.jsx
    RestaurantMarker.jsx
    RestaurantCard.jsx
    DealItem.jsx
    BottomSheet.jsx
  /hooks
    useGeolocation.js
    useReverseGeocode.js
  /data
    mockDeals.js
  /utils
    geoUtils.js
  App.jsx
  main.jsx
  index.css
```

## Acceptance Criteria

1. **Address bar** displays and edits location
2. **Map** loads with user's location centered
3. **Markers** show restaurants (green for deals)
4. **Card** appears on marker click with deal details
5. **Bottom sheet** shows draggable restaurant list
6. **Responsive** works on mobile and desktop
7. **Animations** are smooth and subtle
8. **No emojis** in any UI element
9. **Production-ready** code structure