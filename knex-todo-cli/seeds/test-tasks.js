/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('todos').del()
  await knex('todos').insert([
    { task: 'Go an get new ear buds during lunch' },
    { task: 'Eat lunch' },
    { task: 'List a car' },
    { task: 'Anyone wanna buy a Toyota Aqua 2013 for 6k?' },
    { task: 'Meowwww' },
    { task: 'Feed the cat when i get home' }
  ]);
};
