import {
    createBrowserRouter,
    createRoutesFromElements,
    Route,
} from 'react-router'
import Country from './components/Country'
import Continent from './components/Continent'
import App from "./components/App";
import Home from "./components/Home";

    const routes = createRoutesFromElements(
    <Route path="/" element={<App />}>
        <Route index element={<Home />} />
       <Route path="continents/:name" element={<Continent />} />
<Route path="/continents/:continentName/:countryCode" element={<Country />} />
        </Route>
);

    export const router = createBrowserRouter(routes)