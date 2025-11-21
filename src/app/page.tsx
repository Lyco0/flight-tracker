'use client';

import { useState } from 'react';
import FlightSearch from '@/components/FlightSearch';
import FlightCard from '@/components/FlightCard';
import { Flight } from '@/types/flight';

export default function Home() {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (flightNumber: string) => {
    setIsLoading(true);
    setError('');
    setHasSearched(true);
    setFlights([]);

    try {
      const response = await fetch(`/api/flights?flightNumber=${encodeURIComponent(flightNumber)}`);
      if (!response.ok) {
        throw new Error('Failed to fetch flight data');
      }
      const data = await response.json();
      setFlights(data);
    } catch (err) {
      setError('An error occurred while fetching flight details. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center py-20 px-4">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 mb-4">
          Flight Tracker
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Real-time flight status at your fingertips
        </p>
      </div>

      <FlightSearch onSearch={handleSearch} isLoading={isLoading} />

      <div className="w-full max-w-md space-y-6">
        {error && (
          <div className="p-4 bg-red-100 border border-red-200 text-red-700 rounded-lg text-center">
            {error}
          </div>
        )}

        {flights.length > 0 ? (
          flights.map((flight) => <FlightCard key={flight.id} flight={flight} />)
        ) : (
          hasSearched &&
          !isLoading &&
          !error && (
            <div className="text-center text-gray-500 dark:text-gray-400 mt-8">
              <p className="text-xl font-semibold">No flights found</p>
              <p className="text-sm">Check the flight number and try again.</p>
            </div>
          )
        )}
      </div>
    </main>
  );
}
