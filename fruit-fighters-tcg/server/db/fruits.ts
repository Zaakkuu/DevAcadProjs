import connection from './connection.ts'
import { Fruit, OwnedCards } from '../../models/cards.ts'

const db = connection

export async function getAllFruits(): Promise<Fruit[]> {
  const fruit = await db('fruit').select('*')
  return fruit
}

export async function getOwnedFruit(): Promise<Fruit[]> {
  const fruit = await connection('card_collection')
    .join('fruit', 'fruit.id', 'card_collection.fruit_id')
    .select('card_collection.id', 'fruit.id as fruit_id', 'fruit.name', 'fruit.image')
  return fruit
}

export async function addFruitToCollection(fruitId: number): Promise<Fruit[]> {
  await db('card_collection').insert({ fruit_id: fruitId })
}

export async function removeFruitFromCollection(ownedFruitId: number): Promise<Fruit[]> {
  await db('card_collection').where('id', ownedFruitId).delete()
}