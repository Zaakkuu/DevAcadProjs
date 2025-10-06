import { useParams, Link} from 'react-router'
import countries from '../../data/countries'


function Country() {
  const { continentName, countryCode } = useParams()
  const country = countries.find(c => c.code === countryCode)

  if (!country) {
    return <div>Country not found</div>
  }

    const neighbourLink = country.neighbours
    .split(',')
    .map(neighbourCode => {
        const neighbour = countries.find(c => c.code === neighbourCode.trim())
        if (!neighbour) return null

        return <Link key={neighbourCode} to={`/continents/${continentName}/${neighbour.code}`}>{neighbour.flag} {neighbour.name}</Link>
    })



  return (
    <div>
      <h1>{country.flag} {country.name}</h1>
      <p>Capital: {country.capital}</p>
      <p>Area: {country.areaSqKms} km²</p>
      <p>Population: {country.population}</p>
      <p>Currency: {country.currencyName} ({country.currencyCode})</p>
      <p>Neighbors:  {neighbourLink.length > 0 ? neighbourLink : 'They moved out bc they smell'}</p>
      
      <Link to={`/continents/${continentName}`}>
        ← Back to {continentName}
      </Link>
    </div>
  )
}

export default Country