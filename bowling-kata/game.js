// Score 64 (simple game):
// const frames = [
//   [2, 0], [4, 2], [6, 0], [2, 4], [1, 5], [7, 0], [5, 2], [7, 0], [2, 6], [8, 1]
//  ]
// Score 71 (with spares):
// const frames = [
//   [6, 1], [4, 0], [6, 4], [2, 7], [3, 5], [5, 0], [5, 5], [0, 0], [1, 6], [7, 2]
// ]
// Score 104 (with spares and strikes):
const frames = [
  [6, 4], [8, 0], [10, 0], [2, 7], [5, 5], [4, 0], [10, 0], [2, 1], [2, 6], [4, 4]
]
//
// Score 119 (with spares, strikes and a double strike):
// const frames = [
//   [1, 2], [6, 4], [5, 4], [10, 0], [7, 2], [10, 0], [10, 0], [5, 2], [7, 0], [4, 4]
// ]
//
// Score 141 (includes a strike on the last frame):
// const frames = [
//   [1, 2], [6, 4], [5, 4], [10, 0], [7, 2], [10, 0], [10, 0], [5, 2], [7, 0], [10, 10, 10]
// ]
//
// Score 300 (perfect game):
// const frames = [
//   [10, 0], [10, 0], [10, 0], [10, 0], [10, 0], [10, 0], [10, 0], [10, 0], [10, 0], [10, 10, 10]
// ]


//Loop through each fram and add totals

//the 10th (last) fram can have 3 values so should be handled diffrently

//strikes look ahead two rolls becuase of stikebonus 

//spares look ahead one roll becuase of sparbonus

//write a function that return the next noe or two rolls to handle the final 3 value frame

// const frames = [[6, 4],[3, 0],[10, 0], [2, 4]]

function scoreGame(frames){
    let sum = 0
    for (let i = 0; i < frames.length; i++) {
        //sum += frames[i];
        //let sum = frames.Array;
        const firstBall = frames[i][0];
        const secondBall = frames[i][1];
        sum += firstBall + secondBall;
        //Check if the sum adds up to 10 but isnt just 10 so only spares no strikes
        if (firstBall + secondBall === 10 && firstBall !== 10) {
            //checks if theres another array next to [i]
            if (i + 1 < frames.length) {
                //adds the first elemnt in the array [0] to the [i]
                sum += frames[i + 1][0]
            }
         } else if (firstBall === 10) {
            //kinda same but checks if ball is 10 and if the next element in the array is 0 (only happens on strikes) 
            if (i + 1 < frames.length) {
                sum += frames[i + 1][0] + frames[i + 1] [1]
            }
         }
         }
         return sum
    }

console.log (scoreGame(frames));