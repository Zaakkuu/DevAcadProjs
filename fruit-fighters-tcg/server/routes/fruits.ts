import { Router } from 'express'

import * as db from '../db/fruits.ts'

const router = Router()

// router.get('/fruit', async (req, res) => {
//   try {
//     const fruits = await db.getAllFruits()

//     res.json({ fruits: fruits.map((fruit) => fruit.fruit_name) })
//   } catch (error) {
//     console.log(error)
//     res.status(500).json({ message: 'Something went wrong' })
//   }
// })

//GET OWNED CARDS
router.get('/', async (req, res) => {
  try {
    const ownedCards = await db.getOwnedFruit()
    res.json({ ownedCards })
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'NOOOOOOOOOOOOOOO no fruit :(' })
  }
})

//ADD CARD TO COLLETION
router.post('/owned/:fruitId', async (req, res) => {
  try {
    const fruitId = parseInt(req.params.fruitId)
    await db.addFruitToCollection(fruitId)
    res.json({ message: 'Fruit Bowl +1!' })
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Fruit? no...' })
  }
})

//EAT FRUIT (DELETE)
router.delete('/owned:fruitId', async (req, res) => {
  try {
    const fruitId = parseInt(req.params.fruitId)
    await db.removeFruitFromCollection(fruitId)
    res.json({message: 'ated da fruit.'})
  } catch (error) {
    console.log(error)
    res.status(500).json({message: 'guhhhhhhhh... it went wrong :p'})
  }
})

export default router
