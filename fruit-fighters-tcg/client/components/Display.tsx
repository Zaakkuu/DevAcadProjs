import { useFruits } from '../hooks/useFruits.ts'

function Display() {
  const { data, isPending, isError } = useFruits()
  console.log(data)

  if (isPending) {
    return <p>Loading...</p>
  }

  if (isError) {
    return <p>An error occured!</p>
  }
function handleLClickCard (id: any) {

}
  return (

    <div className="cards" >
      {data.map((card) => (
        <button key={card.fruit_id} className="card" onClick={() => handleLClickCard(fruit.id)}>
          <p>Fruitdex: {card.fruit_id}</p>
          <img src={card.image} alt={card.name} />
          <h3>{card.name}</h3>
          <p>Strength: {card.strength}</p>
        </button>
      ))}

    </div>
  )
}

//   return (
//     <div className='cardHolder'>
//       <ul>
//         {data.map((card) => (
//           <li className='card'> ID: {card.fruit_id} {card.name} <img src={`${card.image}`}></img></li>
//         ))}
//       </ul>
//     </div>
//   )
// }

export default Display
