import { Users, Car, Sparkles } from 'lucide-react';

interface RideOption {
  id: string;
  name: string;
  description: string;
  price: string;
  time: string;
  icon: React.ReactNode;
}

interface RideOptionsProps {
  selectedRide: string | null;
  onSelectRide: (rideId: string) => void;
}

const rideOptions: RideOption[] = [
  {
    id: 'uberx',
    name: 'UberX',
    description: 'Affordable, everyday rides',
    price: '$12.50',
    time: '3 min',
    icon: <Car className="w-8 h-8" />,
  },
  {
    id: 'comfort',
    name: 'Comfort',
    description: 'Newer cars with extra legroom',
    price: '$18.20',
    time: '5 min',
    icon: <Sparkles className="w-8 h-8" />,
  },
  {
    id: 'xl',
    name: 'UberXL',
    description: 'Affordable rides for groups up to 6',
    price: '$22.75',
    time: '4 min',
    icon: <Users className="w-8 h-8" />,
  },
];

export default function RideOptions({
  selectedRide,
  onSelectRide,
}: RideOptionsProps) {
  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-4 text-black">Choose a ride</h2>
      <div className="space-y-3">
        {rideOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => onSelectRide(option.id)}
            className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all hover:bg-gray-50 ${
              selectedRide === option.id
                ? 'border-black bg-gray-50'
                : 'border-gray-200'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="text-black">{option.icon}</div>
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-black">{option.name}</span>
                  <span className="text-sm text-gray-500">{option.time}</span>
                </div>
                <p className="text-sm text-gray-500">{option.description}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold text-black">{option.price}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
