export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('fruit').del()

  // Inserts seed entries
  await knex('fruit').insert([
    {
      id: 1,
      name: 'Brutish Banana',
      strength: '4',

      image: '/images/banana_scaled.png',

    },
    { id: 2, name: 'Agent Apple', strength: '7', image: '' },
    { id: 3, name: 'Feral Feijoa', strength: '5', image: '' },
    {
      id: 4,
      name: "Kickin' Kiwifruit",
      strength: '6',

      image: '/images/kiwifruit_scaled.png',

    },
    {
      id: 5,
      name: 'Gruesome Grapefuit',
      strength: '9',

      image: '/images/grapefruit_scaled.png',

    },
    { id: 6, name: "Punchin' Peach", strength: '3', image: '' },
  ])
}
