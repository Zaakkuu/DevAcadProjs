import * as score from './score'
import { test, expect } from 'vitest'


// test('scores a gutterball frame', () => {
//   //Arrange
//   const frame = [0, 0]
//   const expected = 0
//   //Act
//   const actual = score.scoreFrame(frame)
//   //Assert
//   expect(actual).toBe(expected)
// })

// test('scores a normal frame', () => {
//   const frame = [2, 3]
//   const expected = 5
//   //Act
//   const actual = score.scoreFrame(frame)
//   //Assert
//   expect(actual).toBe(expected)
// })

test('scores a spare frame', () => {
  const frame = [5, 5];
  const nextFrame = [4, 2];
  const expected = 14; // 5 + 5 + 4
  //Act
  const actual = score.spareFrame(frame, nextFrame);
   //Assert1
  expect(actual).toBe(expected);
});

// test('scores a single strike frame', () => {
//   const frame = [10, 0];
//   const nextFrame = [3, 6];
//   const expected = 19; // 10 + 3 + 6
//   //Act
//   const actual = score.singleStrikeFrame(frame, nextFrame);
//    //Assert
//   expect(actual).toBe(expected);
// });