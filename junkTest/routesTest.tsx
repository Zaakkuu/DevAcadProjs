import { defaultEasing } from 'motion'
import { Route, createBrowserRouter, createRoutesFromElements} from 'react-router'

const routes =createRoutesFromElements([
    <Route path="/" element={<Home />}/>,
    <Route path= "/about" element={<About/>}/>,
    <Route path=" /contact" element={<Contact/>}/,
    <Route path="/products/:id" element={<Products />}/>
])

export const router = createBrowserRouter(routes)

function home() {
    return (
        <div>
            <h1>Home</h1>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
        </div>
    )
}

function Products(){
    const {id} = useParams ()

    if (!id) {
        return <p>A Product with that ID doesnt exist</p>
    }
    
    return (
        <div>
            <h1>Products details</h1>
            <p>id: {id}</p>
        </div>
    )
}

export default Products