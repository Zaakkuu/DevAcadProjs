# Event-driven DOM modification

In this challenge we're going to bind event listeners to DOM elements, and change element appearance using classes. Then we're going to get you to combine some of those techniques in a game board!

## Setup

1. Fork and clone this repo. Navigate in to the folder, and use the `code .` command to launch in VS Code. 

2. Load the `index.html` file in your browser. You'll see three rows of three divs: this is your "game board". They should all be grey. We've added a rollover effect using CSS, but otherwise they don't do anything - yet!

3. Take a look at the `style.css` file. For this assignment you don't actually have to make any changes to it, but notice that there are CSS classes for `div.blue`, `div.green`, and `div.invisible`. We'll be using the class names to interact with the elements shown on your board.

## `makeBlue`

4.  In your `game.js` file, write a function named `makeBlue` that takes an evt parameter (`makeGreen` is provided if you need an example). In your function, add the blue class to the event's target element using `classList.toggle`. You should also include a `classList.remove` for each of the other two classes. 

5. At the end of the function, call `updateCounts()` so it will update the counts with your new colour.

**Note:** `makeGreen` uses `preventDefault()` to stop the right mouse button's `context` menu from appearing. You don't need it for the other event handlers.

6. When you've written `makeBlue`, add an event listener for it in the `bindEventListeners` function beneath the one for `makeGreen`. It should look very similar to the one above it, but use the `'click'` event and your `makeBlue` function.

7. Check your browser and test the changes. If all goes well, when you click the left mouse button on a dot it should go blue, and if you click the right mouse button, go green!

## `hide`

8. Write a function named `hide` that takes an evt parameter. It'll look almost exactly the same as the first two event handlers, but add the class `invisible`. Don't forget to call `updateCounts()` at the end of the function.

9. Add an event listener for your `hide` function to `bindEventListeners`. Use the `'dblclick'` event. Check the browser and test it out. A double-click should make dots disappear, and they should reappear with a second double-click in the same place.

## `updateCounts`

You're now going to update the display counter on the page to match the number of dots that are `blue`, `green`, or `invisible`. Take a look at the `displayTotals` function at the bottom of the file. It has been written for you but see if you can understand what it's doing. 

Inside of the `updateCounts` function, `displayTotals` is called and passed an object named `totals` that contains the number of each colour of dot. Your job is to update this `totals` object so that it counts how many of each color of dot there is. 

10. Complete the `updateCounts` function so that it updates the count of each property in the `totals` object, depending on how many of the corresponding type of dots there are on the page. A good way of doing this is by using the [`getElementsByClassName`](https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementsByClassName) method, which returns an array (technically a "collection", but the difference doesn't matter right now) of all the elements with a given class name e.g. `getElementsByClassName('blue')`.

Now, this only gets us half of the way there. Because we have the collection with all the blue elements inside it, but we actually want to know _how many_ of them there are, so we can put that number into the correct property of our `totals` object. This is where `length` comes in. With any array you can call `.length` at the end to get back a number of how many things are inside that array. So for example, if I had an array like: `let words = ['purple', 'monkey', 'dishwasher']` and then I did `console.log(words.length)` it is going to print out `3`, because there are three things inside of the `words` array. 

Using this technique in combination with `getElementsByClassName()`, we can easily update all of the properties on the `totals` object e.g. `totals.blue = document.getElementsByClassName('blue').length`
 
11. Repeat that for all 'blue', 'green' and 'invisible' classes. Check the browser periodically to see if your changes are working. If they are, the counts to the right of the board should start going up (and down) depending on clicks!

## Last steps

12. When completed make sure you stage, commit, and push your work back to GitHub.
