export async function seed(knex) {
  await knex('card_collection')

  // Insert seed entries
  await knex('card_collection').insert([
    { id: 1, fruit_id: 1 },
    { id: 2, fruit_id: 2 },
    { id: 3, fruit_id: 3 },
    { id: 4, fruit_id: 3 },
    { id: 5, fruit_id: 3 },
    { id: 6, fruit_id: 4 },
    { id: 7, fruit_id: 5 },
    { id: 8, fruit_id: 6 },
    { id: 9, fruit_id: 6 },
    { id: 10, fruit_id: 5 },
    { id: 11, fruit_id: 3 },
    { id: 12, fruit_id: 1 },
  ])
}
