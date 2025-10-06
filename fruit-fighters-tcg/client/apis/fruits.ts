import request from 'superagent'
import { OwnedCards } from '../../models/cards'

const rootURL = new URL(`/api/v1`, document.baseURI)

export async function getFruits() {
  const response = await request.get(`${rootURL}/`)
  return response.body.ownedCards as OwnedCards[]
}
