import { useState } from 'react'
import ShowCards from './ShowCards'

export default function RefreshDeck() {
  const [refTrigger, setRefTrigger] = useState(0)

  const handleRefresh = () => {
    setRefTrigger(prev => prev + 1)
  }

  return (
    <>
      <ShowCards key={refTrigger} />
       <button onClick={handleRefresh} className='refButton'>New Game</button>
    </>
  )
}