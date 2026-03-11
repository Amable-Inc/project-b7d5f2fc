import { MapPin, Navigation } from 'lucide-react';

interface MapViewProps {
  pickup: string;
  destination: string;
  isBooking: boolean;
}

export default function MapView({ pickup, destination, isBooking }: MapViewProps) {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400">
      {/* Mock map background with grid pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="h-full w-full" style={{
          backgroundImage: `
            linear-gradient(to right, #000 1px, transparent 1px),
            linear-gradient(to bottom, #000 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Center pin */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          {isBooking ? (
            <div className="flex flex-col items-center animate-bounce">
              <Navigation className="w-16 h-16 text-black fill-black" />
              <div className="mt-4 bg-white px-6 py-3 rounded-full shadow-lg">
                <p className="text-black font-semibold">Finding your driver...</p>
              </div>
            </div>
          ) : (
            <MapPin className="w-16 h-16 text-black fill-black drop-shadow-lg" />
          )}
        </div>
      </div>

      {/* Location markers */}
      {pickup && (
        <div className="absolute top-1/4 left-1/4 flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-lg">
          <div className="w-3 h-3 rounded-full bg-black" />
          <span className="text-sm font-medium text-black">{pickup}</span>
        </div>
      )}

      {destination && (
        <div className="absolute bottom-1/4 right-1/4 flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-lg">
          <div className="w-3 h-3 bg-black" />
          <span className="text-sm font-medium text-black">{destination}</span>
        </div>
      )}

      {/* Route line */}
      {pickup && destination && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <line
            x1="25%"
            y1="25%"
            x2="75%"
            y2="75%"
            stroke="black"
            strokeWidth="4"
            strokeDasharray="10,10"
            className="animate-pulse"
          />
        </svg>
      )}
    </div>
  );
}
