const obj = { name: 'Zachary', age: 20}

obj.age = 21
//console.log(obj)

const arr = ['Mochi', 'Kippy']

arr.push('Yoshi')

arr[1] = 'NOT KIPPY!'
//console.log(arr)

const grafted = {
    name: 'Godrick',
    age: 100,
    favouriteLimb: 'Dragon arm',
    'favouriteColour': 'Gold',
}

grafted.halfPhase = 'favouriteColour'
//console.log(grafted.halfPhase)
//console.log(grafted['name'])
//console.log(grafted[halfPhase])

const key = 'name'
console.log(grafted[key]) //Godrick
console.log(grafted.key) //undefinded because . notation look inside the object for a key called 'key', not the value of the variable key