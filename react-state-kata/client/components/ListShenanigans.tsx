import { getOriginIndex, moveItem } from 'motion'
import { useState } from 'react'

function ListShenanigans() {
  const [lists, setLists] = useState({
    left: [
      'Apple',
      'DVD Player',
      'Mysterious Smell',
      'Pompom Hat',
      'Praying Mantis',
      'Skeletor',
    ],
    right: [
      'Caltrops',
      'Chad Maywether Jr.',
      'Comedy Bang! Bang!',
      'Freshly Cut Grass',
      'Stop Sign',
    ],
  })
 const newLeftArray = [...lists.left];
 const newRightArray = [...lists.right];

const swapSides = document.querySelectorAll({item})

 function handleClickLeft (){
 lists.left.push(...lists.right)
 }

 function handleClickRight (){
 lists.right.push (...lists.left)
 }

  return (
    <>
      <h2>List Shenanigans</h2>
      <section className="container">
        {/* left list */}
        <ul>
          {lists.left.map((item) => (
            <li key={item}>
              {item} <button onClick={handleClickLeft}>→</button>
            </li>
          ))}
        </ul>
        {/* right list */}
        {/* use the ← character for the button in this list */}
        <ul>
          {lists.right.map((item) => (
          <li key={item}>
            <button onClick={handleClickRight}>←</button>{item} 
          </li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default ListShenanigans
