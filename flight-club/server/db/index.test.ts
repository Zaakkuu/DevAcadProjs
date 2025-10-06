import { expect, test, beforeAll, beforeEach } from 'vitest'

import * as flightDb from './index.ts'
import { afterAll } from 'vitest'

import connection from './connection.ts'

beforeAll(async () => {
  await connection.migrate.latest()
})

beforeEach(async () => {
  await connection.seed.run()
})

afterAll(async () => {
  await connection.destroy()
})

test('1. List all my tickets by `id` ', async () => {
  const myTickets = await flightDb.getMyTickets(1)
  expect(myTickets).toHaveLength(2)
  expect(myTickets[0]).toEqual({
    airplaneId: 1,
    arrivalAirportId: 2,
    arrivalTime: expect.any(String),
    departureAirportId: 1,
    departureTime: expect.any(String),
    flightNumber: '123',
    id: 0,
    passengerId: 1,
  })
})

test('2. List all my tickets by `dob`', async () => {
  const myTickets = await flightDb.getMyTicketsByDob('9999')
  expect(myTickets).toHaveLength(2)
  expect(myTickets[0]).toEqual({
    airplaneId: 1,
    arrivalAirportId: 2,
    arrivalTime: expect.any(String),
    departureAirportId: 1,
    departureTime: expect.any(String),
    flightNumber: '123',
    id: 0,
    passengerId: 1,
    dob: '9999',
    fullname: 'test user',
    jobTitle: 'test job',
    phone: '0800-test-user',
  })
})

test('3. Count all my tickets given `passenger.dob', async () => {
  const actual = await flightDb.countMyTicketsByDob('9999')
  expect(actual).not.toBeUndefined()
  expect(actual?.count).toBe(2)
})

test('4. How many luggage have you lost?', async () => {
  const actual = await flightDb.countMyLostLuggage('9999')
  expect(actual?.count).toBe(1)
})

test('5. What is the total weight of your luggage where `is_lost` equals `true`?', async () => {
  const actual = await flightDb.sumMyLostLuggageWeight('9999')
  expect(actual?.sum).toBe(20)
})

test('6. List the airport `phone` and `email` where your lost luggage are found at', async () => {
  const actual = await flightDb.getMyLostLuggageLocation('9999')
  expect(actual).toHaveLength(1)
  expect(actual[0]).toEqual({
    id: 1,
    ticketId: 0,
    weight: 20,
    isLost: 1,
    locatedAirportId: 2,
    name: 'airport 1',
    phone: '0800-test-airport',
    email: 'test@airport.com',
  })
})
