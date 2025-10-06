import knexFile from './knexfile.js'
import knex from 'knex'
import type { Location, LocationData } from '../../models/Location.ts'
import type { EventData, EventWithLocation } from '../../models/Event.ts'

type Environment = 'production' | 'test' | 'development'

const environment = (process.env.NODE_ENV || 'development') as Environment
const config = knexFile[environment]
export const connection = knex(config)

const locationFields = ['id', 'name', 'description']

export async function getAllLocations(): Promise<LocationData[] | undefined> {
  try {
    const locations: Location[] = await connection('locations').select(locationFields)
    return locations
  } catch (error) {
    console.error('Database query failed', error)
  }
}

export async function getEventsByDay(day: string): Promise<EventData[] | undefined> {
  try {
    const events: EventData[] = await connection('events')
      .join('locations', 'events.location_id', 'locations.id')
      .where('events.day', day)
      .select([
        'events.id as id',
        'events.day as day',
        'events.time as time',
        'events.name as eventName',
        'events.description as description',
        'locations.id as locationId',
        'locations.name as locationName'
      ])
    return events
  } catch (error) {
    console.error('Event retrieval failed', error)
  }
}

export async function getLocationById(id: number): Promise<LocationData | undefined> {
  try {
    const location = await connection('locations')
      .where('locations.id', id)
      .select(locationFields)
      .first()
    return location
  } catch (error) {
    console.error('Location query error', error)
  }
}

export async function updateLocation(id: number, name: string, description: string): Promise<LocationData | undefined> {
  try {
    await connection('locations')
      .where('locations.id', id)
      .update({ name, description })
    
    const result = await connection('locations')
      .where('locations.id', id)
      .first()
    
    return result
  } catch (error) {
    console.error('Update operation failed', error)
  }
}

export async function addNewEvent(eventData: EventData): Promise<number[] | undefined> {
  try {
    const insertedIds = await connection('events')
      .insert({
        name: eventData.name,
        location_id: eventData.locationId,
        time: eventData.time,
        description: eventData.description,
        day: eventData.day,
      })
      .returning('id')
    
    return insertedIds
  } catch (error) {
    console.error('Event creation error', error)
  }
}

export async function deleteEvent(id: number): Promise<number> {
  try {
    const deletedCount = await connection('events').where('events.id', id).delete()
    return deletedCount
  } catch (error) {
    console.error('Deletion failed', error)
    throw error
  }
}

export async function getEventById(id: number): Promise<EventWithLocation | undefined> {
  try {
    const event = await connection('events')
      .join('locations', 'events.location_id', 'locations.id')
      .where('events.id', id)
      .select([
        'events.id as id',
        'events.day as day',
        'events.time as time',
        'events.name as name',
        'events.description as description',
        'locations.id as locationId',
        'locations.name as locationName'
      ])
      .first()
    
    return event
  } catch (error) {
    console.error('Event query error', error)
  }
}

export async function addNewLocation(locationInfo: LocationData): Promise<number[] | undefined> {
  try {
    const insertedIds = await connection('locations')
      .insert(locationInfo)
      .returning('id')
    
    return insertedIds
  } catch (error) {
    console.error('Location creation failed', error)
  }
}

export async function deleteLocation(id: number): Promise<number> {
  try {
    const deletedCount = await connection('locations').where('id', id).delete()
    return deletedCount
  } catch (error) {
    console.error('Location deletion error', error)
    throw error
  }
}

export async function updateEvent(id: number, updatedEvent: EventData, db = connection): Promise<void> {
  try {
    const eventData = {
      name: updatedEvent.name,
      description: updatedEvent.description,
      time: updatedEvent.time,
      day: updatedEvent.day,
      location_id: Number(updatedEvent.locationId)
    }
    await db('events').where({ id }).update(eventData)
  } catch (err) {
    console.log('Error updating event:', err)
    throw err
  }
}