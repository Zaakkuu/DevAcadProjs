import { NavLink } from 'react-router'
import continents from '../../data/continents'

function Nav() {
  //use object.keys to turn continents into array
  const namesArray = Object.keys(continents)
   console.log (namesArray)
  return (
    <div>
      <h2>Nav</h2>
      <ul>
        <li>Home </li>
        {namesArray.map((continent: string) => (
        <li key={continent}>
        
        <NavLink to={`/continents/${continent}`}>{continent}
        </NavLink>
        </li>
        
        //Create link to continnets 
        //WHENEVER .MAP IN REACT ADD KEY TO DEFINE WHAT IS BEING LISTED
        //unless listing liek a single thing it could just be continents.name instead of .map
        ))}
      </ul>
    </div>
  )
}
//
export default Nav
