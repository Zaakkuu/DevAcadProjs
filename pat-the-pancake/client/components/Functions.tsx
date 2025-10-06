// score to update whem the pancake amd the toppings are clicked
// the condoments thst are unhelthy minus points
// the condometns that are helathy add points
// pancake adds 1 to score
// confetti every 50
// import { useState } from 'react'
// import confetti from 'canvas-confetti'
// import {React} from 'react'

// const [score, setScore] = useState()
// const pancakeAudio = new Audio('clickAudio/cork-pop.wav')
// const levelAudio = new Audio('level-reach.wav')
// function for reaching multiples of 50 in game score
// function confettiCeleb() {
//   if (score % 50 === 0 && score !== 0) {
//     confetti()
//     levelAudio.play()
//   }
// }

// function for handling pancake cases
// export function handlePancakeClick() {
//   pancakeAudio.play()
//   if (score < 50) {
//     return setScore(score + 1)
//   } else if (score >= 50) {
//     return setScore(score + 5)
//   } else if (score >= 100) {
//     return setScore(score + 20)
//   } else if (score >= 150) {
//     return setScore(score + 50)
//   }
// }
// function for handling the banana cases
// export function handleBananaClick() {
//   if (score < 50) {
//     setScore(score + 5)
//   } else if (score >= 50) {
//     return setScore(score + 15)
//   } else if (score >= 100) {
//     return setScore(score + 25)
//   }
// }
// function for handdling the blueberry cases
// export function handleBlueberryClick() {
//   if (score < 10) {
//     return setScore(score + 5)
//   } else if (score <= 10) {
//     return setScore(score + 10)
//   } else if (score > 50) {
//     return setScore(score + 15)
//   }
// }
//function for handling the butte
// export function handleButterClick() {
//   if (score <= 20) {
//     return setScore(score - 5)
//   } else if (score >= 30) {
//     return setScore(score - 20)
//   } else if (score >= 50) {
//     return setScore(score - 49)
//   } else if (score >= 60) {
//     return setScore(score / 5)
//   } else if (score >= 150) {
//     return setScore(score / 3)
//   }
// }

// export function handleMaplesyrupClick() {
//   if (score >= 0) {
//     return setScore(score - 20)
//   } else if (score > 120) {
//     return setScore(score - 50)
//   }
// }
