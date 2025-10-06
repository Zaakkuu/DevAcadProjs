import connection from './connection.ts'
const db = connection

export async function getAllOutcomes(){
  const prop = db('scores').select()
  return prop
}
