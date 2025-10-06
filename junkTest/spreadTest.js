const numbers = [1, 2, 3, 4]

const copyOfNumbers = [...numbers]
copyOfNumbers.push(5)

//console.log(numbers)
//console.log(copyOfNumbers)

const moreNumbers = [...numbers, 5, 6, 7]
const evenMoreNumbers = [...numbers, ...numbers]

//console.log(moreNumbers)
//console.log(evenMoreNumbers)    

const unWatchedMovie = {
    title: 'WorstMovieEver',
    rating: 1,
    watched: false,
}

console.log(unWatchedMovie)

const watchedMovie = {
    ...unWatchedMovie,
    watched: true,
    rating: 10,
}
console.log(watchedMovie)