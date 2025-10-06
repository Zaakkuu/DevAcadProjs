import { Card } from '../types/index.tsx'
// import { getCardValue } from '../../store.ts'
import { CardElement } from '../../models/card.ts'

import { fetchCard } from '../apis/cards.ts'
import { useQuery } from '@tanstack/react-query'
import CustomCard from './CustomCard'
import HitButton from './Hit.tsx'
import { useState, useEffect } from 'react'

import getCardValue from '../../store.ts'
//import WinOrLose from './WinOrLose.tsx'

export default function ShowCards() {
  const [playerHand, setPlayerHand] = useState<Card[]>([])
  const [deckId, setDeckId] = useState('')

  const {
    data: card,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ['cards'],
    queryFn: () => fetchCard(),

  })
    useEffect(() =>{
       console.log('Card data received:', card)
      if (card) {
          if (card.cards){
            console.log('Setting player hand:', card.cards)
        setPlayerHand(card.cards)
          }
      
      if (card.deck_id) {
        console.log('Setting deck ID:', card.deck_id)
        setDeckId(card.deck_id)
      }
    }
    }, [card])


    const handleHit = (newCard: Card) => {
      setPlayerHand(prevHand => [...prevHand, newCard])
    }
  if (isPending && playerHand.length === 0) {
    return <>Loading...</>
  }

  if (isError) {
    return <span>Error: {error.message}</span>
  }

  function totalValues() {
    let total = 0
    card?.cards?.forEach((card: CardElement) => {
      let value = getCardValue(card)
      total += Number(value)
    })
    return total
  }

  const cardTotal = totalValues()

  function WinOrLose() {
    if (cardTotal < 17) {
      return 'Dealer wins. Game over'
    } else if (cardTotal == 17) {
      return 'Draw.  Game over'
    } else if (cardTotal > 17 && cardTotal <= 21 ) {
      return 'You win!'
    } else if (cardTotal > 21) {
      return 'Dealer wins. Game over'
    }
  }

  const victory = WinOrLose()

  return (
    <div>
    <div className="cardContainer">
      {playerHand.map((card) => (
        <CustomCard key={card.code} card={card} />
      ))}
      <p>{cardTotal}</p>
      <h3>{victory}</h3>
    </div>
   <div>
     <HitButton deckId={deckId} onCardDrawn={handleHit} />
   </div>
   </div>
  )
}
