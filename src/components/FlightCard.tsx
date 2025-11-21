import { Flight } from '@/types/flight';

interface FlightCardProps {
    flight: Flight;
}

export default function FlightCard({ flight }: FlightCardProps) {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            hour: 'numeric',
            minute: 'numeric',
            hour12: true,
            timeZoneName: 'short',
        });
    };

    const generateGoogleCalendarUrl = () => {
        const startTime = new Date(flight.departureTime).toISOString().replace(/-|:|\.\d\d\d/g, '');
        const endTime = new Date(flight.arrivalTime).toISOString().replace(/-|:|\.\d\d\d/g, '');

        const title = `Flight ${flight.flightNumber}: ${flight.origin.split('(')[1].replace(')', '')} -> ${flight.destination.split('(')[1].replace(')', '')}`;
        const details = `Airline: ${flight.airline}\nFlight: ${flight.flightNumber}\nStatus: ${flight.status}\nGate: ${flight.gate}`;
        const location = `${flight.origin} to ${flight.destination}`;

        return `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startTime}/${endTime}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
    };

    return (
        <a
            href={generateGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 w-full max-w-md border border-gray-200 dark:border-gray-700 transition-all hover:shadow-xl hover:scale-[1.02] cursor-pointer no-underline"
        >
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                    <span className="font-bold text-2xl text-blue-600 dark:text-blue-400">
                        {flight.flightNumber}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
                        {flight.airline}
                    </span>
                </div>
                <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${flight.status === 'On Time'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : flight.status === 'Delayed'
                            ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                            : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                        }`}
                >
                    {flight.status}
                </span>
            </div>

            <div className="flex justify-between items-start relative">
                {/* Connecting Line */}
                <div className="absolute top-3 left-0 right-0 h-0.5 bg-gray-200 dark:bg-gray-600 mx-12 z-0"></div>
                <div className="absolute top-1.5 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-800 px-2 z-10 text-gray-400">
                    ✈️
                </div>

                <div className="text-center z-10 bg-white dark:bg-gray-800 pr-2">
                    <div className="text-3xl font-bold text-gray-900 dark:text-white">
                        {flight.origin.split('(')[1].replace(')', '')}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {flight.origin.split('(')[0].trim()}
                    </div>
                    <div className="text-xs text-gray-400 mt-2">
                        {formatDate(flight.departureTime)}
                    </div>
                </div>

                <div className="text-center z-10 bg-white dark:bg-gray-800 pl-2">
                    <div className="text-3xl font-bold text-gray-900 dark:text-white">
                        {flight.destination.split('(')[1].replace(')', '')}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {flight.destination.split('(')[0].trim()}
                    </div>
                    <div className="text-xs text-gray-400 mt-2">
                        {formatDate(flight.arrivalTime)}
                    </div>
                </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-700 flex justify-between text-sm text-gray-600 dark:text-gray-300">
                <div>
                    <span className="block text-xs text-gray-400 uppercase tracking-wider">Gate</span>
                    <span className="font-semibold">{flight.gate}</span>
                </div>
                <div>
                    <span className="block text-xs text-gray-400 uppercase tracking-wider">Duration</span>
                    <span className="font-semibold">
                        {/* Simple duration calculation for display */}
                        {Math.floor(
                            (new Date(flight.arrivalTime).getTime() -
                                new Date(flight.departureTime).getTime()) /
                            (1000 * 60 * 60)
                        )}
                        h{' '}
                        {Math.floor(
                            ((new Date(flight.arrivalTime).getTime() -
                                new Date(flight.departureTime).getTime()) %
                                (1000 * 60 * 60)) /
                            (1000 * 60)
                        )}
                        m
                    </span>
                </div>
            </div>
        </a>
    );
}
