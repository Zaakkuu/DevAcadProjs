import { getTodos, deleteTodo as dbDeleteTodo, close, createTodo as dbCreateTodo, updateTodo as dbUpdateTodo} from './db.js'

export async function list() {
  try {
    const todos = await getTodos()
    printTodos(todos)
  } catch (err) {
    logError(err)
  } finally {
    close()
  }
}

export async function deleteTodo(id) {
  try {
    const result = await dbDeleteTodo(id)
    if (result === 1) {
      console.log(`TASK # ${id} COMPLETED`)
    } else {
      console.log(`INVALID ID ${id}`)
    }
  } catch (err) {
    console.error('ERR', err.message)
  } finally {
    close()
  }
}

function printTodos(todos) {
  todos.forEach((todo) => {
    console.info(`${todo.id}: ${todo.task}`)
  })
}

function logError(err) {
  console.error('Uh oh!', err.message)
}

export async function createTodo(task) {
  try {
    const result = await dbCreateTodo(task)
    if (result === 1){
      console.log ('GREAT SUCSEESSSSSS')
    }else {
      console.log(`got this ID ${result}`)
    }
    }catch (err) {
    console.error('ERR', err.message)
  } finally {
    close()
  }
}

export async function updateTodo(id, task) {
  try {
    const result = await dbUpdateTodo(id, task)
    if (result === 1) {
      console.log(`TASK #${id} UPDATED SUCCESSFULLY`)
    } else {
      console.log(`INVALID ID ${id} - Task not found`)
    }
  } catch (err) {
    console.error('UPDATE ERROR:', err.message)
  } finally {
    close()
  }
}