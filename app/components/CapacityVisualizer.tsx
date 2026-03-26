import React from 'react';

interface CapacityVisualizerProps {
  totalCapacity: number;
  usedCapacity: number;
  label?: string;
}

export const CapacityVisualizer: React.FC<CapacityVisualizerProps> = ({ 
  totalCapacity, 
  usedCapacity,
  label = "Warehouse Utilization" 
}) => {
  const percentage = Math.min(100, Math.round((usedCapacity / totalCapacity) * 100));

  return (
    <div className="flex flex-col gap-2 w-full p-4 bg-base-200/50 rounded-xl border border-base-300">
      <div className="flex justify-between items-end mb-1">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-base-content/60">{label}</span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-2xl font-black text-primary">{usedCapacity}</span>
            <span className="text-sm font-medium text-base-content/50">/ {totalCapacity} sqm</span>
          </div>
        </div>
        <div className="text-right">
          <span className={`text-lg font-black ${percentage > 90 ? 'text-error' : percentage > 60 ? 'text-warning' : 'text-success'}`}>
            {percentage}%
          </span>
        </div>
      </div>
      
      <div className="relative w-full h-4 bg-base-300 rounded-full overflow-hidden shadow-inner">
        <div 
          className={`h-full transition-all duration-1000 ease-out flex items-center justify-end px-2 ${
            percentage > 90 ? 'bg-error' : percentage > 60 ? 'bg-warning' : 'bg-success'
          }`}
          style={{ width: `${percentage}%` }}
        >
          {percentage > 15 && <div className="h-1 w-1 bg-white/40 rounded-full animate-pulse" />}
        </div>
      </div>
      
      <div className="flex justify-between mt-1 px-1">
        <span className="text-[10px] font-bold text-success">OPTIMAL</span>
        <span className="text-[10px] font-bold text-warning">BUSY</span>
        <span className="text-[10px] font-bold text-error">MAXED</span>
      </div>
    </div>
  );
};
