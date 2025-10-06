import express from 'express'

import * as db from '../db/index.ts'

const router = express.Router()

// GET /api/v1/locations 
router.get('/', async (req, res, next) => {
  // TODO: Replace this with all of the locations in the database
  try {
    const locations = await db.getAllLocations()
    res.json({ locations })
  } catch (e) {
    next(e)
  }
})

router.get('/:id', async (req, res, next) => {
  const { id } = req.params
  try {
    // TODO: Get the location based on its id and replace this viewData
    const location = await db.getLocationById(Number(id))
    if (!location) {
      return res.sendStatus(404)
    }
    res.json(location)
  } catch (e) {
    next(e)
  }
})


router.patch('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    // TODO: call db.updateLocation with these details
    const { name, description } = req.body
    await db.updateLocation(id, name, description)
    res.sendStatus(204)
  } catch (e) {
    next(e)
  }
})

export default router
