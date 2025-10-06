import { useFruits } from '../hooks/useFruits.ts'
import Display from './Display.tsx'

function App() {
  // const { data } = useFruits()

  return (
    <>
      <div className="app">
        <h1>Fighting Fruits: TCG!</h1>
      </div>
      <Display />
    </>
  )
}

export default App
