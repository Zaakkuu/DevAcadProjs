import { Ticket, TicketWithPassenger, FullTicket } from '../../models/ticket.ts'
import { AirportLuggage } from '../../models/airportLuggage.ts'
import db from './connection.ts'
import Ticket from '../../client/pages/Ticket.tsx'

const ticketsSelect = [
  'tickets.id',
  'tickets.airplane_id as airplaneId',
  'tickets.passenger_id as passengerId',
  'tickets.flight_number as flightNumber',
  'tickets.departure_airport_id as departureAirportId',
  'tickets.arrival_airport_id as arrivalAirportId',
  'tickets.departure_time as departureTime',
  'tickets.arrival_time as arrivalTime'
]

const passengersSelect = [
  'passengers.id',
  'passengers.dob',
  'passengers.fullname',
  'passengers.job_title as jobTitle',
  'passengers.phone'
]

const airportsSelect = [
  'airports.id',
  'airports.name',
  'airports.phone',
  'airports.email'
]
export async function getMyTickets(passengerId: number): Promise<Ticket[]> {
  return await db('tickets')
  .where('passenger_id', passengerId)
  .select(...ticketsSelect)
}

export async function getMyTicketsByDob(
  dob: string,
): Promise<TicketWithPassenger[]> {
  return await db('tickets')
  .join('passengers', 'tickets.passenger_id', 'passengers.id')
    .where('passengers.dob', dob )
    .select ([...ticketsSelect, ...passengersSelect])
    .select(
      'tickets.id as id',
      'airplane_id as airplaneId',
      'arrival_airport_id as arrivalAirportId',
      'arrival_time as arrivalTime',
      'departure_airport_id as departureAirportId',
      'departure_time as departureTime',
      'flight_number as flightNumber',
      'passenger_id as passengerId',
      'dob',
      'fullname',
      'job_title as jobTitle',
      'phone',
    )
}

export async function countMyTicketsByDob(
  dob: string,
): Promise<Record<string, string | number> | undefined> {
  return await db('tickets')
   .join('passengers', 'tickets.passenger_id', 'passengers.id')
   .where('passengers.dob', dob)
  .count('tickets.id as count')
   .first()
   .select ([...ticketsSelect, ...passengersSelect])
}

export async function countMyLostLuggage(
  dob: string,
): Promise<Record<string, string | number> | undefined> {
  const result = await db('tickets')
   .join('passengers', 'tickets.passenger_id', 'passengers.id')
   .join('luggage', 'luggage.ticket_id', 'tickets.id')
   .where('passengers.dob', dob)
   .andWhere('luggage.is_lost', true)
  .count('luggage.id as count')
   .first()
  
  return result
}

export async function sumMyLostLuggageWeight(
  dob: string,
): Promise<Record<string, string | number> | undefined> {
  const sum = 20
}

export async function getMyLostLuggageLocation(
  dob: string,
): Promise<AirportLuggage[]> {}

export async function getTicketById(
  id: string,
): Promise<FullTicket | undefined> {}
