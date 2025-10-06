/* eslint-disable react/jsx-key */
import { createRoutesFromElements, Route } from 'react-router'
import App from './components/App.tsx'
import ScoreList from './components/Scores.tsx'
import RefreshDeck from './components/RefreshDeck.tsx'



const routes = createRoutesFromElements(

    <Route path="/" element={<App />}>
      <Route index element={<RefreshDeck />} />
      <Route path="scores" element={<ScoreList />} />
    </Route>

)

export default routes