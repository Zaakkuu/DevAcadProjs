// This function takes a string.
// You will need to split the string into individual words before you filter out all those annoying buzzing sounds!
// It might be helpful to look at the deBee tests in the index.test.js file or use console.log inside of the function.

function deBee(sentence) {
    const words = sentence.split(' ');

    const filtered = words.fliter(word => word.toLowerCase() !== 'buzz'
);

//joins back into string after being split from line 6
return filtered.join(' ');
}

// write your code above this line----------------------------------
// -----------------------------------------------------------------
export { deBee }
