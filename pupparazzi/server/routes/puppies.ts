import express from 'express'
import * as fs from 'node:fs/promises'
import { getPuppyById, deletePuppyById, addPuppy } from '../../store.ts'

const router = express.Router()

router.get('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const puppy = await getPuppyById(id)
    
    if (puppy) {
      res.json(puppy)
    } else {
      res.sendStatus(404)
    }
  } catch (error) {
    console.error('Error getting puppy:', error)
    res.sendStatus(500)
  }
})

router.get('/', async (req, res) => {
  try {
    const json = await fs.readFile('./storage/data.json', 'utf8')
    const data = JSON.parse(json)
    res.json(data)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log('getting puppies failed', error)
    res.sendStatus(500)
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    await deletePuppyById(id)
    res.sendStatus(204)
  } catch (error) {
    console.log('deleting failed', error)
    res.sendStatus(500)
  }
})

router.post('/', async (req, res) => {
  try {
    console.log('POST req?:', req.body)
    const id = await addPuppy(req.body)
    console.log('New puppy ?', id)
    res.json({ id, location: `/${id}` })
  } catch (error) {
    res.sendStatus(500)
  }
})


export default router