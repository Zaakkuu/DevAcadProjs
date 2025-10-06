#!/usr/bin/env node
import * as commands from './commands.js'
import { deleteTodo } from './db.js'

const userInputs = process.argv.slice(2)
const cmd = userInputs[0]
const arg = userInputs[1]

// console.log('process.argv:', process.argv)
// console.log('userInputs:', userInputs)
// console.log('arg', arg)


switch (cmd) {
  case 'list':
    await commands.list()
    break

    case 'add':
//ADD FUNCTIONALITY HERE FOR ADD COMMAND TO WORK!
if(!arg) {
  console.log('Provide task for list')
} else {
  await commands.createTodo(arg)
}
    break

  case 'tick':
    if(!arg){
      console.log('Add task ID')
    } else {
      const id = parseInt(arg)
      if (isNaN(id)) {
        console.log('Bruh.... okay.... bruh...')
      } else{
        await commands.deleteTodo(id)
      }
    }
    break

    case 'update':
    if(!arg || !userInputs[2]){
        console.log(' update [ID] "task"')
    } else {
        const id = parseInt(arg)
        const newTask = userInputs.slice(2).join(' ')
        if (isNaN(id)) {
            console.log('Please provide a valid ID...')
        } else {
            await commands.updateTodo(id, newTask)
        }
    }
    break

  default:
    console.log(`I don't understand that command: ${cmd}`)
    console.log('./todo.js list')
    console.log('./todo.js tick (ID)')
}
