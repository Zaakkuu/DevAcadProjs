// TODO: Write your fs functions that affect the puppy data in this file and export them.
import type { Puppy, PuppyData } from './client/models/Puppy.ts'
import * as fs from 'node:fs/promises'

async function readPuppyData() {
  const json = await fs.readFile('./storage/data.json', 'utf8') //utf8 says read it as text
  const data = JSON.parse(json)
  return data.puppies
}

async function addPuppy(data: PuppyData): Promise<number> {
  const json = await fs.readFile('./storage/data.json', 'utf8')
  //parse onto json
  const allData = JSON.parse(json)
  const puppies = allData.puppies

  //Find next ID or create one
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const maxId = puppies.length > 0 ? Math.max(...puppies.map((p: { id: any }) => p.id)) : 0
  const newId = maxId + 1

  const newPuppyObj = {... data, id:newId}
//push to the array of objects
  puppies.push(newPuppyObj)
//Write onto data with writefile
  await fs.writeFile('./storage/data.json', JSON.stringify({puppies}, null, 2))

  return newId
}


async function getPuppyById(id: number): Promise<Puppy | undefined> {
  const puppies = await readPuppyData()
  //Logs 2 see if its even giving out the object[] in the first place
   // console.log('data:', data)
  // console.log('data.puppies:', data.puppies)
  // console.log('Is array?', Array.isArray(data.puppies))
  return puppies.find((puppy: { id: number }) => puppy.id === id)
}

async function deletePuppyById (id:number): Promise<void> {
 const puppies = await readPuppyData()
//  const puppyData = data.puppies

  const filtered = puppies.filter((puppy: Puppy) => puppy.id !== id)
  const dataString =JSON.stringify({puppies: filtered}, null, 2)

  await fs.writeFile ('./storage/data.json', dataString)
}


export { getPuppyById, deletePuppyById, readPuppyData, addPuppy }