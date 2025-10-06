import { useState } from 'react'
import request from 'superagent'
import { Card } from '../types'

interface HitButtonProps {
  deckId: string
  onCardDrawn: (card: Card) => void
}

export default function HitButton({ deckId, onCardDrawn }: HitButtonProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleHit = async () => {
    if (!deckId) return
    
    setIsLoading(true)
    try {
      const res = await request
        .get(`https://deckofcardsapi.com/api/deck/${deckId}/draw/`)
        .query({ count: 1 })
        .set('Accept', 'application/json')
      
      if (res.body.success && res.body.cards.length > 0) {
        onCardDrawn(res.body.cards[0])
      }
    } catch (error) {
      console.error('Error drawing card:', error)
     try {
        const fetchResponse =await fetch(`https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=1`)
        const data = await fetchResponse.json()
        console.log('data',data)
    
    if (data.success && data.cards.length > 0) {
        onCardDrawn(data.cards[0])
    } 
}catch (fetchError) {
        console.error( fetchError )
      }
  }finally {
      setIsLoading(false)
  }
}

  return (
    <button 
      onClick={handleHit} 
      disabled={isLoading || !deckId}
      className="hitButton"
    >
      {isLoading ? 'Drawing...' : 'Hit'}
    </button>
  )
}