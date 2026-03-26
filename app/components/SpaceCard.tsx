import React from 'react';
import { Space } from '@/app/types';
import { MapPin, Box, ArrowRight } from 'lucide-react';

interface SpaceCardProps {
  space: Space;
}

export const SpaceCard: React.FC<SpaceCardProps> = ({ space }) => {
  return (
    <div className="card card-compact bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group">
      <figure className="h-48 relative overflow-hidden">
        <img
          src={space.image_url || "https://placehold.co/600x400?text=Warehouse"}
          alt={space.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-2 right-2 badge badge-primary font-bold shadow-lg">
          ₱{space.price_per_day}/day
        </div>
      </figure>
      <div className="card-body">
        <h2 className="card-title text-lg font-bold truncate">{space.title}</h2>
        <div className="flex items-center gap-1 text-sm text-base-content/70">
          <MapPin size={14} className="text-primary" />
          <span className="truncate">{space.address}</span>
        </div>
        <div className="flex items-center gap-1 text-sm font-semibold mt-1">
          <Box size={14} className="text-secondary" />
          <span>{space.capacity_sqm} sqm available</span>
        </div>
        
        <div className="card-actions justify-end mt-4">
          <button className="btn btn-primary btn-sm rounded-full gap-2 group-hover:px-6 transition-all">
            Book Now <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
