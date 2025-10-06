export async function up(knex) {
  return knex.schema.createTable('fruit', (table) => {
    table.increments('id').primary()
    table.string('name')
    table.integer('strength')
    table.string('image')
  })
}

export async function down(knex) {
  return knex.schema.dropTable('fruit')
}
