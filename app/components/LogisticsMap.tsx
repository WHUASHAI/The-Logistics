'use client';

import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MOCK_SPACES, MOCK_CONTAINERS } from '@/lib/data';
import { Store, Package, Navigation, Clock, MapPin } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';

// Fix for default marker icons in Leaflet with Next.js
const createCustomIcon = (type: 'warehouse' | 'container', isSelected = false) => {
  const iconHtml = renderToStaticMarkup(
    <div className={`relative flex items-center justify-center transition-all duration-300 ${isSelected ? 'scale-125' : 'hover:scale-110'}`}>
      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-2xl border-2 border-white ring-4 ${
        type === 'warehouse' ? 'bg-primary ring-primary/20' : 'bg-secondary ring-secondary/20'
      }`}>
        {type === 'warehouse' ? <Store size={20} strokeWidth={2.5} /> : <Package size={20} strokeWidth={2.5} />}
      </div>
      {isSelected && (
        <div className={`absolute -inset-4 rounded-full opacity-20 animate-ping ${type === 'warehouse' ? 'bg-primary' : 'bg-secondary'}`}></div>
      )}
    </div>
  );

  return L.divIcon({
    html: iconHtml,
    className: 'custom-leaflet-icon',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
};

// Component to handle map camera movements
const MapController = ({ center, zoom }: { center: [number, number], zoom: number }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom, { animate: true });
  }, [center, zoom, map]);
  return null;
};

interface LogisticsMapProps {
  highlightId?: string | null;
}

export const LogisticsMap: React.FC<LogisticsMapProps> = ({ highlightId }) => {
  const [mapCenter, setMapCenter] = useState<[number, number]>([14.595, 120.963]); // Manila Port
  const [mapZoom, setMapZoom] = useState(10);
  const [selectedEntity, setSelectedEntity] = useState<string | null>(null);

  useEffect(() => {
    if (highlightId) {
      const warehouse = MOCK_SPACES.find(s => s.id === highlightId);
      if (warehouse && warehouse.location) {
        setMapCenter([warehouse.location.lat, warehouse.location.lng]);
        setMapZoom(14);
        setSelectedEntity(warehouse.id);
        return;
      }
      const container = MOCK_CONTAINERS.find(c => c.id === highlightId);
      if (container) {
        setMapCenter([container.location.lat, container.location.lng]);
        setMapZoom(13);
        setSelectedEntity(container.id);
      }
    }
  }, [highlightId]);

  return (
    <div className="w-full h-full relative bg-[#1a1c1e]">
      <MapContainer 
        center={mapCenter} 
        zoom={mapZoom} 
        className="w-full h-full"
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        
        <MapController center={mapCenter} zoom={mapZoom} />

        {/* Warehouse Markers */}
        {MOCK_SPACES.map((space) => space.location && (
          <Marker 
            key={space.id} 
            position={[space.location.lat, space.location.lng]}
            icon={createCustomIcon('warehouse', selectedEntity === space.id)}
            eventHandlers={{
              click: () => setSelectedEntity(space.id),
            }}
          >
            <Popup className="custom-leaflet-popup">
              <div className="p-2 min-w-[200px] text-base-content font-sans">
                <h4 className="font-black text-sm mb-1">{space.title}</h4>
                <div className="flex flex-col gap-1 text-[11px] font-bold opacity-60">
                  <div className="flex items-center gap-2"><MapPin size={12} /> {space.address}</div>
                  <div className="flex items-center gap-2"><Store size={12} /> {space.capacity_sqm} sqm available</div>
                </div>
                <div className="mt-3 flex justify-between items-center">
                   <span className="text-primary font-black">₱{space.price_per_day}/day</span>
                   <button className="btn btn-primary btn-xs rounded-md">Space Details</button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Maersk Container Markers */}
        {MOCK_CONTAINERS.map((container) => (
          <Marker 
            key={container.id} 
            position={[container.location.lat, container.location.lng]}
            icon={createCustomIcon('container', selectedEntity === container.id)}
            eventHandlers={{
              click: () => setSelectedEntity(container.id),
            }}
          >
            <Popup>
              <div className="p-2 min-w-[220px] font-sans">
                <div className="flex justify-between items-center mb-2">
                   <span className="badge badge-secondary font-black text-[10px] tracking-widest">{container.owner}</span>
                   <span className={`badge badge-sm font-bold ${container.status === 'docked' ? 'badge-info' : 'badge-warning'}`}>
                    {container.status.toUpperCase()}
                  </span>
                </div>
                <h4 className="font-black text-sm mb-2">{container.serialNumber}</h4>
                <div className="grid grid-cols-1 gap-2 text-[11px] font-bold opacity-70">
                  <div className="flex items-center gap-2"><Navigation size={12} /> Dest: {container.destination}</div>
                  <div className="flex items-center gap-2"><Package size={12} /> Contents: {container.contents}</div>
                  <div className="flex items-center gap-2"><Clock size={12} /> Last Seen: {container.lastUpdated}</div>
                </div>
                <button className="btn btn-secondary btn-xs w-full rounded-md mt-3 font-black">View Live Maersk Logs</button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Control Overlay */}
      <div className="absolute top-6 left-6 z-[1000] flex flex-col gap-3">
        <div className="bg-base-100/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-xl border border-base-200 flex items-center gap-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-[10px] font-black uppercase tracking-widest">Global GPS Online</span>
        </div>
      </div>

      <style jsx global>{`
        .leaflet-container { background: #1a1c1e !important; }
        .custom-leaflet-popup .leaflet-popup-content-wrapper { border-radius: 16px; padding: 0; background: #fff; box-shadow: 0 10px 40px rgba(0,0,0,0.2); }
        .custom-leaflet-popup .leaflet-popup-content { margin: 0; }
        .custom-leaflet-popup .leaflet-popup-tip { background: #fff; }
      `}</style>
    </div>
  );
};
