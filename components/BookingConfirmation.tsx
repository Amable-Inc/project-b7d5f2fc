import { Check, Clock, User } from 'lucide-react';

interface BookingConfirmationProps {
  pickup: string;
  destination: string;
  rideType: string;
  onNewRide: () => void;
}

export default function BookingConfirmation({
  pickup,
  destination,
  rideType,
  onNewRide,
}: BookingConfirmationProps) {
  return (
    <div className="flex-1 flex flex-col">
      {/* Success Header */}
      <div className="p-6 bg-green-50 border-b border-green-100">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
            <Check className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-bold text-black">Ride Confirmed</h2>
        </div>
        <p className="text-gray-600 ml-13">Your driver is on the way</p>
      </div>

      {/* Driver Info */}
      <div className="p-6 border-b">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center">
            <User className="w-8 h-8 text-gray-600" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-black">John D.</h3>
            <p className="text-gray-600">Toyota Camry • ABC 123</p>
            <div className="flex items-center gap-1 mt-1">
              <span className="text-yellow-500">★</span>
              <span className="text-sm font-medium text-black">4.95</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-gray-100 px-4 py-3 rounded-lg">
          <Clock className="w-5 h-5 text-gray-600" />
          <span className="font-semibold text-black">Arriving in 3 minutes</span>
        </div>
      </div>

      {/* Trip Details */}
      <div className="p-6 space-y-4 flex-1">
        <div>
          <h3 className="font-semibold mb-3 text-black">Trip Details</h3>
          
          <div className="space-y-3">
            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-black" />
                <div className="w-0.5 h-8 bg-gray-300" />
                <div className="w-3 h-3 bg-black" />
              </div>
              <div className="space-y-8">
                <div>
                  <p className="text-xs text-gray-500">Pickup</p>
                  <p className="font-medium text-black">{pickup}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Destination</p>
                  <p className="font-medium text-black">{destination}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t">
          <div className="flex justify-between">
            <span className="text-gray-600">Ride type</span>
            <span className="font-medium text-black capitalize">{rideType}</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="p-6 border-t space-y-3">
        <button className="w-full bg-gray-100 text-black py-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
          Contact Driver
        </button>
        <button
          onClick={onNewRide}
          className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
        >
          Book Another Ride
        </button>
      </div>
    </div>
  );
}
