import { useParams, Link } from 'react-router'
import dater from '../../data/continents'

function Continent() {
  const { name } = useParams()
  
  if (!name) {
    return <div>What planet are you on?</div>
  }

  const continent = dater[name]
  if (!continent) {
    return <div>Continent not found</div>
  }

  const countries = continent.countries

  return (
    <div className="continentPage">
      <h2>{name}&apos;s countries</h2>
      <div className='stampBorder'>
        <img src={`/images/${continent.image}`} alt={`Map of ${name}`}/>
      </div>
      <ul>
        {countries.map((country) => (
          <li key={country.name}>
            <Link to={`/continents/${name}/${country.code}`}>
              {country.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Continent