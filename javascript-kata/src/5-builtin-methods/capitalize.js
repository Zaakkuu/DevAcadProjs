// This function takes a sentence, which is a string.
// It needs to .map() over every word in that sentence and Capitalize The First Letter Of Every Word.
// The function should return the modified sentence as a string.

function capitalize(string) {
    // split into words
    const words =string.split(' ');
    //part to capilize the words 
    const capitalized = words.map(world => {
        return word.charAt(0).toUpperCase() + word.slice(1);
    });
    //join them back to string
    return capitalized.join ('')
}

// write your code above this line----------------------------------
// -----------------------------------------------------------------
export { capitalize }
