export interface Ticket {
  id: number
  airplaneId: number
  passengerId: number
  flightNumber: string
  departureAirportId: number
  arrivalAirportId: number
  departureTime: string
  arrivalTime: string
}

export interface TicketWithPassenger extends Ticket {
  dob: string
  fullname: string
  jobTitle: string
  phone: string
}

export interface FullTicket {
  carrier: string
  name: string
  from: string
  to: string
  flightNo: string
  date: string
  seat: string
  class: string
  ticketNo: string
  gate: string
  departure: string
  arrival: string
}
