// Write your two examples here
//First example is using typeof method. Identifies the type of varible or expression. Usually used with dynamic data.
//Also used for debugging and checking if varibles are being identified in teh desired way.
const messyList = [
  42,           // number
  "Hai world",      // string
  true,         // boolean
  undefined,    // undefined
  null,         // Primitive value. Is identified as an object though
  {name: "Alice"}, // object
  [1, 2, 3],    // object (arrays are objects)
  function() {}, // function
  new Date()    // Foreshadowing my next example. Object
  // Arrays can also be identified but will come up as an object unless using the command Array.isArray()
];

messyList.forEach(example => {
  console.log(`Value: ${example}, Type: ${typeof example}`);
});

//My second eaxmpe lis the Date() function. It is a simple functoin but is used in varying ways to make a webstime feel more interactive.
// PS january adn sunday have a value of 0
//The first use of it is just to show the local date and time taken from the users end
const nowTime = new Date();
console.log("Current Date:", nowTime);
//The second use of this method could be to show a specific date 
const birthday = new Date(2026, 3, 3, 1, 10, 0);
console.log("My next Birthday:", birthday);
//The third use is using methods to display certain aspects of the date or formatted time to make it easier to read
const now = new Date()
console.log("Y:", now.getFullYear());
console.log("M (0-11):", now.getMonth());
console.log("Day of Week (0-6):", now.getDay()); // 0 = Sunday
console.log("Hours:", now.getHours());
console.log("Formatted Date:", now.toLocaleDateString());
console.log("Formatted Time:", now.toLocaleTimeString());
//These are my 2 examples of seperate methods