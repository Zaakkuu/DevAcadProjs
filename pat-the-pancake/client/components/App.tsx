// import { Outlet } from 'react-router'
import Game from './Game.tsx'

function App() {
  return (
    <div className="container">
      <div className="title">
        <h1>Pat the Pancake</h1>
        <p>
          Tap to add toppings. Healthy ones boost your score, unhealthy ones
          drop it. How high can you go?
        </p>
      </div>
      <div className="main">
        <Game />
      </div>
    </div>
  )
}

export default App
