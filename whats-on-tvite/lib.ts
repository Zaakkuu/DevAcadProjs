// Import the schedule file.
import schedule from './schedule.ts'
// Import the show type from the models file.
import {Show} from './models/show.ts'
// Complete the getTime function.
export function getTime(show: Show): String {
  return show.time
}

// Complete the getName function.
export function getName(show: Show): String {
  return show.name
}

// Complete the getShowTimes function, returning an array of show times.
export function getShowTimes(): string[] {
  const result = schedule.map((show)=> show.time)
  return result
}

// Complete the getShowNames function, returning an array of show names.
export function getShowNames(): string[] {
  const nameResult = schedule.map((show)=> show.name)
  return nameResult
}

// Complete the getShowByTimeslot function, returning a show based on the timeslot or undefined if not found.
export function getShowByTimeslot(timeslot: string): Show | undefined {
  return schedule.find((show) => show.time === timeslot)
}

// =========
// Stretch!
// =========

// Complete the getNextShowByTimeslot function, returning a show based on the timeslot or undefined if not found.
export function getNextShowByTimeslot(timeslot: string) : string | undefined {
  const index = schedule.findIndex((show) => show.time === timeslot)
  if (index === -1) {
    return undefined
  } else {
    return schedule[index +1].name
  }
  
}
