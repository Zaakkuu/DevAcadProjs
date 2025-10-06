/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('scores').del()
  await knex('scores').insert([
    {id: 1, outcome: 'win'},
    {id: 2, outcome: 'loss'},
    {id: 3, outcome: 'loss'}
  ]);
};
