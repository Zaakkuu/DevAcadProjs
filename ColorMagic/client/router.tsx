import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from 'react-router'
import SearchResults from './components/SearchResults'
import App from './components/App'

const routes = createRoutesFromElements(
  <Route path="/" element={<App />}>
    <Route path="search/:color" element={<SearchResults />} />
  </Route>,
)

const router = createBrowserRouter(routes)

export default router
