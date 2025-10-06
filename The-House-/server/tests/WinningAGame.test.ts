import { test, expect } from 'vitest'

// winGame is a placeholder name for the win function
test('WinOrLose returns "You win!"', () => {
 const expected = 'You win!'
 // 21 is a hardcoded placeholder (need to put in the real winning condition ie. closer to 21 than the dealer)
 const actual = WinOrLose('21')
 expect(actual).toBe(expected)
})

// loseGame is a placeholder name for the lose function
  test('WinOrLose returns loss page', () => {
// 19 is a hardcoded placeholder (need to put in the real losing condition ie. further from 21 than the dealer)
    const actual = WinOrLose('16')
    const expected = 'You lose!'
    expect(actual).toBe(expected);
  });