import request from 'superagent' 

export async function fetchCard() {
  const res = await request
  .get(`https://deckofcardsapi.com/api/deck/new/draw/`)
  .query({ count: 2 })
  console.log('API Response:', res.body)
  return res.body
}