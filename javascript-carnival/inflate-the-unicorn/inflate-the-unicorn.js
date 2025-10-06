  // -    -   -   -   -  //
 // JAVASCRIPT CARNIVAL //
// -    -   -   -   -  //
// IMPORT CONFETTI     //

import confetti from 'https://cdn.skypack.dev/canvas-confetti';

const unicornStates = [0, 0, 0]; // Start at level 0
const maxInflationLevel = 3; // images from 0-3

function inflateUnicorn(unicornIndex) {
  
  console.log(`Unicorn ${unicornIndex + 1} clicked!`);

  if (unicornStates[unicornIndex] >= maxInflationLevel) {
    console.log('Unicorn is already fully inflated!');
    return;
  }
  
  unicornStates[unicornIndex]++;
  const unicornImages = document.querySelectorAll('.inflate-an-image');
  unicornImages[unicornIndex].src = `./images/unicorn-${unicornStates[unicornIndex]}.png`;
  if (unicornStates[unicornIndex] === maxInflationLevel) {
    confetti({
      particleCount: 100,
      spread: 100,
      origin: { y: 0.6 }
    });
  }
}
document.addEventListener('DOMContentLoaded', function() {
  const unicornImages = document.querySelectorAll('.inflate-an-image');
  
  unicornImages.forEach((unicorn, index) => {
    unicorn.onclick = function() {
      inflateUnicorn(index);
    };
  });
});