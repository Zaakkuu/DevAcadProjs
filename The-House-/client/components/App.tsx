import { Link, Outlet } from 'react-router'

function App() {
  return (
    <>
    <ul className="navbar">
      <Link className='home' to={'/'}>Home</Link>
      <Link className='logs' to={'/scores'}>Scores</Link>
    </ul>
      <header className="header">
        <h1>Black Jack</h1>
      </header>
      <section className="main">
        <Outlet />
      </section>
    </>
  )
}

export default App
