// export {}
//  export {
//   scoreFrame
//  }

//  function scoreFrames(frame) {
//   return frame[0] + frame [1];
//  }

// Gutterball
// function scoreFrame (frame) {
//   return 0
// }
// export { scoreFrame }


// Normal 
// function normalFrame ([a, b]) {
//   return a + b
// }
// export { normalFrame }


  // Spare 
  function spareFrame([a, b], nextFrame = []) {
    if (a + b === 10 && nextFrame.length > 0) {
      return a + b + nextFrame[0]
    } else { 
      return a + b
    }
  }
  export { spareFrame }

// Single strike 
// function singleStrikeFrame([a, b], nextFrame = []) {
//   if (a === 10 && nextFrame.length >= 2) {
//     return a + nextFrame[0] + nextFrame[1]
//   } else {
//     return a + b;
//   }
// }
// export {singleStrikeFrame}