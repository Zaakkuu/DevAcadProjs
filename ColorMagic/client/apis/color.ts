// this is where the get requests to the color pallete will live
import request from 'superagent'
import { Color } from '../../models/color-data'
// export async function searchColor() {
//   const response = await request
//     .get('https://colormagic.app/api/palette/search')
//     .query({ q: 'red' })
//   return response.body
// }

export async function searchColor(color: string) {
  const res = await request.get('/api/palette/search').query({ q: color })
  return res.body as Color[]
}
