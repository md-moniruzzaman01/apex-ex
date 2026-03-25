import { Search, Package, MapPin, Truck, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function Tracking() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [showResults, setShowResults] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      setShowResults(true);
    }
  };

  const trackingSteps = [
    { icon: Package, label: 'Package Received', location: 'New York, USA', date: 'Mar 15, 2026 09:00 AM', completed: true },
    { icon: Truck, label: 'In Transit', location: 'Dubai Hub, UAE', date: 'Mar 16, 2026 02:30 PM', completed: true },
    { icon: MapPin, label: 'Out for Delivery', location: 'London, UK', date: 'Mar 17, 2026 08:15 AM', completed: true },
    { icon: CheckCircle, label: 'Delivered', location: 'Customer Address', date: 'Mar 17, 2026 02:45 PM', completed: false }
  ];

  return (
    <section id="tracking" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Track Your Shipment</h2>
          <p className="text-xl text-gray-600">
            Real-time tracking for complete visibility of your packages
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleTrack} className="flex gap-3 mb-8">
            <input
              type="text"
              placeholder="Enter tracking number (e.g., SG123456789)"
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              className="flex-1 px-6 py-4 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none text-lg"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition flex items-center space-x-2"
            >
              <Search className="h-5 w-5" />
              <span>Track</span>
            </button>
          </form>

          {showResults && (
            <div className="space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-sm text-gray-600">Tracking Number</p>
                    <p className="text-xl font-bold text-gray-900">{trackingNumber || 'SG123456789'}</p>
                  </div>
                  <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold">
                    In Transit
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                  <div>
                    <p className="text-gray-600">From</p>
                    <p className="font-semibold">New York, USA</p>
                  </div>
                  <div>
                    <p className="text-gray-600">To</p>
                    <p className="font-semibold">London, UK</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Weight</p>
                    <p className="font-semibold">2.5 kg</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Est. Delivery</p>
                    <p className="font-semibold">Mar 17, 2026</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {trackingSteps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          step.completed ? 'bg-blue-600' : 'bg-gray-300'
                        }`}>
                          <Icon className={`h-6 w-6 ${step.completed ? 'text-white' : 'text-gray-500'}`} />
                        </div>
                        {index < trackingSteps.length - 1 && (
                          <div className={`w-0.5 h-12 ${step.completed ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
                        )}
                      </div>
                      <div className="flex-1 pb-8">
                        <h4 className="font-semibold text-gray-900 mb-1">{step.label}</h4>
                        <p className="text-sm text-gray-600">{step.location}</p>
                        <p className="text-xs text-gray-500 mt-1">{step.date}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
