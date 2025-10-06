import request from 'superagent'
import { Welcome } from '../models/welcome.ts'
import { ItemsData } from '../models/items.ts' 

const rootURL = new URL(`/api/v1`, document.baseURI)

export async function getWelcome() {
  const response = await request.get(`${rootURL}/welcome`)
  return response.body as Welcome
}
export async function getItems() {
  const response = await request.get('https://ddragon.leagueoflegends.com/cdn/15.16.1/data/en_US/item.json')
  return response.body as ItemsData
}
