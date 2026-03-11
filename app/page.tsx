'use client';

import { useState } from 'react';
import LocationInput from '@/components/LocationInput';
import RideOptions from '@/components/RideOptions';
import MapView from '@/components/MapView';
import BookingConfirmation from '@/components/BookingConfirmation';

export default function Home() {
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [selectedRide, setSelectedRide] = useState<string | null>(null);
  const [isBooking, setIsBooking] = useState(false);

  const handleBookRide = () => {
    setIsBooking(true);
  };

  const handleNewRide = () => {
    setPickup('');
    setDestination('');
    setSelectedRide(null);
    setIsBooking(false);
  };

  const showRideOptions = pickup && destination;

  return (
    <div className="flex h-screen w-full bg-gray-100">
      {/* Map Section */}
      <div className="flex-1 relative">
        <MapView 
          pickup={pickup} 
          destination={destination}
          isBooking={isBooking}
        />
      </div>

      {/* Sidebar */}
      <div className="w-full md:w-[440px] bg-white shadow-xl flex flex-col overflow-y-auto">
        {!isBooking ? (
          <>
            {/* Header */}
            <div className="p-6 border-b">
              <h1 className="text-2xl font-bold text-black">Get a ride</h1>
            </div>

            {/* Location Inputs */}
            <div className="p-6 space-y-4">
              <LocationInput
                value={pickup}
                onChange={setPickup}
                placeholder="Enter pickup location"
                label="Pickup"
                icon="circle"
              />
              <LocationInput
                value={destination}
                onChange={setDestination}
                placeholder="Where to?"
                label="Destination"
                icon="square"
              />
            </div>

            {/* Ride Options */}
            {showRideOptions && (
              <div className="flex-1 overflow-y-auto">
                <RideOptions
                  selectedRide={selectedRide}
                  onSelectRide={setSelectedRide}
                />
              </div>
            )}

            {/* Book Button */}
            {showRideOptions && selectedRide && (
              <div className="p-6 border-t bg-white">
                <button
                  onClick={handleBookRide}
                  className="w-full bg-black text-white py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 transition-colors"
                >
                  Confirm {selectedRide}
                </button>
              </div>
            )}
          </>
        ) : (
          <BookingConfirmation
            pickup={pickup}
            destination={destination}
            rideType={selectedRide || ''}
            onNewRide={handleNewRide}
          />
        )}
      </div>
    </div>
  );
}
