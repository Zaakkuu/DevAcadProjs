import express from 'express'
import data from './data/art.ts'

const server = express()
export default server

// Routes
server.get('/api/v1/artwork', (req, res) => {
    res.json(data)
  })