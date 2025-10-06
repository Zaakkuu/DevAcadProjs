import express from 'express'
import request from 'superagent'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const response = await request.get('https://ddragon.leagueoflegends.com/cdn/15.16.1/data/en_US/item.json')
    res.json(response.body)
  } catch (err) {
    if (err instanceof Error) {
      res.status(500).send(err.message)
    } else {
      res.status(500).send('Erm... Awkward!')
    }
  }
})

export default router