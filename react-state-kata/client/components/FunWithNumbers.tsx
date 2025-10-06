import { useState } from 'react'

function FunWithNumbers() {
  // TODO: create state
const [number, setNumber] = useState(0);
 const refreshBut = () => {
    window.location.reload();
  };
  return (
    <>
      <h2>Fun with Numbers</h2>
      <p>{number}</p>

      {/* TODO: create onClick code to update the state for each button */}
      <button onClick={() => setNumber(number + 5)}>+5</button>
      <button onClick={() => setNumber(number * number)}>□</button>
      <button onClick={() => setNumber(number / 10)}>Divide by10</button>
      <button onClick={() => setNumber(number - number)}>AC</button>
      <br></br>
      <button onClick={refreshBut}> if you hit infinty press this button</button>
    </>
  )
}

export default FunWithNumbers
