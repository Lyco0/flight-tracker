export interface Flight {
    flight_date: string;
    flight_status: string;
    departure: {
        airport: string;
        timezone: string;
        iata: string;
        icao: string;
        terminal: string | null;
        gate: string | null;
        delay: number | null;
        scheduled: string;
        estimated: string;
        actual: string | null;
        estimated_runway: string | null;
        actual_runway: string | null;
    };
    arrival: {
        airport: string;
        timezone: string;
        iata: string;
        icao: string;
        terminal: string | null;
        gate: string | null;
        baggage: string | null;
        scheduled: string;
        delay: number | null;
        estimated: string | null;
        actual: string | null;
        estimated_runway: string | null;
        actual_runway: string | null;
    };
    airline: {
        name: string;
        iata: string;
        icao: string;
    };
    flight: {
        number: string;
        iata: string;
        icao: string;
        codeshared: any | null;
    };
    aircraft: any | null;
    live: any | null;
}

export interface AviationStackResponse {
    pagination: {
        limit: number;
        offset: number;
        count: number;
        total: number;
    };
    data: Flight[];
}

export interface FlightQueryParams {
    limit?: number;
    offset?: number;
    flight_status?: string;
    flight_date?: string;
    airline_name?: string;
    dep_iata?: string;
    arr_iata?: string;
    flight_iata?: string;
}

export async function getFlights(params: FlightQueryParams = {}): Promise<AviationStackResponse> {
    const apiKey = process.env.AVIATION_STACK_API_KEY;
    if (!apiKey) {
        throw new Error("AVIATION_STACK_API_KEY is not configured");
    }

    const url = new URL('http://api.aviationstack.com/v1/flights');
    url.searchParams.append('access_key', apiKey);

    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
            url.searchParams.append(key, String(value));
        }
    });

    const response = await fetch(url.toString());

    if (!response.ok) {
        throw new Error(`Aviation Stack API error: ${response.statusText}`);
    }

    return response.json();
}
