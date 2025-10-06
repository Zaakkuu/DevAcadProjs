// Write a function called flipflop which takes a number as its input. It should return the number that is passed to it, unless the number is:

// divisible by 15, then it should be replaced with the string "FlipFlop"
// divisible by 5, then it should be replaced with the string "Flop"
// divisible by 3, then it should be replaced with the string "Flip"

export function flipflop(numberParameter) {
  // First check if divisible by 15
  if (numberParameter % 15 === 0) {
    return 'FlipFlop';
  }
  // Check if the numbqr is divisible by 3
  else if (numberParameter % 3 === 0) {
    return 'Flip';
  }
  // Then check if it is divisible by 5
  else if (numberParameter % 5 === 0) {
    return 'Flop';
  }
  // If none of the above then return the number as is
  else {
    return numberParameter;
  }
}
// write your code above this line----------------------------------
// -----------------------------------------------------------------
//     Take a number as input

