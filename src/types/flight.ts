export interface Flight {
    id: string;
    flightNumber: string;
    airline: string;
    origin: string;
    destination: string;
    departureTime: string;
    arrivalTime: string;
    status: 'On Time' | 'Delayed' | 'Cancelled';
    gate: string;
}
