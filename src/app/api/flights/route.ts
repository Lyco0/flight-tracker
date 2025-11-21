import { Flight } from '@/types/flight';
import { getFlights } from '@/utils/aviationStack';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('flightNumber');

    if (!query) {
        return NextResponse.json([]);
    }

    try {
        const response = await getFlights({ flight_iata: query });

        const flights: Flight[] = response.data.map((flightData, index) => {
            let status: 'On Time' | 'Delayed' | 'Cancelled' = 'On Time';

            if (flightData.flight_status === 'cancelled') {
                status = 'Cancelled';
            } else if (flightData.departure.delay || flightData.arrival.delay || flightData.flight_status === 'incident' || flightData.flight_status === 'diverted') {
                status = 'Delayed';
            }

            return {
                id: `${flightData.flight.iata}-${flightData.flight_date}-${index}`,
                flightNumber: flightData.flight.iata,
                airline: flightData.airline.name,
                origin: `${flightData.departure.airport} (${flightData.departure.iata})`,
                destination: `${flightData.arrival.airport} (${flightData.arrival.iata})`,
                departureTime: flightData.departure.scheduled,
                arrivalTime: flightData.arrival.scheduled,
                status: status,
                gate: flightData.departure.gate || 'TBD',
            };
        });

        return NextResponse.json(flights);
    } catch (error) {
        console.error('Error fetching flights:', error);
        return NextResponse.json({ error: 'Failed to fetch flight data' }, { status: 500 });
    }
}
