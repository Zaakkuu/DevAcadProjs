import { useQuery } from '@tanstack/react-query'
import { fetchPokemonGeneration } from '../apis/pokemon.ts'
import LoadingSpinner from './LoadingSpinner.tsx'
import { useParams } from 'react-router'

export default function PokemonList() {
  // Fetch gen 1 pokemon data
  const { id } = useParams ()
  const { data: generation, isPending, error} = useQuery ({ //Renaming data to generation fixes return errors
    queryKey: ['pokemonGeneration', id], // Unique query identifier
    queryFn: () => fetchPokemonGeneration(id) // API call function
  })
 if (!id) return <div> that generation doesnt exist</div>
  // Handle the loading state and add spinner?
  if (isPending) return <div>Loading {LoadingSpinner()} </div>
  // Handle the error state
  if (error) return <div id="error">eRr0R</div>
  // Handle when there is no data
  if (!generation) return <div>- 404 -</div>
  
  return (
    <>
      {/* Generation selector */}
      <nav>
        <h3>Pick a generation:</h3>
        <ul>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((genId) => (
            <li key={genId}>
              <a href={`/generations/${genId}`}>Gen: {genId}</a>
            </li>
          ))}
        </ul>
      </nav>
      
      {/* Display region name in header */}
      <h2>Pokémon in {generation.main_region.name}:</h2>
      <ul>
        {/* Map through pokemon species array */}
        {generation.pokemon_species.map((p) => (
          <li key={p.url}><a href={`/pokemon/${p.name}`}>{p.name}</a></li>
        ))}
      </ul>
    </>
  )
}