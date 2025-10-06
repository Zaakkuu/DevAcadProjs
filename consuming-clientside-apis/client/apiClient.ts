import request from 'superagent'
import { Champs } from '../models/Champs.ts'

function getLocalImagePath(championKey: string): string {

  return `/ChampIcons/${championKey}.png`
}

export async function getChampions() {
  const response = await request
    .get(`https://ddragon.leagueoflegends.com/cdn/13.1.1/data/en_US/champion.json`)

  const data = response.body as Champs

  Object.keys(data.data).forEach(key => {
    data.data[key].localImage = getLocalImagePath(key)
  })

  return data
}