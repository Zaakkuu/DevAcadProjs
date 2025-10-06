import { Route, createRoutesFromElements } from 'react-router'
import generationId from './components/PokemonList.tsx'
import AppLayout from './components/AppLayout.tsx'
import PokemonList from './components/PokemonList.tsx'
import PokemonDetail from './components/PokemonDetail.tsx'

export const routes = createRoutesFromElements(
  <Route element={<AppLayout />}>
    <Route index element={<PokemonList />} />
    <Route path="pokemon/:name" element={<PokemonDetail />} />
    <Route path="generations/:id" element={<GenerationId />} />
  </Route>,
)
