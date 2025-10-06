import knex from 'knex'
import config from './knexfile.js'

const db = knex(config.development)

export function getTodos() {
  return db('todos').select()
}

// Your DB functions go here
export function deleteTodo(id) {
  return db('todos')
    .where('id', id)
    .del()
}

export function close() {
  return db.destroy()
}

export function createTodo(task) {
  return db('todos')
  .insert({task})
}

export function updateTodo(id, task) {
  return db('todos')
    .where('id', id)
    .update({ task: task })
}
export function searchTodos(searchTerm) {
  return db('todos')
    .where('task', 'like', `%${searchTerm}%`)
    .select()
}

