import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

interface MapViewProps {
  lat: number;
  lng: number;
  schoolName: string;
  address: string;
  zoom?: number;
}

export const MapView: React.FC<MapViewProps> = ({ lat, lng, schoolName, address, zoom = 14 }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Destroy existing instance if any
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
    }

    // Initialize Leaflet map
    const map = L.map(mapContainerRef.current).setView([lat, lng], zoom);
    mapInstanceRef.current = map;

    // Tile Layer (OpenStreetMap)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Custom Icon Marker
    const customIcon = L.divIcon({
      className: 'custom-map-pin',
      html: `
        <div style="background-color: #0f172a; color: #f59e0b; border: 2px solid #ffffff; padding: 6px 12px; border-radius: 20px; font-weight: bold; font-size: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.3); display: flex; items-center: center; gap: 4px; white-space: nowrap;">
          <span>🇬🇭 ${schoolName}</span>
        </div>
      `,
      iconSize: [120, 36],
      iconAnchor: [60, 36]
    });

    // Add Marker
    L.marker([lat, lng], { icon: customIcon })
      .addTo(map)
      .bindPopup(`
        <div style="font-family: sans-serif; padding: 4px;">
          <h4 style="margin: 0 0 4px; font-weight: bold; color: #0f172a;">${schoolName}</h4>
          <p style="margin: 0; font-size: 12px; color: #64748b;">📍 ${address}</p>
        </div>
      `)
      .openPopup();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [lat, lng, schoolName, address, zoom]);

  return (
    <div className="relative w-full h-72 rounded-xl overflow-hidden shadow-inner border border-slate-200">
      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  );
};
